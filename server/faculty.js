import { validateFacultyField } from "../src/data/facultyValidation.js";

// Website adapter for the faculty Apps Script web app.
export function createFacultyService(env = process.env) {
  function json(res, status, body) {
    res.writeHead(status, { "Content-Type": "application/json", "Cache-Control": "no-store" });
    res.end(JSON.stringify(body));
  }

  async function middleware(req, res, next) {
    const url = new URL(req.url, "http://localhost");
    if (!url.pathname.startsWith("/api/faculty/")) return next();
    if (!env.APPS_SCRIPT_URL) {
      return json(res, 503, { error: "Faculty registration is not configured yet." });
    }
    try {
      let payload;
      if (req.method === "POST" && url.pathname === "/api/faculty/register") {
        const chunks = [];
        let size = 0;
        for await (const chunk of req) {
          size += chunk.length;
          if (size > 6 * 1024 * 1024) return json(res, 413, { error: "Please upload a CV smaller than 5 MB." });
          chunks.push(chunk);
        }
        const form = await new Response(Buffer.concat(chunks), {
          headers: { "Content-Type": req.headers["content-type"] || "" },
        }).formData();
        const profile = Object.fromEntries([...form.entries()].filter(([, value]) => typeof value === "string"));
        for (const name of ["fullName", "mobile", "whatsapp", "email", "city", "qualification", "subjects", "role", "locations"]) {
          const error = validateFacultyField(name, profile[name]);
          if (error) return json(res, 400, { error });
        }
        if (!profile.consent) return json(res, 400, { error: "Please confirm the consent statement." });
        const resume = form.get("resume");
        payload = { action: "register", profile };
        if (resume && typeof resume !== "string" && resume.size) {
          payload.resume = { name: resume.name, type: resume.type, base64: Buffer.from(await resume.arrayBuffer()).toString("base64") };
        }
      } else if (req.method === "GET" && url.pathname === "/api/faculty/status") {
        payload = { action: "status", reference: url.searchParams.get("ref") || "" };
      } else {
        return json(res, 404, { error: "Not found." });
      }
      const response = await fetch(env.APPS_SCRIPT_URL, {
        method: "POST", headers: { "Content-Type": "text/plain;charset=utf-8" },
        body: JSON.stringify(payload), redirect: "follow",
      });
      if (!response.ok) throw new Error("Apps Script unavailable");
      const result = await response.json();
      return result.ok ? json(res, 200, result) : json(res, 502, { error: result.error || "Registration unavailable." });
    } catch {
      return json(res, 502, { error: "Unable to contact the registration service. Please try again." });
    }
  }
  return { middleware, close() {} };
}
