# [Project name]

[One sentence: what this is and who uses it.]

<!-- Keep this file under 200 lines. Before adding a line, ask: could Claude find this by reading the project, and would it look? If yes, leave it out. -->

## Commands

- Run: `[npm run dev]`
- Test one file: `[npm test -- path/to/file]`
- Check before finishing: `[npm run lint && npm test]`

## Read first

- The problem and the finish line: `docs/brief.md`
- Before any interface work: `DESIGN.md`. Use its tokens, never raw values. If a token or component is missing, stop and ask.

## Decisions

- [Components come from `src/ui`. We chose it over X because Y.]

## Traps

- [`src/legacy` is live, but don't copy its patterns.]

## Working together

- For anything bigger than a one-file change, show the plan first.
- When you say something is done, show the command you ran and its output, or a screenshot.
- Say what you did not check.
