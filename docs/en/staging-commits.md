---
title: Staging and Commits
description: Learn how to use git add and git commit to save work in clear steps.
---

# Staging and Commits

`git add` selects what you want to save, and `git commit` turns that selection into a snapshot. Once these two commands feel natural, Git starts to make sense.

## Core commands

```bash
git add file.txt
git add .
git commit -m "Write first draft"
```

## Mental model

- Edit files in the working tree
- Use `git add` to move changes into staging
- Use `git commit` to record the history

## Common mistakes

- Using `git add .` without checking what will be included
- Writing commit messages that are too vague, like `fix`
- Forgetting to read `git status` before committing

## Practice

1. Edit one file and run `git add .`.
2. Commit with a message that explains the real change.

## Summary

If you can read `git status` and understand what is staged and what is not, you already know the heart of the basic workflow.
