---
title: Two-pane controls for Oryn
description: 'Three contributions to an open-source file manager written in Rust: a path bar in each pane, a movable toolbar, and buttons for copying and moving between panes.'
date: 2026-12-29
problem: In Oryn, an open-source file manager, two panes shared one path bar and the toolbar could only be at the top. Opening a folder from the other pane's path meant selecting that pane first.
solution: An optional path bar in each pane, a toolbar that can sit on any side of the window and show keyboard shortcuts, and buttons for copying and moving to the other pane.
result: All three pull requests were merged in December 2026. The project then switched to a new window without two panes, and I have offered to bring the features to it.
link:
  label: View the pull requests
  href: https://github.com/og-response/Oryn/pulls?q=is%3Apr+author%3Arici4kubicek
  icon: github
---

## Problem

Oryn is a file manager for macOS, Windows and Linux, written in Rust. I contribute to it; the project belongs to another author.

It could show two folders side by side, but some of the controls didn't make full use of that:

- Both panes shared one path bar, which belonged to the active pane. To use the other pane's path, you had to select that pane first.
- The toolbar was always at the top.
- Copying and moving to the other pane had the F5 and F6 keys, but no buttons in the toolbar.

## Solution

I split the work into three separate pull requests, so that each could be reviewed and merged on its own:

- **[A path bar in each pane](https://github.com/og-response/Oryn/pull/442).** One click on a folder opens it in the pane the path belongs to, as in Krusader.
- **[A movable toolbar](https://github.com/og-response/Oryn/pull/443).** It can be at the top, at the bottom, on the left or on the right. Its buttons can also show keyboard shortcuts, including ones the user has changed.
- **[Copy and Move to Other Pane buttons](https://github.com/og-response/Oryn/pull/444).** They do the same as F5 and F6, and are dimmed when only one pane is open.

What mattered:

- **No surprises for existing users.** The path bars and the shortcuts on buttons are off by default, and the toolbar starts at the top.
- **Interface tests.** Each change came with tests that click through the window the way a user would.
- **Differences between systems.** The new buttons passed the tests on macOS but failed on Linux and Windows. Oryn draws its own window buttons there, so there was less room for tabs and the second one was cut off. The toolbar now moves to its own row in time, and a new test checks a range of window widths.

## Result

All three pull requests were merged on 29 December 2026, after a review in which the project's author added a few small fixes of their own.

The same day, the project replaced its original window with a new one, which doesn't have two panes or settings yet. The version with my changes was therefore never published, and the current release doesn't include them. The settings for the path bars and the toolbar are still in the application's core.

I have [asked the author about the plans for the new window](https://github.com/og-response/Oryn/issues/452) and offered to help bring the missing parts back, starting with a small settings panel.
