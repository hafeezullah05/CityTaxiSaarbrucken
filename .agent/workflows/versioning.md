---
description: How versioning works for this project
---

# Git Versioning Workflow for CityTaxiSaarbrucken Website

## What is Versioning?

Versioning (using Git) is like creating save points for your code. Every time you make changes, Git can:
- **Track what changed**: See exactly which lines were added, modified, or deleted
- **Keep history**: Go back to any previous version if something breaks
- **Collaborate safely**: Multiple people can work without overwriting each other's work
- **Backup**: Your code history is saved and can be pushed to GitHub/remote servers

## How It Works

### 1. **Making Changes**
When you or I edit any file in your project, Git notices these changes but doesn't save them automatically.

### 2. **Staging Changes** 
Before saving, we tell Git which changes to include:
```bash
git add .                    # Add all changed files
git add filename.html        # Add specific file
```

### 3. **Committing (Saving)**
Create a "save point" with a description of what changed:
```bash
git commit -m "Add new contact form to homepage"
```

### 4. **Pushing to Remote** (Optional but Recommended)
Send your saved changes to GitHub or another remote server:
```bash
git push origin main
```

## My Workflow When Making Changes

Whenever I make changes to your website, I will:

1. **Make the code changes** you requested
2. **Stage all changes**: `git add .`
3. **Commit with clear message**: `git commit -m "Descriptive message about what changed"`
4. **Optionally push**: `git push origin main` (if you want changes backed up to GitHub)

### Example Commit Messages I'll Use:
- ✅ "Add new services section to homepage"
- ✅ "Fix mobile menu navigation bug"
- ✅ "Update contact information and phone numbers"
- ✅ "Improve fare calculator validation"
- ❌ "Changes" (too vague)
- ❌ "Update" (not descriptive)

## Useful Git Commands

### Check Status
```bash
git status                   # See what files have changed
```

### View History
```bash
git log                      # See all commits
git log --oneline            # Compact version
git log --oneline -10        # Last 10 commits
```

### See What Changed
```bash
git diff                     # See unstaged changes
git diff filename.html       # See changes in specific file
```

### Undo Changes
```bash
git checkout -- filename.html    # Discard changes to a file
git reset HEAD~1                 # Undo last commit (keep changes)
git reset --hard HEAD~1          # Undo last commit (delete changes)
```

### Go Back to Previous Version
```bash
git log --oneline                # Find commit ID
git checkout abc1234             # Go to that version
git checkout main                # Return to latest version
```

## Best Practices

1. **Commit often**: Small, frequent commits are better than large ones
2. **Clear messages**: Always describe what and why you changed something
3. **Push regularly**: Backup your work to GitHub/remote server
4. **Review changes**: Use `git status` and `git diff` before committing

## Your Current Setup

- ✅ Git is initialized and configured
- ✅ Your username: Hafeez Ullah
- ✅ Working tree is clean (all changes committed)
- ✅ Connected to remote repository (origin/main)
- ✅ Latest commit: "steuer id"

## When I Make Changes

From now on, whenever I make changes to your website, I will automatically:
1. Make the requested changes
2. Create a commit with a clear message describing what changed
3. Optionally push to your remote repository (GitHub)

You can always review the history with `git log` to see all changes made over time!
