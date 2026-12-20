from __future__ import annotations

import csv
import io
import json
import math
import sqlite3
import uuid
import zipfile
from contextlib import closing
from datetime import date, datetime, time
from pathlib import Path
from typing import Any, Literal

from fastapi import FastAPI, File, HTTPException, UploadFile
from fastapi.responses import FileResponse
from fastapi.staticfiles import StaticFiles
from openpyxl import load_workbook
from pydantic import BaseModel, Field

ROOT = Path(__file__).resolve().parent
DATA_DIR = ROOT / "data"
DB_PATH = DATA_DIR / "tuniheat.sqlite3"
STATIC_DIR = ROOT / "static"
MAX_UPLOAD_BYTES = 50 * 1024 * 1024
MAX_UNCOMPRESSED_BYTES = 300 * 1024 * 1024
MAX_SHEETS = 100
MAX_ROWS_PER_SHEET = 150_000
MAX_COLUMNS = 200
DEFAULT_LAYER_STYLE = {"opacity": 75, "palette": "red", "radius": 24, "blur": 20}

DATA_DIR.mkdir(exist_ok=True)


def connect() -> sqlite3.Connection:
    db = sqlite3.connect(DB_PATH)
    db.row_factory = sqlite3.Row
    db.execute("PRAGMA foreign_keys = ON")
    return db


def initialize_db() -> None:
    with closing(connect()) as db:
        db.executescript(
            """
            CREATE TABLE IF NOT EXISTS workbooks (
                id TEXT PRIMARY KEY,
                name TEXT NOT NULL,
                filename TEXT NOT NULL,
                created_at TEXT NOT NULL
            );
            CREATE TABLE IF NOT EXISTS sheets (
                id TEXT PRIMARY KEY,
                workbook_id TEXT NOT NULL REFERENCES workbooks(id) ON DELETE CASCADE,
                name TEXT NOT NULL,
                rows_json TEXT NOT NULL,
                row_count INTEGER NOT NULL,
                column_count INTEGER NOT NULL
            );
            CREATE TABLE IF NOT EXISTS layers (
                id TEXT PRIMARY KEY,
                name TEXT NOT NULL,
                workbook_id TEXT REFERENCES workbooks(id) ON DELETE SET NULL,
                sheet_name TEXT NOT NULL,
                header_row INTEGER NOT NULL,
                config_json TEXT NOT NULL,
                points_json TEXT NOT NULL,
                visible INTEGER NOT NULL DEFAULT 1,
                sort_order INTEGER NOT NULL DEFAULT 0,
                style_json TEXT NOT NULL DEFAULT '{"opacity":75,"palette":"red","radius":24,"blur":20}',
                created_at TEXT NOT NULL
            );
            """
        )
        columns = {row["name"] for row in db.execute("PRAGMA table_info(layers)")}
        if "style_json" not in columns:
            db.execute(
                """ALTER TABLE layers ADD COLUMN style_json TEXT NOT NULL
                   DEFAULT '{"opacity":75,"palette":"red","radius":24,"blur":20}'"""
            )
        db.commit()


initialize_db()

app = FastAPI(title="TuniHeat", version="1.0.0")


def json_value(value: Any) -> Any:
    if isinstance(value, (datetime, date, time)):
        return value.isoformat()
    if isinstance(value, (str, int, float, bool)) or value is None:
        return value
    return str(value)


def parse_csv(content: bytes) -> list[tuple[str, list[list[Any]]]]:
    try:
        text = content.decode("utf-8-sig")
    except UnicodeDecodeError:
        text = content.decode("cp1252")
    sample = text[:8192]
    try:
        dialect = csv.Sniffer().sniff(sample, delimiters=",;\t|")
    except csv.Error:
        dialect = csv.excel
    rows = list(csv.reader(io.StringIO(text), dialect))
    if len(rows) > MAX_ROWS_PER_SHEET:
        raise HTTPException(413, "CSV exceeds the 150,000-row limit.")
    if rows and len(rows[0]) > MAX_COLUMNS:
        raise HTTPException(413, "CSV exceeds the 200-column limit.")
    return [("Sheet 1", [[json_value(cell) for cell in row] for row in rows])]


def parse_excel(content: bytes) -> list[tuple[str, list[list[Any]]]]:
    try:
        with zipfile.ZipFile(io.BytesIO(content)) as archive:
            if sum(item.file_size for item in archive.infolist()) > MAX_UNCOMPRESSED_BYTES:
                raise HTTPException(413, "Workbook expands beyond the 300 MB safety limit.")
        workbook = load_workbook(io.BytesIO(content), read_only=True, data_only=True)
    except HTTPException:
        raise
    except (zipfile.BadZipFile, ValueError, OSError) as exc:
        raise HTTPException(400, "Could not read this Excel workbook. Verify the file and try again.") from exc

    if len(workbook.sheetnames) > MAX_SHEETS:
        workbook.close()
        raise HTTPException(413, "Workbook exceeds the 100-sheet limit.")
    sheets: list[tuple[str, list[list[Any]]]] = []
    try:
        for sheet in workbook.worksheets:
            rows: list[list[Any]] = []
            for row in sheet.iter_rows(values_only=True):
                if len(row) > MAX_COLUMNS:
                    raise HTTPException(413, f"Sheet '{sheet.title}' exceeds the 200-column limit.")
                rows.append([json_value(cell) for cell in row])
                if len(rows) > MAX_ROWS_PER_SHEET:
                    raise HTTPException(413, f"Sheet '{sheet.title}' exceeds the 150,000-row limit.")
            sheets.append((sheet.title, rows))
    finally:
        workbook.close()
    return sheets


def unique_headers(row: list[Any]) -> list[str]:
    result: list[str] = []
    seen: dict[str, int] = {}
    for index, value in enumerate(row):
        label = str(value).strip() if value is not None else ""
        label = label or f"Column {index + 1}"
        seen[label] = seen.get(label, 0) + 1
        result.append(label if seen[label] == 1 else f"{label} ({seen[label]})")
    return result


def sheet_preview(sheet: sqlite3.Row, header_row: int, limit: int = 12) -> dict[str, Any]:
    rows: list[list[Any]] = json.loads(sheet["rows_json"])
    if header_row < 1 or header_row > max(len(rows), 1):
        raise HTTPException(422, "Header row must be within the sheet's row range.")
    headers = unique_headers(rows[header_row - 1] if rows else [])
    preview: list[dict[str, Any]] = []
    for row in rows[header_row:header_row + limit]:
        padded = row[:len(headers)] + [None] * max(0, len(headers) - len(row))
        preview.append({headers[i]: padded[i] for i in range(len(headers))})
    return {"columns": headers, "preview": preview, "row_count": len(rows), "header_row": header_row}


def as_number(value: Any) -> float | None:
    if value is None or isinstance(value, bool):
        return None
    if isinstance(value, (int, float)):
        number = float(value)
    else:
        text = str(value).strip().replace("\u00a0", "").replace(" ", "")
        if not text:
            return None
        if "," in text and "." not in text:
            text = text.replace(",", ".")
        else:
            text = text.replace(",", "")
        try:
            number = float(text)
        except ValueError:
            return None
    return number if math.isfinite(number) else None


class LayerCreate(BaseModel):
    name: str = Field(min_length=1, max_length=100)
    workbook_id: str
    sheet_id: str
    header_row: int = Field(ge=1)
    latitude_column: str
    longitude_column: str
    intensity_column: str | None = None
    category_column: str | None = None
    date_column: str | None = None


class LayerVisibility(BaseModel):
    visible: bool


class LayerStyle(BaseModel):
    opacity: int = Field(ge=0, le=100)
    palette: Literal["red", "blue", "green", "black"]
    radius: int = Field(ge=8, le=60)
    blur: int = Field(ge=5, le=40)


class LayerReorder(BaseModel):
    layer_ids: list[str]


class FuseRequest(BaseModel):
    name: str = Field(default="Fused layer", min_length=1, max_length=100)
    layer_ids: list[str] = Field(min_length=2)


def serialize_workbook(row: sqlite3.Row) -> dict[str, Any]:
    return {"id": row["id"], "name": row["name"], "filename": row["filename"], "created_at": row["created_at"]}


def serialize_layer(row: sqlite3.Row) -> dict[str, Any]:
    return {
        "id": row["id"], "name": row["name"], "workbook_id": row["workbook_id"],
        "sheet_name": row["sheet_name"], "header_row": row["header_row"],
        "config": json.loads(row["config_json"]), "points": json.loads(row["points_json"]),
        "style": json.loads(row["style_json"]),
        "visible": bool(row["visible"]), "created_at": row["created_at"],
    }


@app.get("/api/health")
def health() -> dict[str, str]:
    return {"status": "ok"}


@app.get("/api/workbooks")
def list_workbooks() -> list[dict[str, Any]]:
    with closing(connect()) as db:
        rows = db.execute("SELECT * FROM workbooks ORDER BY created_at DESC").fetchall()
    result = []
    for row in rows:
        item = serialize_workbook(row)
        with closing(connect()) as db:
            item["sheets"] = [
                {"id": sheet["id"], "name": sheet["name"], "row_count": sheet["row_count"],
                 "column_count": sheet["column_count"]}
                for sheet in db.execute("SELECT * FROM sheets WHERE workbook_id = ? ORDER BY rowid", (row["id"],))
            ]
        result.append(item)
    return result


@app.post("/api/workbooks")
async def upload_workbook(file: UploadFile = File(...)) -> dict[str, Any]:
    filename = Path(file.filename or "workbook").name
    extension = Path(filename).suffix.lower()
    if extension not in {".xlsx", ".xlsm", ".csv"}:
        raise HTTPException(415, "Choose an .xlsx, .xlsm, or .csv file. Legacy .xls files are not supported.")
    content = await file.read(MAX_UPLOAD_BYTES + 1)
    if len(content) > MAX_UPLOAD_BYTES:
        raise HTTPException(413, "File exceeds the 50 MB upload limit.")
    if not content:
        raise HTTPException(400, "The selected file is empty.")
    sheets_data = parse_csv(content) if extension == ".csv" else parse_excel(content)
    workbook_id = str(uuid.uuid4())
    created_at = datetime.now().astimezone().isoformat()
    try:
        with closing(connect()) as db:
            db.execute("BEGIN")
            db.execute(
                "INSERT INTO workbooks(id, name, filename, created_at) VALUES (?, ?, ?, ?)",
                (workbook_id, Path(filename).stem, filename, created_at),
            )
            for sheet_name, rows in sheets_data:
                column_count = max((len(row) for row in rows), default=0)
                db.execute(
                    "INSERT INTO sheets(id, workbook_id, name, rows_json, row_count, column_count) VALUES (?, ?, ?, ?, ?, ?)",
                    (str(uuid.uuid4()), workbook_id, sheet_name, json.dumps(rows, ensure_ascii=False),
                     len(rows), column_count),
                )
            db.commit()
    except sqlite3.Error as exc:
        raise HTTPException(500, "Workbook was parsed but could not be stored in the local database.") from exc
    return next(item for item in list_workbooks() if item["id"] == workbook_id)


@app.get("/api/workbooks/{workbook_id}/sheets")
def list_sheets(workbook_id: str) -> list[dict[str, Any]]:
    with closing(connect()) as db:
        sheets = db.execute(
            "SELECT id, name, row_count, column_count FROM sheets WHERE workbook_id = ? ORDER BY rowid",
            (workbook_id,),
        ).fetchall()
    if not sheets:
        with closing(connect()) as db:
            exists = db.execute("SELECT 1 FROM workbooks WHERE id = ?", (workbook_id,)).fetchone()
        if not exists:
            raise HTTPException(404, "Workbook not found.")
    return [dict(sheet) for sheet in sheets]


@app.get("/api/workbooks/{workbook_id}/sheets/{sheet_id}/preview")
def preview_sheet(workbook_id: str, sheet_id: str, header_row: int = 1) -> dict[str, Any]:
    with closing(connect()) as db:
        sheet = db.execute(
            "SELECT * FROM sheets WHERE id = ? AND workbook_id = ?", (sheet_id, workbook_id)
        ).fetchone()
    if not sheet:
        raise HTTPException(404, "Sheet not found in this workbook.")
    return sheet_preview(sheet, header_row)


@app.post("/api/layers")
def create_layer(request: LayerCreate) -> dict[str, Any]:
    with closing(connect()) as db:
        sheet = db.execute(
            "SELECT * FROM sheets WHERE id = ? AND workbook_id = ?",
            (request.sheet_id, request.workbook_id),
        ).fetchone()
    if not sheet:
        raise HTTPException(404, "The selected sheet was not found.")
    rows: list[list[Any]] = json.loads(sheet["rows_json"])
    if request.header_row > max(len(rows), 1):
        raise HTTPException(422, "Header row must be within the sheet's row range.")
    headers = unique_headers(rows[request.header_row - 1] if rows else [])
    required = [request.latitude_column, request.longitude_column]
    optional = [request.intensity_column, request.category_column, request.date_column]
    if any(column not in headers for column in required + [c for c in optional if c]):
        raise HTTPException(422, "One or more selected columns are not present in the chosen header row.")
    indexes = {name: index for index, name in enumerate(headers)}
    points = []
    skipped = 0
    for row_number, row in enumerate(rows[request.header_row:], start=request.header_row + 1):
        lat = as_number(row[indexes[request.latitude_column]] if indexes[request.latitude_column] < len(row) else None)
        lng = as_number(row[indexes[request.longitude_column]] if indexes[request.longitude_column] < len(row) else None)
        if lat is None or lng is None or not -90 <= lat <= 90 or not -180 <= lng <= 180:
            skipped += 1
            continue
        def cell(column: str | None) -> Any:
            index = indexes.get(column) if column else None
            return row[index] if index is not None and index < len(row) else None

        weight = as_number(cell(request.intensity_column)) if request.intensity_column else 1
        points.append({
            "lat": lat, "lng": lng, "weight": max(0.1, min(weight if weight is not None else 1, 1000)),
            "category": str(cell(request.category_column) or "Uncategorised"),
            "date": str(cell(request.date_column) or ""),
            "row": row_number,
        })
    if not points:
        raise HTTPException(422, "No valid latitude/longitude rows found. Check the selected columns and header row.")
    config = request.model_dump(exclude={"name"})
    created_at = datetime.now().astimezone().isoformat()
    layer_id = str(uuid.uuid4())
    with closing(connect()) as db:
        next_order = db.execute("SELECT COALESCE(MAX(sort_order), -1) + 1 FROM layers").fetchone()[0]
        db.execute(
            """INSERT INTO layers(id, name, workbook_id, sheet_name, header_row, config_json, points_json, visible, sort_order, style_json, created_at)
               VALUES (?, ?, ?, ?, ?, ?, ?, 1, ?, ?, ?)""",
            (layer_id, request.name.strip(), request.workbook_id, sheet["name"], request.header_row,
             json.dumps(config, ensure_ascii=False), json.dumps(points, ensure_ascii=False), next_order,
             json.dumps(DEFAULT_LAYER_STYLE), created_at),
        )
        db.commit()
        layer = db.execute("SELECT * FROM layers WHERE id = ?", (layer_id,)).fetchone()
    result = serialize_layer(layer)
    result["skipped_rows"] = skipped
    return result


@app.get("/api/layers")
def list_layers() -> list[dict[str, Any]]:
    with closing(connect()) as db:
        layers = db.execute("SELECT * FROM layers ORDER BY sort_order, rowid").fetchall()
    return [serialize_layer(layer) for layer in layers]


@app.patch("/api/layers/{layer_id}/visibility")
def set_layer_visibility(layer_id: str, request: LayerVisibility) -> dict[str, Any]:
    with closing(connect()) as db:
        cursor = db.execute("UPDATE layers SET visible = ? WHERE id = ?", (int(request.visible), layer_id))
        if not cursor.rowcount:
            raise HTTPException(404, "Layer not found.")
        db.commit()
        layer = db.execute("SELECT * FROM layers WHERE id = ?", (layer_id,)).fetchone()
    return serialize_layer(layer)


@app.patch("/api/layers/{layer_id}/style")
def set_layer_style(layer_id: str, request: LayerStyle) -> dict[str, Any]:
    with closing(connect()) as db:
        cursor = db.execute(
            "UPDATE layers SET style_json = ? WHERE id = ?",
            (request.model_dump_json(), layer_id),
        )
        if not cursor.rowcount:
            raise HTTPException(404, "Layer not found.")
        db.commit()
        layer = db.execute("SELECT * FROM layers WHERE id = ?", (layer_id,)).fetchone()
    return serialize_layer(layer)


@app.put("/api/layers/order")
def reorder_layers(request: LayerReorder) -> list[dict[str, Any]]:
    with closing(connect()) as db:
        current = {row["id"] for row in db.execute("SELECT id FROM layers")}
        if len(request.layer_ids) != len(current) or set(request.layer_ids) != current:
            raise HTTPException(422, "Order must include every existing layer exactly once.")
        db.execute("BEGIN")
        for position, layer_id in enumerate(request.layer_ids):
            db.execute("UPDATE layers SET sort_order = ? WHERE id = ?", (position, layer_id))
        db.commit()
    return list_layers()


@app.post("/api/layers/fuse")
def fuse_layers(request: FuseRequest) -> dict[str, Any]:
    if len(set(request.layer_ids)) != len(request.layer_ids):
        raise HTTPException(422, "Select each layer only once.")
    placeholders = ",".join("?" for _ in request.layer_ids)
    with closing(connect()) as db:
        selected = db.execute(
            f"SELECT * FROM layers WHERE id IN ({placeholders})", request.layer_ids
        ).fetchall()
        if len(selected) != len(request.layer_ids):
            raise HTTPException(404, "One or more selected layers no longer exist.")
        by_id = {row["id"]: row for row in selected}
        ordered = [by_id[layer_id] for layer_id in request.layer_ids]
        points = []
        for layer in ordered:
            for point in json.loads(layer["points_json"]):
                points.append({**point, "source": layer["name"]})
        created_at = datetime.now().astimezone().isoformat()
        layer_id = str(uuid.uuid4())
        next_order = db.execute("SELECT COALESCE(MAX(sort_order), -1) + 1 FROM layers").fetchone()[0]
        db.execute(
            """INSERT INTO layers(id, name, workbook_id, sheet_name, header_row, config_json, points_json, visible, sort_order, style_json, created_at)
               VALUES (?, ?, NULL, ?, 1, ?, ?, 1, ?, ?, ?)""",
            (layer_id, request.name.strip(), "Fused", json.dumps({"fused_from": request.layer_ids}),
             json.dumps(points, ensure_ascii=False), next_order, json.dumps(DEFAULT_LAYER_STYLE), created_at),
        )
        db.commit()
        result = db.execute("SELECT * FROM layers WHERE id = ?", (layer_id,)).fetchone()
    return serialize_layer(result)


@app.delete("/api/layers/{layer_id}", status_code=204)
def delete_layer(layer_id: str) -> None:
    with closing(connect()) as db:
        cursor = db.execute("DELETE FROM layers WHERE id = ?", (layer_id,))
        if not cursor.rowcount:
            raise HTTPException(404, "Layer not found.")
        db.commit()


@app.delete("/api/workbooks/{workbook_id}", status_code=204)
def delete_workbook(workbook_id: str) -> None:
    with closing(connect()) as db:
        cursor = db.execute("DELETE FROM workbooks WHERE id = ?", (workbook_id,))
        if not cursor.rowcount:
            raise HTTPException(404, "Workbook not found.")
        db.commit()


@app.get("/")
def index() -> FileResponse:
    return FileResponse(STATIC_DIR / "index.html")


app.mount("/static", StaticFiles(directory=STATIC_DIR), name="static")
