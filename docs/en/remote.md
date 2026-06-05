---
title: Remote and GitHub
description: Learn how to connect Git to GitHub with remote, push, pull, and fetch.
---

# Remote and GitHub

A remote is a repository outside your machine, such as GitHub. Once you understand remotes, you can share work and bring changes back.

## Core commands

```bash
git remote -v
git push origin main
git pull origin main
git fetch origin
```

## Mental model

- `push` sends your commits to the remote
- `pull` brings remote changes into your repo
- `fetch` downloads data without merging it yet

## Common mistakes

- Mixing up the direction of push and pull
- Forgetting to check the branch before pushing
- Thinking Git and GitHub are the same thing

## Practice

1. Check the remotes of your repository.
2. Push a branch you created yourself.
3. Use `git fetch` and inspect the changes before merging.

## Summary

If you can connect a local repository to GitHub, you are ready to work with other people.
