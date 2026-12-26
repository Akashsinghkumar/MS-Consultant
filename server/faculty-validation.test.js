import test from "node:test";
import assert from "node:assert/strict";
import { validateFacultyField } from "../src/data/facultyValidation.js";

test("faculty contact fields accept names and reject invalid values", () => {
  for (const name of ["Priya Sharma", "Anne-Marie", "O’Connor", "अनिता शर्मा"]) {
    assert.equal(validateFacultyField("fullName", name), "");
  }
  for (const name of ["12345", "Priya123", ""]) {
    assert.ok(validateFacultyField("fullName", name));
  }
  assert.equal(validateFacultyField("mobile", "+91 98765 43210"), "");
  assert.ok(validateFacultyField("mobile", "123"));
  assert.ok(validateFacultyField("email", "invalid"));
  assert.equal(validateFacultyField("email", "faculty@example.com"), "");
});
