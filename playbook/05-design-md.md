---
title: DESIGN.md
order: 5
summary: Your visual system in one file that people and agents can both read. Tokens for the values, words for the judgement.
figure: master
---

Ask for a settings page with no guidance and you will get a decent page that could belong to anyone. `DESIGN.md` is how you tell Claude what yours looks like. It is a plain-text file that pairs exact values with the reasons behind them.

Google introduced the format with Stitch and published it as an [open specification](https://github.com/google-labs-code/design.md). The current version is marked alpha, so expect details to change.

## Two halves

- **Tokens**, in YAML, hold exact values: colours, type, spacing, corner radius, motion, components. If the two halves disagree, these win.
- **Prose**, in Markdown, explains what each choice is for and where it stops.

```markdown
---
version: alpha
name: Field Notes
colors:
  primary: "#111111"
  surface: "#FFFFFF"
  muted: "#6B6B73"
typography:
  body-md:
    fontFamily: Inter Tight
    fontSize: 16px
    lineHeight: 1.5
rounded:
  md: 8px
components:
  button-primary:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.surface}"
    rounded: "{rounded.md}"
---

## Overview
Quiet and editorial. The content is the loudest thing on the page.

## Colors
**Primary** marks the one action we want people to take. Use it once per
view. Never use it for decoration or for a heading.
```

Sections follow a set order: Overview, Colors, Typography, Layout, Elevation & Depth, Shapes, Motion & Micro-interaction, Voice & Content Strategy, Components, Do's and Don'ts. Leave out the ones you don't need.

## Record the decision

A token without a reason gives Claude a value and no idea when to use it. Carry each decision through four steps:

| Step | Example |
|---|---|
| **Value** | `primary: "#111111"` |
| **Intent** | Marks the main action |
| **Reason** | One dark button on a white page needs no colour to stand out |
| **Boundary** | Once per view, never for decoration |

Most files leave out the boundary, and it is the part that stops a system drifting.

Name tokens by role. `primary` and `surface` survive a rebrand. `blue-500` tells you which colour it is and nothing about when to use it.

## Cover every state

Claude will invent any state you don't define. For each interactive component, set default, hover, focus, active, disabled, loading and error. In the specification these are separate entries, such as `button-primary` and `button-primary-hover`.

## Point to it

Don't assume Claude Code will read `DESIGN.md` unprompted. Add two lines to `CLAUDE.md`:

```markdown
Before any interface work, read DESIGN.md. Use its tokens, never raw values.
If a token or component is missing, stop and ask.
```

The second line matters most. Without it, gaps in the system get filled with something plausible.

## Check it

The specification comes with a command-line tool that validates the file and reports problems such as broken token references.

```bash
npx @google/design.md lint DESIGN.md
```

It can also compare two versions with `diff`, and `export` the tokens to Tailwind or to the Design Tokens format.

## Choose one source

If you already have a design system in code, keep the component library as the source. Let `DESIGN.md` point to it and hold the judgement: what to use when, and when to stop. Christine Vallaure's advice for larger systems is to generate a list of the components that exist and have the agent look things up. An agent working from memory builds lookalikes.

When code and Figma both hold tokens, choose one as the master and generate the other. Two masters will drift apart.

## Keep it alive

When a reviewer makes the same correction in two pull requests, write it in the file. Every quarter, remove tokens nobody uses and merge the near-duplicates. Give the file an owner, usually a designer.

## In short

- [ ] Tokens are named by role, and each one is in use.
- [ ] Each decision has a value, an intent, a reason and a boundary.
- [ ] All interactive states are defined.
- [ ] `CLAUDE.md` points to the file and says to stop when something is missing.
- [ ] The linter passes, and someone owns the file.

## Try it

**45 minutes.** Run the `write-design-md` skill from this playbook on a product you know, or start from [the template](../templates/DESIGN.md). Read only the boundaries. Correct the wrong ones, then ask Claude for a new screen and see which rule it still had to guess.
