---
title: Branching
description: Learn branch, switch, and checkout -b to separate work cleanly.
---

# Branching

A branch is a separate line of work. It lets you try a new feature without disturbing the main line.

## Core commands

```bash
git branch
git switch -c feature-login
git switch main
```

## Mental model

- `main` is the main branch
- Create a branch when you start focused work
- Switch branches when you need to work on something else

## Common mistakes

- Creating too many branches without clear names
- Forgetting to return to main before merging
- Thinking a branch is a folder

## Practice

1. Create a branch named `feature-notes`.
2. Edit one file and commit on that branch.
3. Switch back to `main`.

## Summary

Branches let you separate work safely. The next lesson shows how to bring that work back together.
