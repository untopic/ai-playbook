# Product Design Engineering AI Playbook

A public guide to using Claude Code across product design and engineering. Readers are designers and engineers and some don't write code.

## Commands

- Check content: `node scripts/check.mjs`
- Run the website: `cd site && npm run dev`
- Build the website: `cd site && npm run build`
- Check the plugin: `claude plugin validate .`

## Decisions

- Chapters in `playbook/` are the source. The website renders them, so never copy their text into `site/`.
- Links between files are written for GitHub. `site/src/playbook.ts` turns them into website links.
- `ai-skills.md` holds the skills list. The table in chapter 8 has to match it and the check enforces that.
- Third-party skills are linked, never copied in.
- Every `.md` file in `agents/` is installed as an agent, so don't add a README there.
- Each figure is one function of one number. Shared parts are in `site/src/figures/kit/bench.mjs`.

## Writing

- British spelling, short sentences, second person. Chapter 8 is in the first person.
- Cover Claude Code only. Check every command against https://code.claude.com/docs.
- Separate items on one line with `|`, never a middle dot.
- No comma before "and".
- Paraphrase and credit sources. Don't paste from articles.
