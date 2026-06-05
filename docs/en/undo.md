---
title: Undo Changes
description: Learn restore, reset, and revert so you can fix mistakes safely.
---

# Undo Changes

Git gives you several ways to undo work, but each command behaves differently. Beginners should understand the difference before using them.

## Core commands

```bash
git restore file.txt
git reset --soft HEAD~1
git revert <commit>
```

## Easy way to remember

- `restore` brings back a file state
- `reset` moves the branch pointer
- `revert` creates a new commit that undoes an old one

## Common mistakes

- Using `reset` on shared work without thinking first
- Forgetting to inspect the diff before undoing
- Assuming revert deletes the original commit

## Practice

1. Edit one file and use `git restore`.
2. Try `git revert` on a practice commit.

## Summary

When you know how to undo work, you can experiment more confidently and worry less about making mistakes.
