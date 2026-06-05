---
title: Merging Branches
description: Learn how to merge a branch and handle conflicts when they happen.
---

# Merging Branches

After you finish work on a branch, you usually merge it back into the main line. Merge combines two histories into one.

## Core command

```bash
git merge feature-notes
```

## If there is a conflict

1. Open the conflicted file.
2. Find the conflict markers.
3. Keep the correct content.
4. Save and commit the conflict fix.

## Common mistakes

- Merging without checking the target branch first
- Avoiding Git because conflict looks scary
- Deleting conflict markers incompletely

## Practice

1. Create a branch and edit the same file on two branches.
2. Merge them together.
3. Read and fix the conflict yourself.

## Summary

Merge is a skill you will use often in real work. If you can read conflicts, Git becomes much less intimidating.
