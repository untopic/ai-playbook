---
title: Agent files
order: 4
summary: An agent is a specialist with its own context, tools and brief. When to use one, and how to write the job description.
figure: shuttle
---

An agent, or subagent, is a second Claude that works on one job in a separate conversation and returns a report. You describe it in a Markdown file in `.claude/agents/`. Some teams call the file `agent.md`. The filename can be anything, as long as the file is in that folder and has a `name` and a `description`.

## Skill or agent?

A skill is a procedure that the Claude you are talking to follows. An agent is someone else you send away with a task.

| | Skill | Agent |
|---|---|---|
| Works in | Your conversation | Its own, starting empty |
| Knows | Everything said so far | Its own file, `CLAUDE.md` and the task it is given |
| Returns | The work, in front of you | One report |
| Choose it when | You want to steer | You want fresh eyes, less noise or fewer permissions |

Stay in the main conversation when the work needs back and forth. Delegating the same task doesn't make the answer any better. A fresh reviewer does help, because it hasn't heard your reasons for liking the design.

## Anatomy of the file

```markdown
---
name: design-reviewer
description: Reviews a finished screen or component against DESIGN.md and reports what differs. Use after UI work and before a pull request.
tools: Read, Grep, Glob, Bash
model: inherit
maxTurns: 30
---

You review interface work. You did not make it and you do not fix it.

1. Read DESIGN.md, then the changed files.
2. If the page is running, take a screenshot of it.
3. Compare tokens, spacing, type, states and behaviour.

Report each difference with the file and line, the rule it breaks and
the effect on a person using it. Most serious first. Say what you could
not check. If nothing is wrong, say so.
```

- **`name`** is how you call it: "use the design-reviewer agent".
- **`description`** tells Claude when to hand work over. Keep it brief, since it is loaded in every session.
- **`tools`** lists what it can use. Leave it out and the agent gets everything. A reviewer with no Edit tool is far less likely to fix what it should have reported.
- **`model`** and **`effort`** let a simple job run on a lighter setting.
- **`isolation: worktree`** gives it a separate copy of the repository, so two agents can build without overwriting each other.
- **The body** is its whole job description. It hasn't seen your conversation, so write it for a capable stranger.

## Roles that earn their place

Three agents come with this playbook. Copy any of them from [the list in the README](../README.md#install-it):

- **design-reviewer** compares finished work with `DESIGN.md`.
- **accessibility-reviewer** checks a page against WCAG 2.2 AA and separates what it tested from what needs a person.
- **evidence-checker** traces quotes and numbers back to their source before anyone presents them.

All three check work and none of them make it. The maker and the checker should be different, and a checker needs few permissions.

## Running several at once

Parallel agents are useful when the pieces don't touch: three directions for one screen, or tests for five separate modules. A few limits keep it manageable:

- Give each set of files one owner. Two builders in one file will overwrite each other.
- Use `claude --worktree <name>` for parallel sessions that edit code.
- Start only as many as you can review. If you can read three diffs today, a fourth agent is making a queue.
- Read the diff, whatever the report says. Your name is on the commit.

## In short

- [ ] The job is self-contained and ends in a report.
- [ ] The description says when to call it, in one or two sentences.
- [ ] Tools are limited to what the job needs.
- [ ] The body makes sense to someone who missed the conversation.
- [ ] The maker and the reviewer are different agents.

## Try it

**20 minutes.** Copy `agents/design-reviewer.md` into `.claude/agents/`. Ask for a review of the last screen you shipped. Remove the instructions behind any finding you would ignore, then run it again.
