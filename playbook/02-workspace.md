---
title: Workspace
order: 2
summary: The files and commands that set up Claude Code, what each one does, and which belong to you or to the project.
figure: gauge
---

> This chapter is about **Claude Code**. The files and commands below work in the terminal, the desktop app, the IDE extensions and on the web.

Every Claude Code session starts with an empty memory. The workspace is what you leave on the desk for it: a few short files, the documents that hold your decisions, and the connections the task needs.

## Lay out the project

Keep product, design and code in one folder, so that Claude can reach the reason for a screen while it works on the screen.

```text
your-project/
├── CLAUDE.md              what Claude must know in every session
├── DESIGN.md              the visual system, in words and tokens
├── docs/
│   ├── brief.md           the problem, the people, the finish line
│   └── decisions/         one short note per decision
├── .claude/
│   ├── skills/            procedures, loaded when needed
│   ├── agents/            specialists with their own context
│   ├── rules/             rules for one part of the code
│   └── settings.json      permissions and hooks
└── src/
```

Commit all of it. Anything personal goes in `CLAUDE.local.md`, which you add to `.gitignore`.

## Global or project

Most files can live in two places. In your home folder they follow you into every project and nobody else sees them. In the repository they belong to the project and everyone who works on it gets them.

| File | Global: you, every project | Project: everyone, this repository |
|---|---|---|
| `CLAUDE.md` | `~/.claude/CLAUDE.md` | `CLAUDE.md` at the root, or `CLAUDE.local.md` for you only |
| Rules | `~/.claude/rules/` | `.claude/rules/` |
| Skills | `~/.claude/skills/<name>/SKILL.md` | `.claude/skills/<name>/SKILL.md` |
| Agents | `~/.claude/agents/<name>.md` | `.claude/agents/<name>.md` |
| Settings | `~/.claude/settings.json` | `.claude/settings.json`, or `.claude/settings.local.json` for you only |
| `DESIGN.md` | Not used | `DESIGN.md` at the root |

A simple test: if a line is true in every project you touch, it is global. If it is about this product, it is project. When a skill has the same name in both places, your global one wins. For agents it is the other way round, and the project one wins. [Chapter 9](09-ongoing-projects.md) goes further into what to share between projects.

## CLAUDE.md

**What it is.** A Markdown file of facts about the project.

**What it does.** Claude reads it at the start of every session, so every line costs a little attention on every task.

What earns a place:

- **Commands** for running, testing and checking the project.
- **Decisions that aren't in the code**, such as which component library won and why.
- **Traps**: the old pattern that is everywhere and must not be copied.
- **Corrections you have made twice.**

Leave out anything Claude could find by reading the project. Stay under 200 lines. Run `/init` for a first draft, then spend your time deleting. There is a [starter file](../templates/CLAUDE.md) in the templates folder.

```markdown
# Commands
- Run: npm run dev
- Check before finishing: npm run lint && npm test

# Decisions
- Components come from src/ui. If nothing fits, stop and ask.
- Before any interface work, read DESIGN.md. Use its tokens, never raw values.

# Traps
- src/legacy is live, but don't copy its patterns.
```

**Already have an `AGENTS.md`?** Other coding tools read `AGENTS.md` the way Claude Code reads `CLAUDE.md`. Claude Code reads it only when there is no `CLAUDE.md`. To keep one set of instructions, start `CLAUDE.md` with an import and add Claude-only lines below it. Don't confuse it with agent files, which are covered below.

```markdown
@AGENTS.md

## Claude Code
- Use plan mode for changes under src/billing.
```

## SKILL.md

**What it is.** A folder with a `SKILL.md` file inside. It holds a procedure you would otherwise paste into the chat again and again, such as how your team reviews a screen.

**What it does.** Claude sees only the name and description of each skill. It reads the rest when the task matches, or when you type `/skill-name`. A long checklist costs almost nothing until the day you need it.

```markdown
---
name: state-check
description: Finds the states a component or screen is missing. Use when a UI is being designed, built or reviewed.
---

1. Read the component and everything that renders it.
2. List the states it can be in: empty, loading, error, disabled, too much content.
3. For each state, point to the line that handles it, or mark it missing.

Done when every state is marked handled, missing or not applicable.
```

- **The description** decides when it starts. Say what it does, then when to use it.
- **The steps** are one action each, ending in a finish line Claude can check.
- Add `disable-model-invocation: true` to anything with side effects, such as deploy or publish, so only a person can start it.

Write one when you have done the same multi-step job three times. There is a [template](../templates/skill-template.md). Read someone else's skill before you install it, because it runs with your permissions.

## Agent files

**What it is.** A Markdown file in `.claude/agents/` that describes a specialist: its job, its tools and when to call it.

**What it does.** Claude hands the job to a second Claude, which works in its own empty conversation and returns one report. It hasn't heard your reasons for liking the design, which makes it a good reviewer.

```markdown
---
name: design-reviewer
description: Reviews a finished screen against DESIGN.md and reports what differs. Use after UI work and before a pull request.
tools: Read, Grep, Glob, Bash
---

You review interface work. You did not make it and you do not fix it.
Report each difference with the file, the rule it breaks and the effect
on a person using it. Say what you could not check.
```

| | Skill | Agent |
|---|---|---|
| Works in | Your conversation | Its own, starting empty |
| Returns | The work, in front of you | One report |
| Choose it when | You want to steer | You want fresh eyes or fewer permissions |

Limit `tools` to what the job needs. A reviewer with no Edit tool won't fix what it should report. Three agents come with this playbook: `design-reviewer`, `accessibility-reviewer` and `evidence-checker`. Install them from [the README](../README.md#install-it).

## DESIGN.md

**What it is.** A plain-text file that describes your visual system. Exact values go in YAML tokens at the top, and the reasons go in Markdown below. Google published the format as an [open specification](https://github.com/google-labs-code/design.md), still marked alpha.

**What it does.** It tells Claude what your product looks like, so a new screen looks like yours rather than anyone's. Claude Code doesn't read it on its own, so point to it from `CLAUDE.md`.

```markdown
---
colors:
  primary: "#111111"
  surface: "#FFFFFF"
rounded:
  md: 8px
---

## Colors
**Primary** marks the one action we want people to take. Use it once per
view. Never use it for decoration.
```

- Name tokens by role, such as `primary`, not by colour, such as `blue-500`.
- Give each decision a value, a reason and a boundary. The boundary stops the system drifting.
- Define every interactive state, or Claude will invent them.
- Tell Claude to stop and ask when a token is missing.
- Check the file with `npx @google/design.md lint DESIGN.md`.

If your design system already lives in code, keep the code as the source and let `DESIGN.md` hold the judgement.

## Put each rule in the right place

| You want to | Use | When it loads |
|---|---|---|
| State a fact about the project | `CLAUDE.md` | Every session |
| Set a rule for one folder | `.claude/rules/` with `paths` | When Claude works on those files |
| Teach a procedure | A skill | When the task calls for it |
| Hand off a job | An agent | In its own context |
| Describe how things look | `DESIGN.md` | When `CLAUDE.md` or a skill points to it |
| Guarantee something | A hook or a deny rule | Claude Code applies it every time |

The last row matters most. `CLAUDE.md` is guidance, and Claude usually follows it. If "usually" isn't good enough, move the rule into `.claude/settings.json`.

```json
{
  "permissions": {
    "deny": ["Read(./.env)", "Bash(git push --force *)"]
  }
}
```

## Connect only what the task needs

MCP servers let Claude read from tools such as Figma, your issue tracker or your analytics. Each one adds its tools to the context, whether you use them or not. Connect what this project needs and switch the rest off from `/mcp`. A useful minimum is the design file, the issue tracker and a browser, so Claude can look at what it built.

## Choose how much to supervise

| Mode | What it does | Use it when |
|---|---|---|
| Plan mode | Reads and proposes, without editing | The change is more than a one-line diff |
| Manual | Asks before most edits and commands | You are learning a codebase |
| Auto | A second model reviews actions and stops the risky ones | You work on a branch with good checks |

## Commands

Type these in the message box. `/help` lists them all.

| Command | What it does |
|---|---|
| `/init` | Writes a first `CLAUDE.md` for the project |
| `/clear` | Starts a new conversation with an empty context. Use it for each new task |
| `/compact` | Summarises the conversation so far to free up context |
| `/context` | Shows what is filling the context. `/context all` breaks it down item by item |
| `/effort` | Sets how hard Claude thinks, from `low` to `max`, or `auto` |
| `/model` | Switches the model |
| `/plan` | Has Claude write a plan before it starts the work |
| `/rewind` | Takes the conversation or the code back to an earlier point |
| `/resume` | Opens an earlier conversation |
| `/btw` | Asks a side question without adding it to the conversation |
| `/memory` | Opens your `CLAUDE.md` files for editing |
| `/mcp` | Connects, reconnects and switches off MCP servers |
| `/permissions` | Manages the allow, ask and deny rules |
| `/skills` | Lists the skills you have |
| `/usage` | Shows cost, plan limits and activity |
| `/doctor` | Checks your setup for problems. `/doctor prompt-audit` finds instructions that contradict each other |
| `/help` | Lists every command |

Once a month, run `/doctor` to find unused skills and connections.
