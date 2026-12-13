const APP_TITLE = 'OUR WEDDING JEWELRY';
const SHEET_NAME = 'Ring Choices';
const SESSION_MINUTES = 30;

function doGet(e) {
  const page = (e && e.parameter && e.parameter.page) ? e.parameter.page : 'home';
  const file = page === 'admin' ? 'Admin' : 'Index';
  return HtmlService.createHtmlOutputFromFile(file)
    .setTitle(APP_TITLE)
    .addMetaTag('viewport', 'width=device-width, initial-scale=1');
}

function initialize() {
  const props = PropertiesService.getScriptProperties();
  let id = props.getProperty('DATA_SPREADSHEET_ID');

  if (!id) {
    const ss = SpreadsheetApp.create(APP_TITLE + ' - Private Responses');
    const sheet = ss.getSheets()[0];
    sheet.setName(SHEET_NAME);
    sheet.appendRow(['Timestamp', 'Name / Nickname', 'Favorite 1', 'Favorite 2', 'Favorite 3']);
    props.setProperty('DATA_SPREADSHEET_ID', ss.getId());
    id = ss.getId();
  }

  Logger.log('Private response spreadsheet: ' + SpreadsheetApp.openById(id).getUrl());
  Logger.log('Next: set ADMIN_PASSWORD in Project Settings > Script Properties.');
  return 'Setup complete. Set ADMIN_PASSWORD in Script Properties before publishing.';
}

function saveChoices(payload) {
  if (!payload || typeof payload !== 'object') throw new Error('Data tidak valid.');
  const name = String(payload.name || '').trim().slice(0, 60);
  const choices = Array.isArray(payload.choices)
    ? payload.choices.map(x => String(x).trim()).filter(Boolean).slice(0, 3)
    : [];

  if (choices.length < 1 || choices.length > 3) {
    throw new Error('Pilih minimal 1 dan maksimal 3 desain.');
  }

  const props = PropertiesService.getScriptProperties();
  const id = props.getProperty('DATA_SPREADSHEET_ID');
  if (!id) throw new Error('Admin belum menyelesaikan setup. Hubungi pemilik website.');

  const lock = LockService.getScriptLock();
  lock.waitLock(10000);
  try {
    const sheet = SpreadsheetApp.openById(id).getSheetByName(SHEET_NAME);
    sheet.appendRow([new Date(), name, choices[0] || '', choices[1] || '', choices[2] || '']);
  } finally {
    lock.releaseLock();
  }
  return { ok: true, message: 'Pilihanmu berhasil dikirim. Terima kasih!' };
}

function adminLogin(password) {
  const saved = PropertiesService.getScriptProperties().getProperty('ADMIN_PASSWORD');
  if (!saved) throw new Error('Password admin belum dibuat di Script Properties.');
  if (String(password || '') !== saved) throw new Error('Password tidak cocok.');

  const token = Utilities.getUuid();
  CacheService.getScriptCache().put('admin_' + token, 'ok', SESSION_MINUTES * 60);
  return { token: token, expiresInMinutes: SESSION_MINUTES };
}

function getSubmissions(token) {
  if (!token || CacheService.getScriptCache().get('admin_' + token) !== 'ok') {
    throw new Error('Sesi admin berakhir. Silakan login kembali.');
  }

  const id = PropertiesService.getScriptProperties().getProperty('DATA_SPREADSHEET_ID');
  if (!id) throw new Error('Spreadsheet belum dibuat.');
  const sheet = SpreadsheetApp.openById(id).getSheetByName(SHEET_NAME);
  const values = sheet.getDataRange().getValues();
  if (values.length <= 1) return [];

  return values.slice(1).reverse().map(row => ({
    timestamp: row[0] instanceof Date
      ? Utilities.formatDate(row[0], Session.getScriptTimeZone(), 'dd MMM yyyy, HH:mm')
      : String(row[0]),
    name: String(row[1] || ''),
    choices: [row[2], row[3], row[4]].filter(Boolean).map(String)
  }));
}

function getResponseSheetUrl() {
  const id = PropertiesService.getScriptProperties().getProperty('DATA_SPREADSHEET_ID');
  if (!id) throw new Error('Jalankan initialize terlebih dahulu.');
  return SpreadsheetApp.openById(id).getUrl();
}
