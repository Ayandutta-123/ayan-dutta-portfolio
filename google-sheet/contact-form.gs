/**
 * Website contact form: adds each entry to this Google Sheet and emails you.
 *
 * SET UP (once, about 5 minutes)
 *  1. Open https://sheets.new and name the sheet, e.g. "Website enquiries".
 *  2. In that sheet: Extensions > Apps Script.
 *  3. Delete what is there, paste this whole file, and press Save.
 *  4. Choose "testSetup" at the top, press Run, and allow the permissions.
 *     You should get a test row in the sheet and a test email.
 *  5. Deploy > New deployment > gear icon > Web app.
 *       Execute as: Me
 *       Who has access: Anyone
 *     Press Deploy and copy the web app URL (it ends in /exec).
 *  6. That URL goes in the website's CONTACT_SHEET_URL setting on Vercel.
 *
 * If you change this file later: Deploy > Manage deployments > edit (pencil) >
 * Version: New version > Deploy. The URL stays the same.
 */

const NOTIFY_EMAIL = "ayandutta406@gmail.com";
const SHEET_NAME = "Enquiries";
// Leave empty when the script was opened from the sheet (Extensions > Apps Script).
// Otherwise, the long ID in the sheet's address: /spreadsheets/d/<ID>/edit
const SHEET_ID = "";
const HEADERS = ["Date", "Name", "Email", "Phone", "Message", "Email sent"];

function doPost(e) {
  try {
    saveEnquiry(JSON.parse(e.postData.contents));
    return reply({ ok: true });
  } catch (error) {
    console.error(error);
    return reply({ ok: false, error: String(error) });
  }
}

function saveEnquiry(data) {
  const entry = {
    name: clean(data.name, 100),
    email: clean(data.email, 200),
    phone: clean(data.phone, 30),
    message: clean(data.message, 3000),
  };
  if (!entry.name || !entry.email || !entry.message) {
    throw new Error("Name, email and message are required");
  }

  // One at a time, so two people sending together never share a row
  const lock = LockService.getScriptLock();
  lock.waitLock(15000);
  let sheet;
  let row;
  try {
    sheet = getSheet();
    sheet.appendRow([
      new Date(),
      asText(entry.name),
      asText(entry.email),
      asText(entry.phone),
      asText(entry.message),
      "",
    ]);
    row = sheet.getLastRow();
    SpreadsheetApp.flush();
  } finally {
    lock.releaseLock();
  }

  // The entry is already saved, so an email problem must not lose it
  let sent = "Yes";
  try {
    sendEmail(entry, sheet.getParent().getUrl());
  } catch (error) {
    console.error(error);
    sent = "No: " + error;
  }
  sheet.getRange(row, HEADERS.length).setValue(sent);
}

function sendEmail(entry, sheetUrl) {
  MailApp.sendEmail({
    to: NOTIFY_EMAIL,
    replyTo: entry.email,
    name: "Portfolio website",
    subject: "New website enquiry from " + entry.name.replace(/\s+/g, " "),
    body: [
      "Name: " + entry.name,
      "Email: " + entry.email,
      "Phone: " + (entry.phone || "Not given"),
      "",
      "Message:",
      entry.message,
      "",
      "Press Reply to answer them directly.",
      "All enquiries: " + sheetUrl,
    ].join("\n"),
  });
}

function getSheet() {
  const file = SHEET_ID
    ? SpreadsheetApp.openById(SHEET_ID)
    : SpreadsheetApp.getActiveSpreadsheet();
  let sheet = file.getSheetByName(SHEET_NAME);
  if (!sheet) sheet = file.insertSheet(SHEET_NAME, 0);
  if (sheet.getLastRow() === 0) {
    sheet.appendRow(HEADERS);
    sheet.getRange(1, 1, 1, HEADERS.length).setFontWeight("bold");
    sheet.setFrozenRows(1);
  }
  return sheet;
}

function clean(value, max) {
  return String(value || "").trim().slice(0, max);
}

/** Stops the sheet from treating someone's text as a formula. */
function asText(value) {
  return /^[=+\-@]/.test(value) ? "'" + value : value;
}

function reply(result) {
  return ContentService.createTextOutput(JSON.stringify(result)).setMimeType(
    ContentService.MimeType.JSON
  );
}

/** Run this once by hand to allow permissions and check everything works. */
function testSetup() {
  saveEnquiry({
    name: "Test entry",
    email: NOTIFY_EMAIL,
    phone: "+91 00000 00000",
    message: "If you can read this, the sheet and the email both work.",
  });
}
