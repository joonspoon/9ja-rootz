// 9ja Roots email sign-ups -> Google Sheet, plus an email for each new sign-up.
// Bound script: open the Sheet, Extensions > Apps Script, paste this file, save, run setup() once.
// Deploy > New deployment > Web app. Execute as: Me. Who has access: Anyone.
// Put the /exec URL in ENDPOINT in index.html.

const SHEET_NAME = "Sign-ups";
const NOTIFY_EMAIL = "joonspoon@gmail.com";
const FIELDS = [["timestamp", "Signed up"], ["email", "Email"], ["page", "Page"]];

function getSheet() {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  let sheet = ss.getSheetByName(SHEET_NAME);
  if (!sheet) {
    sheet = ss.getSheets()[0];
    if (sheet.getLastRow() > 0) sheet = ss.insertSheet(SHEET_NAME);
    else sheet.setName(SHEET_NAME);
  }
  if (sheet.getLastRow() === 0) {
    sheet.appendRow(FIELDS.map((f) => f[1]));
    sheet.getRange(1, 1, 1, FIELDS.length).setFontWeight("bold");
    sheet.setFrozenRows(1);
  }
  return sheet;
}

function doPost(e) {
  try {
    const data = JSON.parse(e.postData.contents);
    if (data.website) return json({ ok: true }); // spam trap
    data.timestamp = new Date();
    getSheet().appendRow(FIELDS.map((f) => (data[f[0]] !== undefined ? data[f[0]] : "")));
    try {
      MailApp.sendEmail({ to: NOTIFY_EMAIL, subject: "New 9ja Roots sign-up: " + data.email,
        body: "Email: " + data.email + "\n\nAll sign-ups: " + SpreadsheetApp.getActiveSpreadsheet().getUrl(), name: "9ja Roots" });
    } catch (err) { console.error("notify failed: " + err); }
    return json({ ok: true });
  } catch (err) {
    return json({ ok: false, error: String(err) });
  }
}

function doGet() { return json({ ok: true, msg: "9ja Roots sign-up endpoint is live." }); }
function setup() { getSheet(); MailApp.getRemainingDailyQuota(); }
function json(obj) { return ContentService.createTextOutput(JSON.stringify(obj)).setMimeType(ContentService.MimeType.JSON); }
