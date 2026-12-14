---
title: Ongoing projects
order: 12
summary: The setup is done. Decide what stays with you, what travels between projects, and what belongs to one project only.
figure: trays
---

A setup is never finished. Each project teaches you something, and the question is where to write it down. Put it too high and it gets in the way of other work. Put it too low and you explain it again next month.

## Know the three layers

| Layer | What it holds | Where it lives | Ask yourself |
|---|---|---|---|
| **General** | How you like to work | `~/.claude/` on your computer | Is it true in every project I touch? |
| **Reusable** | Ways of doing a job | A plugin, or a skill you copy in | Would another project want it as it is? |
| **Specific** | What is true here | The project's own repository | Would it be wrong anywhere else? |

If two layers seem right, choose the lower one. It's easier to move something up later than to find out it has been misleading another project.

## Sort what you already have

| Item | General | Reusable | Specific |
|---|---|---|---|
| Tone of replies, language, "show me the plan first" | ✓ |  |  |
| Permission rules you want everywhere | ✓ |  |  |
| Skills for a method: framing, critique, checking states |  | ✓ |  |
| Reviewer agents |  | ✓ |  |
| Templates for a brief, a decision or a `DESIGN.md` |  | ✓ |  |
| The commands that run and test the product |  |  | ✓ |
| The brief, the decisions and the research |  |  | ✓ |
| `DESIGN.md` with real tokens and components |  |  | ✓ |
| Traps in this codebase |  |  | ✓ |
| Connections to this product's files and tracker |  |  | ✓ |

Keep the general layer small. Every line in `~/.claude/CLAUDE.md` is read in every session of every project, so ten lines is plenty.

## Reuse the method, not the answer

Most good files have two parts: a way of working, which travels, and the facts, which don't. Split them and both get better.

| Reuse this | Fill this in for each project |
|---|---|
| The questions in the brief | The problem, the people and the finish line |
| The sections of `DESIGN.md` | The colours, type, spacing and reasons |
| A skill that checks for missing states | Which components the project already has |
| An agent that reviews against `DESIGN.md` | The `DESIGN.md` it reads |

A reusable skill should read the facts from the project and never carry them. "Use the tokens in `DESIGN.md`" works everywhere. "Use `#0A7D5A`" works once.

## Know which one wins

When two layers disagree, Claude Code doesn't treat every file the same way.

| If both layers have | What happens |
|---|---|
| Instructions in `CLAUDE.md` | Both are read. Neither overrides the other, so Claude may follow either one |
| The same setting | The project's value wins over yours. Lists, such as permission rules, are combined |
| An agent with the same name | The project's agent runs |
| A skill with the same name | **Yours runs**, not the project's |
| A skill from a plugin | Both stay available. The plugin's is called `/plugin-name:skill-name` |

The skill row catches people out. If a teammate improves the project's `state-check` and you have an old copy in `~/.claude/skills/`, you keep running the old one. Use a plugin for skills that travel, and you avoid the clash.

## Start the next project in 20 minutes

1. Add your plugin to the project. This command records it in `.claude/settings.json`, and each teammate runs it once too. [Chapter 10](10-ship-share.md#package-it) shows how to add the marketplace first.

   ```bash
   claude plugin install ai-playbook@ai-playbook --scope project
   ```

2. Run `/init`, then cut `CLAUDE.md` down to what Claude couldn't find.
3. Copy the [brief](../templates/brief.md) and fill it in. An old brief with the names changed is worse than none.
4. Write `DESIGN.md` from this project's code, not from the last project's file.
5. Connect only this project's tools. `claude mcp add --scope project` saves a connection in `.mcp.json`, which the team shares.

## Join a project already under way

You rarely start from nothing. In a project with history, add as little as you can:

- **Read first.** Ask Claude to explain how the project works and which patterns it follows. Correct it with someone who knows.
- **Write down decisions from today.** Don't try to reconstruct three years of them. Add an old one when it comes up.
- **Describe what exists.** Your first `DESIGN.md` should record the interface as it is, including the parts you want to change.
- **Keep your preferences to yourself.** Put them in `CLAUDE.local.md`, outside git, until the team agrees.

## Move things as you learn

A correction starts low and moves up only when it proves itself:

1. **Once:** say it in the conversation.
2. **Twice in one project:** write it in that project.
3. **In a second project:** make it a skill or add it to your plugin, without the project's facts.
4. **In every project:** move it to your general setup.

It works in the other direction too. When a general rule needs an exception, it wasn't general. Move it down.

Claude also keeps notes of its own, called auto memory. They belong to one repository and stay on your computer, so your team never sees them. Run `/memory` now and then, and move anything the team needs into the project.

## Keep a steady rhythm

| When | Do this |
|---|---|
| Every session | Start fresh with `/clear`, and point Claude to the brief and the latest decision |
| Every week | Write down the corrections you made twice. Delete one line that no longer helps |
| Every release | Update `DESIGN.md` and the decisions with what changed |
| Every quarter | Run `/doctor prompt-audit`, update your plugin, and remove skills nobody used |
| When the project ends | Take the method with you and leave the facts behind |

## What never travels

Some things stay in the project even when copying them would save time: customer data, research quotes, passwords and keys, and anything covered by an agreement with a client. Before you turn a project's skill into a reusable one, read it line by line for names, links and examples.

## The decision

**You decide what moves up.** Claude can suggest that a correction belongs in a file. You choose which file, because you know the other projects.

## In short

- [ ] Your general `CLAUDE.md` is short, and every line is true in every project.
- [ ] Reusable skills hold a method and read the facts from the project.
- [ ] The brief, the decisions and `DESIGN.md` were written for this project.
- [ ] No skill exists twice under the same name.
- [ ] Nothing private left the project.

## Try it

**20 minutes.** Open the `CLAUDE.md` of a project you work on now and mark each line G, R or S, for general, reusable or specific. Move the G lines to `~/.claude/CLAUDE.md`, turn one R into a skill, and leave the rest where it is.
