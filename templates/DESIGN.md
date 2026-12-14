---
version: alpha
name: Field Notes
description: An example to replace. A quiet, editorial interface for reading and writing.
colors:
  primary: "#111111"
  on-primary: "#FFFFFF"
  primary-hover: "#333333"
  surface: "#FFFFFF"
  surface-raised: "#F5F5F5"
  on-surface: "#111111"
  muted: "#6B6B73"
  line: "#DADADA"
  error: "#B42318"
typography:
  headline-lg:
    fontFamily: Inter Tight
    fontSize: 40px
    fontWeight: 500
    lineHeight: 1.1
    letterSpacing: -0.02em
  body-md:
    fontFamily: Inter Tight
    fontSize: 16px
    fontWeight: 400
    lineHeight: 1.5
  label-sm:
    fontFamily: Inter Tight
    fontSize: 13px
    fontWeight: 500
    lineHeight: 1.4
rounded:
  md: 8px
  full: 999px
spacing:
  sm: 8px
  md: 16px
  lg: 32px
motion:
  state-change:
    duration: 150ms
    timingFunction: ease-out
components:
  button-primary:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.on-primary}"
    typography: "{typography.label-sm}"
    rounded: "{rounded.full}"
    padding: 12px
  button-primary-hover:
    backgroundColor: "{colors.primary-hover}"
    textColor: "{colors.on-primary}"
  card:
    backgroundColor: "{colors.surface-raised}"
    textColor: "{colors.on-surface}"
    rounded: "{rounded.md}"
    padding: 16px
  caption:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.muted}"
    typography: "{typography.label-sm}"
  field-error:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.error}"
    typography: "{typography.body-md}"
  divider:
    backgroundColor: "{colors.line}"
    height: 1px
---

# Field Notes

## Overview

Quiet and editorial. The content is the loudest thing on the page. People come here to concentrate, so nothing moves or changes colour without a reason.

## Colors

- **Primary** marks the one action we want people to take. One dark button on a white page needs no colour to stand out. Use it once per view, and never for decoration or headings.
- **Surface raised** separates a group from the page. Use it instead of a shadow. Don't put one raised surface inside another.
- **Muted** is for supporting text such as dates and captions. Don't use it for anything a person needs in order to finish a task.
- **Error** means something failed and the person has to act. Always pair it with words. Never use it for emphasis.

## Typography

One family throughout. Size and space carry the hierarchy, so stay within two weights on a screen. Headlines are set tight and short. If a headline needs three lines, rewrite it.

## Layout

Text columns stay under 70 characters. Use `lg` between groups and `sm` inside them, so that distance shows what belongs together.

## Shapes

Anything a person can press is fully rounded. Anything that holds content uses `md`. The difference tells people what is interactive.

## Motion & Micro-interaction

Use `state-change` for hover, press and open. Don't animate anything people do many times a day. When reduced motion is on, change instantly.

## Components

Every interactive component defines default, hover, focus, active, disabled, loading and error. If a state is missing here, stop and ask.

## Do's and Don'ts

- Do use a token for every value.
- Do keep one primary action per view.
- Don't create a new component when one in the library is close. Ask first.
- Don't use colour as the only signal.
