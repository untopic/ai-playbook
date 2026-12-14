# My AI skills

The 344 skills and commands installed in my Claude setup, grouped by the kind of work they support, plus 16 built into Claude Code. Inventory taken on 13 December 2026.

Each skill name links to its folder on GitHub. To run one, type `/` followed by its name. Skills marked † only run when you type them; Claude can pick up the others when they fit the task.

**Contents**

- [Recommended](#recommended) (30)
- [Product discovery and strategy](#product-discovery-and-strategy) (10)
- [Planning, specs and alignment](#planning-specs-and-alignment) (13)
- [UX research, flows and evaluation](#ux-research-flows-and-evaluation) (9)
- [Visual design and art direction](#visual-design-and-art-direction) (14)
- [Design systems and handoff](#design-systems-and-handoff) (4)
- [Figma](#figma) (19)
- [Motion and interaction](#motion-and-interaction) (8)
- [Illustration, imagery and graphics](#illustration-imagery-and-graphics) (8)
- [Prototyping and frontend build](#prototyping-and-frontend-build) (7)
- [Engineering: design and execution](#engineering-design-and-execution) (16)
- [Testing, debugging and review](#testing-debugging-and-review) (16)
- [Shipping and operations](#shipping-and-operations) (4)
- [Understanding codebases and learning](#understanding-codebases-and-learning) (11)
- [Writing and content](#writing-and-content) (4)
- [Documents and files](#documents-and-files) (6)
- [Communication and personal productivity](#communication-and-personal-productivity) (13)
- [Working with Claude: skills, plugins and sessions](#working-with-claude-skills-plugins-and-sessions) (18)
- [Product analytics (PostHog)](#product-analytics-posthog) (164)
- [Built into Claude Code](#built-into-claude-code) (16)
- [Not active in Claude Code everywhere](#not-active-in-claude-code-everywhere)
- [Source repositories](#source-repositories)
- [Notes on sources](#notes-on-sources)

## Recommended

The 30 skills to build the workflow around, in the order the work happens. **Core** skills suit most projects; **Extra** ones are for when a project needs them. All of them also appear in the full list below.

| Step | Skill | Use it to | Tier |
|---|---|---|---|
| Discover | [`layers-user-needs:layers-user-needs`](https://github.com/jamiemill/layers-skills/tree/main/skills/layers-user-needs) | Find the user needs worth solving | Core |
| Discover | [`design:user-research`](https://github.com/anthropics/knowledge-work-plugins/tree/main/design/skills/user-research) | Plan and run the research | Core |
| Discover | [`product-management:competitive-brief`](https://github.com/anthropics/knowledge-work-plugins/tree/main/product-management/skills/competitive-brief) | See how competitors handle the same problem | Extra |
| Discover | [`product-management:synthesize-research`](https://github.com/anthropics/knowledge-work-plugins/tree/main/product-management/skills/synthesize-research) | Turn interviews and surveys into insights | Extra |
| Define | [`mattpocock-skills:grill-me`](https://github.com/mattpocock/skills/tree/main/skills/productivity/grill-me) † | Challenge the idea before committing to it | Core |
| Define | [`product-management:write-spec`](https://github.com/anthropics/knowledge-work-plugins/tree/main/product-management/skills/write-spec) | Write the idea up as a spec | Core |
| Define | [`layers-product-strategy:layers-product-strategy`](https://github.com/jamiemill/layers-skills/tree/main/skills/layers-product-strategy) | Link user needs to business outcomes | Extra |
| Define | [`mattpocock-skills:to-tickets`](https://github.com/mattpocock/skills/tree/main/skills/engineering/to-tickets) † | Split an agreed spec into tasks | Extra |
| Structure | [`layers-interaction-flow:layers-interaction-flow`](https://github.com/jamiemill/layers-skills/tree/main/skills/layers-interaction-flow) | Map flows and edge cases before visuals | Core |
| Structure | [`layers-surface:layers-surface`](https://github.com/jamiemill/layers-skills/tree/main/skills/layers-surface) | Check wording, consistency and hierarchy on a screen | Extra |
| Explore | [`prototype:prototype`](https://github.com/emilkowalski/skills/tree/main/skills/prototype) † | Compare several real versions side by side | Core |
| Explore | [`design-dna:design-dna`](https://github.com/zanwei/design-dna) | Capture the style of a reference you like | Extra |
| Design | [`impeccable`](https://github.com/pbakaus/impeccable/tree/main/.claude/skills/impeccable) | Design, critique and polish an interface | Core |
| Design | [`figma:figma-generate-library`](https://github.com/figma/mcp-server-guide/tree/main/skills/figma-generate-library) | Build a design system in Figma | Core |
| Design | [`design:design-critique`](https://github.com/anthropics/knowledge-work-plugins/tree/main/design/skills/design-critique) | Get structured feedback before showing the work | Extra |
| Design | [`figma:figma-code-connect`](https://github.com/figma/mcp-server-guide/tree/main/skills/figma-code-connect) | Map Figma components to real code | Extra |
| Build | [`figma:figma-design-to-code`](https://github.com/figma/mcp-server-guide/tree/main/skills/figma-design-to-code) | Turn a Figma design into code | Core |
| Build | [`emil-design-eng:emil-design-eng`](https://github.com/emilkowalski/skills/tree/main/skills/emil-design-eng) | Get the small interface details right | Core |
| Build | [`mobile-native:mobile-native`](https://github.com/emilkowalski/skills/tree/main/skills/mobile-native) | Make a web app feel right on a phone | Extra |
| Build | [`pick-ui-library:pick-ui-library`](https://github.com/emilkowalski/skills/tree/main/skills/pick-ui-library) † | Choose a library for a chart, menu or toast | Extra |
| Motion | [`animate:animate`](https://github.com/emilkowalski/skills/tree/main/skills/animate) | Build an animation | Core |
| Motion | [`review-animations:review-animations`](https://github.com/emilkowalski/skills/tree/main/skills/review-animations) † | Check the motion before shipping | Core |
| Motion | [`find-animation-opportunities:find-animation-opportunities`](https://github.com/emilkowalski/skills/tree/main/skills/find-animation-opportunities) | Find where motion would help | Extra |
| Check | [`break-ui:break-ui`](https://github.com/emilkowalski/skills/tree/main/skills/break-ui) | Test the interface with messy, extreme data | Core |
| Check | [`design:accessibility-review`](https://github.com/anthropics/knowledge-work-plugins/tree/main/design/skills/accessibility-review) | Check accessibility against WCAG 2.1 AA | Core |
| Check | [`superpowers:verification-before-completion`](https://github.com/obra/superpowers/tree/main/skills/verification-before-completion) | Ask for proof that the work is done | Core |
| Fix | [`superpowers:systematic-debugging`](https://github.com/obra/superpowers/tree/main/skills/systematic-debugging) | Find the cause before changing code | Core |
| Write | [`design:ux-copy`](https://github.com/anthropics/knowledge-work-plugins/tree/main/design/skills/ux-copy) | Write or review interface copy | Core |
| Write | [`humanizer:humanizer`](https://github.com/blader/humanizer) | Make text sound like you | Core |
| Hand over | [`mattpocock-skills:handoff`](https://github.com/mattpocock/skills/tree/main/skills/productivity/handoff) † | Continue a long conversation in a new one | Extra |

## Product discovery and strategy

Working out what is worth building and for whom.

| Skill | What it does | Repository |
|---|---|---|
| [`product-management:brainstorm`](https://github.com/anthropics/knowledge-work-plugins/blob/main/product-management/commands/brainstorm.md) | Think through a product idea or problem with a sharp partner (command) | [anthropics/knowledge-work-plugins](https://github.com/anthropics/knowledge-work-plugins) |
| [`product-management:product-brainstorming`](https://github.com/anthropics/knowledge-work-plugins/tree/main/product-management/skills/product-brainstorming) | Explore problem spaces and challenge assumptions | [anthropics/knowledge-work-plugins](https://github.com/anthropics/knowledge-work-plugins) |
| [`product-management:competitive-brief`](https://github.com/anthropics/knowledge-work-plugins/tree/main/product-management/skills/competitive-brief) | Competitive analysis of a competitor or feature area | [anthropics/knowledge-work-plugins](https://github.com/anthropics/knowledge-work-plugins) |
| [`product-management:synthesize-research`](https://github.com/anthropics/knowledge-work-plugins/tree/main/product-management/skills/synthesize-research) | Turn interviews, surveys and tickets into insights | [anthropics/knowledge-work-plugins](https://github.com/anthropics/knowledge-work-plugins) |
| [`product-management:metrics-review`](https://github.com/anthropics/knowledge-work-plugins/tree/main/product-management/skills/metrics-review) | Review product metrics and trends, with actions | [anthropics/knowledge-work-plugins](https://github.com/anthropics/knowledge-work-plugins) |
| [`layers-user-needs:layers-user-needs`](https://github.com/jamiemill/layers-skills/tree/main/skills/layers-user-needs) | Elicit and prioritise user needs, pains and desires | [jamiemill/layers-skills](https://github.com/jamiemill/layers-skills) |
| [`layers-product-strategy:layers-product-strategy`](https://github.com/jamiemill/layers-skills/tree/main/skills/layers-product-strategy) | Connect user opportunities to outcomes and test risky assumptions cheaply | [jamiemill/layers-skills](https://github.com/jamiemill/layers-skills) |
| [`mattpocock-skills:research`](https://github.com/mattpocock/skills/tree/main/skills/engineering/research) | Research a question in primary sources and save the findings as Markdown | [mattpocock/skills](https://github.com/mattpocock/skills) |
| [`mattpocock-skills:to-questionnaire`](https://github.com/mattpocock/skills/tree/main/skills/productivity/to-questionnaire) † | Turn a decision you can't answer into a questionnaire for someone else | [mattpocock/skills](https://github.com/mattpocock/skills) |
| `anthropic-skills:deep-research` | Multi-source research and comparison | None (ships with Claude) |

## Planning, specs and alignment

Turning a direction into something a team or an agent can execute.

| Skill | What it does | Repository |
|---|---|---|
| [`superpowers:brainstorming`](https://github.com/obra/superpowers/tree/main/skills/brainstorming) | Explore intent and design before any creative or build work | [obra/superpowers](https://github.com/obra/superpowers) |
| [`superpowers:writing-plans`](https://github.com/obra/superpowers/tree/main/skills/writing-plans) | Write an implementation plan from a spec | [obra/superpowers](https://github.com/obra/superpowers) |
| [`mattpocock-skills:grill-me`](https://github.com/mattpocock/skills/tree/main/skills/productivity/grill-me) † | Be interviewed hard about a plan or design | [mattpocock/skills](https://github.com/mattpocock/skills) |
| [`mattpocock-skills:grilling`](https://github.com/mattpocock/skills/tree/main/skills/productivity/grilling) | The questioning technique behind the "grill" skills | [mattpocock/skills](https://github.com/mattpocock/skills) |
| [`mattpocock-skills:grill-with-docs`](https://github.com/mattpocock/skills/tree/main/skills/engineering/grill-with-docs) † | Grilling that also produces decision records and a glossary | [mattpocock/skills](https://github.com/mattpocock/skills) |
| [`mattpocock-skills:to-spec`](https://github.com/mattpocock/skills/tree/main/skills/engineering/to-spec) † | Turn the current conversation into a spec in the issue tracker | [mattpocock/skills](https://github.com/mattpocock/skills) |
| [`mattpocock-skills:to-tickets`](https://github.com/mattpocock/skills/tree/main/skills/engineering/to-tickets) † | Break a plan or spec into tickets with their dependencies | [mattpocock/skills](https://github.com/mattpocock/skills) |
| [`mattpocock-skills:wayfinder`](https://github.com/mattpocock/skills/tree/main/skills/engineering/wayfinder) † | Map work too big for one session as a set of decision tickets | [mattpocock/skills](https://github.com/mattpocock/skills) |
| [`mattpocock-skills:triage`](https://github.com/mattpocock/skills/tree/main/skills/engineering/triage) † | Move issues and external PRs through triage to agent-ready briefs | [mattpocock/skills](https://github.com/mattpocock/skills) |
| [`product-management:write-spec`](https://github.com/anthropics/knowledge-work-plugins/tree/main/product-management/skills/write-spec) | Write a feature spec or PRD from a problem statement | [anthropics/knowledge-work-plugins](https://github.com/anthropics/knowledge-work-plugins) |
| [`product-management:roadmap-update`](https://github.com/anthropics/knowledge-work-plugins/tree/main/product-management/skills/roadmap-update) | Create, update or reprioritise a roadmap | [anthropics/knowledge-work-plugins](https://github.com/anthropics/knowledge-work-plugins) |
| [`product-management:sprint-planning`](https://github.com/anthropics/knowledge-work-plugins/tree/main/product-management/skills/sprint-planning) | Scope a sprint, estimate capacity and set goals | [anthropics/knowledge-work-plugins](https://github.com/anthropics/knowledge-work-plugins) |
| [`product-management:stakeholder-update`](https://github.com/anthropics/knowledge-work-plugins/tree/main/product-management/skills/stakeholder-update) | Status updates tailored to audience and cadence | [anthropics/knowledge-work-plugins](https://github.com/anthropics/knowledge-work-plugins) |

## UX research, flows and evaluation

Structure, usability and evidence, before visual form.

| Skill | What it does | Repository |
|---|---|---|
| [`design:user-research`](https://github.com/anthropics/knowledge-work-plugins/tree/main/design/skills/user-research) | Plan, run and synthesise user research | [anthropics/knowledge-work-plugins](https://github.com/anthropics/knowledge-work-plugins) |
| [`design:research-synthesis`](https://github.com/anthropics/knowledge-work-plugins/tree/main/design/skills/research-synthesis) | Turn raw research into themes and recommendations | [anthropics/knowledge-work-plugins](https://github.com/anthropics/knowledge-work-plugins) |
| `ux-designer:ux-designer` | UX thinking, user psychology and experience strategy | None found (uploaded by hand) |
| [`layers-interaction-flow:layers-interaction-flow`](https://github.com/jamiemill/layers-skills/tree/main/skills/layers-interaction-flow) | Map places, affordances, edge cases and failure paths | [jamiemill/layers-skills](https://github.com/jamiemill/layers-skills) |
| [`layers-surface:layers-surface`](https://github.com/jamiemill/layers-skills/tree/main/skills/layers-surface) | Audit the surface for vocabulary, consistency, feedback and hierarchy | [jamiemill/layers-skills](https://github.com/jamiemill/layers-skills) |
| `nielsen-heuristic-evaluator:nielsen-heuristic-evaluator` | Scored UX evaluation against Nielsen's 10 heuristics | None found (uploaded by hand) |
| [`design:design-critique`](https://github.com/anthropics/knowledge-work-plugins/tree/main/design/skills/design-critique) | Structured feedback on usability, hierarchy and consistency | [anthropics/knowledge-work-plugins](https://github.com/anthropics/knowledge-work-plugins) |
| [`design:accessibility-review`](https://github.com/anthropics/knowledge-work-plugins/tree/main/design/skills/accessibility-review) | WCAG 2.1 AA audit of a design or page | [anthropics/knowledge-work-plugins](https://github.com/anthropics/knowledge-work-plugins) |
| [`break-ui:break-ui`](https://github.com/emilkowalski/skills/tree/main/skills/break-ui) | Stress-test UI with worst-case data and fix what breaks | [emilkowalski/skills](https://github.com/emilkowalski/skills) |

## Visual design and art direction

Setting the look, and raising the quality of an interface.

| Skill | What it does | Repository |
|---|---|---|
| [`impeccable`](https://github.com/pbakaus/impeccable/tree/main/.claude/skills/impeccable) | Design, redesign, critique, audit, polish or animate a frontend | [pbakaus/impeccable](https://github.com/pbakaus/impeccable) |
| [`design-taste-frontend`](https://github.com/Leonxlnx/taste-skill/tree/main/skills/taste-skill) | Build company websites that avoid the generic AI look | [Leonxlnx/taste-skill](https://github.com/Leonxlnx/taste-skill) |
| [`minimalist-ui`](https://github.com/Leonxlnx/taste-skill/tree/e080b0ad8a85983513f09719393ef1bf1218f294/skills/minimalist-skill) | Warm monochrome, editorial interfaces | [Leonxlnx/taste-skill](https://github.com/Leonxlnx/taste-skill) |
| [`industrial-brutalist-ui`](https://github.com/Leonxlnx/taste-skill/tree/e080b0ad8a85983513f09719393ef1bf1218f294/skills/brutalist-skill) | Swiss print crossed with military terminal aesthetics | [Leonxlnx/taste-skill](https://github.com/Leonxlnx/taste-skill) |
| [`stitch-design-taste`](https://github.com/Leonxlnx/taste-skill/tree/e080b0ad8a85983513f09719393ef1bf1218f294/skills/stitch-skill) | Generate DESIGN.md files for Google Stitch | [Leonxlnx/taste-skill](https://github.com/Leonxlnx/taste-skill) |
| [`genjutsu:paint`](https://github.com/AThevon/genjutsu/tree/main/skills/paint) | Full visual direction: art direction, design system, build and audit | [AThevon/genjutsu](https://github.com/AThevon/genjutsu) |
| [`genjutsu:bunshin`](https://github.com/AThevon/genjutsu/tree/main/skills/bunshin) | Full pipeline for a whole website or redesign | [AThevon/genjutsu](https://github.com/AThevon/genjutsu) |
| [`awwwards:awwwards`](https://github.com/juliobsz/skills/tree/main/awwwards) | Build an award-calibre website from a one-line prompt | [juliobsz/skills](https://github.com/juliobsz/skills) |
| [`jury:jury`](https://github.com/juliobsz/skills/tree/main/jury) | Score a website the way an Awwwards jury would | [juliobsz/skills](https://github.com/juliobsz/skills) |
| `ui-designer:ui-designer` | Visual craft, UI systems and pixel-level polish | None found (uploaded by hand) |
| [`emil-design-eng:emil-design-eng`](https://github.com/emilkowalski/skills/tree/main/skills/emil-design-eng) | Emil Kowalski's approach to UI polish and component detail | [emilkowalski/skills](https://github.com/emilkowalski/skills) |
| [`design-dna:design-dna`](https://github.com/zanwei/design-dna) | Extract and apply a design's tokens, style and effects | [zanwei/design-dna](https://github.com/zanwei/design-dna) |
| [`anthropic-skills:theme-factory`](https://github.com/anthropics/skills/tree/main/skills/theme-factory) | Apply preset or custom themes to artifacts | [anthropics/skills](https://github.com/anthropics/skills) |
| [`anthropic-skills:brand-guidelines`](https://github.com/anthropics/skills/tree/main/skills/brand-guidelines) | Apply Anthropic's own brand colours and typography | [anthropics/skills](https://github.com/anthropics/skills) |

## Design systems and handoff

Moving between design intent, components and code.

| Skill | What it does | Repository |
|---|---|---|
| [`design:design-system`](https://github.com/anthropics/knowledge-work-plugins/tree/main/design/skills/design-system) | Audit, document or extend a design system | [anthropics/knowledge-work-plugins](https://github.com/anthropics/knowledge-work-plugins) |
| [`design:design-handoff`](https://github.com/anthropics/knowledge-work-plugins/tree/main/design/skills/design-handoff) | Developer handoff specs from a finished design | [anthropics/knowledge-work-plugins](https://github.com/anthropics/knowledge-work-plugins) |
| `ui-design-system-skill:ui-design-system-skill` | Turn wireframes and flows into screen specs using tokens and components | None found (uploaded by hand) |
| `design-to-code-skill:design-to-code-skill` | Turn UI specs into code snippets and a dev checklist | None found (uploaded by hand) |

## Figma

Reading from and writing to Figma, FigJam and Slides.

| Skill | What it does | Repository |
|---|---|---|
| [`figma:figma-use`](https://github.com/figma/mcp-server-guide/tree/main/skills/figma-use) | Required before any write to Figma | [figma/mcp-server-guide](https://github.com/figma/mcp-server-guide) |
| [`figma:figma-create-new-file`](https://github.com/figma/mcp-server-guide/tree/main/skills/figma-create-new-file) | Create a Design, FigJam or Slides file | [figma/mcp-server-guide](https://github.com/figma/mcp-server-guide) |
| [`figma:figma-design-to-code`](https://github.com/figma/mcp-server-guide/tree/main/skills/figma-design-to-code) | Implement a Figma design as code | [figma/mcp-server-guide](https://github.com/figma/mcp-server-guide) |
| [`figma:figma-generate-design`](https://github.com/figma/mcp-server-guide/tree/main/skills/figma-generate-design) | Build screens in Figma from code or a description | [figma/mcp-server-guide](https://github.com/figma/mcp-server-guide) |
| [`figma:figma-generate-library`](https://github.com/figma/mcp-server-guide/tree/main/skills/figma-generate-library) | Build a design system library from a codebase | [figma/mcp-server-guide](https://github.com/figma/mcp-server-guide) |
| [`figma:figma-code-connect`](https://github.com/figma/mcp-server-guide/tree/main/skills/figma-code-connect) | Map Figma components to code snippets | [figma/mcp-server-guide](https://github.com/figma/mcp-server-guide) |
| [`figma:figma-code-workflows`](https://github.com/figma/mcp-server-guide/tree/main/skills/figma-code-workflows) | Import local HTML or project files into Figma | [figma/mcp-server-guide](https://github.com/figma/mcp-server-guide) |
| [`figma:figma-swiftui`](https://github.com/figma/mcp-server-guide/tree/main/skills/figma-swiftui) | Translate between SwiftUI and Figma | [figma/mcp-server-guide](https://github.com/figma/mcp-server-guide) |
| [`figma:figma-implement-motion`](https://github.com/figma/mcp-server-guide/tree/main/skills/figma-implement-motion) | Turn Figma motion into production code | [figma/mcp-server-guide](https://github.com/figma/mcp-server-guide) |
| [`figma:figma-use-motion`](https://github.com/figma/mcp-server-guide/tree/main/skills/figma-use-motion) | Animate Figma nodes with keyframes and easing | [figma/mcp-server-guide](https://github.com/figma/mcp-server-guide) |
| [`figma:figma-3d-transforms`](https://github.com/figma/mcp-server-guide/tree/main/skills/figma-3d-transforms) | Add depth, perspective and tilt | [figma/mcp-server-guide](https://github.com/figma/mcp-server-guide) |
| [`figma:figma-shaders`](https://github.com/figma/mcp-server-guide/tree/main/skills/figma-shaders) | Create and edit Figma shaders | [figma/mcp-server-guide](https://github.com/figma/mcp-server-guide) |
| [`figma:figma-generative-plugins`](https://github.com/figma/mcp-server-guide/tree/main/skills/figma-generative-plugins) | Create and edit generative plugins | [figma/mcp-server-guide](https://github.com/figma/mcp-server-guide) |
| [`figma:figma-spec`](https://github.com/figma/mcp-server-guide/tree/main/skills/figma-spec) | Write, read and review Figma specs (PRDs, briefs, RFCs) | [figma/mcp-server-guide](https://github.com/figma/mcp-server-guide) |
| [`figma:figma-generate-diagram`](https://github.com/figma/mcp-server-guide/tree/main/skills/figma-generate-diagram) | Editable FigJam diagrams from Mermaid | [figma/mcp-server-guide](https://github.com/figma/mcp-server-guide) |
| [`figma:figma-use-figjam`](https://github.com/figma/mcp-server-guide/tree/main/skills/figma-use-figjam) | FigJam-specific guidance | [figma/mcp-server-guide](https://github.com/figma/mcp-server-guide) |
| [`figma:figma-use-slides`](https://github.com/figma/mcp-server-guide/tree/main/skills/figma-use-slides) | Figma Slides-specific guidance | [figma/mcp-server-guide](https://github.com/figma/mcp-server-guide) |
| [`generate-project-plan`](https://github.com/figma/mcp-server-guide/tree/main/workflow-skills/generate-project-plan) | FigJam project plan board from a PRD | [figma/mcp-server-guide](https://github.com/figma/mcp-server-guide) |
| [`understand-anything:understand-figma`](https://github.com/Egonex-AI/Understand-Anything/tree/main/understand-anything-plugin/skills/understand-figma) | Turn a Figma file into an interactive knowledge graph | [Egonex-AI/Understand-Anything](https://github.com/Egonex-AI/Understand-Anything) |

## Motion and interaction

Deciding what should move, building it, and checking it.

| Skill | What it does | Repository |
|---|---|---|
| [`animate:animate`](https://github.com/emilkowalski/skills/tree/main/skills/animate) | Build an animation from scratch, with decisions in the right order | [emilkowalski/skills](https://github.com/emilkowalski/skills) |
| [`find-animation-opportunities:find-animation-opportunities`](https://github.com/emilkowalski/skills/tree/main/skills/find-animation-opportunities) | Find what should animate, and reject what shouldn't | [emilkowalski/skills](https://github.com/emilkowalski/skills) |
| [`improve-animations:improve-animations`](https://github.com/emilkowalski/skills/tree/main/skills/improve-animations) | Audit a codebase's motion and write improvement plans | [emilkowalski/skills](https://github.com/emilkowalski/skills) |
| [`review-animations:review-animations`](https://github.com/emilkowalski/skills/tree/main/skills/review-animations) † | Review motion code against a high craft bar | [emilkowalski/skills](https://github.com/emilkowalski/skills) |
| [`animation-performance:animation-performance`](https://github.com/emilkowalski/skills/tree/main/skills/animation-performance) | Find and fix janky or frame-dropping animation | [emilkowalski/skills](https://github.com/emilkowalski/skills) |
| [`animation-vocabulary:animation-vocabulary`](https://github.com/emilkowalski/skills/tree/main/skills/animation-vocabulary) | Find the proper name for a motion effect | [emilkowalski/skills](https://github.com/emilkowalski/skills) |
| `animation-effects:animation-effects` | Search a saved list of galleries for effect references | None found (uploaded by hand) |
| [`genjutsu:cast`](https://github.com/AThevon/genjutsu/tree/main/skills/cast) | Add motion and micro-interactions to an existing UI | [AThevon/genjutsu](https://github.com/AThevon/genjutsu) |

## Illustration, imagery and graphics

Images, diagrams, generative art and GPU work.

| Skill | What it does | Repository |
|---|---|---|
| [`anatomy:anatomy`](https://github.com/wheresryan22/anatomy) | Interactive isometric SVG figures that explain how something works | [wheresryan22/anatomy](https://github.com/wheresryan22/anatomy) |
| [`brandkit`](https://github.com/Leonxlnx/taste-skill/tree/e080b0ad8a85983513f09719393ef1bf1218f294/skills/brandkit) | Brand boards, logo systems and identity decks as images | [Leonxlnx/taste-skill](https://github.com/Leonxlnx/taste-skill) |
| [`imagegen-frontend-web`](https://github.com/Leonxlnx/taste-skill/tree/e080b0ad8a85983513f09719393ef1bf1218f294/skills/imagegen-frontend-web) | Website design references as images | [Leonxlnx/taste-skill](https://github.com/Leonxlnx/taste-skill) |
| [`imagegen-frontend-mobile`](https://github.com/Leonxlnx/taste-skill/tree/e080b0ad8a85983513f09719393ef1bf1218f294/skills/imagegen-frontend-mobile) | Mobile app screen concepts as images | [Leonxlnx/taste-skill](https://github.com/Leonxlnx/taste-skill) |
| [`image-to-code`](https://github.com/Leonxlnx/taste-skill/tree/e080b0ad8a85983513f09719393ef1bf1218f294/skills/image-to-code-skill) | Generate a design image, then build the site to match | [Leonxlnx/taste-skill](https://github.com/Leonxlnx/taste-skill) |
| [`vgpu`](https://github.com/vercel-labs/vgpu/tree/canary/skills/vgpu) | Build, debug and optimise WebGPU projects | [vercel-labs/vgpu](https://github.com/vercel-labs/vgpu) |
| [`anthropic-skills:algorithmic-art`](https://github.com/anthropics/skills/tree/main/skills/algorithmic-art) | Generative art with p5.js | [anthropics/skills](https://github.com/anthropics/skills) |
| [`anthropic-skills:canvas-design`](https://github.com/anthropics/skills/tree/main/skills/canvas-design) | Posters and static art as PNG or PDF | [anthropics/skills](https://github.com/anthropics/skills) |

## Prototyping and frontend build

Trying versions quickly and building the interface.

| Skill | What it does | Repository |
|---|---|---|
| [`prototype:prototype`](https://github.com/emilkowalski/skills/tree/main/skills/prototype) † | Several real versions of a UI piece behind a live picker | [emilkowalski/skills](https://github.com/emilkowalski/skills) |
| [`mattpocock-skills:prototype`](https://github.com/mattpocock/skills/tree/main/skills/engineering/prototype) | Throwaway prototype to answer a design or logic question | [mattpocock/skills](https://github.com/mattpocock/skills) |
| [`playground:playground`](https://github.com/anthropics/claude-plugins-official/tree/main/plugins/playground/skills/playground) | Single-file interactive explorers with live controls | [anthropics/claude-plugins-official](https://github.com/anthropics/claude-plugins-official) |
| [`pick-ui-library:pick-ui-library`](https://github.com/emilkowalski/skills/tree/main/skills/pick-ui-library) † | Choose a library from a curated list | [emilkowalski/skills](https://github.com/emilkowalski/skills) |
| [`mobile-native:mobile-native`](https://github.com/emilkowalski/skills/tree/main/skills/mobile-native) | Make a web app feel native on a phone | [emilkowalski/skills](https://github.com/emilkowalski/skills) |
| [`write-swift:write-swift`](https://github.com/emilkowalski/skills/tree/main/skills/write-swift) | Modern Swift, including Swift 6 concurrency | [emilkowalski/skills](https://github.com/emilkowalski/skills) |
| [`anthropic-skills:web-artifacts-builder`](https://github.com/anthropics/skills/tree/main/skills/web-artifacts-builder) | Multi-component artifacts with React, Tailwind and shadcn/ui | [anthropics/skills](https://github.com/anthropics/skills) |

## Engineering: design and execution

Architecture choices and getting the code written.

| Skill | What it does | Repository |
|---|---|---|
| [`ponytail:ponytail`](https://github.com/DietrichGebert/ponytail/tree/main/skills/ponytail) | Smallest change that fully solves the task | [DietrichGebert/ponytail](https://github.com/DietrichGebert/ponytail) |
| [`ponytail:ponytail-task-to-pr`](https://github.com/DietrichGebert/ponytail/tree/main/skills/ponytail-task-to-pr) † | Take a task to a reviewed GitHub PR | [DietrichGebert/ponytail](https://github.com/DietrichGebert/ponytail) |
| [`ponytail:ponytail-gain`](https://github.com/DietrichGebert/ponytail/tree/main/skills/ponytail-gain) | Show ponytail's measured savings | [DietrichGebert/ponytail](https://github.com/DietrichGebert/ponytail) |
| [`ponytail:ponytail-help`](https://github.com/DietrichGebert/ponytail/tree/main/skills/ponytail-help) | Quick reference for ponytail | [DietrichGebert/ponytail](https://github.com/DietrichGebert/ponytail) |
| [`engineering:architecture`](https://github.com/anthropics/knowledge-work-plugins/tree/main/engineering/skills/architecture) | Create or evaluate an architecture decision record | [anthropics/knowledge-work-plugins](https://github.com/anthropics/knowledge-work-plugins) |
| [`engineering:system-design`](https://github.com/anthropics/knowledge-work-plugins/tree/main/engineering/skills/system-design) | Design systems, services and APIs | [anthropics/knowledge-work-plugins](https://github.com/anthropics/knowledge-work-plugins) |
| [`mattpocock-skills:codebase-design`](https://github.com/mattpocock/skills/tree/main/skills/engineering/codebase-design) | Vocabulary for well-shaped module interfaces | [mattpocock/skills](https://github.com/mattpocock/skills) |
| [`mattpocock-skills:domain-modeling`](https://github.com/mattpocock/skills/tree/main/skills/engineering/domain-modeling) | Build a project's domain model and glossary | [mattpocock/skills](https://github.com/mattpocock/skills) |
| [`mattpocock-skills:improve-codebase-architecture`](https://github.com/mattpocock/skills/tree/main/skills/engineering/improve-codebase-architecture) † | Find architecture improvements and report them visually | [mattpocock/skills](https://github.com/mattpocock/skills) |
| [`mattpocock-skills:implement`](https://github.com/mattpocock/skills/tree/main/skills/engineering/implement) † | Build from a spec or tickets | [mattpocock/skills](https://github.com/mattpocock/skills) |
| [`mattpocock-skills:implement-spec`](https://github.com/mattpocock/skills/tree/main/skills/engineering/implement-spec) † | Build the output of to-spec and to-tickets | [mattpocock/skills](https://github.com/mattpocock/skills) |
| [`mattpocock-skills:wizard`](https://github.com/mattpocock/skills/tree/main/skills/engineering/wizard) | Bash wizard for steps only a person can do | [mattpocock/skills](https://github.com/mattpocock/skills) |
| [`superpowers:executing-plans`](https://github.com/obra/superpowers/tree/main/skills/executing-plans) | Carry out a written plan in the current session | [obra/superpowers](https://github.com/obra/superpowers) |
| [`superpowers:subagent-driven-development`](https://github.com/obra/superpowers/tree/main/skills/subagent-driven-development) | Carry out a plan using subagents | [obra/superpowers](https://github.com/obra/superpowers) |
| [`superpowers:dispatching-parallel-agents`](https://github.com/obra/superpowers/tree/main/skills/dispatching-parallel-agents) | Split independent tasks across agents | [obra/superpowers](https://github.com/obra/superpowers) |
| [`superpowers:using-git-worktrees`](https://github.com/obra/superpowers/tree/main/skills/using-git-worktrees) | Isolate feature work in a worktree | [obra/superpowers](https://github.com/obra/superpowers) |

## Testing, debugging and review

Checking the work before it ships.

| Skill | What it does | Repository |
|---|---|---|
| [`superpowers:test-driven-development`](https://github.com/obra/superpowers/tree/main/skills/test-driven-development) | Write the test before the code | [obra/superpowers](https://github.com/obra/superpowers) |
| [`mattpocock-skills:tdd`](https://github.com/mattpocock/skills/tree/main/skills/engineering/tdd) | Red-green-refactor workflow | [mattpocock/skills](https://github.com/mattpocock/skills) |
| [`engineering:testing-strategy`](https://github.com/anthropics/knowledge-work-plugins/tree/main/engineering/skills/testing-strategy) | Design a test strategy or plan | [anthropics/knowledge-work-plugins](https://github.com/anthropics/knowledge-work-plugins) |
| [`superpowers:systematic-debugging`](https://github.com/obra/superpowers/tree/main/skills/systematic-debugging) | Find the root cause before proposing a fix | [obra/superpowers](https://github.com/obra/superpowers) |
| [`mattpocock-skills:diagnosing-bugs`](https://github.com/mattpocock/skills/tree/main/skills/engineering/diagnosing-bugs) | Diagnosis loop for hard bugs and slowdowns | [mattpocock/skills](https://github.com/mattpocock/skills) |
| [`engineering:debug`](https://github.com/anthropics/knowledge-work-plugins/tree/main/engineering/skills/debug) | Reproduce, isolate, diagnose and fix | [anthropics/knowledge-work-plugins](https://github.com/anthropics/knowledge-work-plugins) |
| [`superpowers:requesting-code-review`](https://github.com/obra/superpowers/tree/main/skills/requesting-code-review) | Get work reviewed before merging | [obra/superpowers](https://github.com/obra/superpowers) |
| [`superpowers:receiving-code-review`](https://github.com/obra/superpowers/tree/main/skills/receiving-code-review) | Handle review feedback with rigour | [obra/superpowers](https://github.com/obra/superpowers) |
| [`mattpocock-skills:code-review`](https://github.com/mattpocock/skills/tree/main/skills/engineering/code-review) | Review changes against standards and spec | [mattpocock/skills](https://github.com/mattpocock/skills) |
| [`engineering:code-review`](https://github.com/anthropics/knowledge-work-plugins/tree/main/engineering/skills/code-review) | Review for security, performance and correctness | [anthropics/knowledge-work-plugins](https://github.com/anthropics/knowledge-work-plugins) |
| [`ponytail:ponytail-review`](https://github.com/DietrichGebert/ponytail/tree/main/skills/ponytail-review) | Quality review of one change | [DietrichGebert/ponytail](https://github.com/DietrichGebert/ponytail) |
| [`ponytail:ponytail-audit`](https://github.com/DietrichGebert/ponytail/tree/main/skills/ponytail-audit) | Quality audit of a whole repo | [DietrichGebert/ponytail](https://github.com/DietrichGebert/ponytail) |
| [`ponytail:ponytail-debt`](https://github.com/DietrichGebert/ponytail/tree/main/skills/ponytail-debt) | List the shortcuts left in the code | [DietrichGebert/ponytail](https://github.com/DietrichGebert/ponytail) |
| [`engineering:tech-debt`](https://github.com/anthropics/knowledge-work-plugins/tree/main/engineering/skills/tech-debt) | Identify and prioritise technical debt | [anthropics/knowledge-work-plugins](https://github.com/anthropics/knowledge-work-plugins) |
| [`security-audit`](https://github.com/cloudflare/security-audit-skill/tree/main/skills/security-audit) | Security review and full vulnerability audits | [cloudflare/security-audit-skill](https://github.com/cloudflare/security-audit-skill) |
| [`superpowers:verification-before-completion`](https://github.com/obra/superpowers/tree/main/skills/verification-before-completion) | Require evidence before claiming work is done | [obra/superpowers](https://github.com/obra/superpowers) |

## Shipping and operations

Merging, releasing and dealing with incidents.

| Skill | What it does | Repository |
|---|---|---|
| [`superpowers:finishing-a-development-branch`](https://github.com/obra/superpowers/tree/main/skills/finishing-a-development-branch) | Decide how to integrate finished work | [obra/superpowers](https://github.com/obra/superpowers) |
| [`mattpocock-skills:pr`](https://github.com/mattpocock/skills/tree/main/skills/engineering/pr) | Write a PR description | [mattpocock/skills](https://github.com/mattpocock/skills) |
| [`engineering:deploy-checklist`](https://github.com/anthropics/knowledge-work-plugins/tree/main/engineering/skills/deploy-checklist) | Pre-deployment checks | [anthropics/knowledge-work-plugins](https://github.com/anthropics/knowledge-work-plugins) |
| [`engineering:incident-response`](https://github.com/anthropics/knowledge-work-plugins/tree/main/engineering/skills/incident-response) | Triage, communicate and write the postmortem | [anthropics/knowledge-work-plugins](https://github.com/anthropics/knowledge-work-plugins) |

## Understanding codebases and learning

Getting oriented in code, or in a new subject.

| Skill | What it does | Repository |
|---|---|---|
| [`understand-anything:understand`](https://github.com/Egonex-AI/Understand-Anything/tree/main/understand-anything-plugin/skills/understand) | Turn a codebase into an interactive knowledge graph | [Egonex-AI/Understand-Anything](https://github.com/Egonex-AI/Understand-Anything) |
| [`understand-anything:understand-dashboard`](https://github.com/Egonex-AI/Understand-Anything/tree/main/understand-anything-plugin/skills/understand-dashboard) | Open the graph in a web dashboard | [Egonex-AI/Understand-Anything](https://github.com/Egonex-AI/Understand-Anything) |
| [`understand-anything:understand-chat`](https://github.com/Egonex-AI/Understand-Anything/tree/main/understand-anything-plugin/skills/understand-chat) | Ask questions about a codebase | [Egonex-AI/Understand-Anything](https://github.com/Egonex-AI/Understand-Anything) |
| [`understand-anything:understand-explain`](https://github.com/Egonex-AI/Understand-Anything/tree/main/understand-anything-plugin/skills/understand-explain) | Deep explanation of a file, function or module | [Egonex-AI/Understand-Anything](https://github.com/Egonex-AI/Understand-Anything) |
| [`understand-anything:understand-diff`](https://github.com/Egonex-AI/Understand-Anything/tree/main/understand-anything-plugin/skills/understand-diff) | See what a diff or PR changes and risks | [Egonex-AI/Understand-Anything](https://github.com/Egonex-AI/Understand-Anything) |
| [`understand-anything:understand-domain`](https://github.com/Egonex-AI/Understand-Anything/tree/main/understand-anything-plugin/skills/understand-domain) | Extract business domains and flows | [Egonex-AI/Understand-Anything](https://github.com/Egonex-AI/Understand-Anything) |
| [`understand-anything:understand-onboard`](https://github.com/Egonex-AI/Understand-Anything/tree/main/understand-anything-plugin/skills/understand-onboard) | Write an onboarding guide for new teammates | [Egonex-AI/Understand-Anything](https://github.com/Egonex-AI/Understand-Anything) |
| [`understand-anything:understand-knowledge`](https://github.com/Egonex-AI/Understand-Anything/tree/main/understand-anything-plugin/skills/understand-knowledge) | Graph an LLM-style wiki | [Egonex-AI/Understand-Anything](https://github.com/Egonex-AI/Understand-Anything) |
| [`mattpocock-skills:teach`](https://github.com/mattpocock/skills/tree/main/skills/productivity/teach) † | Learn a skill or concept inside the workspace | [mattpocock/skills](https://github.com/mattpocock/skills) |
| [`mattpocock-skills:wait-what`](https://github.com/mattpocock/skills/tree/main/skills/productivity/wait-what) † | Ask for the last message to be explained again | [mattpocock/skills](https://github.com/mattpocock/skills) |
| `anthropic-skills:learn` | Understand how or why something works | None (ships with Claude) |

## Writing and content

Product copy, documentation and tone.

| Skill | What it does | Repository |
|---|---|---|
| [`humanizer:humanizer`](https://github.com/blader/humanizer) | Rewrite AI-sounding text so it reads like you | [blader/humanizer](https://github.com/blader/humanizer) |
| [`design:ux-copy`](https://github.com/anthropics/knowledge-work-plugins/tree/main/design/skills/ux-copy) | Write or review microcopy, errors, empty states and CTAs | [anthropics/knowledge-work-plugins](https://github.com/anthropics/knowledge-work-plugins) |
| [`engineering:documentation`](https://github.com/anthropics/knowledge-work-plugins/tree/main/engineering/skills/documentation) | Technical docs, READMEs and runbooks | [anthropics/knowledge-work-plugins](https://github.com/anthropics/knowledge-work-plugins) |
| [`full-output-enforcement`](https://github.com/Leonxlnx/taste-skill/tree/e080b0ad8a85983513f09719393ef1bf1218f294/skills/output-skill) | Stop the model truncating long output | [Leonxlnx/taste-skill](https://github.com/Leonxlnx/taste-skill) |

## Documents and files

Producing and editing files.

| Skill | What it does | Repository |
|---|---|---|
| `anthropic-skills:docs` | Shareable documents people can comment on | None (ships with Claude) |
| [`anthropic-skills:docx`](https://github.com/anthropics/skills/tree/main/skills/docx) | Word documents | [anthropics/skills](https://github.com/anthropics/skills) |
| [`anthropic-skills:pptx`](https://github.com/anthropics/skills/tree/main/skills/pptx) | PowerPoint decks | [anthropics/skills](https://github.com/anthropics/skills) |
| [`anthropic-skills:xlsx`](https://github.com/anthropics/skills/tree/main/skills/xlsx) | Spreadsheets | [anthropics/skills](https://github.com/anthropics/skills) |
| [`anthropic-skills:pdf`](https://github.com/anthropics/skills/tree/main/skills/pdf) | Read, merge, split and create PDFs | [anthropics/skills](https://github.com/anthropics/skills) |
| `anthropic-skills:google-workspace` | Google Drive, Docs, Sheets and Slides | None (ships with Claude) |

## Communication and personal productivity

Slack, standups, tasks and memory.

| Skill | What it does | Repository |
|---|---|---|
| [`slack-by-salesforce:slack-messaging`](https://github.com/anthropics/knowledge-work-plugins/tree/main/partner-built/slack/skills/slack-messaging) | Write well-formatted Slack messages | [anthropics/knowledge-work-plugins](https://github.com/anthropics/knowledge-work-plugins) |
| [`slack-by-salesforce:slack-search`](https://github.com/anthropics/knowledge-work-plugins/tree/main/partner-built/slack/skills/slack-search) | Search Slack effectively | [anthropics/knowledge-work-plugins](https://github.com/anthropics/knowledge-work-plugins) |
| [`slack-by-salesforce:channel-digest`](https://github.com/anthropics/knowledge-work-plugins/blob/main/partner-built/slack/commands/channel-digest.md) | Digest several channels (command) | [anthropics/knowledge-work-plugins](https://github.com/anthropics/knowledge-work-plugins) |
| [`slack-by-salesforce:summarize-channel`](https://github.com/anthropics/knowledge-work-plugins/blob/main/partner-built/slack/commands/summarize-channel.md) | Summarise one channel (command) | [anthropics/knowledge-work-plugins](https://github.com/anthropics/knowledge-work-plugins) |
| [`slack-by-salesforce:find-discussions`](https://github.com/anthropics/knowledge-work-plugins/blob/main/partner-built/slack/commands/find-discussions.md) | Find discussions on a topic (command) | [anthropics/knowledge-work-plugins](https://github.com/anthropics/knowledge-work-plugins) |
| [`slack-by-salesforce:draft-announcement`](https://github.com/anthropics/knowledge-work-plugins/blob/main/partner-built/slack/commands/draft-announcement.md) | Draft an announcement (command) | [anthropics/knowledge-work-plugins](https://github.com/anthropics/knowledge-work-plugins) |
| [`slack-by-salesforce:standup`](https://github.com/anthropics/knowledge-work-plugins/blob/main/partner-built/slack/commands/standup.md) | Standup from Slack activity (command) | [anthropics/knowledge-work-plugins](https://github.com/anthropics/knowledge-work-plugins) |
| [`engineering:standup`](https://github.com/anthropics/knowledge-work-plugins/tree/main/engineering/skills/standup) | Standup from commits, PRs and tickets | [anthropics/knowledge-work-plugins](https://github.com/anthropics/knowledge-work-plugins) |
| [`productivity:start`](https://github.com/anthropics/knowledge-work-plugins/tree/main/productivity/skills/start) | Set up the task and memory system | [anthropics/knowledge-work-plugins](https://github.com/anthropics/knowledge-work-plugins) |
| [`productivity:update`](https://github.com/anthropics/knowledge-work-plugins/tree/main/productivity/skills/update) | Sync tasks and refresh memory | [anthropics/knowledge-work-plugins](https://github.com/anthropics/knowledge-work-plugins) |
| [`productivity:task-management`](https://github.com/anthropics/knowledge-work-plugins/tree/main/productivity/skills/task-management) | Track tasks in a shared TASKS.md | [anthropics/knowledge-work-plugins](https://github.com/anthropics/knowledge-work-plugins) |
| [`productivity:memory-management`](https://github.com/anthropics/knowledge-work-plugins/tree/main/productivity/skills/memory-management) | Remember people, acronyms and internal terms | [anthropics/knowledge-work-plugins](https://github.com/anthropics/knowledge-work-plugins) |
| `anthropic-skills:morning` | Morning brief, once or on weekdays | None (ships with Claude) |

## Working with Claude: skills, plugins and sessions

Extending the setup and keeping sessions healthy.

| Skill | What it does | Repository |
|---|---|---|
| [`superpowers:using-superpowers`](https://github.com/obra/superpowers/tree/main/skills/using-superpowers) | Loads at session start and makes Claude check for skills | [obra/superpowers](https://github.com/obra/superpowers) |
| [`superpowers:writing-skills`](https://github.com/obra/superpowers/tree/main/skills/writing-skills) | Create, edit and test skills | [obra/superpowers](https://github.com/obra/superpowers) |
| [`superpowers:diagnosing-superpowers`](https://github.com/obra/superpowers/tree/main/skills/diagnosing-superpowers) | Find out why a superpowers session went wrong | [obra/superpowers](https://github.com/obra/superpowers) |
| [`mattpocock-skills:ask-matt`](https://github.com/mattpocock/skills/tree/main/skills/engineering/ask-matt) † | Route to the right Matt Pocock skill | [mattpocock/skills](https://github.com/mattpocock/skills) |
| [`mattpocock-skills:setup-matt-pocock-skills`](https://github.com/mattpocock/skills/tree/main/skills/engineering/setup-matt-pocock-skills) † | Configure a repo for these skills | [mattpocock/skills](https://github.com/mattpocock/skills) |
| [`mattpocock-skills:writing-for-agents`](https://github.com/mattpocock/skills/tree/main/skills/productivity/writing-for-agents) | Write skills, AGENTS.md and CLAUDE.md | [mattpocock/skills](https://github.com/mattpocock/skills) |
| [`mattpocock-skills:handoff`](https://github.com/mattpocock/skills/tree/main/skills/productivity/handoff) † | Compact a conversation for another agent | [mattpocock/skills](https://github.com/mattpocock/skills) |
| [`mattpocock-skills:retro`](https://github.com/mattpocock/skills/tree/main/skills/engineering/retro) † | Retrospective on a coding session | [mattpocock/skills](https://github.com/mattpocock/skills) |
| [`anthropic-skills:skill-creator`](https://github.com/anthropics/skills/tree/main/skills/skill-creator) | Create, improve and measure skills | [anthropics/skills](https://github.com/anthropics/skills) |
| [`cowork-plugin-management:create-cowork-plugin`](https://github.com/anthropics/knowledge-work-plugins/tree/main/cowork-plugin-management/skills/create-cowork-plugin) | Build a plugin from scratch | [anthropics/knowledge-work-plugins](https://github.com/anthropics/knowledge-work-plugins) |
| [`cowork-plugin-management:cowork-plugin-customizer`](https://github.com/anthropics/knowledge-work-plugins/tree/main/cowork-plugin-management/skills/cowork-plugin-customizer) | Adapt a plugin to an organisation | [anthropics/knowledge-work-plugins](https://github.com/anthropics/knowledge-work-plugins) |
| `anthropic-skills:setup-claude` | Guided setup of plugins and tools | None (ships with Claude) |
| `anthropic-skills:consolidate-memory` | Clean up and merge memory files | None (ships with Claude) |
| `anthropic-skills:import-memory` | Import memory from another AI assistant | None (ships with Claude) |
| `anthropic-skills:explain-usage` | Show where a session's tokens went | None (ships with Claude) |
| `anthropic-skills:built-in-browser` | Guidance for the in-app browser | None (ships with Claude) |
| `anthropic-skills:chrome-browser` | Guidance for Claude in Chrome | None (ships with Claude) |
| `anthropic-skills:computer-use` | Guidance for controlling Mac apps | None (ships with Claude) |

## Product analytics (PostHog)

All 164 come from one plugin, [PostHog/ai-plugin](https://github.com/PostHog/ai-plugin). Type them with the `posthog:` prefix.

**Querying, dashboards and insights**

[querying-posthog-data](https://github.com/PostHog/ai-plugin/tree/e0fbf5e742fb4242c4ea509b395b2e343642f0b7/skills/querying-posthog-data) | [building-a-dashboard](https://github.com/PostHog/ai-plugin/tree/e0fbf5e742fb4242c4ea509b395b2e343642f0b7/skills/building-a-dashboard) | [choosing-trend-or-slope-view](https://github.com/PostHog/ai-plugin/tree/e0fbf5e742fb4242c4ea509b395b2e343642f0b7/skills/choosing-trend-or-slope-view) | [formatting-insight-axes](https://github.com/PostHog/ai-plugin/tree/e0fbf5e742fb4242c4ea509b395b2e343642f0b7/skills/formatting-insight-axes) | [creating-box-plot-insights](https://github.com/PostHog/ai-plugin/tree/e0fbf5e742fb4242c4ea509b395b2e343642f0b7/skills/creating-box-plot-insights) | [investigate-metric](https://github.com/PostHog/ai-plugin/tree/e0fbf5e742fb4242c4ea509b395b2e343642f0b7/skills/investigate-metric) | [exploring-autocapture-events](https://github.com/PostHog/ai-plugin/tree/e0fbf5e742fb4242c4ea509b395b2e343642f0b7/skills/exploring-autocapture-events) | [finding-sessions-to-watch](https://github.com/PostHog/ai-plugin/tree/e0fbf5e742fb4242c4ea509b395b2e343642f0b7/skills/finding-sessions-to-watch) | [managing-subscriptions](https://github.com/PostHog/ai-plugin/tree/e0fbf5e742fb4242c4ea509b395b2e343642f0b7/skills/managing-subscriptions) | [creating-ai-subscription](https://github.com/PostHog/ai-plugin/tree/e0fbf5e742fb4242c4ea509b395b2e343642f0b7/skills/creating-ai-subscription) | [managing-reminders](https://github.com/PostHog/ai-plugin/tree/e0fbf5e742fb4242c4ea509b395b2e343642f0b7/skills/managing-reminders) | [downloading-batch-export-files](https://github.com/PostHog/ai-plugin/tree/e0fbf5e742fb4242c4ea509b395b2e343642f0b7/skills/downloading-batch-export-files) | [understanding-billing-usage](https://github.com/PostHog/ai-plugin/tree/e0fbf5e742fb4242c4ea509b395b2e343642f0b7/skills/understanding-billing-usage) | [checking-member-access](https://github.com/PostHog/ai-plugin/tree/e0fbf5e742fb4242c4ea509b395b2e343642f0b7/skills/checking-member-access)

**Web analytics and heatmaps**

[assessing-heatmaps](https://github.com/PostHog/ai-plugin/tree/e0fbf5e742fb4242c4ea509b395b2e343642f0b7/skills/assessing-heatmaps) | [exploring-live-traffic](https://github.com/PostHog/ai-plugin/tree/e0fbf5e742fb4242c4ea509b395b2e343642f0b7/skills/exploring-live-traffic) | [filtering-bot-traffic](https://github.com/PostHog/ai-plugin/tree/e0fbf5e742fb4242c4ea509b395b2e343642f0b7/skills/filtering-bot-traffic) | [managing-path-cleaning-rules](https://github.com/PostHog/ai-plugin/tree/e0fbf5e742fb4242c4ea509b395b2e343642f0b7/skills/managing-path-cleaning-rules) | [suggesting-path-cleaning-rules](https://github.com/PostHog/ai-plugin/tree/e0fbf5e742fb4242c4ea509b395b2e343642f0b7/skills/suggesting-path-cleaning-rules)

**Session replay**

[investigating-replay](https://github.com/PostHog/ai-plugin/tree/e0fbf5e742fb4242c4ea509b395b2e343642f0b7/skills/investigating-replay) | [diagnosing-missing-recordings](https://github.com/PostHog/ai-plugin/tree/e0fbf5e742fb4242c4ea509b395b2e343642f0b7/skills/diagnosing-missing-recordings) | [creating-replay-vision-scanners](https://github.com/PostHog/ai-plugin/tree/e0fbf5e742fb4242c4ea509b395b2e343642f0b7/skills/creating-replay-vision-scanners) | [exploring-replay-vision-observations](https://github.com/PostHog/ai-plugin/tree/e0fbf5e742fb4242c4ea509b395b2e343642f0b7/skills/exploring-replay-vision-observations)

**Experiments and feature flags**

[creating-experiments](https://github.com/PostHog/ai-plugin/tree/e0fbf5e742fb4242c4ea509b395b2e343642f0b7/skills/creating-experiments) | [configuring-experiment-analytics](https://github.com/PostHog/ai-plugin/tree/e0fbf5e742fb4242c4ea509b395b2e343642f0b7/skills/configuring-experiment-analytics) | [configuring-experiment-rollout](https://github.com/PostHog/ai-plugin/tree/e0fbf5e742fb4242c4ea509b395b2e343642f0b7/skills/configuring-experiment-rollout) | [managing-experiment-lifecycle](https://github.com/PostHog/ai-plugin/tree/e0fbf5e742fb4242c4ea509b395b2e343642f0b7/skills/managing-experiment-lifecycle) | [finding-experiments](https://github.com/PostHog/ai-plugin/tree/e0fbf5e742fb4242c4ea509b395b2e343642f0b7/skills/finding-experiments) | [debugging-experiments](https://github.com/PostHog/ai-plugin/tree/e0fbf5e742fb4242c4ea509b395b2e343642f0b7/skills/debugging-experiments) | [diagnosing-experiment-results](https://github.com/PostHog/ai-plugin/tree/e0fbf5e742fb4242c4ea509b395b2e343642f0b7/skills/diagnosing-experiment-results) | [analyzing-experiment-session-replays](https://github.com/PostHog/ai-plugin/tree/e0fbf5e742fb4242c4ea509b395b2e343642f0b7/skills/analyzing-experiment-session-replays) | [scanning-experiments-with-replay-vision](https://github.com/PostHog/ai-plugin/tree/e0fbf5e742fb4242c4ea509b395b2e343642f0b7/skills/scanning-experiments-with-replay-vision) | [auditing-experiments-flags](https://github.com/PostHog/ai-plugin/tree/e0fbf5e742fb4242c4ea509b395b2e343642f0b7/skills/auditing-experiments-flags) | [cleaning-up-stale-feature-flags](https://github.com/PostHog/ai-plugin/tree/e0fbf5e742fb4242c4ea509b395b2e343642f0b7/skills/cleaning-up-stale-feature-flags) | [copying-flags-across-projects](https://github.com/PostHog/ai-plugin/tree/e0fbf5e742fb4242c4ea509b395b2e343642f0b7/skills/copying-flags-across-projects) | [finding-deleted-feature-flags](https://github.com/PostHog/ai-plugin/tree/e0fbf5e742fb4242c4ea509b395b2e343642f0b7/skills/finding-deleted-feature-flags)

**Surveys, workflows and email**

[creating-surveys](https://github.com/PostHog/ai-plugin/tree/e0fbf5e742fb4242c4ea509b395b2e343642f0b7/skills/creating-surveys) | [debugging-surveys](https://github.com/PostHog/ai-plugin/tree/e0fbf5e742fb4242c4ea509b395b2e343642f0b7/skills/debugging-surveys) | [building-workflows](https://github.com/PostHog/ai-plugin/tree/e0fbf5e742fb4242c4ea509b395b2e343642f0b7/skills/building-workflows) | [designing-email-templates](https://github.com/PostHog/ai-plugin/tree/e0fbf5e742fb4242c4ea509b395b2e343642f0b7/skills/designing-email-templates) | [building-loops](https://github.com/PostHog/ai-plugin/tree/e0fbf5e742fb4242c4ea509b395b2e343642f0b7/skills/building-loops)

**Instrumentation and SDKs**

[instrument-integration](https://github.com/PostHog/ai-plugin/tree/e0fbf5e742fb4242c4ea509b395b2e343642f0b7/skills/instrument-integration) | [instrument-product-analytics](https://github.com/PostHog/ai-plugin/tree/e0fbf5e742fb4242c4ea509b395b2e343642f0b7/skills/instrument-product-analytics) | [instrument-feature-flags](https://github.com/PostHog/ai-plugin/tree/e0fbf5e742fb4242c4ea509b395b2e343642f0b7/skills/instrument-feature-flags) | [instrument-error-tracking](https://github.com/PostHog/ai-plugin/tree/e0fbf5e742fb4242c4ea509b395b2e343642f0b7/skills/instrument-error-tracking) | [instrument-llm-analytics](https://github.com/PostHog/ai-plugin/tree/e0fbf5e742fb4242c4ea509b395b2e343642f0b7/skills/instrument-llm-analytics) | [instrument-logs](https://github.com/PostHog/ai-plugin/tree/e0fbf5e742fb4242c4ea509b395b2e343642f0b7/skills/instrument-logs) | [instrument-metrics](https://github.com/PostHog/ai-plugin/tree/e0fbf5e742fb4242c4ea509b395b2e343642f0b7/skills/instrument-metrics) | [diagnosing-sdk-health](https://github.com/PostHog/ai-plugin/tree/e0fbf5e742fb4242c4ea509b395b2e343642f0b7/skills/diagnosing-sdk-health) | [resolving-ingestion-warnings](https://github.com/PostHog/ai-plugin/tree/e0fbf5e742fb4242c4ea509b395b2e343642f0b7/skills/resolving-ingestion-warnings)

**Errors, logs and performance**

[triaging-error-issues](https://github.com/PostHog/ai-plugin/tree/e0fbf5e742fb4242c4ea509b395b2e343642f0b7/skills/triaging-error-issues) | [investigating-error-issue](https://github.com/PostHog/ai-plugin/tree/e0fbf5e742fb4242c4ea509b395b2e343642f0b7/skills/investigating-error-issue) | [finding-replay-for-issue](https://github.com/PostHog/ai-plugin/tree/e0fbf5e742fb4242c4ea509b395b2e343642f0b7/skills/finding-replay-for-issue) | [grouping-noisy-errors](https://github.com/PostHog/ai-plugin/tree/e0fbf5e742fb4242c4ea509b395b2e343642f0b7/skills/grouping-noisy-errors) | [suppressing-noisy-errors](https://github.com/PostHog/ai-plugin/tree/e0fbf5e742fb4242c4ea509b395b2e343642f0b7/skills/suppressing-noisy-errors) | [authoring-error-tracking-alerts](https://github.com/PostHog/ai-plugin/tree/e0fbf5e742fb4242c4ea509b395b2e343642f0b7/skills/authoring-error-tracking-alerts) | [diagnosing-stacktrace-symbolication](https://github.com/PostHog/ai-plugin/tree/e0fbf5e742fb4242c4ea509b395b2e343642f0b7/skills/diagnosing-stacktrace-symbolication) | [investigating-logs](https://github.com/PostHog/ai-plugin/tree/e0fbf5e742fb4242c4ea509b395b2e343642f0b7/skills/investigating-logs) | [authoring-log-alerts](https://github.com/PostHog/ai-plugin/tree/e0fbf5e742fb4242c4ea509b395b2e343642f0b7/skills/authoring-log-alerts) | [exploring-apm-traces](https://github.com/PostHog/ai-plugin/tree/e0fbf5e742fb4242c4ea509b395b2e343642f0b7/skills/exploring-apm-traces) | [investigating-metric-anomalies](https://github.com/PostHog/ai-plugin/tree/e0fbf5e742fb4242c4ea509b395b2e343642f0b7/skills/investigating-metric-anomalies)

**AI and MCP observability**

[llma-cc-setup](https://github.com/PostHog/ai-plugin/blob/e0fbf5e742fb4242c4ea509b395b2e343642f0b7/commands/llma-cc-setup.md) | [llma-cc-status](https://github.com/PostHog/ai-plugin/blob/e0fbf5e742fb4242c4ea509b395b2e343642f0b7/commands/llma-cc-status.md) | [llma-cc-ingest](https://github.com/PostHog/ai-plugin/blob/e0fbf5e742fb4242c4ea509b395b2e343642f0b7/commands/llma-cc-ingest.md) | [exploring-llm-traces](https://github.com/PostHog/ai-plugin/tree/e0fbf5e742fb4242c4ea509b395b2e343642f0b7/skills/exploring-llm-traces) | [exploring-llm-costs](https://github.com/PostHog/ai-plugin/tree/e0fbf5e742fb4242c4ea509b395b2e343642f0b7/skills/exploring-llm-costs) | [exploring-llm-clusters](https://github.com/PostHog/ai-plugin/tree/e0fbf5e742fb4242c4ea509b395b2e343642f0b7/skills/exploring-llm-clusters) | [exploring-llm-evaluations](https://github.com/PostHog/ai-plugin/tree/e0fbf5e742fb4242c4ea509b395b2e343642f0b7/skills/exploring-llm-evaluations) | [exploring-ai-failures](https://github.com/PostHog/ai-plugin/tree/e0fbf5e742fb4242c4ea509b395b2e343642f0b7/skills/exploring-ai-failures) | [analyzing-expensive-users](https://github.com/PostHog/ai-plugin/tree/e0fbf5e742fb4242c4ea509b395b2e343642f0b7/skills/analyzing-expensive-users) | [creating-online-evaluations](https://github.com/PostHog/ai-plugin/tree/e0fbf5e742fb4242c4ea509b395b2e343642f0b7/skills/creating-online-evaluations) | [feature-usage-feed](https://github.com/PostHog/ai-plugin/tree/e0fbf5e742fb4242c4ea509b395b2e343642f0b7/skills/feature-usage-feed) | [exploring-mcp-tool-usage](https://github.com/PostHog/ai-plugin/tree/e0fbf5e742fb4242c4ea509b395b2e343642f0b7/skills/exploring-mcp-tool-usage) | [exploring-mcp-tool-quality](https://github.com/PostHog/ai-plugin/tree/e0fbf5e742fb4242c4ea509b395b2e343642f0b7/skills/exploring-mcp-tool-quality) | [exploring-mcp-tool-original-user-motive](https://github.com/PostHog/ai-plugin/tree/e0fbf5e742fb4242c4ea509b395b2e343642f0b7/skills/exploring-mcp-tool-original-user-motive) | [exploring-mcp-sessions](https://github.com/PostHog/ai-plugin/tree/e0fbf5e742fb4242c4ea509b395b2e343642f0b7/skills/exploring-mcp-sessions) | [exploring-mcp-intent-clusters](https://github.com/PostHog/ai-plugin/tree/e0fbf5e742fb4242c4ea509b395b2e343642f0b7/skills/exploring-mcp-intent-clusters)

**Data warehouse and modelling**

[setting-up-a-data-warehouse-source](https://github.com/PostHog/ai-plugin/tree/e0fbf5e742fb4242c4ea509b395b2e343642f0b7/skills/setting-up-a-data-warehouse-source) | [setting-up-a-custom-rest-source](https://github.com/PostHog/ai-plugin/tree/e0fbf5e742fb4242c4ea509b395b2e343642f0b7/skills/setting-up-a-custom-rest-source) | [suggesting-data-imports](https://github.com/PostHog/ai-plugin/tree/e0fbf5e742fb4242c4ea509b395b2e343642f0b7/skills/suggesting-data-imports) | [tuning-incremental-sync-config](https://github.com/PostHog/ai-plugin/tree/e0fbf5e742fb4242c4ea509b395b2e343642f0b7/skills/tuning-incremental-sync-config) | [diagnosing-failed-warehouse-syncs](https://github.com/PostHog/ai-plugin/tree/e0fbf5e742fb4242c4ea509b395b2e343642f0b7/skills/diagnosing-failed-warehouse-syncs) | [auditing-warehouse-source-health](https://github.com/PostHog/ai-plugin/tree/e0fbf5e742fb4242c4ea509b395b2e343642f0b7/skills/auditing-warehouse-source-health) | [auditing-warehouse-view-health](https://github.com/PostHog/ai-plugin/tree/e0fbf5e742fb4242c4ea509b395b2e343642f0b7/skills/auditing-warehouse-view-health) | [authoring-data-quality-checks](https://github.com/PostHog/ai-plugin/tree/e0fbf5e742fb4242c4ea509b395b2e343642f0b7/skills/authoring-data-quality-checks) | [setting-up-data-catalog](https://github.com/PostHog/ai-plugin/tree/e0fbf5e742fb4242c4ea509b395b2e343642f0b7/skills/setting-up-data-catalog) | [setting-up-warehouse-properties](https://github.com/PostHog/ai-plugin/tree/e0fbf5e742fb4242c4ea509b395b2e343642f0b7/skills/setting-up-warehouse-properties) | [adding-warehouse-person-properties](https://github.com/PostHog/ai-plugin/tree/e0fbf5e742fb4242c4ea509b395b2e343642f0b7/skills/adding-warehouse-person-properties) | [modeling-warehouse-foundations](https://github.com/PostHog/ai-plugin/tree/e0fbf5e742fb4242c4ea509b395b2e343642f0b7/skills/modeling-warehouse-foundations) | [modeling-activation-metrics](https://github.com/PostHog/ai-plugin/tree/e0fbf5e742fb4242c4ea509b395b2e343642f0b7/skills/modeling-activation-metrics) | [modeling-conversion-metrics](https://github.com/PostHog/ai-plugin/tree/e0fbf5e742fb4242c4ea509b395b2e343642f0b7/skills/modeling-conversion-metrics) | [modeling-dimension-tables](https://github.com/PostHog/ai-plugin/tree/e0fbf5e742fb4242c4ea509b395b2e343642f0b7/skills/modeling-dimension-tables) | [modeling-product-usage-metrics](https://github.com/PostHog/ai-plugin/tree/e0fbf5e742fb4242c4ea509b395b2e343642f0b7/skills/modeling-product-usage-metrics) | [modeling-revenue-metrics](https://github.com/PostHog/ai-plugin/tree/e0fbf5e742fb4242c4ea509b395b2e343642f0b7/skills/modeling-revenue-metrics)

**Endpoints**

[creating-an-endpoint](https://github.com/PostHog/ai-plugin/tree/e0fbf5e742fb4242c4ea509b395b2e343642f0b7/skills/creating-an-endpoint) | [consuming-endpoints-from-client-code](https://github.com/PostHog/ai-plugin/tree/e0fbf5e742fb4242c4ea509b395b2e343642f0b7/skills/consuming-endpoints-from-client-code) | [managing-endpoint-versions](https://github.com/PostHog/ai-plugin/tree/e0fbf5e742fb4242c4ea509b395b2e343642f0b7/skills/managing-endpoint-versions) | [copying-endpoints-across-projects](https://github.com/PostHog/ai-plugin/tree/e0fbf5e742fb4242c4ea509b395b2e343642f0b7/skills/copying-endpoints-across-projects) | [auditing-endpoints](https://github.com/PostHog/ai-plugin/tree/e0fbf5e742fb4242c4ea509b395b2e343642f0b7/skills/auditing-endpoints) | [diagnosing-endpoint-performance](https://github.com/PostHog/ai-plugin/tree/e0fbf5e742fb4242c4ea509b395b2e343642f0b7/skills/diagnosing-endpoint-performance) | [exploring-endpoint-execution-logs](https://github.com/PostHog/ai-plugin/tree/e0fbf5e742fb4242c4ea509b395b2e343642f0b7/skills/exploring-endpoint-execution-logs)

**Canvases and Streamlit apps**

[building-canvases](https://github.com/PostHog/ai-plugin/tree/e0fbf5e742fb4242c4ea509b395b2e343642f0b7/skills/building-canvases) | [building-html-canvases](https://github.com/PostHog/ai-plugin/tree/e0fbf5e742fb4242c4ea509b395b2e343642f0b7/skills/building-html-canvases) | [building-react-quill-canvases](https://github.com/PostHog/ai-plugin/tree/e0fbf5e742fb4242c4ea509b395b2e343642f0b7/skills/building-react-quill-canvases) | [composing-grid-canvases](https://github.com/PostHog/ai-plugin/tree/e0fbf5e742fb4242c4ea509b395b2e343642f0b7/skills/composing-grid-canvases) | [querying-canvas-data](https://github.com/PostHog/ai-plugin/tree/e0fbf5e742fb4242c4ea509b395b2e343642f0b7/skills/querying-canvas-data) | [validating-and-publishing-canvases](https://github.com/PostHog/ai-plugin/tree/e0fbf5e742fb4242c4ea509b395b2e343642f0b7/skills/validating-and-publishing-canvases) | [writing-streamlit-apps](https://github.com/PostHog/ai-plugin/tree/e0fbf5e742fb4242c4ea509b395b2e343642f0b7/skills/writing-streamlit-apps) | [managing-streamlit-apps](https://github.com/PostHog/ai-plugin/tree/e0fbf5e742fb4242c4ea509b395b2e343642f0b7/skills/managing-streamlit-apps)

**CI, pull requests and code review**

[investigating-ci-failures](https://github.com/PostHog/ai-plugin/tree/e0fbf5e742fb4242c4ea509b395b2e343642f0b7/skills/investigating-ci-failures) | [diagnosing-ci-and-merge-bottlenecks](https://github.com/PostHog/ai-plugin/tree/e0fbf5e742fb4242c4ea509b395b2e343642f0b7/skills/diagnosing-ci-and-merge-bottlenecks) | [turning-engineering-analytics-into-insights](https://github.com/PostHog/ai-plugin/tree/e0fbf5e742fb4242c4ea509b395b2e343642f0b7/skills/turning-engineering-analytics-into-insights) | [checking-deploy-timing](https://github.com/PostHog/ai-plugin/tree/e0fbf5e742fb4242c4ea509b395b2e343642f0b7/skills/checking-deploy-timing) | [triaging-visual-review-runs](https://github.com/PostHog/ai-plugin/tree/e0fbf5e742fb4242c4ea509b395b2e343642f0b7/skills/triaging-visual-review-runs) | [review-hog-authoring](https://github.com/PostHog/ai-plugin/tree/e0fbf5e742fb4242c4ea509b395b2e343642f0b7/skills/review-hog-authoring) | [review-hog-blind-spots-general](https://github.com/PostHog/ai-plugin/tree/e0fbf5e742fb4242c4ea509b395b2e343642f0b7/skills/review-hog-blind-spots-general) | [review-hog-perspective-contracts-security](https://github.com/PostHog/ai-plugin/tree/e0fbf5e742fb4242c4ea509b395b2e343642f0b7/skills/review-hog-perspective-contracts-security) | [review-hog-perspective-logic-correctness](https://github.com/PostHog/ai-plugin/tree/e0fbf5e742fb4242c4ea509b395b2e343642f0b7/skills/review-hog-perspective-logic-correctness) | [review-hog-perspective-performance-reliability](https://github.com/PostHog/ai-plugin/tree/e0fbf5e742fb4242c4ea509b395b2e343642f0b7/skills/review-hog-perspective-performance-reliability) | [review-hog-resolution-criteria](https://github.com/PostHog/ai-plugin/tree/e0fbf5e742fb4242c4ea509b395b2e343642f0b7/skills/review-hog-resolution-criteria) | [review-hog-validation-criteria](https://github.com/PostHog/ai-plugin/tree/e0fbf5e742fb4242c4ea509b395b2e343642f0b7/skills/review-hog-validation-criteria)

**Signals, scouts and inbox**

[signals](https://github.com/PostHog/ai-plugin/tree/e0fbf5e742fb4242c4ea509b395b2e343642f0b7/skills/signals) | [inbox-exploration](https://github.com/PostHog/ai-plugin/tree/e0fbf5e742fb4242c4ea509b395b2e343642f0b7/skills/inbox-exploration) | [working-with-scouts](https://github.com/PostHog/ai-plugin/tree/e0fbf5e742fb4242c4ea509b395b2e343642f0b7/skills/working-with-scouts) | [authoring-scouts](https://github.com/PostHog/ai-plugin/tree/e0fbf5e742fb4242c4ea509b395b2e343642f0b7/skills/authoring-scouts) | [exploring-scouts](https://github.com/PostHog/ai-plugin/tree/e0fbf5e742fb4242c4ea509b395b2e343642f0b7/skills/exploring-scouts)

**Team context, tasks and shared skills**

[skills-store](https://github.com/PostHog/ai-plugin/tree/e0fbf5e742fb4242c4ea509b395b2e343642f0b7/skills/skills-store) | [working-with-skills](https://github.com/PostHog/ai-plugin/tree/e0fbf5e742fb4242c4ea509b395b2e343642f0b7/skills/working-with-skills) | [working-with-task-comments](https://github.com/PostHog/ai-plugin/tree/e0fbf5e742fb4242c4ea509b395b2e343642f0b7/skills/working-with-task-comments) | [analyzing-task-runs](https://github.com/PostHog/ai-plugin/tree/e0fbf5e742fb4242c4ea509b395b2e343642f0b7/skills/analyzing-task-runs) | [context-layer-dreaming](https://github.com/PostHog/ai-plugin/tree/e0fbf5e742fb4242c4ea509b395b2e343642f0b7/skills/context-layer-dreaming) | [context-layer-consolidation](https://github.com/PostHog/ai-plugin/tree/e0fbf5e742fb4242c4ea509b395b2e343642f0b7/skills/context-layer-consolidation) | [context-layer-health-check](https://github.com/PostHog/ai-plugin/tree/e0fbf5e742fb4242c4ea509b395b2e343642f0b7/skills/context-layer-health-check) | [writing-simplified-technical-english](https://github.com/PostHog/ai-plugin/tree/e0fbf5e742fb4242c4ea509b395b2e343642f0b7/skills/writing-simplified-technical-english)

**Signals scouts (scheduled monitors, one per product area)**

[signals-scout-ai-observability](https://github.com/PostHog/ai-plugin/tree/e0fbf5e742fb4242c4ea509b395b2e343642f0b7/skills/signals-scout-ai-observability) | [signals-scout-anomaly-detection](https://github.com/PostHog/ai-plugin/tree/e0fbf5e742fb4242c4ea509b395b2e343642f0b7/skills/signals-scout-anomaly-detection) | [signals-scout-apm](https://github.com/PostHog/ai-plugin/tree/e0fbf5e742fb4242c4ea509b395b2e343642f0b7/skills/signals-scout-apm) | [signals-scout-conversations](https://github.com/PostHog/ai-plugin/tree/e0fbf5e742fb4242c4ea509b395b2e343642f0b7/skills/signals-scout-conversations) | [signals-scout-csp-violations](https://github.com/PostHog/ai-plugin/tree/e0fbf5e742fb4242c4ea509b395b2e343642f0b7/skills/signals-scout-csp-violations) | [signals-scout-customer-analytics](https://github.com/PostHog/ai-plugin/tree/e0fbf5e742fb4242c4ea509b395b2e343642f0b7/skills/signals-scout-customer-analytics) | [signals-scout-customer-analytics-billing-and-usage](https://github.com/PostHog/ai-plugin/tree/e0fbf5e742fb4242c4ea509b395b2e343642f0b7/skills/signals-scout-customer-analytics-billing-and-usage) | [signals-scout-data-pipelines](https://github.com/PostHog/ai-plugin/tree/e0fbf5e742fb4242c4ea509b395b2e343642f0b7/skills/signals-scout-data-pipelines) | [signals-scout-data-warehouse](https://github.com/PostHog/ai-plugin/tree/e0fbf5e742fb4242c4ea509b395b2e343642f0b7/skills/signals-scout-data-warehouse) | [signals-scout-error-tracking](https://github.com/PostHog/ai-plugin/tree/e0fbf5e742fb4242c4ea509b395b2e343642f0b7/skills/signals-scout-error-tracking) | [signals-scout-experiments](https://github.com/PostHog/ai-plugin/tree/e0fbf5e742fb4242c4ea509b395b2e343642f0b7/skills/signals-scout-experiments) | [signals-scout-feature-flags](https://github.com/PostHog/ai-plugin/tree/e0fbf5e742fb4242c4ea509b395b2e343642f0b7/skills/signals-scout-feature-flags) | [signals-scout-general](https://github.com/PostHog/ai-plugin/tree/e0fbf5e742fb4242c4ea509b395b2e343642f0b7/skills/signals-scout-general) | [signals-scout-health-checks](https://github.com/PostHog/ai-plugin/tree/e0fbf5e742fb4242c4ea509b395b2e343642f0b7/skills/signals-scout-health-checks) | [signals-scout-inbox-validation](https://github.com/PostHog/ai-plugin/tree/e0fbf5e742fb4242c4ea509b395b2e343642f0b7/skills/signals-scout-inbox-validation) | [signals-scout-insight-alerts](https://github.com/PostHog/ai-plugin/tree/e0fbf5e742fb4242c4ea509b395b2e343642f0b7/skills/signals-scout-insight-alerts) | [signals-scout-logs](https://github.com/PostHog/ai-plugin/tree/e0fbf5e742fb4242c4ea509b395b2e343642f0b7/skills/signals-scout-logs) | [signals-scout-mcp-tool-calls](https://github.com/PostHog/ai-plugin/tree/e0fbf5e742fb4242c4ea509b395b2e343642f0b7/skills/signals-scout-mcp-tool-calls) | [signals-scout-observability-gaps](https://github.com/PostHog/ai-plugin/tree/e0fbf5e742fb4242c4ea509b395b2e343642f0b7/skills/signals-scout-observability-gaps) | [signals-scout-pr-follow-up](https://github.com/PostHog/ai-plugin/tree/e0fbf5e742fb4242c4ea509b395b2e343642f0b7/skills/signals-scout-pr-follow-up) | [signals-scout-product-analytics](https://github.com/PostHog/ai-plugin/tree/e0fbf5e742fb4242c4ea509b395b2e343642f0b7/skills/signals-scout-product-analytics) | [signals-scout-replay-vision](https://github.com/PostHog/ai-plugin/tree/e0fbf5e742fb4242c4ea509b395b2e343642f0b7/skills/signals-scout-replay-vision) | [signals-scout-revenue-analytics](https://github.com/PostHog/ai-plugin/tree/e0fbf5e742fb4242c4ea509b395b2e343642f0b7/skills/signals-scout-revenue-analytics) | [signals-scout-session-replay](https://github.com/PostHog/ai-plugin/tree/e0fbf5e742fb4242c4ea509b395b2e343642f0b7/skills/signals-scout-session-replay) | [signals-scout-skills-store](https://github.com/PostHog/ai-plugin/tree/e0fbf5e742fb4242c4ea509b395b2e343642f0b7/skills/signals-scout-skills-store) | [signals-scout-surveys](https://github.com/PostHog/ai-plugin/tree/e0fbf5e742fb4242c4ea509b395b2e343642f0b7/skills/signals-scout-surveys) | [signals-scout-tasks](https://github.com/PostHog/ai-plugin/tree/e0fbf5e742fb4242c4ea509b395b2e343642f0b7/skills/signals-scout-tasks) | [signals-scout-web-analytics](https://github.com/PostHog/ai-plugin/tree/e0fbf5e742fb4242c4ea509b395b2e343642f0b7/skills/signals-scout-web-analytics) | [signals-scout-web-vitals](https://github.com/PostHog/ai-plugin/tree/e0fbf5e742fb4242c4ea509b395b2e343642f0b7/skills/signals-scout-web-vitals) | [signals-scout-workflows](https://github.com/PostHog/ai-plugin/tree/e0fbf5e742fb4242c4ea509b395b2e343642f0b7/skills/signals-scout-workflows)

## Built into Claude Code

These come with the app and are not installed from a repository.

| Skill | What it does |
|---|---|
| `code-review` | Review the current diff or a PR for bugs |
| `simplify` | Clean up changed code without changing behaviour |
| `security-review` | Security review of pending changes |
| `ship (listed as ship-local)` | Commit, push, open a PR and see it through review |
| `steward` | Watch an open PR and handle CI failures and comments |
| `run` | Launch the project to see a change working |
| `init` | Create a CLAUDE.md for a project |
| `dataviz` | Design guidance for charts and dashboards |
| [`claude-api`](https://github.com/anthropics/skills/tree/main/skills/claude-api) | Reference for building with the Claude API. Also published in [anthropics/skills](https://github.com/anthropics/skills) |
| `loop` | Repeat a prompt on an interval |
| `schedule` | Run cloud agents on a schedule |
| `update-config` | Change Claude Code settings, hooks and permissions |
| `fewer-permission-prompts` | Allowlist common safe commands |
| `keybindings-help` | Customise keyboard shortcuts |
| `claude-approvals` | Work with Claude Approvals policy files |
| `plugin-authoring` | Build mods that change Claude's interface or behaviour |

## Not active in Claude Code everywhere

**For other coding agents.** These sit in `~/.agents/skills`, which Claude Code does not load: [`find-skills`](https://github.com/vercel-labs/skills/tree/main/skills/find-skills) (find skills to install), [`frontend-design`](https://github.com/anthropics/skills/tree/main/skills/frontend-design) (distinctive frontend design), and a second copy of `humanizer`.

**Only inside the OpenMontage project.** 49 video, audio, animation and 3D skills that Claude Code loads when you work in [OpenMontageInc/OpenMontage](https://github.com/OpenMontageInc/OpenMontage): `acestep`, `agents`, `ai-video-gen`, `avatar-video`, `azure-speech-to-text`, `azure-text-to-speech`, `beautiful-mermaid`, `bfl-api`, `create-video`, `d3-viz`, `elevenlabs`, `faceswap`, `ffmpeg`, `flux-best-practices`, `framer-motion`, `heygen`, `lottie-bodymovin`, `ltx2`, `manim-composer`, `manimce-best-practices`, `manimgl-best-practices`, `music`, `playwright-recording`, `remotion`, `remotion-best-practices`, `setup-api-key`, `sound-effects`, `speech-to-text`, `tailwind-design-system`, `text-to-speech`, `threejs-animation`, `threejs-fundamentals`, `threejs-geometry`, `threejs-interaction`, `threejs-lighting`, `threejs-loaders`, `threejs-materials`, `threejs-postprocessing`, `threejs-shaders`, `threejs-textures`, `vercel-composition-patterns`, `vercel-react-best-practices`, `video-download`, `video-edit`, `video-translate`, `video-understand`, `video_toolkit`, `visual-style`, `web-design-guidelines`.

**In OpenMontage, for other coding agents only.** 44 more sit in its `.agents/skills` folder, which Claude Code does not load: `3d-asset-generation`, `atlas-cloud`, `canvas-procedural-animation`, `character-animation-qa`, `character-rigging`, `comfyui`, `dashscope`, `doubao-tts`, `fish-audio-tts`, `gemini-omni`, `grok-media`, `gsap-core`, `gsap-frameworks`, `gsap-performance`, `gsap-plugins`, `gsap-react`, `gsap-scrolltrigger`, `gsap-timeline`, `gsap-utils`, `hyperframes`, `hyperframes-animation`, `hyperframes-cli`, `hyperframes-core`, `hyperframes-creative`, `hyperframes-media`, `hyperframes-registry`, `kling-official`, `lyria`, `media-use`, `minimax-h3`, `motion-graphics`, `music-to-video`, `pika-h3-flex`, `pose-library-design`, `provider-model-refresh`, `provider-refresh-oct23`, `remotion-to-hyperframes`, `seedance-2-0`, `seedance-2-5`, `svg-character-animation`, `synthetic-screen-recording`, `threejs-world-generation`, `video-toolkit`, `website-to-video`.

## Source repositories

| Repository | By | Skills listed here |
|---|---|---|
| [PostHog/ai-plugin](https://github.com/PostHog/ai-plugin) | PostHog | 164 |
| [anthropics/knowledge-work-plugins](https://github.com/anthropics/knowledge-work-plugins) | Anthropic | 39 |
| [mattpocock/skills](https://github.com/mattpocock/skills) | Matt Pocock | 27 |
| [figma/mcp-server-guide](https://github.com/figma/mcp-server-guide) | Figma | 18 |
| [obra/superpowers](https://github.com/obra/superpowers) | Jesse Vincent | 15 |
| [Leonxlnx/taste-skill](https://github.com/Leonxlnx/taste-skill) | Leonxlnx | 9 |
| [emilkowalski/skills](https://github.com/emilkowalski/skills) | Emil Kowalski | 12 |
| [anthropics/skills](https://github.com/anthropics/skills) | Anthropic | 10 |
| [Egonex-AI/Understand-Anything](https://github.com/Egonex-AI/Understand-Anything) | Egonex | 9 |
| [DietrichGebert/ponytail](https://github.com/DietrichGebert/ponytail) | Dietrich Gebert | 7 |
| [jamiemill/layers-skills](https://github.com/jamiemill/layers-skills) | jamiemill | 4 |
| [AThevon/genjutsu](https://github.com/AThevon/genjutsu) | AThevon | 3 |
| [juliobsz/skills](https://github.com/juliobsz/skills) | juliobsz | 2 |
| [anthropics/claude-plugins-official](https://github.com/anthropics/claude-plugins-official) | Anthropic | 1 |
| [blader/humanizer](https://github.com/blader/humanizer) | blader | 1 |
| [cloudflare/security-audit-skill](https://github.com/cloudflare/security-audit-skill) | Cloudflare | 1 |
| [pbakaus/impeccable](https://github.com/pbakaus/impeccable) | pbakaus | 1 |
| [vercel-labs/vgpu](https://github.com/vercel-labs/vgpu) | Vercel Labs | 1 |
| [wheresryan22/anatomy](https://github.com/wheresryan22/anatomy) | wheresryan22 | 1 |
| [zanwei/design-dna](https://github.com/zanwei/design-dna) | zanwei | 1 |

## Notes on sources

- **No public repository found:** `animation-effects:animation-effects`, `design-to-code-skill:design-to-code-skill`, `nielsen-heuristic-evaluator:nielsen-heuristic-evaluator`, `ui-design-system-skill:ui-design-system-skill`, `ui-designer:ui-designer`, `ux-designer:ux-designer`. These were uploaded to the Claude account by hand with no origin recorded.
- **taste-skill:** the repository now keeps only `design-taste-frontend`. Links for the other 8 point to the commit that was current when they were installed.
- **PostHog:** the skills are no longer on the main branch, so links point to the commit pinned by the Claude plugin marketplace.
- **anatomy:** the link goes to the original. There is also a fork at [untopic/anatomy](https://github.com/untopic/anatomy).
- **Versions:** links otherwise open the latest version, which can differ from the installed one.
- **Duplicates:** `humanizer` is installed both as a plugin and through the Claude account, and is listed once.
- **Cleaned up on 13 December 2026:** six old local `figma-*` copies were replaced by the Figma plugin's own versions. `design-taste-frontend` replaces its `-v1` and `-v2-experimental` versions, and `gpt-taste`, `high-end-visual-design` and `redesign-existing-projects` give way to `impeccable` and `design-taste-frontend`.
