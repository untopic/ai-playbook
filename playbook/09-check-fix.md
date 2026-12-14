---
title: Check and fix
order: 9
summary: Building got faster and reviewing didn't. Make the checks automatic, the reviewer independent and the evidence visible.
figure: dial
---

When everyone can produce more, review becomes the slow part. The answer is to let machines check what machines can check, so that people spend their attention on the questions that need a person.

## Set up layers

Each layer catches what the one before it can't:

| Layer | Catches | Who runs it |
|---|---|---|
| Types, lint, tests | Broken code, broken rules | Claude, on every change |
| The running page | Things that pass tests and look wrong | Claude, with a browser |
| A fresh reviewer | Mistakes the author can't see | A separate agent |
| A person | Whether it is right, and good | You |

If a check must pass before Claude can stop, make it a `Stop` hook in `.claude/settings.json`. If it must pass before anything merges, put it in CI.

## Try to break it

Tests usually cover what the author thought of. Ask for the rest:

```text
Try to break this screen. Use the longest realistic content, no
content, right-to-left text, 200% zoom, a 320px screen, a slow
connection and a failed request. Show a screenshot for each problem.
```

## Check accessibility in two passes

Automated tools are quick at finding contrast, missing labels and broken structure. They miss a lot: whether the focus order makes sense, whether an error is announced, whether the label says anything useful.

Use the first pass for what can be measured and the second for what needs a person with a keyboard and a screen reader. The [accessibility-reviewer agent](../agents/accessibility-reviewer.md) reports these separately, so a clean first pass never looks like a complete one.

Contrast is a good example of a check with a real threshold. Normal text needs a ratio of at least 4.5 to 1. The gauge at the top of this page uses the same formula as the testing tools.

## Use a reviewer who wasn't there

The session that wrote the code is a poor judge of it. `/code-review` looks at the diff in a separate context. For interface work, use the [design-reviewer agent](../agents/design-reviewer.md).

Tell the reviewer what to look for and what to ignore. A reviewer asked to find problems will always find some, and fixing every one leads to code nobody needed.

```text
Use a subagent to review this diff against docs/brief.md. Report
requirements that are missing and bugs that affect people. Skip style.
```

## Fix the cause

When something breaks, the quick patch is tempting and Claude is good at producing one. Ask for the cause first:

1. **Reproduce it.** Write the steps, or better, a failing test.
2. **Find the cause.** Say what is happening and which evidence shows it.
3. **Fix it once**, in the place every caller goes through.
4. **Prove it.** The failing test passes, and so do the others.

After two failed fixes, stop. The session is now full of wrong theories. Write down what you ruled out, then start a fresh one with only that note.

## Ask for proof

"All tests pass" is a claim. Ask for the command and its output, or the screenshot. Ask what wasn't checked too. An honest list of gaps is more useful than a confident summary.

## The decision

**A person decides whether it is good enough.** A list of passed checks tells you nothing is obviously broken. Whether the thing is clear, useful and worth people's time is still your call.

## In short

- [ ] Claude can run the checks without you.
- [ ] Someone tried to break it with extreme content.
- [ ] Accessibility had an automated pass and a human one.
- [ ] The reviewer didn't write the code.
- [ ] Every "done" came with evidence and a list of what wasn't checked.

## Try it

**30 minutes.** Take the last thing you finished. Ask a fresh session to break it using the prompt above. Fix the worst finding at its cause.

## Skills for this stage

`break-ui` | `accessibility-review` | `review-animations` | `verification-before-completion` | `systematic-debugging`. Links are in [chapter 11](11-my-setup.md).
