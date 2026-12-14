import { getCollection } from "astro:content";

export const NAME = "Product Design Engineering AI Playbook";
export const REPO = "https://github.com/untopic/ai-playbook";
export const base = import.meta.env.BASE_URL.replace(/\/?$/, "/");

export const slugOf = (id: string) => id.replace(/^\d+-/, "").replace(/\.md$/, "");
export const chapters = async () =>
  (await getCollection("playbook")).sort((a, b) => a.data.order - b.data.order).map((entry) => ({ ...entry, href: `${base}${slugOf(entry.id)}/` }));

// The chapters are written for GitHub. This turns their rendered HTML into site HTML.
export const siteHtml = (html: string) =>
  html
    .replace(/href="(?!https?:|#|mailto:)([^"#]+)(#[^"]*)?"/g, (_, path: string, hash = "") => {
      if (path === "../ai-skills.md") return `href="${base}inventory/${hash}"`;
      if (path.startsWith("../")) return `href="${REPO}/blob/main/${path.slice(3)}${hash}"`;
      return `href="${base}${slugOf(path)}/${hash}"`;
    })
    .replace(/<input[^>]*type="checkbox"[^>]*>\s*/g, "")
    .replace(/<table>/g, '<div class="table" role="region" aria-label="Table" tabindex="0"><table>')
    .replace(/<\/table>/g, "</table></div>");
