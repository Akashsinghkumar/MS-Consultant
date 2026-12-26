import { createServer } from "node:http";
import { existsSync, readdirSync, readFileSync } from "node:fs";
import { join, extname } from "node:path";
import { createFacultyService } from "./faculty.js";

if (existsSync(".env")) process.loadEnvFile(".env");
const service = createFacultyService();
const files = new Map();
function collect(directory, prefix = "") {
  for (const entry of readdirSync(directory, { withFileTypes: true })) {
    const path = join(directory, entry.name);
    const url = `${prefix}/${entry.name}`;
    if (entry.isDirectory()) collect(path, url);
    else files.set(url, { body: readFileSync(path), extension: extname(path) });
  }
}
collect("dist");
const types = {
  ".html": "text/html; charset=utf-8", ".js": "text/javascript; charset=utf-8",
  ".css": "text/css; charset=utf-8", ".png": "image/png", ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg", ".webp": "image/webp", ".svg": "image/svg+xml",
  ".ico": "image/x-icon", ".woff2": "font/woff2", ".json": "application/json",
};
const server = createServer((req, res) => {
  service.middleware(req, res, () => {
    const path = new URL(req.url, "http://localhost").pathname;
    const file = files.get(path) || files.get("/index.html");
    res.writeHead(200, { "Content-Type": types[file.extension] || "application/octet-stream" });
    res.end(file.body);
  });
});
server.once("close", () => service.close());
server.listen(Number(process.env.PORT || 5173), () => {
  console.log(`MS Consultant listening on port ${process.env.PORT || 5173}`);
});
