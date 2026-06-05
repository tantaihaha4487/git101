---
title: Git Basics
description: "Learn the core Git terms: repository, working tree, staging area, commit, and branch."
---

# Git Basics

Git works like a history notebook for your project. Files you edit live in the working tree first, then you choose what to stage, and finally you save that snapshot as a commit.

## Key terms

- **Repository**: the project history store
- **Working tree**: the files you are editing locally
- **Staging area**: the selection step before a commit
- **Commit**: a saved snapshot in time
- **Branch**: an independent line of work

## Tiny example

```bash
git status
git add README.md
git commit -m "Add project notes"
```

## Common mistakes

- Thinking commit means pushing everything to GitHub
- Assuming `add` always means creating a new file
- Skipping `git status` before committing

## Practice

1. Explain the difference between the working tree and the staging area.
2. Create one text file and inspect `git status`.

## Summary

Once these terms make sense, Git workflows become much easier to follow. The next lesson shows how to create your first repository.
