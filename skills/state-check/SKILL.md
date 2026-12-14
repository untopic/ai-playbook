---
name: state-check
description: Finds the states a component or screen is missing, such as empty, loading, error and extreme content. Use when a UI is being designed, built or reviewed, or when someone asks whether a screen is finished.
---

# State check

1. Read the component and everything that renders it. For a design with no code, read the frames.
2. Go through the table below. For each state, point to the file and line or the frame that handles it, or mark it missing. Mark it not applicable only with a reason.
3. If the page can run, trigger the states you marked as handled and take a screenshot of each. Code that exists may still not work.
4. Report the missing and broken states, the ones people are most likely to see first.

Done when every row is marked handled, missing, broken or not applicable.

| State | Look for |
|---|---|
| Default, hover, focus, active, disabled | Focus is visible without a mouse. Disabled says why, if it isn't obvious. |
| Loading | The layout doesn't jump when content arrives. Slow requests get some feedback. |
| Empty, first use | Says what will appear here and how to start. |
| Empty, no results | Says what was searched and how to widen it. |
| Error | Says what happened and what to do next. Keeps what the person typed. |
| Partial | Some data arrived and some failed. |
| Extreme content | Longest real name, largest number, one item, thousands of items, missing image. |
| Small screen and 200% zoom | Nothing is cut off, and nothing scrolls sideways except wide tables. |
| No permission or signed out | Says so, instead of showing an empty page. |

Report only. Offer to fix the top three, and wait for an answer.
