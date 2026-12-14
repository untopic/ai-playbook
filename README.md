# Product Design Engineering AI Playbook

A guide to using Claude Code across product design and engineering, with the skills, agents and templates to go with it.

**The AI suggests, you decide.** Everything here follows from that.

**[Read it on the website](https://untopic.github.io/ai-playbook/)**, or open the chapters below.

## Read it

| | Chapter | What it covers |
|---|---|---|
| 1 | [Principles](playbook/01-principles.md) | Six habits, and the whole loop on one page |
| 2 | [Workspace](playbook/02-workspace.md) | `CLAUDE.md`, connections and permissions |
| 3 | [SKILL.md](playbook/03-skill-md.md) | Procedures Claude loads when it needs them |
| 4 | [Agent files](playbook/04-agent-md.md) | Specialists with their own context and tools |
| 5 | [DESIGN.md](playbook/05-design-md.md) | Your visual system, for people and agents |
| 6 | [Discover and define](playbook/06-discover-define.md) | Evidence, interviews and the brief |
| 7 | [Structure and explore](playbook/07-structure-explore.md) | Flows, options and prototypes |
| 8 | [Design and build](playbook/08-design-build.md) | Screens, states and less code |
| 9 | [Check and fix](playbook/09-check-fix.md) | Reviews, accessibility and debugging |
| 10 | [Ship and share](playbook/10-ship-share.md) | Pull requests, and bringing the team along |
| 11 | [My setup](playbook/11-my-setup.md) | Thirty skills I recommend, and how to install them |
| 12 | [Ongoing projects](playbook/12-ongoing-projects.md) | What is general, what you reuse, and what belongs to one project |
| 13 | [Sources](playbook/13-sources.md) | The articles and projects behind each chapter |

Short of time? Read 1, then 3, 4 and 5.

## Install it

The skills and agents install together as a Claude Code plugin. In Claude Code, type:

```text
/plugin marketplace add untopic/ai-playbook
/plugin install ai-playbook@ai-playbook
```

To copy only the skills into a project, run this in your terminal:

```bash
npx skills add untopic/ai-playbook
```

| Skill | Use it to |
|---|---|
| [`frame-brief`](skills/frame-brief/SKILL.md) | Get interviewed, and end with a one-page brief |
| [`write-design-md`](skills/write-design-md/SKILL.md) | Write a `DESIGN.md` from your real code |
| [`state-check`](skills/state-check/SKILL.md) | Find the states a screen is missing |

| Agent | Use it to |
|---|---|
| [`design-reviewer`](agents/design-reviewer.md) | Compare finished work with `DESIGN.md` |
| [`accessibility-reviewer`](agents/accessibility-reviewer.md) | Check a page against WCAG 2.2 AA |
| [`evidence-checker`](agents/evidence-checker.md) | Trace quotes and numbers to their source |

## Copy a template

[`CLAUDE.md`](templates/CLAUDE.md) | [skill](templates/skill-template.md) | [agent](templates/agent.md) | [`DESIGN.md`](templates/DESIGN.md) | [brief](templates/brief.md) | [decision note](templates/decision.md)

## What's in the repository

```text
playbook/       the chapters, in Markdown. The website reads these files.
skills/         skills you can install
agents/         agents you can install
templates/      files to copy into a project
ai-skills.md    every skill in my setup, with sources
site/           the website (Astro) and the illustrations
scripts/        one check to run before you open a pull request
```

Every change to `main` publishes the [website](https://untopic.github.io/ai-playbook/). To run it on your computer:

```bash
cd site && npm install && npm run dev
```

## Contribute

Corrections, better examples and stories of what didn't work are all welcome. Start with [CONTRIBUTING.md](CONTRIBUTING.md).

## Credits

Written by [Miguel Medina](https://www.untopic.com). The structure of this repository is inspired by Monika Zapisek's [design-engineering-playbook](https://github.com/monikazapisek/design-engineering-playbook). The illustrations are made with Ryan's [anatomy](https://github.com/wheresryan22/anatomy). The articles and projects behind each chapter are in [Sources](playbook/13-sources.md).

[MIT licence](LICENSE)
