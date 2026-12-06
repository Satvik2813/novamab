import { existsSync } from "node:fs";
import { defineConfig } from "astro/config";

if (existsSync(".env")) process.loadEnvFile(".env");
const site = new URL(process.env.SITE_URL || "https://novamab.vercel.app");
if (site.protocol !== "https:" || site.href !== site.origin + "/") {
  throw new Error("SITE_URL must be an HTTPS origin with no path, query or credentials.");
}

export default defineConfig({
  site: site.origin,
  vite: { define: { "import.meta.env.IS_PREVIEW_DEPLOYMENT": JSON.stringify(process.env.VERCEL_ENV === "preview") } },
  trailingSlash: "never",
});
