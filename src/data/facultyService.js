import { readServiceResponse } from "./readServiceResponse";

const DEFAULT_APPS_SCRIPT_URL =
  "https://script.google.com/macros/s/AKfycbyro9zMTcNZIQhB8TL8e-WVQ_NpFyq4LWvWk0dcGStrQCYnODt4W0mj367kEqKvzJznMg/exec";

function getAppsScriptUrl() {
  return import.meta.env.VITE_APPS_SCRIPT_URL || DEFAULT_APPS_SCRIPT_URL;
}

function fileToBase64(file) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => {
      const result = String(reader.result || "");
      const comma = result.indexOf(",");
      resolve(comma >= 0 ? result.slice(comma + 1) : result);
    };
    reader.onerror = () => reject(new Error("Could not read the uploaded CV file."));
    reader.readAsDataURL(file);
  });
}

async function postToAppsScript(payload) {
  const response = await fetch(getAppsScriptUrl(), {
    method: "POST",
    headers: { "Content-Type": "text/plain;charset=utf-8" },
    body: JSON.stringify(payload),
    redirect: "follow",
  });
  const data = await readServiceResponse(response);
  if (!response.ok || data.ok === false) {
    throw new Error(data.error || "Registration service unavailable. Please try again.");
  }
  return data;
}

async function tryParseJson(response) {
  try {
    const data = await response.json();
    if (data && typeof data === "object" && !Array.isArray(data)) return data;
  } catch {
    // Non-JSON response (e.g. HTML from static hosting when Node server is absent).
  }
  return null;
}

export async function registerFaculty(formData) {
  const response = await fetch("/api/faculty/register", {
    method: "POST",
    body: formData,
  });
  const data = await tryParseJson(response);
  if (data) {
    if (response.ok && data.ok !== false) return data;
    // Fall back to Apps Script only if the Node proxy itself isn't configured (503) or route is missing (404).
    if (response.status !== 503 && response.status !== 404) {
      throw new Error(data.error || "Registration could not be submitted.");
    }
  }

  const profile = Object.fromEntries(
    [...formData.entries()].filter(([, value]) => typeof value === "string"),
  );
  const payload = { action: "register", profile };
  const resume = formData.get("resume");
  if (resume && typeof resume !== "string" && resume.size) {
    if (resume.size > 5 * 1024 * 1024) {
      throw new Error("Please upload a CV smaller than 5 MB.");
    }
    payload.resume = {
      name: resume.name,
      type: resume.type,
      base64: await fileToBase64(resume),
    };
  }
  return postToAppsScript(payload);
}

export async function checkFacultyStatus(reference) {
  const response = await fetch(`/api/faculty/status?ref=${encodeURIComponent(reference)}`);
  const data = await tryParseJson(response);
  if (data) {
    if (response.ok && data.ok !== false) return data;
    if (response.status !== 503 && response.status !== 404) {
      throw new Error(data.error || "Payment status unavailable.");
    }
  }
  return postToAppsScript({ action: "status", reference });
}
