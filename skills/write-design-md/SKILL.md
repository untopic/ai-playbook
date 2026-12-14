---
name: write-design-md
description: Writes or updates a DESIGN.md from the product's real code and styles, with tokens, reasons and boundaries. Use when a project has no DESIGN.md, when its design system has changed, or when generated screens look generic or off-brand.
---

# Write DESIGN.md

1. Find the real values. Read the token files, theme config, global styles and the five most used components. If the project has a Figma source, read its variables too.
2. Count how often each value is used. Keep the ones in use. List near-duplicates (two greys a shade apart, 15px beside 16px) and ask which survives.
3. Name each token by its role (`primary`, `surface`, `muted`), not its appearance.
4. For each decision write four things: the value, what it is for, why, and where not to use it. If the code doesn't show why, ask the person. Mark anything still unknown as `TO DECIDE`, and don't invent a reason.
5. For each interactive component, list default, hover, focus, active, disabled, loading and error. Mark the ones the code doesn't handle.
6. Write `DESIGN.md` at the project root: YAML frontmatter for tokens, then these sections in this order, leaving out any that don't apply: Overview, Colors, Typography, Layout, Elevation & Depth, Shapes, Motion & Micro-interaction, Voice & Content Strategy, Components, Do's and Don'ts. If the file exists, edit it and keep the person's wording.
7. Run `npx @google/design.md lint DESIGN.md` and fix what it reports.
8. Offer to add a line to `CLAUDE.md`: read DESIGN.md before interface work, use its tokens, stop and ask if something is missing.

Done when the linter reports no errors, every token is used in the product, and every token group has at least one boundary.

## Report

End with three short lists: duplicates you merged or left, states that are missing, and everything marked `TO DECIDE`.
