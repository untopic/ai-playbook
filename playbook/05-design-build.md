---
title: Design and build
order: 5
summary: Turn the chosen direction into finished screens and code, with every state covered and no more than the job needs.
figure: tracer
---

One direction has won. From here the work gets narrower and more exact and design and engineering stop being separate phases. The same session can adjust a layout, build the component and show you both.

## Agree the plan

Start a fresh session, point it at the brief and the decision note and use plan mode. Ask for the files it expects to change, the components it will reuse, what it has to create and the order of work.

Read the plan for size. If it adds a library, a new pattern or an option nobody asked for, take it out now. Removing a line from a plan is free.

## Design with the system

Give Claude the real source. With the Figma connection it can read the frame, its variables and its components. With [`DESIGN.md`](02-workspace.md#designmd) it knows what they are for. A screenshot alone leaves it guessing at every value.

Work in small rounds with specific notes:

| Vague | Specific |
|---|---|
| Make it feel more premium | Reduce the text to two sizes and double the space above the total |
| The table is busy | Remove the vertical lines and right-align the amounts |
| Improve the empty state | Say why it is empty and offer the one action that fixes it |

Change one thing per round when you are judging a visual detail. With five changes at once, you can't tell which one worked.

## Build every state

Most unfinished work is missing a state nobody drew. Go through this list for each component and let the `state-check` skill find what you missed:

- **Default, hover, focus, active, disabled**
- **Loading:** does the layout jump when the content arrives?
- **Empty:** first use and no results are different situations
- **Error:** what happened and what can the person do now?
- **Partial:** some of the data arrived
- **Extreme:** the longest name, the largest number, one item, thousands

Build the component alone before you put it in a page. If your team uses Storybook, write the story with all its states first. It serves as the specification, the test and the documentation.

> **With Chromatic.** Write one story for each state on the list above. Chromatic turns every story into a snapshot and compares it on each pull request, so a missing state shows up as a missing story. Ask Claude to write the stories before the page and to name each one after the state it shows: `Loading`, `Empty`, `Error`, `LongestName`. Keep Storybook open while you work. Reaching a state there is quicker than reaching it in the app.

## Use motion with a reason

Motion is a signal, not decoration. Give every animation one job and drop the ones that have none:

- **Orientation:** show where something came from or went, such as a panel that slides in from the button that opened it.
- **Feedback:** confirm that an action landed, such as a press, a save or a copied link.
- **Continuity:** soften a change so the person keeps their place, such as a list that reorders or content that arrives.

Skip motion on things people do many times a day. A menu opened a hundred times a day should simply open. The same goes for anything driven by the keyboard.

Keep it short and match the curve to what is happening:

| Case | Duration | Easing |
|---|---|---|
| Small feedback: a press, a toggle, a tooltip | 100 to 200 ms | ease-out |
| Something entering: a menu, a modal, a toast | 200 to 300 ms | ease-out |
| Something leaving | Shorter than its entrance | ease-out |
| Something moving across the screen | 200 to 300 ms | ease-in-out |

Animate `transform` and `opacity` only. They stay smooth on a slow phone, while width, height or position make the browser redo the layout on every frame. Let every animation be interrupted: if the person closes a menu while it is opening, it reverses from where it is.

Respect the reduced-motion setting from the first version. Reduced doesn't mean none. Replace movement with a short fade so the change is still visible.

Ask Claude for the reason along with the code:

```text
For each animation you add, say what it tells the person and what
happens with reduced motion. Give its duration and easing. Skip any
animation that has no reason.
```

Judge motion in the browser, not in the code. Slow it down in the developer tools to see each frame, then watch it at full speed several times in a row. If it feels slow by the third time, shorten it or remove it.

### Make motion part of the system

Durations and curves are tokens, just like colours. Without them every screen picks its own numbers and the product feels uneven. Keep the set small:

- **Three or four durations**, named by role rather than by value, such as `fast`, `base` and `slow`.
- **Two or three curves:** one for things that enter or respond, one for things that move across the screen.
- **A few named patterns:** how a modal enters, how a toast leaves, how a list reorders. Each one lists its tokens and what it becomes with reduced motion.

Put the values where your other tokens live. Explain the rules in [`DESIGN.md`](02-workspace.md#designmd), under their own heading: the job each pattern does and where nothing moves.

```markdown
## Motion
**Fast** (150 ms, ease-out) answers a press or a toggle.
**Base** (250 ms, ease-out) brings in menus, modals and toasts.
Nothing animates in data tables or after a keyboard shortcut.
With reduced motion, every pattern becomes a 150 ms fade.
```

Then hold Claude to it, the same as with colour: only these tokens and these patterns, and stop to ask before adding a new one.

### Skills for motion

| Moment | Skill |
|---|---|
| Decide what should move and what shouldn't | [`find-animation-opportunities`](https://github.com/emilkowalski/skills/tree/main/skills/find-animation-opportunities) |
| Find the right name for the effect you have in mind | [`animation-vocabulary`](https://github.com/emilkowalski/skills/tree/main/skills/animation-vocabulary) |
| Build it | [`animate`](https://github.com/emilkowalski/skills/tree/main/skills/animate) |
| Turn motion designed in Figma into code | [`figma-implement-motion`](https://github.com/figma/mcp-server-guide/tree/main/skills/figma-implement-motion) |
| Check it before you ship | [`review-animations`](https://github.com/emilkowalski/skills/tree/main/skills/review-animations) |
| Fix an animation that stutters | [`animation-performance`](https://github.com/emilkowalski/skills/tree/main/skills/animation-performance) |
| Audit the motion across a whole product | [`improve-animations`](https://github.com/emilkowalski/skills/tree/main/skills/improve-animations) |

You will find them all in the [skills list](../ai-skills.md).

## Keep the loop tight

Ask Claude to run the page, look at it and compare it with the design before it comes back to you. `/run` launches the project and `/verify` confirms a change in the running app. Commit at each step that works, so going back is cheap.

## The decision

**A person says what finished means**, before the work starts. Write it in the brief: which states, which screen sizes, which checks.

## Skills for this stage

`impeccable` | `figma-generate-library` | `design-critique` | `figma-code-connect` | `figma-design-to-code` | `emil-design-eng` | `mobile-native` | `pick-ui-library` | `animate` | `find-animation-opportunities` | `ux-copy`. Links are in [chapter 8](08-my-setup.md).
