import { defineConfig, loadEnv } from "vite";
import react from "@vitejs/plugin-react";
import { createFacultyService } from "./server/faculty.js";

function facultyApi(env) {
  function install(server) {
    const service = createFacultyService(env);
    server.middlewares.use(service.middleware);
    server.httpServer?.once("close", () => service.close());
  }
  return { name: "faculty-api", configureServer: install, configurePreviewServer: install };
}

export default defineConfig(({ mode }) => ({
  base: "/",
  plugins: [react(), facultyApi({ ...loadEnv(mode, process.cwd(), ""), ...process.env })],
  publicDir: "public",
}));
