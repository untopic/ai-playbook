---
title: SKILL.md
order: 3
summary: A skill is a procedure Claude loads only when it needs it. How to write one that starts at the right time and does the job.
figure: cartridge
---

A skill is a folder with a `SKILL.md` file inside. It holds something you would otherwise paste into the chat again and again: how your team reviews a screen, writes release notes or names components.

## How a skill loads

Claude sees the **name and description** of each available skill in every session. It reads the **body** only when the task matches, or when you type `/skill-name`. Other files in the folder load later still, when the body points to them.

So a skill has three levels: an advert, a procedure and a reference shelf. A long checklist costs almost nothing until the day you need it.

## Decide whether you need one

Write a skill when you have done the same multi-step job three times and the steps were the same. Skip it when:

- it is a fact Claude needs all the time (put it in `CLAUDE.md`);
- it must happen every time without fail (use a hook);
- it is a one-off (just ask);
- a good one already exists (see [chapter 11](11-my-setup.md)).

## Anatomy of the file

```markdown
---
name: state-check
description: Finds the states a component or screen is missing. Use when a UI is being designed, built or reviewed, or when someone asks about empty, loading or error states.
---

# State check

1. Read the component and everything that renders it.
2. List the states it can be in, using the table below.
3. For each state, point to the line that handles it, or mark it missing.
4. Show the missing states, most likely to be seen first.

Done when every state is marked handled, missing or not applicable,
with a reason.

For wording in error and empty states, read [copy.md](copy.md).
```

Four parts do the work:

1. **The description** decides when the skill starts. Say what it does, then when to use it, in the words people really use. Put the main use first, because long descriptions are cut short in the list Claude sees.
2. **The steps** are in order, one action each. Claude already knows what accessibility is, so skip the essay and say what to do.
3. **The finish line** is something Claude can check. "Review the screen" lets it stop early. "Every state is marked handled, missing or not applicable" doesn't.
4. **The pointers** name other files and say when to read them. Keep `SKILL.md` under 500 lines and move the rest out.

## Choose who can start it

| Frontmatter | You | Claude | Good for |
|---|---|---|---|
| Nothing extra | Yes | Yes | Most skills |
| `disable-model-invocation: true` | Yes | No | Anything with side effects: deploy, publish, send |
| `user-invocable: false` | No | Yes | Background knowledge |

Three more fields are worth knowing. `allowed-tools` lists tools the skill can use without asking you. `paths` limits it to certain files. `context: fork` runs it in a separate agent, so a noisy job stays out of your conversation.

Field names must match exactly. Claude Code ignores a field it doesn't recognise and won't tell you.

## Choose where it lives

| Place | Who gets it |
|---|---|
| `~/.claude/skills/<name>/SKILL.md` | You, in every project on this computer |
| `.claude/skills/<name>/SKILL.md` | Everyone who works in the repository |
| A plugin | Anyone who installs it |

## Test it like a feature

A skill can start at the right moment and still not help. Compare:

1. Collect three or four real requests. Include one that should *not* start it.
2. Run each in a fresh session with the skill, and again with it off.
3. If the results are the same, delete the skill.
4. If it starts at the wrong time, fix the description. If it starts and does the wrong thing, fix the steps.

When it goes wrong in real use, change the skill that day, while you still remember why.

## Read before you install

A skill is a set of instructions that runs with your permissions, sometimes with scripts attached. Open the folder before you install someone else's. Check what it runs, what it sends and where.

## In short

- [ ] The description says what it does and when to use it, main use first.
- [ ] Each step is one action, and the finish line can be checked.
- [ ] Long reference material is in its own file.
- [ ] Skills with side effects can only be started by a person.
- [ ] You compared results with and without it.

## Try it

**30 minutes.** Find something you have pasted into Claude more than twice. Copy [the skill template](../templates/skill-template.md) to `.claude/skills/<name>/SKILL.md`, write the description first, and test it with a request that uses none of the words in the skill's name.
