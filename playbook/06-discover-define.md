---
title: Discover and define
order: 6
summary: Use Claude to get through more evidence, then choose the problem yourself and write it down.
figure: affinity
---

This is the stage where a fast start does the most damage. A convincing prototype of the wrong idea is harder to stop than a sentence about it, so spend the first hour on the problem.

## Collect the evidence

Give Claude the raw material: interview transcripts, support tickets, survey answers, analytics, past decisions. It is good at reading all of it without getting bored, and at finding the interview that disagrees with the others.

Ask for themes with their evidence attached:

```text
Read every transcript in docs/research. Group what people said into
themes. For each theme give the number of people, two exact quotes with
the file they came from, and anything that contradicts it. Finish with
what these interviews can't tell us.
```

Then check the quotes. A model can tidy a sentence or merge two people into one. Ask the [evidence-checker agent](../agents/evidence-checker.md) to find every quote and number in its source, and drop what it can't find.

What Claude can't give you is the research that hasn't happened. It can help plan interviews and write the discussion guide. A synthetic user tells you what is likely to be said, which is the part you already knew.

## Look at what exists

Ask for a comparison of how others handle the same moment, with a link and a screenshot for each claim. Compare one task, such as "recover a failed payment", since whole products are too big to compare usefully. Finish with what you would copy, what you would avoid and what nobody does.

## Separate needs from solutions

Requests often arrive as solutions. "Add a dashboard" might mean "I can't tell whether my order is late". Before you define anything, sort what you heard:

| Type | Question to ask |
|---|---|
| Goal | What changes if this works? |
| Need | What is the person trying to do? |
| Constraint | What can't move, and who says so? |
| Preference | Would anyone object if we did it differently? |

Claude is useful here as a sceptic. Ask it which of your constraints are really preferences.

## Get interviewed

You know more than you have written down. Ask Claude to question you until it could write the brief itself:

```text
Interview me about this feature, one question at a time. Push back on
vague answers. Stop when you could write the brief without guessing,
then write it to docs/brief.md.
```

The `frame-brief` skill in this playbook does this, and Matt Pocock's `grill-me` is a tougher version.

## Write the brief

Keep it to one page. [The template](../templates/brief.md) has these parts:

1. **Problem:** who has it, when, and what it costs them.
2. **Evidence:** what you know, with sources, and what you are assuming.
3. **Outcome:** the change you expect and how you will measure it.
4. **Limits:** what is out of scope, and what can't be traded away.
5. **Finish line:** what has to be true to call it done.

Add a guardrail measure beside the target. If you want faster sign-up, also watch how many people finish and how many come back confused.

Save the brief in the project, then start the next stage in a fresh session that reads it. If Claude can't work from the file alone, the file is missing something.

## The decision

**A person chooses the problem.** Claude can rank opportunities and argue for each one. It doesn't know which customer you promised something to last week.

## In short

- [ ] Every theme has a count, quotes and a source you checked.
- [ ] You wrote down what the evidence can't tell you.
- [ ] Solutions have been turned back into needs.
- [ ] The brief fits on a page and includes a finish line and a guardrail.
- [ ] One named person agreed the problem.

## Try it

**30 minutes.** Take a feature already on your roadmap. Ask Claude to interview you about it, one question at a time. Notice the first question you can't answer, because that is your next piece of research.

## Skills for this stage

`layers-user-needs` | `user-research` | `competitive-brief` | `synthesize-research` | `grill-me` | `write-spec`. Links are in [chapter 11](11-my-setup.md).
