---
title: Two-pane controls for Oryn
description: 'Contributions to an open-source file manager written in Rust: two panes, a path bar in each and a movable toolbar, first in the original window and then again in the new one.'
date: 2026-12-29
problem: In Oryn, an open-source file manager, two panes shared one path bar and the toolbar could only be at the top. Opening a folder from the other pane's path meant selecting that pane first.
solution: An optional path bar in each pane, a toolbar that can sit on any side of the window and show keyboard shortcuts, and buttons for copying and moving to the other pane. When the project switched to a new window, I brought two panes, the path bars and the toolbar options to it.
result: Two panes, a path bar in each and the movable toolbar have been part of Oryn since version 0.1.4. By 1 January 2027, the project had merged 22 of my pull requests, including a Czech version and browsing folders on servers.
link:
  label: View the pull requests
  href: https://github.com/og-response/Oryn/pulls?q=is%3Apr+author%3Arici4kubicek
  icon: github
---

## Problem

Oryn is a file manager for macOS, Windows and Linux, written in Rust. I contribute to it; the project belongs to another author.

Its original window could show two folders side by side, but some of the controls didn't make full use of that:

- Both panes shared one path bar, which belonged to the active pane. To use the other pane's path, you had to select that pane first.
- The toolbar was always at the top.
- Copying and moving to the other pane had the F5 and F6 keys, but no buttons in the toolbar.

## Solution

I split the work on the original window into three separate pull requests, so that each could be reviewed and merged on its own:

- **[A path bar in each pane](https://github.com/og-response/Oryn/pull/442).** One click on a folder opens it in the pane the path belongs to, as in Krusader.
- **[A movable toolbar](https://github.com/og-response/Oryn/pull/443).** It can be at the top, at the bottom, on the left or on the right. Its buttons can also show keyboard shortcuts, including ones the user has changed.
- **[Copy and Move to Other Pane buttons](https://github.com/og-response/Oryn/pull/444).** They do the same as F5 and F6, and are dimmed when only one pane is open.

What mattered:

- **No surprises for existing users.** The path bars and the shortcuts on buttons are off by default, and the toolbar starts at the top.
- **Interface tests.** Each change came with tests that click through the window the way a user would.
- **Differences between systems.** The new buttons passed the tests on macOS but failed on Linux and Windows. Oryn draws its own window buttons there, so there was less room for tabs and the second one was cut off. The toolbar then moved to its own row in time, and a new test checked a range of window widths.

## The new window

All three pull requests were merged on 29 December 2026, after a review in which the project's author added a few small fixes of their own. The same day, however, the project replaced its original window with a new one, which had neither two panes nor settings. The version with my changes was therefore never published.

I [asked the author about the plans for the new window](https://github.com/og-response/Oryn/issues/452), and we agreed on the parts I would bring back. These were merged over the following day:

- **[Two panes](https://github.com/og-response/Oryn/pull/466).** Each has its own tabs, history, selection and sorting, and Oryn remembers both for the next start. A [separate change to the code](https://github.com/og-response/Oryn/pull/461), which left the behaviour as it was, came first to make both easier to review.
- **[Settings](https://github.com/og-response/Oryn/pull/469).** A small panel, which more options were then added to.
- **[Toolbar position and shortcuts on buttons](https://github.com/og-response/Oryn/pull/484)** and **[a path bar in each pane](https://github.com/og-response/Oryn/pull/489).** They are saved the same way as before, so what a user chose in the original window still counts.

## Result

Two panes, a path bar in each and the movable toolbar have been in Oryn since version 0.1.4, released on 30 December 2026. The buttons for copying and moving to the other pane are not in the new window yet, but the F5 and F6 keys work and suggest the other pane's folder.

The work went beyond pane controls. By 1 January 2027, the project had merged 22 of my pull requests. Among them are [search in subfolders](https://github.com/og-response/Oryn/pull/488), [a Czech version](https://github.com/og-response/Oryn/pull/597), [browsing folders on SFTP and FTP servers](https://github.com/og-response/Oryn/pull/596) and [a fix for a menu](https://github.com/og-response/Oryn/pull/593) that could move a different file to the Trash than the one it was opened for.

Folders on servers can only be browsed so far. Next, I am working on storing passwords in the system keychain.
