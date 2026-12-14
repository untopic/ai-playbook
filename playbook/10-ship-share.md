---
title: Ship and share
order: 10
summary: Get the work merged safely, learn from it, and turn one person's setup into something the whole team uses.
figure: gates
---

Shipping has two audiences: the people who use the product, and the colleagues who will use what you learned. This chapter covers both.

## Keep the gates

However the code was written, it takes the same road: a branch, a pull request, automated checks, a human review, then a merge. A designer's change and an agent's change go through the same gates as everyone else's.

Start with low-risk work while trust builds: copy, spacing, a missing state. Small pull requests get read. Large ones get approved without being read.

## Write the pull request for the reviewer

Claude can draft it from the diff and the brief. Ask for five things:

1. What changed for the person using it, with before and after images.
2. Why, with a link to the brief.
3. What to look at first.
4. How it was checked, with the output.
5. What is not covered.

Then read the diff yourself before you ask anyone else to. You are the author, whoever typed it.

## Decide how to undo it

Before release, answer three questions. How do we turn this off? Who notices if it goes wrong? What number tells us it worked? Put risky changes behind a flag, and keep deploys and messages to customers in human hands.

## Learn something

Two weeks later, compare what happened with the outcome in the brief. Claude can pull the numbers and read the feedback. Write one paragraph in the decision note: what you expected, what happened, what you would do now. Without this, each project starts from nothing.

## From one setup to a team's

Most teams have one person with a great setup and many people pasting prompts from a chat thread. Closing that gap has little to do with AI and a lot to do with sharing.

- **Start with a pain.** Choose one job everybody dislikes and make it easier. A general "AI workflow" convinces nobody.
- **Put it in the repository.** Skills, agents and `DESIGN.md` get versions, reviews and owners like the rest of the product.
- **Write for the person who knows least.** If the setup guide assumes a terminal, half the design team is already out.
- **Show it.** Ten minutes doing a real task with someone beats a page of documentation.
- **Reserve engineering time.** Shared tools need maintenance, and good intentions won't cover it.
- **Leave some things alone.** If a job is quick and pleasant by hand, keep it that way.

## Package it

Once several people copy the same files, turn them into a plugin. A plugin puts skills, agents and hooks in one install, and one update reaches everybody. This repository is one:

```text
/plugin marketplace add untopic/ai-playbook
/plugin install ai-playbook@ai-playbook
```

To build your own, add `.claude-plugin/plugin.json` beside your `skills/` and `agents/` folders.

## Give every file an owner

Shared instructions go stale, and Claude follows stale ones faithfully. For each shared file, record who owns it and when it was last checked. Delete what nobody used this quarter.

Measure what changes for people: time from idea to a tested prototype, review time, problems found after release. The number of prompts or lines of code says very little.

## The decision

**A person ships it.** Their name is on the merge.

## In short

- [ ] Every change went through a pull request that a person read.
- [ ] The description says what was checked and what wasn't.
- [ ] You know how to turn it off.
- [ ] Two weeks later, someone compares the result with the brief.
- [ ] Shared files have an owner and a review date.

## Try it

**30 minutes.** Ask three colleagues what they paste into Claude most often. Turn the most common answer into a skill in your repository, and do one real task with it beside the person who suggested it.

## Skills for this stage

`handoff` | `to-tickets` | `humanizer`. Links are in [chapter 11](11-my-setup.md).
