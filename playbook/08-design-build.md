---
title: Design and build
order: 8
summary: Turn the chosen direction into finished screens and code, with every state covered and no more than the job needs.
figure: tracer
---

One direction has won. From here the work gets narrower and more exact, and design and engineering stop being separate phases. The same session can adjust a layout, build the component and show you both.

## Agree the plan

Start a fresh session, point it at the brief and the decision note, and use plan mode. Ask for the files it expects to change, the components it will reuse, what it has to create, and the order of work.

Read the plan for size. If it adds a library, a new pattern or an option nobody asked for, take it out now. Removing a line from a plan is free.

## Design with the system

Give Claude the real source. With the Figma connection it can read the frame, its variables and its components. With [`DESIGN.md`](05-design-md.md) it knows what they are for. A screenshot alone leaves it guessing at every value.

Work in small rounds with specific notes:

| Vague | Specific |
|---|---|
| Make it feel more premium | Reduce the text to two sizes and double the space above the total |
| The table is busy | Remove the vertical lines and right-align the amounts |
| Improve the empty state | Say why it is empty and offer the one action that fixes it |

Change one thing per round when you are judging a visual detail. With five changes at once, you can't tell which one worked.

## Build every state

Most unfinished work is missing a state nobody drew. Go through this list for each component, and let the `state-check` skill find what you missed:

- **Default, hover, focus, active, disabled**
- **Loading:** does the layout jump when the content arrives?
- **Empty:** first use and no results are different situations
- **Error:** what happened, and what can the person do now?
- **Partial:** some of the data arrived
- **Extreme:** the longest name, the largest number, one item, thousands

Build the component alone before you put it in a page. If your team uses Storybook, write the story with all its states first. It serves as the specification, the test and the documentation.

## Write less code

Generated code is quick to make and slow to own. Before accepting something new, go down this list and stop at the first yes:

1. Can we skip it?
2. Does the codebase already have it?
3. Does the browser or the language do it?
4. Does something already installed do it?
5. Can it be one clear line?

Only after five noes should Claude write the smallest version that works. Don't apply this to validation, error handling, security or accessibility. Those stay.

## Use motion with a reason

Motion should show where something came from, confirm an action or soften a change. Keep interface transitions short, usually under 300 milliseconds, and skip animation on things people do many times a day. Respect the reduced-motion setting from the first version.

## Keep the loop tight

Ask Claude to run the page, look at it and compare it with the design before it comes back to you. `/run` launches the project, and `/verify` confirms a change in the running app. Commit at each step that works, so going back is cheap.

## The decision

**A person says what finished means**, before the work starts. Write it in the brief: which states, which screen sizes, which checks.

## In short

- [ ] The plan names the files, the reused components and anything new.
- [ ] Claude worked from the real design source, not a screenshot.
- [ ] Every component has its full set of states.
- [ ] Nothing was added that the brief didn't ask for.
- [ ] Claude looked at the running page before saying it was done.

## Try it

**45 minutes.** Choose one component you shipped recently and run `state-check` on it. Build the missing state that people are most likely to see.

## Skills for this stage

`impeccable` | `figma-generate-library` | `design-critique` | `figma-code-connect` | `figma-design-to-code` | `emil-design-eng` | `mobile-native` | `pick-ui-library` | `animate` | `find-animation-opportunities` | `ux-copy`. Links are in [chapter 11](11-my-setup.md).
