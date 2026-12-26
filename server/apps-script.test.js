import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import vm from "node:vm";

test("Apps Script issues sequential IDs only for paid registrations", () => {
  const rows = [Array(11).fill("header")];
  const sheet = {
    getLastRow: () => rows.length,
    getRange(row, col, height = 1, width = 1) {
      const range = {
        setNumberFormat() { return range; },
        setValue(value) { return range.setValues([[value]]); },
        setValues(values) {
          values.forEach((line, i) => {
            while (rows.length < row + i) rows.push([]);
            line.forEach((value, j) => { rows[row + i - 1][col + j - 1] = value; });
          });
          return range;
        },
        getValues() {
          return Array.from({ length: height }, (_, i) =>
            Array.from({ length: width }, (_, j) => rows[row + i - 1]?.[col + j - 1] ?? ""));
        },
      };
      return range;
    },
  };
  const links = new Map();
  let count = 0;
  const props = {
    SPREADSHEET_ID: "sheet", SITE_BASE_URL: "https://example.com",
    RAZORPAY_KEY_ID: "test", RAZORPAY_KEY_SECRET: "test",
  };
  const context = vm.createContext({
    PropertiesService: { getScriptProperties: () => ({ getProperty: (key) => props[key] }) },
    SpreadsheetApp: { openById: () => ({ getSheetByName: () => sheet }), flush() {} },
    LockService: { getScriptLock: () => ({ waitLock() {}, releaseLock() {} }) },
    Utilities: {
      getUuid: () => `ref-${++count}`, base64Encode: (s) => s,
      formatDate: () => "2026",
    },
    UrlFetchApp: { fetch(url, options) {
      let link;
      if (options.method === "post") {
        link = { ...JSON.parse(options.payload), id: `plink-${count}`, status: "created", short_url: "https://example.com/pay" };
        links.set(link.id, link);
      } else link = links.get(url.split("/").at(-1));
      return { getResponseCode: () => 200, getContentText: () => JSON.stringify(link) };
    } },
    console,
  });
  vm.runInContext(readFileSync(new URL("../apps-script/Faculty.gs", import.meta.url), "utf8"), context);
  for (let i = 1; i <= 2; i++) {
    const result = context.register_({ profile: {
      fullName: "Faculty", mobile: "9876543210", email: `faculty${i}@example.com`, consent: "yes",
    } });
    assert.equal(result.ok, true);
    assert.equal(context.status_(`ref-${i}`).status, "pending");
    Object.assign(links.get(`plink-${i}`), {
      status: "paid", amount_paid: 50000, payments: [{ payment_id: `pay-${i}` }],
    });
    const id = `MSC-FAC-2026-000${i}`;
    assert.equal(context.status_(`ref-${i}`).registration_id, id);
    assert.equal(context.status_(`ref-${i}`).registration_id, id);
  }
});
