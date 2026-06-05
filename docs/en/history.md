---
title: Git History
description: Learn git log, git show, and git diff to inspect what changed.
---

# Git History

Git is not only for saving work. It also helps you review what changed, when it changed, and what it changed from.

## Core commands

```bash
git log
git show <commit>
git diff
```

## When to use them

- `git log` shows commit history
- `git show` displays one commit in detail
- `git diff` compares two file states

## Common mistakes

- Opening log output and feeling overwhelmed
- Not realizing diff is the tool for change inspection
- Ignoring commit messages that should explain the work

## Practice

1. Make two commits.
2. Run `git log --oneline`.
3. Use `git show` on the latest commit.

## Summary

Reading history is a core Git skill because it helps you understand your own work and solve problems faster.
