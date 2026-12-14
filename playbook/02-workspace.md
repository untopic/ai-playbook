---
title: Workspace
order: 2
summary: Set up a project so Claude starts each session knowing what it can't work out from the files.
figure: gauge
---

Every Claude Code session starts with an empty memory. The workspace is what you leave on the desk for it: a short `CLAUDE.md`, the documents that hold your decisions, and the connections the task needs.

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

## Write a short CLAUDE.md

Claude reads `CLAUDE.md` at the start of every session, so each line takes a little attention from every task. Before you add one, ask two questions. Could Claude find this by reading the project? Would it actually look? If both answers are yes, leave it out.

What earns a place:

- **Commands** for running, testing and checking the project.
- **Decisions that aren't in the code**, such as which component library won and why.
- **Traps**: the old pattern that is everywhere and must not be copied.
- **Corrections you have made twice.**

Anthropic's guidance is to stay under 200 lines. Run `/init` for a first draft, then spend your time deleting. There is a [starter file](../templates/CLAUDE.md) in the templates folder.

```markdown
# Commands
- Run: npm run dev
- Check before finishing: npm run lint && npm test

# Decisions
- Components come from src/ui. If nothing fits, stop and ask.
- Use the tokens in DESIGN.md. Don't write raw colour values.

# Traps
- src/legacy is live, but don't copy its patterns.
```

## Put each rule in the right place

| You want to | Use | When it loads |
|---|---|---|
| State a fact about the project | `CLAUDE.md` | Every session |
| Set a rule for one folder | `.claude/rules/` with `paths` | When Claude works on those files |
| Teach a procedure | [A skill](03-skill-md.md) | When the task calls for it |
| Hand off a job | [An agent](04-agent-md.md) | In its own context |
| Describe how things look | [`DESIGN.md`](05-design-md.md) | When `CLAUDE.md` or a skill points to it |
| Guarantee something | A hook or a deny rule | Claude Code applies it every time |

The last row matters most. `CLAUDE.md` is guidance, and Claude usually follows it. If "usually" isn't good enough, move the rule into `.claude/settings.json`. Writing it in capitals won't do the same job.

```json
{
  "permissions": {
    "deny": ["Read(./.env)", "Bash(git push --force *)"]
  }
}
```

## Connect only what the task needs

MCP servers let Claude read from tools such as Figma, your issue tracker or your analytics. Each connected server also adds its tool names and instructions to the context, whether you use it or not. Connect what this project needs and switch the rest off from `/mcp`.

A useful minimum for design and engineering work is the design file, the issue tracker and a browser. The browser lets Claude look at what it built.

## Choose how much to supervise

- **Plan mode** (`/plan`) reads and proposes without editing. Use it for anything you couldn't describe as a one-line diff.
- **Manual mode** asks before most edits and commands. Use it while you learn a codebase.
- **Auto mode** has a second model review actions and stop the risky ones. It suits work on a branch with good checks.

Raise the effort level with `/effort` when a problem is hard. It does more than adding "think harder" to the prompt.

## Keep it healthy

Start a fresh session for a new task with `/clear`. Run `/context all` to see what is loaded. Once a month, run `/doctor` to find unused skills and connections, and `/doctor prompt-audit` to find instructions that contradict each other or point to files that have gone.

## In short

- [ ] `CLAUDE.md` is under 200 lines, and each line is something Claude couldn't find.
- [ ] Rules that can't have exceptions are hooks or deny rules.
- [ ] The brief and the decisions live in the project, beside the code.
- [ ] Only the connections this project needs are switched on.

## Try it

**20 minutes.** Run `/init` in a real project, then delete every line Claude could have worked out from the files. Start a new session and ask for a small change. Add back only what it got wrong.
