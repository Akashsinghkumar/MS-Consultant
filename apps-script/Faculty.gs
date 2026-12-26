const SHEET_NAME = "Faculty Registrations";
const HEADERS = [
  "Reference", "Registration ID", "Name", "Mobile", "Email", "Status",
  "Razorpay Link ID", "Payment ID", "Created At", "Paid At", "Profile JSON", "CV URL"
];
const FEE = 50000;

function properties_() {
  return PropertiesService.getScriptProperties();
}

function sheet_() {
  const id = properties_().getProperty("SPREADSHEET_ID");
  if (!id) throw new Error("Missing spreadsheet configuration");
  const sheet = SpreadsheetApp.openById(id).getSheetByName(SHEET_NAME);
  if (!sheet) throw new Error("Run setupFaculty first");
  return sheet;
}

function withLock_(work) {
  const lock = LockService.getScriptLock();
  lock.waitLock(30000);
  try { return work(); } finally { lock.releaseLock(); }
}

// Run once from the Apps Script editor after setting Script Properties.
function setupFaculty() {
  withLock_(function () {
    const id = properties_().getProperty("SPREADSHEET_ID");
    const book = SpreadsheetApp.openById(id);
    let sheet = book.getSheetByName(SHEET_NAME);
    if (!sheet) sheet = book.insertSheet(SHEET_NAME);
    if (sheet.getLastRow() === 0) sheet.getRange(1, 1, 1, HEADERS.length).setValues([HEADERS]);
    sheet.setFrozenRows(1);
  });
  ScriptApp.getProjectTriggers().filter(function (t) {
    return t.getHandlerFunction() === "reconcileFaculty";
  }).forEach(function (t) { ScriptApp.deleteTrigger(t); });
  ScriptApp.newTrigger("reconcileFaculty").timeBased().everyMinutes(5).create();
}

function reply_(value) {
  return ContentService.createTextOutput(JSON.stringify(value))
    .setMimeType(ContentService.MimeType.JSON);
}

function doPost(e) {
  try {
    const request = JSON.parse(e.postData.contents);
    if (request.action === "register") return reply_(register_(request));
    if (request.action === "status") return reply_(status_(String(request.reference || "")));
    return reply_({ ok: false, error: "Unknown request." });
  } catch (error) {
    console.error(String(error));
    return reply_({ ok: false, error: "Registration service unavailable. Please try again." });
  }
}

// Serve the registration form and payment return page without a Node server.
function doGet(e) {
  const page = HtmlService.createTemplateFromFile("Faculty");
  page.reference = String((e && e.parameter && e.parameter.ref) || "");
  return page.evaluate().setTitle("MS Consultant Faculty Registration");
}

function submitFacultyForm(form) {
  const fields = ["fullName", "mobile", "whatsapp", "email", "city", "dob",
    "qualification", "college", "subjects", "experience", "institutions",
    "classes", "languages", "role", "locations", "relocation"];
  const profile = {};
  fields.forEach(function (key) { profile[key] = String(form[key] || "").trim(); });
  profile.consent = form.consent === "yes";
  const request = { profile: profile, hosted: true };
  if (form.resume && typeof form.resume.getBytes === "function" && form.resume.getBytes().length) {
    const bytes = form.resume.getBytes();
    if (bytes.length > 5 * 1024 * 1024) throw new Error("Please upload a CV smaller than 5 MB.");
    request.resume = { name: form.resume.getName(), type: form.resume.getContentType(),
      base64: Utilities.base64Encode(bytes) };
  }
  return register_(request);
}

function getFacultyStatus(reference) {
  return status_(String(reference || ""));
}

function razorpay_(path, method, body) {
  const props = properties_();
  const key = props.getProperty("RAZORPAY_KEY_ID");
  const secret = props.getProperty("RAZORPAY_KEY_SECRET");
  if (!key || !secret) throw new Error("Razorpay is not configured");
  const options = {
    method: method,
    contentType: "application/json",
    headers: { Authorization: "Basic " + Utilities.base64Encode(key + ":" + secret) },
    muteHttpExceptions: true
  };
  if (body) options.payload = JSON.stringify(body);
  const response = UrlFetchApp.fetch("https://api.razorpay.com/v1/" + path, options);
  if (response.getResponseCode() < 200 || response.getResponseCode() >= 300) {
    throw new Error("Razorpay request failed");
  }
  return JSON.parse(response.getContentText());
}

function register_(request) {
  const profile = request.profile || {};
  const name = String(profile.fullName || "").trim();
  const mobile = String(profile.mobile || "").trim();
  const email = String(profile.email || "").trim();
  if (!name || !mobile || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || !profile.consent) {
    return { ok: false, error: "Please complete your contact details and consent." };
  }
  if (!/^[\p{L}\p{M} .’'-]+$/u.test(name) || !/\p{L}/u.test(name)) {
    return { ok: false, error: "Please enter a valid name using letters." };
  }
  const phones = [mobile, String(profile.whatsapp || "").trim()].filter(Boolean);
  if (phones.some(function (phone) { return !/^(?:\+91|91)?[6-9]\d{9}$/.test(phone.replace(/[\s()-]/g, "")); })) {
    return { ok: false, error: "Please enter a valid Indian mobile number." };
  }
  const base = (properties_().getProperty("SITE_BASE_URL") || "").replace(/\/$/, "");
  if (!base) throw new Error("Missing site address");
  const sheet = sheet_();
  const reference = Utilities.getUuid();
  let cvUrl = "";
  if (request.resume) {
    const folderId = properties_().getProperty("CV_FOLDER_ID");
    if (!folderId) return { ok: false, error: "CV uploads are not configured. Please submit without a CV." };
    const file = request.resume;
    const blob = Utilities.newBlob(Utilities.base64Decode(file.base64), file.type || "application/octet-stream", file.name);
    cvUrl = DriveApp.getFolderById(folderId).createFile(blob).getUrl();
  }
  const link = razorpay_("payment_links", "post", {
    amount: FEE, currency: "INR", accept_partial: false,
    reference_id: reference, description: "Faculty registration fee",
    customer: { name: name, contact: mobile, email: email },
    notify: { sms: false, email: false },
    callback_url: (request.hosted ? ScriptApp.getService().getUrl() : base + "/faculty-payment") + "?ref=" + encodeURIComponent(reference),
    callback_method: "get"
  });
  withLock_(function () {
    const row = sheet.getLastRow() + 1;
    sheet.getRange(row, 1, 1, HEADERS.length).setNumberFormat("@").setValues([[
      reference, "", name, mobile, email, "Pending", link.id, "",
      new Date().toISOString(), "", JSON.stringify(profile), cvUrl
    ]]);
  });
  return { ok: true, paymentUrl: link.short_url };
}

function findRow_(sheet, reference) {
  if (!reference || sheet.getLastRow() < 2) return 0;
  const refs = sheet.getRange(2, 1, sheet.getLastRow() - 1, 1).getValues();
  for (let i = 0; i < refs.length; i++) if (refs[i][0] === reference) return i + 2;
  return 0;
}

function status_(reference) {
  const sheet = sheet_();
  const row = findRow_(sheet, reference);
  if (!row) return { ok: false, error: "Registration not found." };
  let values = sheet.getRange(row, 1, 1, HEADERS.length).getValues()[0];
  if (values[5] !== "Paid") {
    const link = razorpay_("payment_links/" + encodeURIComponent(values[6]), "get");
    const paymentId = link.payments && link.payments[0] && link.payments[0].payment_id;
    if (link.status === "paid" && link.amount === FEE && link.amount_paid === FEE &&
        link.currency === "INR" && link.reference_id === reference && paymentId) {
      withLock_(function () {
        values = sheet.getRange(row, 1, 1, HEADERS.length).getValues()[0];
        if (values[5] === "Paid") return;
        const now = new Date();
        const year = Utilities.formatDate(now, "Asia/Kolkata", "yyyy");
        const prefix = "MSC-FAC-" + year + "-";
        const ids = sheet.getRange(2, 2, sheet.getLastRow() - 1, 1).getValues();
        let last = 0;
        ids.forEach(function (item) {
          const id = String(item[0] || "");
          if (id.indexOf(prefix) === 0) {
            const n = Number(id.slice(prefix.length));
            if (Number.isInteger(n) && n > last) last = n;
          }
        });
        const id = prefix + String(last + 1).padStart(4, "0");
        sheet.getRange(row, 2).setValue(id);
        sheet.getRange(row, 6, 1, 5).setValues([["Paid", values[6], paymentId, values[8], now.toISOString()]]);
        SpreadsheetApp.flush();
        values[1] = id;
        values[5] = "Paid";
      });
    }
  }
  return { ok: true, status: values[5] === "Paid" ? "paid" : "pending", registration_id: values[1] || null };
}

// Also confirms payments when the browser never returns from Razorpay.
function reconcileFaculty() {
  const sheet = sheet_();
  if (sheet.getLastRow() < 2) return;
  const rows = sheet.getRange(2, 1, sheet.getLastRow() - 1, 6).getValues();
  rows.filter(function (row) { return row[5] === "Pending"; }).forEach(function (row) {
    try { status_(row[0]); } catch (error) { console.error(String(error)); }
  });
}
