export function validateFacultyField(name, rawValue) {
  const value = String(rawValue || "").trim();
  if (name === "fullName") {
    if (!value) return "Enter your full name.";
    if (!/^[\p{L}\p{M} .’'-]+$/u.test(value) || !/\p{L}/u.test(value)) {
      return "Enter a name using letters, spaces, apostrophes or hyphens.";
    }
  }
  if (name === "mobile" || name === "whatsapp") {
    if (!value) return name === "mobile" ? "Enter your mobile number." : "";
    const digits = value.replace(/[\s()-]/g, "");
    if (!/^(?:\+91|91)?[6-9]\d{9}$/.test(digits)) {
      return "Enter a valid 10-digit Indian mobile number, optionally with +91.";
    }
  }
  if (name === "email") {
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)) return "Enter a valid email address.";
  }
  if (["city", "qualification", "subjects", "role", "locations"].includes(name) && !value) {
    return "Please complete this field.";
  }
  return "";
}
