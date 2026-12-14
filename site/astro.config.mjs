import { defineConfig } from "astro/config";

export default defineConfig({
  // Set SITE_BASE=/ai-playbook/ when the site is not served from the root of a domain
  base: process.env.SITE_BASE ?? "/",
  trailingSlash: "always",
  devToolbar: { enabled: false },
  markdown: { shikiConfig: { themes: { light: "github-light-high-contrast", dark: "github-dark-high-contrast" } } },
});
