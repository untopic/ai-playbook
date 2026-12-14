// Checks what a contributor is most likely to break. No dependencies: node scripts/check.mjs
import { existsSync, readdirSync, readFileSync } from "node:fs";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const root = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const problems = [];
const read = (path) => readFileSync(join(root, path), "utf8");
const fields = (text) =>
  Object.fromEntries((text.match(/^---\n([\s\S]*?)\n---/)?.[1] ?? "").split("\n").map((line) => line.match(/^([\w-]+):\s*(.+)$/)?.slice(1)).filter(Boolean));
const list = (folder) => readdirSync(join(root, folder)).filter((name) => name.endsWith(".md")).map((name) => `${folder}/${name}`);

const chapters = list("playbook");
const orders = new Set();
for (const path of chapters) {
  const { title, order, summary, figure } = fields(read(path));
  if (!title || !order || !summary) problems.push(`${path}: needs title, order and summary`);
  if (orders.has(order)) problems.push(`${path}: order ${order} is already used`);
  orders.add(order);
  if (figure && !existsSync(join(root, `site/src/figures/${figure}.mjs`))) problems.push(`${path}: no figure called ${figure}`);
}

const cards = read("site/src/figures/index-box.mjs");
for (const path of chapters) if (!cards.includes(`"${fields(read(path)).title}"`)) problems.push(`${path}: add its title to site/src/figures/index-box.mjs`);

const skills = readdirSync(join(root, "skills"), { withFileTypes: true }).filter((entry) => entry.isDirectory()).map(({ name }) => [name, `skills/${name}/SKILL.md`]);
const agents = list("agents").map((path) => [path.slice("agents/".length, -".md".length), path]);
for (const [name, path] of [...skills, ...agents]) {
  if (!existsSync(join(root, path))) { problems.push(`${path}: missing`); continue; }
  const found = fields(read(path));
  if (found.name !== name) problems.push(`${path}: name should be ${name}`);
  if (!found.description) problems.push(`${path}: needs a description`);
}

// Links between files, ignoring code blocks
const files = [...chapters, ...list("templates"), ...skills.map(([, path]) => path), ...list("agents"), "README.md", "CONTRIBUTING.md"];
for (const path of files) {
  const prose = read(path).replace(/^```[\s\S]*?^```/gm, "");
  for (const [, target] of prose.matchAll(/\]\((?!https?:|#|mailto:)([^)#]+)[^)]*\)/g))
    if (!existsSync(join(root, dirname(path), target))) problems.push(`${path}: broken link to ${target}`);
}

// The recommended list in chapter 11 has to match the inventory
const links = (text) => [...text.matchAll(/^\|.*?\[`[^`]+`\]\(([^)]+)\).*\| (?:Core|Extra) \|$/gm)].map((match) => match[1]).join("\n");
if (links(read("playbook/11-my-setup.md")) !== links(read("ai-skills.md"))) problems.push("playbook/11-my-setup.md: the recommended skills differ from ai-skills.md");

if (problems.length) { console.error(problems.join("\n")); process.exit(1); }
console.log(`OK: ${chapters.length} chapters, ${skills.length} skills, ${agents.length} agents`);
