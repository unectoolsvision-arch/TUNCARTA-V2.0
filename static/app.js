const I18N = {
  en: {
    workspace: "WORKSPACE", importData: "Import data", dropFiles: "Drop files here", orBrowse: "or browse your device",
    uploadAnother: "Upload another",
    fileTypes: "XLSX · XLSM · CSV · up to 50 MB", dataSources: "Data sources", noWorkbooks: "Your imported workbooks will appear here.",
    prepareSheet: "Prepare a sheet", activeWorkbook: "Active workbook", selectWorkbook: "Select a workbook",
    worksheet: "Worksheet", selectSheet: "Select a sheet", titleRow: "Column title row", latitude: "Latitude",
    longitude: "Longitude", weightOptional: "Intensity / weight", categoryOptional: "Category", dateOptional: "Date / time",
    chooseColumn: "Choose a column", equalWeight: "Use equal weight", noCategory: "No category", noDate: "No date",
    sheetPreview: "Sheet preview", layerName: "Layer name", layerNamePlaceholder: "e.g. Incidents — Tunis",
    addToMap: "Add layer to map", overview: "SPATIAL OPERATIONS / OVERVIEW", dashboard: "Analysis dashboard",
    localSession: "Local session", mappedRecords: "MAPPED RECORDS", visibleLayers: "Across visible layers",
    activeLayers: "ACTIVE LAYERS", onMap: "Currently on map", highestIntensity: "HIGHEST INTENSITY",
    singlePoint: "Single mapped record", dataCoverage: "DATA COVERAGE", dateRange: "Date range in selection",
    geospatialView: "GEOSPATIAL VIEW", incidentHeatmap: "Incident heat map",
    sharedViewport: "Shared viewport · synced zoom · OpenStreetMap", opacity: "Global opacity", fuseLayers: "Fuse selected layers",
    mapOffline: "Map library unavailable", mapOnlineHint: "Connect to the internet to load the OpenStreetMap view.",
    mapEmptyTitle: "Your map is ready", mapEmptyText: "Import a workbook, map its coordinate columns, and add your first layer.",
    intensityLegend: "INCIDENT INTENSITY", lower: "LOWER", higher: "HIGHER", mapContents: "MAP CONTENTS",
    mapLayers: "Map layers", clearAll: "Clear all", noLayers: "Add a data layer to start exploring.",
    fusionHint: "Select two or more layers to combine their records into one map layer.",
    distribution: "DISTRIBUTION", categoryBreakdown: "Category breakdown", byRecords: "BY RECORDS",
    chartEmpty: "Add mapped data to see the breakdown.", temporalPattern: "TEMPORAL PATTERN",
    activityOverTime: "Activity over time", byMonth: "BY MONTH", timelineEmpty: "Map a date column to explore activity over time.",
    footerLocal: "TuniHeat · Local-first spatial analysis", osmAttribution: "Map tiles © OpenStreetMap contributors",
    localStorage: "Data stored on this device", local: "LOCAL", delete: "Delete", showLayer: "Show layer",
    hideLayer: "Hide layer", moveUp: "Move layer up", moveDown: "Move layer down", removeLayer: "Remove layer",
    layerSettings: "Layer styling", layerOpacity: "Heat-map opacity", palette: "Colour ramp",
    red: "Red", blue: "Blue", green: "Green", black: "Black", radius: "Heat radius", blur: "Blur",
    percent: "{value}%", pixels: "{value} px",
    records: "records", sheets: "sheets", uploadSuccess: "Imported {name}", uploading: "Importing {name}…",
    uploadFailed: "Could not import {name}", chooseWorkbook: "Choose a workbook and sheet first.",
    chooseCoordinates: "Choose latitude and longitude columns.", addingLayer: "Building map layer…",
    layerAdded: "Added {name} · {count} points mapped", skipped: "{count} rows without valid coordinates were skipped.",
    noValidPoints: "No valid latitude/longitude rows found. Check the selected columns and title row.",
    headerInvalid: "Enter a valid title row number.", previewFailed: "Could not load this sheet preview.",
    previewLoading: "Loading sheet preview…", fuseNeedTwo: "Select at least two layers to fuse.",
    fused: "Fused {count} layers into {name}", fuseName: "Fused layer", allCleared: "All map layers removed.",
    layerRemoved: "Layer removed.", workbookRemoved: "Workbook removed.", backendOffline: "Local API is not responding.",
    uploadTooLarge: "File exceeds the 50 MB upload limit.", unknownError: "Something went wrong.",
    searchRows: "rows", tableRow: "Row", noDates: "No dated records", noRecords: "No records",
    rowsLabel: "rows", mapped: "mapped", workbook: "Workbook", source: "Source",
    chartMore: "Other", invalidHeader: "Header row must be within the sheet's row range.",
    serverHint: "Start the local server with the README instructions."
  },
  fr: {
    workspace: "ESPACE DE TRAVAIL", importData: "Importer des données", dropFiles: "Déposez les fichiers ici",
    uploadAnother: "Importer un autre fichier",
    orBrowse: "ou parcourez votre appareil", fileTypes: "XLSX · XLSM · CSV · jusqu'à 50 Mo",
    dataSources: "Sources de données", noWorkbooks: "Vos classeurs importés apparaîtront ici.",
    prepareSheet: "Préparer une feuille", activeWorkbook: "Classeur actif", selectWorkbook: "Choisir un classeur",
    worksheet: "Feuille", selectSheet: "Choisir une feuille", titleRow: "Ligne des titres", latitude: "Latitude",
    longitude: "Longitude", weightOptional: "Intensité / poids", categoryOptional: "Catégorie", dateOptional: "Date / heure",
    chooseColumn: "Choisir une colonne", equalWeight: "Poids uniforme", noCategory: "Sans catégorie", noDate: "Sans date",
    sheetPreview: "Aperçu de la feuille", layerName: "Nom du calque", layerNamePlaceholder: "ex. Incidents — Tunis",
    addToMap: "Ajouter au plan", overview: "OPÉRATIONS SPATIALES / APERÇU", dashboard: "Tableau d'analyse",
    localSession: "Session locale", mappedRecords: "ENREGISTREMENTS CARTOGRAPHIÉS", visibleLayers: "Sur les calques visibles",
    activeLayers: "CALQUES ACTIFS", onMap: "Actuellement sur la carte", highestIntensity: "INTENSITÉ MAXIMALE",
    singlePoint: "Enregistrement cartographié", dataCoverage: "COUVERTURE DES DONNÉES", dateRange: "Période sélectionnée",
    geospatialView: "VUE GÉOSPATIALE", incidentHeatmap: "Carte thermique des incidents",
    sharedViewport: "Vue partagée · zoom synchronisé · OpenStreetMap", opacity: "Opacité globale", fuseLayers: "Fusionner les calques",
    mapOffline: "Bibliothèque cartographique indisponible", mapOnlineHint: "Connectez-vous pour charger la carte OpenStreetMap.",
    mapEmptyTitle: "Votre carte est prête", mapEmptyText: "Importez un classeur, associez ses coordonnées, puis ajoutez un calque.",
    intensityLegend: "INTENSITÉ DES INCIDENTS", lower: "FAIBLE", higher: "ÉLEVÉE", mapContents: "CONTENU DE LA CARTE",
    mapLayers: "Calques cartographiques", clearAll: "Tout effacer", noLayers: "Ajoutez un calque pour commencer.",
    fusionHint: "Sélectionnez plusieurs calques pour fusionner leurs enregistrements.",
    distribution: "RÉPARTITION", categoryBreakdown: "Répartition par catégorie", byRecords: "PAR NOMBRE",
    chartEmpty: "Ajoutez des données pour voir la répartition.", temporalPattern: "ÉVOLUTION TEMPORELLE",
    activityOverTime: "Activité dans le temps", byMonth: "PAR MOIS",
    timelineEmpty: "Associez une colonne de date pour explorer l'activité.",
    footerLocal: "TuniHeat · Analyse spatiale locale", osmAttribution: "Tuiles © contributeurs OpenStreetMap",
    localStorage: "Données stockées sur cet appareil", local: "LOCAL", delete: "Supprimer",
    showLayer: "Afficher le calque", hideLayer: "Masquer le calque", moveUp: "Monter le calque",
    moveDown: "Descendre le calque", removeLayer: "Supprimer le calque", records: "enregistrements",
    layerSettings: "Style du calque", layerOpacity: "Opacité thermique", palette: "Dégradé de couleur",
    red: "Rouge", blue: "Bleu", green: "Vert", black: "Noir", radius: "Rayon thermique", blur: "Flou",
    percent: "{value} %", pixels: "{value} px",
    sheets: "feuilles", uploadSuccess: "{name} importé", uploading: "Import de {name}…",
    uploadFailed: "Impossible d'importer {name}", chooseWorkbook: "Choisissez d'abord un classeur et une feuille.",
    chooseCoordinates: "Choisissez les colonnes de latitude et longitude.", addingLayer: "Création du calque…",
    layerAdded: "{name} ajouté · {count} points cartographiés", skipped: "{count} lignes sans coordonnées valides ignorées.",
    noValidPoints: "Aucune coordonnée valide. Vérifiez les colonnes et la ligne des titres.",
    headerInvalid: "Saisissez un numéro de ligne de titres valide.", previewFailed: "Aperçu de la feuille indisponible.",
    previewLoading: "Chargement de l'aperçu…", fuseNeedTwo: "Sélectionnez au moins deux calques à fusionner.",
    fused: "{count} calques fusionnés dans {name}", fuseName: "Calque fusionné",
    allCleared: "Tous les calques ont été supprimés.", layerRemoved: "Calque supprimé.",
    workbookRemoved: "Classeur supprimé.", backendOffline: "L'API locale ne répond pas.",
    uploadTooLarge: "Fichier supérieur à la limite de 50 Mo.", unknownError: "Une erreur est survenue.",
    searchRows: "lignes", tableRow: "Ligne", noDates: "Aucun enregistrement daté", noRecords: "Aucun enregistrement",
    rowsLabel: "lignes", mapped: "cartographiés", workbook: "Classeur", source: "Source",
    chartMore: "Autres", invalidHeader: "La ligne de titres doit exister dans la feuille.",
    serverHint: "Démarrez le serveur local en suivant le README."
  },
  ar: {
    workspace: "مساحة العمل", importData: "استيراد البيانات", dropFiles: "أفلت الملفات هنا",
    uploadAnother: "استيراد ملف آخر",
    orBrowse: "أو تصفح جهازك", fileTypes: "XLSX · XLSM · CSV · حتى 50 ميغابايت",
    dataSources: "مصادر البيانات", noWorkbooks: "ستظهر ملفات العمل المستوردة هنا.",
    prepareSheet: "إعداد ورقة", activeWorkbook: "ملف العمل النشط", selectWorkbook: "اختر ملف عمل",
    worksheet: "ورقة العمل", selectSheet: "اختر ورقة", titleRow: "صف عناوين الأعمدة", latitude: "خط العرض",
    longitude: "خط الطول", weightOptional: "الشدة / الوزن", categoryOptional: "الفئة", dateOptional: "التاريخ / الوقت",
    chooseColumn: "اختر عموداً", equalWeight: "وزن متساوٍ", noCategory: "بدون فئة", noDate: "بدون تاريخ",
    sheetPreview: "معاينة الورقة", layerName: "اسم الطبقة", layerNamePlaceholder: "مثال: الحوادث — تونس",
    addToMap: "إضافة طبقة إلى الخريطة", overview: "العمليات المكانية / نظرة عامة", dashboard: "لوحة التحليل",
    localSession: "جلسة محلية", mappedRecords: "السجلات المعروضة", visibleLayers: "في الطبقات الظاهرة",
    activeLayers: "الطبقات النشطة", onMap: "المعروضة على الخريطة", highestIntensity: "أعلى شدة",
    singlePoint: "سجل واحد على الخريطة", dataCoverage: "تغطية البيانات", dateRange: "النطاق الزمني المحدد",
    geospatialView: "عرض جغرافي مكاني", incidentHeatmap: "خريطة حرارية للحوادث",
    sharedViewport: "عرض موحد · تكبير متزامن · OpenStreetMap", opacity: "الشفافية العامة", fuseLayers: "دمج الطبقات المحددة",
    mapOffline: "مكتبة الخرائط غير متاحة", mapOnlineHint: "اتصل بالإنترنت لتحميل خريطة OpenStreetMap.",
    mapEmptyTitle: "الخريطة جاهزة", mapEmptyText: "استورد ملفاً واربط أعمدة الإحداثيات ثم أضف طبقة.",
    intensityLegend: "شدة الحوادث", lower: "أقل", higher: "أعلى", mapContents: "محتويات الخريطة",
    mapLayers: "طبقات الخريطة", clearAll: "مسح الكل", noLayers: "أضف طبقة بيانات لبدء التحليل.",
    fusionHint: "حدد طبقتين أو أكثر لدمج سجلاتها في طبقة واحدة.",
    distribution: "التوزيع", categoryBreakdown: "التوزيع حسب الفئة", byRecords: "حسب السجلات",
    chartEmpty: "أضف بيانات لرؤية التوزيع.", temporalPattern: "النمط الزمني",
    activityOverTime: "النشاط بمرور الوقت", byMonth: "حسب الشهر",
    timelineEmpty: "اربط عمود التاريخ لاستكشاف النشاط الزمني.",
    footerLocal: "TuniHeat · تحليل مكاني محلي", osmAttribution: "الخرائط © مساهمو OpenStreetMap",
    localStorage: "البيانات مخزنة على هذا الجهاز", local: "محلي", delete: "حذف",
    showLayer: "إظهار الطبقة", hideLayer: "إخفاء الطبقة", moveUp: "تحريك الطبقة للأعلى",
    moveDown: "تحريك الطبقة للأسفل", removeLayer: "إزالة الطبقة", records: "سجل", sheets: "ورقة",
    layerSettings: "تنسيق الطبقة", layerOpacity: "شفافية الخريطة الحرارية", palette: "تدرج الألوان",
    red: "أحمر", blue: "أزرق", green: "أخضر", black: "أسود", radius: "نصف قطر الحرارة", blur: "التمويه",
    percent: "{value}٪", pixels: "{value} بكسل",
    uploadSuccess: "تم استيراد {name}", uploading: "جارٍ استيراد {name}…",
    uploadFailed: "تعذر استيراد {name}", chooseWorkbook: "اختر ملف عمل وورقة أولاً.",
    chooseCoordinates: "اختر عمودي خط العرض والطول.", addingLayer: "جارٍ إنشاء الطبقة…",
    layerAdded: "تمت إضافة {name} · عرض {count} نقطة", skipped: "تم تجاهل {count} صف بلا إحداثيات صالحة.",
    noValidPoints: "لم يتم العثور على إحداثيات صالحة. تحقق من الأعمدة وصف العناوين.",
    headerInvalid: "أدخل رقم صف عناوين صالحاً.", previewFailed: "تعذرت معاينة الورقة.",
    previewLoading: "جارٍ تحميل معاينة الورقة…", fuseNeedTwo: "حدد طبقتين على الأقل للدمج.",
    fused: "تم دمج {count} طبقة في {name}", fuseName: "طبقة مدمجة",
    allCleared: "تمت إزالة جميع الطبقات.", layerRemoved: "تمت إزالة الطبقة.",
    workbookRemoved: "تمت إزالة ملف العمل.", backendOffline: "واجهة API المحلية لا تستجيب.",
    uploadTooLarge: "حجم الملف يتجاوز الحد الأقصى 50 ميغابايت.", unknownError: "حدث خطأ.",
    searchRows: "صف", tableRow: "صف", noDates: "لا توجد سجلات مؤرخة", noRecords: "لا توجد سجلات",
    rowsLabel: "صف", mapped: "معروض", workbook: "ملف العمل", source: "المصدر",
    chartMore: "أخرى", invalidHeader: "يجب أن يكون صف العناوين ضمن نطاق الورقة.",
    serverHint: "شغّل الخادم المحلي وفق تعليمات README."
  }
};

const PALETTES = {
  red: { low: "#ffd1c9", mid: "#ff795e", high: "#d82438" },
  blue: { low: "#c5e5ff", mid: "#4ba3ff", high: "#1554c0" },
  green: { low: "#c9f3d9", mid: "#45c878", high: "#087a47" },
  black: { low: "#aeb9c4", mid: "#626e79", high: "#14191e" }
};
const DEFAULT_LAYER_STYLE = { opacity: 75, palette: "red", radius: 24, blur: 20 };
const PALETTE_NAMES = ["red", "blue", "green", "black"];
const state = {
  lang: "en", workbooks: [], layers: [], map: null, mapObjects: new Map(),
  mergeSelection: new Set(), styleOpen: new Set(), styleTimers: new Map(),
  opacity: 1, toastTimer: null, apiReady: false
};
const $ = (selector) => document.querySelector(selector);
const t = (key, vars = {}) => {
  let value = (I18N[state.lang] && I18N[state.lang][key]) || I18N.en[key] || key;
  for (const [name, replacement] of Object.entries(vars)) value = value.replaceAll(`{${name}}`, String(replacement));
  return value;
};

async function api(url, options = {}) {
  const response = await fetch(url, options);
  if (!response.ok) {
    let message = `${response.status} ${response.statusText}`;
    try {
      const body = await response.json();
      message = typeof body.detail === "string" ? body.detail : message;
    } catch { /* The response may not contain JSON. */ }
    throw new Error(message);
  }
  if (response.status === 204) return null;
  return response.json();
}

function showToast(message, isError = false) {
  const toast = $("#toast");
  toast.textContent = message;
  toast.classList.toggle("error", isError);
  toast.classList.add("show");
  clearTimeout(state.toastTimer);
  state.toastTimer = setTimeout(() => toast.classList.remove("show"), 3600);
}

function setStatus(id, message, isError = false) {
  const node = document.getElementById(id);
  node.textContent = message;
  node.classList.toggle("error", isError);
}

function applyTranslations() {
  document.documentElement.lang = state.lang;
  document.documentElement.dir = state.lang === "ar" ? "rtl" : "ltr";
  document.querySelectorAll("[data-i18n]").forEach((node) => {
    const key = node.dataset.i18n;
    node.textContent = t(key);
  });
  $("#layer-name").placeholder = t("layerNamePlaceholder");
  $("#workbook-select").options[0].textContent = t("selectWorkbook");
  $("#sheet-select").options[0].textContent = t("selectSheet");
  renderWorkbooks();
  renderLayers();
  renderCharts();
}

function initMap() {
  if (!window.L) {
    $("#map-fallback").classList.remove("hidden");
    $("#map").classList.add("hidden");
    return;
  }
  state.map = L.map("map", { zoomControl: true, preferCanvas: true }).setView([34.2, 9.5], 6);
  L.tileLayer("https://tile.openstreetmap.org/{z}/{x}/{y}.png", {
    maxZoom: 19, attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
  }).addTo(state.map);
  state.map.on("zoomend", () => { $("#zoom-indicator").textContent = `Z ${state.map.getZoom()}`; });
  setTimeout(() => state.map.invalidateSize(), 100);
}

function safeText(value) {
  return String(value ?? "").replace(/[&<>"']/g, (char) => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
  })[char]);
}

function renderWorkbooks() {
  const list = $("#workbook-list");
  const select = $("#workbook-select");
  const selected = select.value;
  $("#workbook-count").textContent = String(state.workbooks.length);
  if (!state.workbooks.length) {
    list.className = "workbook-list empty-note";
    list.textContent = t("noWorkbooks");
  } else {
    list.className = "workbook-list";
    list.innerHTML = state.workbooks.map((book) => `
      <div class="workbook-item ${book.id === selected ? "selected" : ""}" data-workbook="${safeText(book.id)}">
        <span class="file-icon">${safeText(book.filename.split(".").pop().toUpperCase())}</span>
        <span class="workbook-name" title="${safeText(book.filename)}">${safeText(book.name)}
          <span class="workbook-meta">${book.sheets.length} ${t("sheets")} · ${book.sheets.reduce((sum, sheet) => sum + sheet.row_count, 0).toLocaleString()} ${t("rowsLabel")}</span>
        </span>
        <button class="remove-workbook" type="button" data-remove-workbook="${safeText(book.id)}" title="${t("delete")}">×</button>
      </div>`).join("");
    list.querySelectorAll(".workbook-item").forEach((item) => {
      item.addEventListener("click", (event) => {
        if (event.target.closest("[data-remove-workbook]")) return;
        $("#workbook-select").value = item.dataset.workbook;
        selectWorkbook(item.dataset.workbook);
        renderWorkbooks();
      });
    });
    list.querySelectorAll("[data-remove-workbook]").forEach((button) => {
      button.addEventListener("click", async (event) => {
        event.stopPropagation();
        try {
          await api(`/api/workbooks/${button.dataset.removeWorkbook}`, { method: "DELETE" });
          await refreshWorkbooks();
          if (selected === button.dataset.removeWorkbook) clearSheetForm();
          showToast(t("workbookRemoved"));
        } catch (error) { showToast(error.message, true); }
      });
    });
  }
  select.innerHTML = `<option value="">${safeText(t("selectWorkbook"))}</option>` +
    state.workbooks.map((book) => `<option value="${safeText(book.id)}">${safeText(book.name)}</option>`).join("");
  select.value = state.workbooks.some((book) => book.id === selected) ? selected : "";
}

async function refreshWorkbooks() {
  state.workbooks = await api("/api/workbooks");
  renderWorkbooks();
}

async function uploadFiles(files) {
  for (const file of files) {
    setStatus("upload-status", t("uploading", { name: file.name }));
    try {
      const formData = new FormData();
      formData.append("file", file);
      const workbook = await api("/api/workbooks", { method: "POST", body: formData });
      await refreshWorkbooks();
      $("#workbook-select").value = workbook.id;
      await selectWorkbook(workbook.id);
      setStatus("upload-status", "");
      showToast(t("uploadSuccess", { name: workbook.filename }));
    } catch (error) {
      setStatus("upload-status", `${t("uploadFailed", { name: file.name })}: ${error.message}`, true);
    }
  }
  $("#file-input").value = "";
}

function clearSheetForm() {
  $("#sheet-select").innerHTML = `<option value="">${safeText(t("selectSheet"))}</option>`;
  $("#sheet-select").disabled = true;
  ["latitude-select", "longitude-select", "intensity-select", "category-select", "date-select"].forEach((id) => {
    const select = document.getElementById(id);
    select.innerHTML = `<option value="">${safeText(id === "intensity-select" ? t("equalWeight") : id === "category-select" ? t("noCategory") : id === "date-select" ? t("noDate") : t("chooseColumn"))}</option>`;
    select.disabled = true;
  });
  $("#preview-wrap").classList.add("hidden");
  $("#add-layer-button").disabled = true;
}

async function selectWorkbook(workbookId) {
  const book = state.workbooks.find((item) => item.id === workbookId);
  clearSheetForm();
  $("#header-row").value = "1";
  if (!book) return;
  $("#sheet-select").innerHTML = `<option value="">${safeText(t("selectSheet"))}</option>` +
    book.sheets.map((sheet) => `<option value="${safeText(sheet.id)}">${safeText(sheet.name)}</option>`).join("");
  $("#sheet-select").disabled = false;
  if (book.sheets.length) {
    $("#sheet-select").value = book.sheets[0].id;
    await loadPreview();
  }
}

function guessColumn(columns, regexes) {
  return columns.find((column) => regexes.some((regex) => regex.test(column))) || "";
}

function fillColumnSelect(id, columns, emptyLabel, selectedValue = "") {
  const select = document.getElementById(id);
  select.innerHTML = `<option value="">${safeText(emptyLabel)}</option>` +
    columns.map((column) => `<option value="${safeText(column)}">${safeText(column)}</option>`).join("");
  select.disabled = !columns.length;
  if (selectedValue && columns.includes(selectedValue)) select.value = selectedValue;
}

async function loadPreview() {
  const workbookId = $("#workbook-select").value;
  const sheetId = $("#sheet-select").value;
  const headerRow = Number($("#header-row").value);
  if (!workbookId || !sheetId) return;
  if (!Number.isInteger(headerRow) || headerRow < 1) {
    setStatus("transform-status", t("headerInvalid"), true);
    return;
  }
  setStatus("transform-status", t("previewLoading"));
  try {
    const result = await api(`/api/workbooks/${workbookId}/sheets/${sheetId}/preview?header_row=${headerRow}`);
    const columns = result.columns;
    fillColumnSelect("latitude-select", columns, t("chooseColumn"),
      guessColumn(columns, [/^lat(itude)?$/i, /latitude/i, /عرض/i]));
    fillColumnSelect("longitude-select", columns, t("chooseColumn"),
      guessColumn(columns, [/^(lon|lng|long|longitude)$/i, /longitude/i, /طول/i]));
    fillColumnSelect("intensity-select", columns, t("equalWeight"),
      guessColumn(columns, [/intensity|weight|count|total|value|عدد|كمية/i]));
    fillColumnSelect("category-select", columns, t("noCategory"),
      guessColumn(columns, [/category|type|class|kind|incident|نوع|فئة/i]));
    fillColumnSelect("date-select", columns, t("noDate"),
      guessColumn(columns, [/date|time|month|year|تاريخ|وقت/i]));
    const head = `<thead><tr>${columns.map((column) => `<th>${safeText(column)}</th>`).join("")}</tr></thead>`;
    const body = `<tbody>${result.preview.map((row) => `<tr>${columns.map((column) => `<td title="${safeText(row[column])}">${safeText(row[column])}</td>`).join("")}</tr>`).join("")}</tbody>`;
    $("#preview-table").innerHTML = head + body;
    $("#preview-size").textContent = `${result.row_count.toLocaleString()} ${t("rowsLabel")}`;
    $("#preview-wrap").classList.remove("hidden");
    const book = state.workbooks.find((item) => item.id === workbookId);
    const sheet = book?.sheets.find((item) => item.id === sheetId);
    if (!$("#layer-name").value || $("#layer-name").dataset.autofill === "true") {
      $("#layer-name").value = [book?.name, sheet?.name].filter(Boolean).join(" — ");
      $("#layer-name").dataset.autofill = "true";
    }
    $("#add-layer-button").disabled = false;
    setStatus("transform-status", "");
  } catch (error) {
    setStatus("transform-status", `${t("previewFailed")} ${error.message}`, true);
    $("#preview-wrap").classList.add("hidden");
    $("#add-layer-button").disabled = true;
  }
}

async function addLayer() {
  const workbookId = $("#workbook-select").value;
  const sheetId = $("#sheet-select").value;
  const latitudeColumn = $("#latitude-select").value;
  const longitudeColumn = $("#longitude-select").value;
  if (!workbookId || !sheetId) { setStatus("transform-status", t("chooseWorkbook"), true); return; }
  if (!latitudeColumn || !longitudeColumn) { setStatus("transform-status", t("chooseCoordinates"), true); return; }
  const payload = {
    name: $("#layer-name").value.trim() || "Untitled layer",
    workbook_id: workbookId, sheet_id: sheetId, header_row: Number($("#header-row").value),
    latitude_column: latitudeColumn, longitude_column: longitudeColumn,
    intensity_column: $("#intensity-select").value || null,
    category_column: $("#category-select").value || null,
    date_column: $("#date-select").value || null
  };
  $("#add-layer-button").disabled = true;
  setStatus("transform-status", t("addingLayer"));
  try {
    const layer = await api("/api/layers", {
      method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(payload)
    });
    await refreshLayers();
    state.mergeSelection.add(layer.id);
    renderLayers();
    setStatus("transform-status", "");
    showToast(t("layerAdded", { name: layer.name, count: layer.points.length.toLocaleString() }));
    if (layer.skipped_rows) showToast(t("skipped", { count: layer.skipped_rows.toLocaleString() }));
  } catch (error) {
    setStatus("transform-status", error.message, true);
  } finally { $("#add-layer-button").disabled = false; }
}

async function refreshLayers() {
  state.layers = await api("/api/layers");
  const validIds = new Set(state.layers.map((layer) => layer.id));
  state.mergeSelection = new Set([...state.mergeSelection].filter((id) => validIds.has(id)));
  renderLayers();
}

function renderLayers() {
  const container = $("#layer-list");
  $("#layer-total").textContent = String(state.layers.length);
  const visible = state.layers.filter((layer) => layer.visible);
  $("#fuse-button").disabled = state.mergeSelection.size < 2;
  if (!state.layers.length) {
    container.className = "layer-list empty-note";
    container.textContent = t("noLayers");
  } else {
    container.className = "layer-list";
    container.innerHTML = state.layers.map((layer, index) => {
      const style = { ...DEFAULT_LAYER_STYLE, ...layer.style };
      const palette = PALETTES[style.palette] || PALETTES.red;
      const id = safeText(layer.id);
      return `
        <div class="layer-entry">
          <div class="layer-item">
            <input class="layer-check" type="checkbox" data-merge="${id}" ${state.mergeSelection.has(layer.id) ? "checked" : ""} aria-label="Select ${safeText(layer.name)} for fusion">
            <span class="layer-color" style="background:${palette.high}"></span>
            <span class="layer-meta"><span class="layer-title" title="${safeText(layer.name)}">${safeText(layer.name)}</span><span class="layer-subtitle">${layer.points.length.toLocaleString()} ${t("records")} · ${safeText(layer.sheet_name)}</span></span>
            <span class="layer-controls">
              <button type="button" data-toggle="${id}" title="${layer.visible ? t("hideLayer") : t("showLayer")}">${layer.visible ? "◉" : "○"}</button>
              <button type="button" data-style-toggle="${id}" title="${t("layerSettings")}" aria-expanded="${state.styleOpen.has(layer.id)}">⚙</button>
              <button type="button" data-up="${index}" title="${t("moveUp")}" ${index === 0 ? "disabled" : ""}>↑</button>
              <button type="button" data-down="${index}" title="${t("moveDown")}" ${index === state.layers.length - 1 ? "disabled" : ""}>↓</button>
              <button type="button" data-delete="${id}" title="${t("removeLayer")}">×</button>
            </span>
          </div>
          <div class="layer-style-panel ${state.styleOpen.has(layer.id) ? "" : "hidden"}" data-style-panel-for="${id}">
            <label class="layer-style-label">${t("layerOpacity")}<span class="style-range"><input type="range" min="0" max="100" step="5" value="${style.opacity}" data-layer-style="${id}" data-property="opacity"><output data-style-value="opacity">${t("percent", { value: style.opacity })}</output></span></label>
            <label class="layer-style-label">${t("palette")}<select class="layer-style-select" data-layer-style="${id}" data-property="palette">${PALETTE_NAMES.map((name) => `<option value="${name}" ${style.palette === name ? "selected" : ""}>${t(name)}</option>`).join("")}</select></label>
            <label class="layer-style-label">${t("radius")}<span class="style-range"><input type="range" min="8" max="60" step="2" value="${style.radius}" data-layer-style="${id}" data-property="radius"><output data-style-value="radius">${t("pixels", { value: style.radius })}</output></span></label>
            <label class="layer-style-label">${t("blur")}<span class="style-range"><input type="range" min="5" max="40" step="1" value="${style.blur}" data-layer-style="${id}" data-property="blur"><output data-style-value="blur">${t("pixels", { value: style.blur })}</output></span></label>
          </div>
        </div>`;
    }).join("");
    container.querySelectorAll("[data-merge]").forEach((input) => input.addEventListener("change", () => {
      if (input.checked) state.mergeSelection.add(input.dataset.merge);
      else state.mergeSelection.delete(input.dataset.merge);
      $("#fuse-button").disabled = state.mergeSelection.size < 2;
    }));
    container.querySelectorAll("[data-toggle]").forEach((button) => button.addEventListener("click", () => toggleLayer(button.dataset.toggle)));
    container.querySelectorAll("[data-style-toggle]").forEach((button) => button.addEventListener("click", () => {
      const layerId = button.dataset.styleToggle;
      if (state.styleOpen.has(layerId)) state.styleOpen.delete(layerId);
      else state.styleOpen.add(layerId);
      renderLayers();
    }));
    container.querySelectorAll("[data-layer-style]").forEach((input) => {
      const eventName = input.type === "range" ? "input" : "change";
      input.addEventListener(eventName, () => updateLayerStyle(input.dataset.layerStyle, input.dataset.property, input.value));
    });
    container.querySelectorAll("[data-delete]").forEach((button) => button.addEventListener("click", () => removeLayer(button.dataset.delete)));
    container.querySelectorAll("[data-up]").forEach((button) => button.addEventListener("click", () => moveLayer(Number(button.dataset.up), -1)));
    container.querySelectorAll("[data-down]").forEach((button) => button.addEventListener("click", () => moveLayer(Number(button.dataset.down), 1)));
  }
  $("#map-empty").classList.toggle("hidden", visible.length > 0);
  redrawMap();
  updateMetrics();
  renderCharts();
}

async function toggleLayer(layerId) {
  const layer = state.layers.find((item) => item.id === layerId);
  if (!layer) return;
  try {
    await api(`/api/layers/${layerId}/visibility`, {
      method: "PATCH", headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ visible: !layer.visible })
    });
    layer.visible = !layer.visible;
    renderLayers();
  } catch (error) { showToast(error.message, true); }
}

function updateLayerStyle(layerId, property, value) {
  const layer = state.layers.find((item) => item.id === layerId);
  if (!layer || !["opacity", "palette", "radius", "blur"].includes(property)) return;
  const numeric = property !== "palette";
  layer.style = { ...DEFAULT_LAYER_STYLE, ...layer.style, [property]: numeric ? Number(value) : value };
  const output = document.querySelector(`[data-style-panel-for="${CSS.escape(layerId)}"] [data-style-value="${property}"]`);
  if (output) {
    output.textContent = property === "opacity"
      ? t("percent", { value: layer.style.opacity })
      : t("pixels", { value: layer.style[property] });
  }
  const color = document.querySelector(`[data-merge="${CSS.escape(layerId)}"]`)?.parentElement?.querySelector(".layer-color");
  if (color) color.style.background = (PALETTES[layer.style.palette] || PALETTES.red).high;
  redrawMap();
  clearTimeout(state.styleTimers.get(layerId));
  state.styleTimers.set(layerId, setTimeout(() => persistLayerStyle(layerId), 250));
}

async function persistLayerStyle(layerId) {
  const layer = state.layers.find((item) => item.id === layerId);
  if (!layer) return;
  try {
    const updated = await api(`/api/layers/${layerId}/style`, {
      method: "PATCH", headers: { "Content-Type": "application/json" },
      body: JSON.stringify(layer.style)
    });
    layer.style = updated.style;
  } catch (error) {
    showToast(error.message, true);
  }
}

async function removeLayer(layerId) {
  try {
    await api(`/api/layers/${layerId}`, { method: "DELETE" });
    state.mergeSelection.delete(layerId);
    await refreshLayers();
    showToast(t("layerRemoved"));
  } catch (error) { showToast(error.message, true); }
}

async function moveLayer(index, delta) {
  const target = index + delta;
  if (target < 0 || target >= state.layers.length) return;
  const reordered = [...state.layers];
  [reordered[index], reordered[target]] = [reordered[target], reordered[index]];
  try {
    state.layers = await api("/api/layers/order", {
      method: "PUT", headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ layer_ids: reordered.map((layer) => layer.id) })
    });
    renderLayers();
  } catch (error) { showToast(error.message, true); }
}

async function fuseSelected() {
  const ids = state.layers.filter((layer) => state.mergeSelection.has(layer.id)).map((layer) => layer.id);
  if (ids.length < 2) { showToast(t("fuseNeedTwo"), true); return; }
  const name = window.prompt(t("fuseName"), t("fuseName"));
  if (name === null) return;
  try {
    const layer = await api("/api/layers/fuse", {
      method: "POST", headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ name: name.trim() || t("fuseName"), layer_ids: ids })
    });
    state.mergeSelection.clear();
    await refreshLayers();
    showToast(t("fused", { count: ids.length, name: layer.name }));
  } catch (error) { showToast(error.message, true); }
}

async function clearLayers() {
  if (!state.layers.length) return;
  try {
    for (const layer of [...state.layers]) await api(`/api/layers/${layer.id}`, { method: "DELETE" });
    state.mergeSelection.clear();
    await refreshLayers();
    showToast(t("allCleared"));
  } catch (error) { showToast(error.message, true); }
}

function redrawMap() {
  if (!state.map) return;
  state.mapObjects.forEach((object) => state.map.removeLayer(object));
  state.mapObjects.clear();
  const visible = state.layers.filter((layer) => layer.visible);
  visible.forEach((layer) => {
    const style = { ...DEFAULT_LAYER_STYLE, ...layer.style };
    const palette = PALETTES[style.palette] || PALETTES.red;
    const maxWeight = layer.points.reduce((maximum, point) => Math.max(maximum, Number(point.weight) || 1), 1);
    const heatPoints = layer.points.map((point) => [
      Number(point.lat), Number(point.lng),
      Math.max(0.16, Math.min(1, (Number(point.weight) || 1) / maxWeight))
    ]);
    let overlay;
    if (window.L.heatLayer) {
      overlay = L.heatLayer(heatPoints, {
        radius: style.radius, blur: style.blur, maxZoom: 15, max: 1, minOpacity: 0,
        maxOpacity: state.opacity * style.opacity / 100,
        gradient: { 0.2: palette.low, 0.55: palette.mid, 1: palette.high }
      });
    } else {
      overlay = L.layerGroup(layer.points.map((point) => L.circleMarker([point.lat, point.lng], {
        radius: Math.max(3, style.radius / 4) + Math.min(Number(point.weight) || 1, 10), color: palette.high,
        fillColor: palette.mid, fillOpacity: state.opacity * style.opacity / 100 * .55, weight: 1
      }).bindPopup(`<strong>${safeText(layer.name)}</strong><br>${safeText(point.category)} · ${safeText(point.date)}`)));
    }
    overlay.addTo(state.map);
    state.mapObjects.set(layer.id, overlay);
  });
}

function visiblePoints() {
  return state.layers.filter((layer) => layer.visible).flatMap((layer) => layer.points);
}

function updateMetrics() {
  const layers = state.layers.filter((layer) => layer.visible);
  const points = layers.flatMap((layer) => layer.points);
  $("#metric-records").textContent = points.length.toLocaleString();
  $("#metric-layers").textContent = String(layers.length);
  $("#metric-intensity").textContent = points.length
    ? points.reduce((maximum, point) => Math.max(maximum, Number(point.weight) || 1), 0).toLocaleString(undefined, { maximumFractionDigits: 1 })
    : "—";
  const dates = points.map((point) => parseDate(point.date)).filter(Boolean).sort((a, b) => a - b);
  $("#metric-coverage").textContent = dates.length
    ? `${dates[0].toLocaleDateString(undefined, { month: "short", year: "2-digit" })} – ${dates.at(-1).toLocaleDateString(undefined, { month: "short", year: "2-digit" })}`
    : "—";
}

function parseDate(value) {
  if (!value) return null;
  const date = new Date(value);
  return Number.isNaN(date.getTime()) ? null : date;
}

function canvasContext(canvas) {
  const rect = canvas.getBoundingClientRect();
  const ratio = window.devicePixelRatio || 1;
  canvas.width = Math.max(1, Math.floor(rect.width * ratio));
  canvas.height = Math.max(1, Math.floor(rect.height * ratio));
  const context = canvas.getContext("2d");
  context.scale(ratio, ratio);
  return { context, width: rect.width, height: rect.height };
}

function drawCategoryChart(points) {
  const canvas = $("#category-chart");
  const box = canvas.getBoundingClientRect();
  if (box.width < 1) return;
  const { context: ctx, width, height } = canvasContext(canvas);
  ctx.clearRect(0, 0, width, height);
  const counts = new Map();
  points.forEach((point) => counts.set(point.category || "Uncategorised", (counts.get(point.category || "Uncategorised") || 0) + 1));
  const entries = [...counts.entries()].sort((a, b) => b[1] - a[1]).slice(0, 6);
  const empty = $("#category-empty");
  empty.classList.toggle("hidden", entries.length > 0);
  const legend = $("#category-legend");
  if (!entries.length) { legend.innerHTML = ""; return; }
  const max = entries[0][1] || 1;
  const left = Math.min(94, width * .36);
  const right = 25;
  const rowHeight = Math.min(21, (height - 8) / entries.length);
  ctx.font = "9px Segoe UI, sans-serif";
  entries.forEach(([label, count], index) => {
    const y = 8 + index * rowHeight;
    ctx.fillStyle = "#94a5b1";
    ctx.textAlign = "right";
    ctx.textBaseline = "middle";
    const clipped = label.length > 14 ? `${label.slice(0, 13)}…` : label;
    ctx.fillText(clipped, left - 7, y + 5);
    ctx.fillStyle = "#243743";
    ctx.beginPath();
    ctx.roundRect(left, y, Math.max(0, width - left - right), 9, 4);
    ctx.fill();
    ctx.fillStyle = ["#51d4bd", "#68a7ff", "#c08bff", "#ffae67", "#ea6b89", "#7cbd7b"][index];
    ctx.beginPath();
    ctx.roundRect(left, y, Math.max(3, (width - left - right) * count / max), 9, 4);
    ctx.fill();
    ctx.fillStyle = "#a9b8c2";
    ctx.textAlign = "left";
    ctx.fillText(String(count), width - right + 6, y + 5);
  });
  legend.innerHTML = "";
}

function drawTimeline(points) {
  const canvas = $("#timeline-chart");
  const box = canvas.getBoundingClientRect();
  if (box.width < 1) return;
  const { context: ctx, width, height } = canvasContext(canvas);
  ctx.clearRect(0, 0, width, height);
  const buckets = new Map();
  points.forEach((point) => {
    const date = parseDate(point.date);
    if (!date) return;
    const key = `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, "0")}`;
    buckets.set(key, (buckets.get(key) || 0) + 1);
  });
  const entries = [...buckets.entries()].sort((a, b) => a[0].localeCompare(b[0])).slice(-12);
  $("#timeline-empty").classList.toggle("hidden", entries.length > 0);
  if (!entries.length) return;
  const max = entries.reduce((maximum, item) => Math.max(maximum, item[1]), 1);
  const pad = { left: 21, right: 9, top: 10, bottom: 23 };
  const plotWidth = width - pad.left - pad.right;
  const plotHeight = height - pad.top - pad.bottom;
  ctx.strokeStyle = "#2b3b46";
  ctx.lineWidth = 1;
  for (let i = 0; i < 3; i++) {
    const y = pad.top + plotHeight * i / 2;
    ctx.beginPath(); ctx.moveTo(pad.left, y); ctx.lineTo(width - pad.right, y); ctx.stroke();
  }
  const coords = entries.map((entry, index) => ({
    x: entries.length === 1 ? pad.left + plotWidth / 2 : pad.left + plotWidth * index / (entries.length - 1),
    y: pad.top + plotHeight - plotHeight * entry[1] / max,
    label: entry[0]
  }));
  const gradient = ctx.createLinearGradient(0, pad.top, 0, height - pad.bottom);
  gradient.addColorStop(0, "#52d8c040"); gradient.addColorStop(1, "#52d8c000");
  ctx.beginPath();
  ctx.moveTo(coords[0].x, height - pad.bottom);
  coords.forEach((point) => ctx.lineTo(point.x, point.y));
  ctx.lineTo(coords.at(-1).x, height - pad.bottom);
  ctx.closePath(); ctx.fillStyle = gradient; ctx.fill();
  ctx.beginPath();
  coords.forEach((point, index) => index ? ctx.lineTo(point.x, point.y) : ctx.moveTo(point.x, point.y));
  ctx.strokeStyle = "#52d8c0"; ctx.lineWidth = 2; ctx.lineJoin = "round"; ctx.stroke();
  ctx.font = "8px Segoe UI, sans-serif";
  ctx.fillStyle = "#8294a0"; ctx.textAlign = "center"; ctx.textBaseline = "top";
  const step = Math.max(1, Math.ceil(coords.length / 5));
  coords.forEach((point, index) => {
    ctx.beginPath(); ctx.arc(point.x, point.y, 2.5, 0, Math.PI * 2); ctx.fillStyle = "#62ddc8"; ctx.fill();
    if (index % step === 0 || index === coords.length - 1) ctx.fillText(point.label.slice(2), point.x, height - pad.bottom + 5);
  });
}

function renderCharts() {
  const points = visiblePoints();
  drawCategoryChart(points);
  drawTimeline(points);
}

function fitMap() {
  if (!state.map) return;
  const points = visiblePoints();
  if (!points.length) { state.map.setView([34.2, 9.5], 6); return; }
  const bounds = L.latLngBounds(points.map((point) => [point.lat, point.lng]));
  state.map.fitBounds(bounds, { padding: [35, 35], maxZoom: 13 });
}

function bindEvents() {
  $("#dropzone").addEventListener("click", () => $("#file-input").click());
  $("#upload-another-button").addEventListener("click", () => $("#file-input").click());
  $("#file-input").addEventListener("change", (event) => uploadFiles([...event.target.files]));
  const dropzone = $("#dropzone");
  ["dragenter", "dragover"].forEach((event) => dropzone.addEventListener(event, (e) => {
    e.preventDefault(); dropzone.classList.add("drag-over");
  }));
  ["dragleave", "drop"].forEach((event) => dropzone.addEventListener(event, (e) => {
    e.preventDefault(); dropzone.classList.remove("drag-over");
  }));
  dropzone.addEventListener("drop", (event) => uploadFiles([...event.dataTransfer.files]));
  $("#workbook-select").addEventListener("change", (event) => selectWorkbook(event.target.value));
  $("#sheet-select").addEventListener("change", () => {
    $("#header-row").value = "1";
    loadPreview();
  });
  $("#preview-button").addEventListener("click", loadPreview);
  $("#header-row").addEventListener("change", loadPreview);
  $("#layer-name").addEventListener("input", () => { $("#layer-name").dataset.autofill = "false"; });
  $("#add-layer-button").addEventListener("click", addLayer);
  $("#fuse-button").addEventListener("click", fuseSelected);
  $("#clear-layers-button").addEventListener("click", clearLayers);
  $("#fit-button").addEventListener("click", fitMap);
  $("#opacity-slider").addEventListener("input", (event) => {
    state.opacity = Number(event.target.value) / 100;
    $("#opacity-label").textContent = `${event.target.value}%`;
    redrawMap();
  });
  $("#language-select").addEventListener("change", (event) => {
    state.lang = event.target.value;
    applyTranslations();
  });
  window.addEventListener("resize", renderCharts);
}

async function init() {
  initMap();
  bindEvents();
  applyTranslations();
  try {
    await api("/api/health");
    state.apiReady = true;
    await Promise.all([refreshWorkbooks(), refreshLayers()]);
  } catch (error) {
    state.apiReady = false;
    setStatus("upload-status", `${t("backendOffline")} ${t("serverHint")}`, true);
    showToast(t("backendOffline"), true);
  }
}

document.addEventListener("DOMContentLoaded", init);
