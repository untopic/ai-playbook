# Contributing

Thank you for helping. The most useful contributions come from real work: a step that failed, a better prompt, a check that caught something.

## Small changes

Fix typos, broken links and unclear sentences straight in a pull request. You only need to edit Markdown. The website builds itself from the same files.

## Bigger changes

Open an issue first if you want to add a chapter, a skill or an agent. Describe the problem it solves and how you have used it.

## What we look for

**In a chapter**
- Plain words and short sentences, for a reader who may not write code.
- Advice you have tried. Say where it stops working.
- Claude Code facts that match the [official docs](https://code.claude.com/docs), with a link.
- Other people's ideas in your own words, with a credit in [Sources](playbook/10-sources.md). Don't paste from articles.

Each chapter starts with five fields. The website won't build without the first four:

```yaml
---
title: Short name
order: 13
summary: One sentence that says what the reader gets.
figure: press
---
```

Sources stays last, so give it the next number when you add a chapter.

`figure` is the name of a file in `site/src/figures/`. Reuse one that fits, or leave the field out.

**In a skill or an agent**
- One job each, with a finish line that can be checked.
- A description that says what it does and when to use it.
- The fewest tools it can work with.
- Nothing private: no client names, keys or internal links.
- Evidence that it helps. Put one result with it and one without in the pull request.

## Before you open a pull request

```bash
node scripts/check.mjs
```

It checks the chapter fields, skill and agent names, and links between files. If you changed the website, also run `npm run build` in `site/`.

By contributing you agree that your work is shared under the [MIT licence](LICENSE).
