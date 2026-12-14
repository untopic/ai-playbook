---
title: Principles
order: 1
summary: The AI suggests, you decide. Six habits that hold across every stage of the work.
figure: press
---

Claude Code can read your research, draw ten versions of a screen, write the component and open the pull request. None of that tells you whether the work was worth doing. This playbook is about putting a fast, tireless collaborator to work while the judgement stays with the people who answer for the result.

## You decide

Treat everything Claude produces as a proposal. It can draft the problem statement, but you choose the problem. It can say a design passes, but you look at the design.

This is easier when the decision points are agreed before the work starts. In this playbook there are five: which problem to solve, which direction to take, what counts as finished, whether the result is good enough, and whether it ships. Claude prepares each one. A named person makes it.

## Start with the brief

Most disappointing results come from a missing brief. Four short parts are enough:

1. **The job.** What you want made or changed.
2. **The reason.** Who it is for and what it should change for them.
3. **The rules.** What must stay true: the design system, the deadline, the parts of the code to leave alone.
4. **The finish line.** How both of you will know it is done.

When the result is wrong, fix the brief before you send a string of corrections. In Claude Code, `/rewind` takes the conversation and the code back to an earlier point, so you can try again with a better one.

## Give it a check to run

Claude stops when the work looks finished. Without a check, "looks finished" is all it has. A test, a linter, a type check or a screenshot beside the design gives it something that comes back pass or fail, so it can correct itself before you get involved.

Ask for evidence with every claim: the command and its output, the screenshot, the quote with its source. Reading evidence is quicker than repeating the work.

## Go wide, then cut hard

A second option costs almost nothing now, so ask for several and make them differ in approach. A change of colour doesn't count. Then cut. Ten prototypes only help if you learn something from them, and most teams already have more output than attention to review it.

## Match control to risk

Let small, reversible work run without interruption. Slow down for anything that is hard to undo or that touches people's money, data or access.

| Kind of work | How much freedom |
|---|---|
| Reading, searching, summarising | Let it run |
| Edits on a branch | Let it run, then read the diff |
| New dependency, data change, shared component | Agree the plan first |
| Merging, deploying, messaging people | A person presses the button |

Some things are never traded for speed: safety, consent, privacy and accessibility. Write those down as fixed limits, so nobody has to defend them again in each project.

## Write down what you repeat

If you correct the same thing twice, it belongs in a file. A fact about the project goes in `CLAUDE.md`. A procedure becomes a skill. A visual rule goes in `DESIGN.md`. A rule that can never be broken becomes a hook or a permission, because Claude Code enforces those itself. The next four chapters cover these files.

## The whole loop

The stages below are a map. You will jump back, often from a prototype to the problem, and that is the process working.

| Stage | Claude prepares | You decide | Chapter |
|---|---|---|---|
| Discover and define | Research themes, competitor notes, a draft brief | Which problem is worth solving | [6](06-discover-define.md) |
| Structure and explore | Flows, edge cases, many rough versions | Which direction to take | [7](07-structure-explore.md) |
| Design and build | Screens, components, states, code | What finished means | [8](08-design-build.md) |
| Check and fix | Test results, accessibility findings, root causes | Whether it is good enough | [9](09-check-fix.md) |
| Ship and share | Pull request, decision notes, reusable files | Whether it ships | [10](10-ship-share.md) |

## In short

- [ ] The decision points are named, and each has a person.
- [ ] The brief has a job, a reason, rules and a finish line.
- [ ] Claude has at least one check it can run by itself.
- [ ] You asked for options before you asked for polish.
- [ ] Anything you said twice is now in a file.

## Try it

**15 minutes.** Take a task you are about to start. Write the four-part brief, one short paragraph each, then ask Claude to list what is still unclear before it does anything. Count the questions that would have turned into rework.
