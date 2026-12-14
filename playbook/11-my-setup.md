---
title: My setup
order: 11
summary: The skills I work with. Thirty I recommend, in the order the work happens, and how to install them.
figure: cabinet
---

This is the setup behind the first ten chapters. I have 344 skills and commands installed, which is far more than anyone needs. Thirty of them do most of the work, and you could start with five.

## Start with five

If you install nothing else:

1. **`grill-me`** questions a plan until the weak parts show.
2. **`layers-interaction-flow`** maps the flow and its failure cases before any visuals.
3. **`impeccable`** designs, critiques and polishes an interface.
4. **`break-ui`** tests a screen with content you didn't plan for.
5. **`verification-before-completion`** asks for proof before anything is called done.

## The thirty, in order

**Core** skills suit most projects. **Extra** ones are for when a project needs them. Skills marked † only run when you type their name. Claude can start the others when they fit the task.

| Step | Skill | I use it to | Tier |
|---|---|---|---|
| Discover | [`layers-user-needs`](https://github.com/jamiemill/layers-skills/tree/main/skills/layers-user-needs) | Find the user needs worth solving | Core |
|  | [`user-research`](https://github.com/anthropics/knowledge-work-plugins/tree/main/design/skills/user-research) | Plan and run the research | Core |
|  | [`competitive-brief`](https://github.com/anthropics/knowledge-work-plugins/tree/main/product-management/skills/competitive-brief) | See how competitors handle the same problem | Extra |
|  | [`synthesize-research`](https://github.com/anthropics/knowledge-work-plugins/tree/main/product-management/skills/synthesize-research) | Turn interviews and surveys into insights | Extra |
| Define | [`grill-me`](https://github.com/mattpocock/skills/tree/main/skills/productivity/grill-me) † | Challenge the idea before committing to it | Core |
|  | [`write-spec`](https://github.com/anthropics/knowledge-work-plugins/tree/main/product-management/skills/write-spec) | Write the idea up as a spec | Core |
|  | [`layers-product-strategy`](https://github.com/jamiemill/layers-skills/tree/main/skills/layers-product-strategy) | Link user needs to business outcomes | Extra |
|  | [`to-tickets`](https://github.com/mattpocock/skills/tree/main/skills/engineering/to-tickets) † | Split an agreed spec into tasks | Extra |
| Structure | [`layers-interaction-flow`](https://github.com/jamiemill/layers-skills/tree/main/skills/layers-interaction-flow) | Map flows and edge cases before visuals | Core |
|  | [`layers-surface`](https://github.com/jamiemill/layers-skills/tree/main/skills/layers-surface) | Check wording, consistency and hierarchy on a screen | Extra |
| Explore | [`prototype`](https://github.com/emilkowalski/skills/tree/main/skills/prototype) † | Compare several real versions side by side | Core |
|  | [`design-dna`](https://github.com/zanwei/design-dna) | Capture the style of a reference you like | Extra |
| Design | [`impeccable`](https://github.com/pbakaus/impeccable/tree/main/.claude/skills/impeccable) | Design, critique and polish an interface | Core |
|  | [`figma-generate-library`](https://github.com/figma/mcp-server-guide/tree/main/skills/figma-generate-library) | Build a design system in Figma | Core |
|  | [`design-critique`](https://github.com/anthropics/knowledge-work-plugins/tree/main/design/skills/design-critique) | Get structured feedback before showing the work | Extra |
|  | [`figma-code-connect`](https://github.com/figma/mcp-server-guide/tree/main/skills/figma-code-connect) | Map Figma components to real code | Extra |
| Build | [`figma-design-to-code`](https://github.com/figma/mcp-server-guide/tree/main/skills/figma-design-to-code) | Turn a Figma design into code | Core |
|  | [`emil-design-eng`](https://github.com/emilkowalski/skills/tree/main/skills/emil-design-eng) | Get the small interface details right | Core |
|  | [`mobile-native`](https://github.com/emilkowalski/skills/tree/main/skills/mobile-native) | Make a web app feel right on a phone | Extra |
|  | [`pick-ui-library`](https://github.com/emilkowalski/skills/tree/main/skills/pick-ui-library) † | Choose a library for a chart, menu or toast | Extra |
| Motion | [`animate`](https://github.com/emilkowalski/skills/tree/main/skills/animate) | Build an animation | Core |
|  | [`review-animations`](https://github.com/emilkowalski/skills/tree/main/skills/review-animations) † | Check the motion before shipping | Core |
|  | [`find-animation-opportunities`](https://github.com/emilkowalski/skills/tree/main/skills/find-animation-opportunities) | Find where motion would help | Extra |
| Check | [`break-ui`](https://github.com/emilkowalski/skills/tree/main/skills/break-ui) | Test the interface with messy, extreme data | Core |
|  | [`accessibility-review`](https://github.com/anthropics/knowledge-work-plugins/tree/main/design/skills/accessibility-review) | Check accessibility against WCAG 2.1 AA | Core |
|  | [`verification-before-completion`](https://github.com/obra/superpowers/tree/main/skills/verification-before-completion) | Ask for proof that the work is done | Core |
| Fix | [`systematic-debugging`](https://github.com/obra/superpowers/tree/main/skills/systematic-debugging) | Find the cause before changing code | Core |
| Write | [`ux-copy`](https://github.com/anthropics/knowledge-work-plugins/tree/main/design/skills/ux-copy) | Write or review interface copy | Core |
|  | [`humanizer`](https://github.com/blader/humanizer) | Make text sound like you | Core |
| Hand over | [`handoff`](https://github.com/mattpocock/skills/tree/main/skills/productivity/handoff) † | Continue a long conversation in a new one | Extra |

## Install them

Most of these come from a few repositories. Some are packaged as Claude Code plugins, which is the easiest route. Type these in Claude Code:

```text
/plugin install superpowers@claude-plugins-official
/plugin install mattpocock-skills@claude-plugins-official
/plugin install figma@claude-plugins-official
```

Others need their marketplace added first:

```text
/plugin marketplace add anthropics/knowledge-work-plugins
/plugin install design@knowledge-work-plugins
/plugin install product-management@knowledge-work-plugins

/plugin marketplace add emilkowalski/skills
/plugin install emil@emilkowalski

/plugin marketplace add pbakaus/impeccable
/plugin install impeccable@impeccable

/plugin marketplace add blader/humanizer
/plugin install humanizer@humanizer
```

The last two sources aren't plugins, so copy their skills in from your terminal:

```bash
npx skills add jamiemill/layers-skills
```

```bash
npx skills add zanwei/design-dna
```

Use one route per source. If you install the same skills both ways, Claude sees each of them twice.

## How I use them

- **One skill per decision.** I start a skill when I reach its step. Loading five at once gives Claude five opinions to reconcile.
- **Type the important ones.** Claude often finds the right skill by itself. For the steps that matter I type the name, so I know it ran.
- **Keep one for each job.** When two skills overlap, I try both on the same task and remove the one I would not miss.
- **Read before installing.** I open the folder and look at any scripts. A skill runs with my permissions.
- **Clean up monthly.** `/doctor` lists skills I haven't used. Each one I remove makes the others easier for Claude to find.

## The illustrations

The machines at the top of each chapter are made with [`anatomy`](https://github.com/wheresryan22/anatomy), a skill by Ryan that explains an idea as a working isometric object. Drag across them or use the arrow keys.

## Everything else

The [full inventory](../ai-skills.md) lists every skill I have installed, grouped by the kind of work, with a link to each source. It was taken on 13 December 2026.

## Try it

**20 minutes.** Install two skills from the list, one for a step you enjoy and one for a step you avoid. Use both on real work this week. Keep whichever changed the result.
