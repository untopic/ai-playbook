---
title: Structure and explore
order: 7
summary: Map the flow, then make many rough versions in real code and keep two or three.
figure: carousel
---

You have a problem and a brief. Now find out what could solve it. The aim is range, so this is the time for rough work that nobody is attached to.

## Map the flow before the screens

Ask Claude for the flow as plain text: the places a person visits, what they can do in each one, and where each action leads. A list is quick to change, and it shows gaps that a nice screen would hide.

```text
Read docs/brief.md. Map the flow as places, actions and where each
action leads. Then list what can go wrong in each place: nothing to
show, too much to show, slow, failed, not allowed, left halfway.
```

The second half of that prompt is worth the most. A model is patient enough to consider the case where someone closes the tab during step three.

## Ask for different, not more

Ten versions of one idea is one idea. Give each version a different approach to the problem:

```text
Propose ten ways to solve this, each based on a different principle.
One line each: the principle, who it suits best, and what it gives up.
Include one with no new screen and one you expect me to reject.
```

Read the ten lines, choose three or four and build only those. Parts of the others usually find their way back in.

## Prototype in code

For anything with behaviour, a prototype in the browser teaches you more than a picture. You can type into it, break it and put it in front of someone the same day. Figma is still the faster place to compare layouts side by side and to work through the visual details.

Three rules keep prototypes honest:

1. **Use your own components.** Point Claude at the design system first, or you will be judging someone else's taste. Ask it to mark anything it had to invent.
2. **Use untidy data.** Long names, missing photos, one result, four thousand results. Neat data makes every layout look right.
3. **Treat the code as throwaway.** Keep it on its own branch that never gets merged. If an idea wins, rebuild it properly from what you learned.

To compare versions, ask for one page with a switcher, so the same data and the same screen size sit behind each option.

## Put it in front of people

Share a link with a question, such as "Can you find out why the payment failed?". "What do you think?" gets you opinions. Five people trying a task will show you more than a round of comments.

Claude can write the test script, take notes from the recording and compare what people did with what you expected. Watch at least two sessions yourself.

## Cut

Choose two or three to take forward, then one. For each version you drop, write one line saying why. That note saves you from exploring it again in six months, and it gives Claude a record to read. [A decision note](../templates/decision.md) takes two minutes.

If the prototype surprised you, go back to the brief. Finding out that the problem was wrong is a good result from a day's work.

## The decision

**A person chooses the direction.** Ask Claude to argue against your favourite before you commit.

## In short

- [ ] The flow exists as text, with its failure cases.
- [ ] The options differ in principle.
- [ ] Prototypes use real components and untidy data.
- [ ] Somebody outside the team tried a task.
- [ ] Each dropped option has a one-line reason.

## Try it

**60 minutes.** Take one screen from your product. Ask for ten principles in one line each, build two of them behind a switcher, and show both to a colleague with a task to finish. Write down what surprised you.

## Skills for this stage

`layers-interaction-flow` | `layers-surface` | `prototype` | `design-dna`. Links are in [chapter 11](11-my-setup.md).
