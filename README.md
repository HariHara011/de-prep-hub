# Staff Data Engineer — Local Prep Hub

A clean, interactive, **local-only** Data Engineering interview prep website designed to live exclusively in your **private GitHub repository** — **no cloud hosting, no database server, no telemetry, no external deployment**.

Every section, table, drill, question, course, and resource link was transcribed directly from all **123 screenshots** and sorted cleanly by department.

## Features

- **Overview & Today Dashboard**: Live daily streak counter, longest streak, active days, total hours vs. ~123h target, GitHub-style daily contribution heatmap, built-in Focus Timer (`15m` / `25m` / `45m` / `50m`), weekday (2.5h) & weekend (4h) time-boxed block checklist, and department mastery bars.
- **6-Week Prep Plan**: Rules, provenance tags (`[official]`, `[snippet-indexed]`, `[aggregator-cite]`), time budgets, percentage split bars, Weeks 1–6 day-by-day expandable drills, artifact checklists, and self-scored checkpoints (`0–5`). Checkpoints scored `< 3/5` automatically roll into your **Week-6 Patch List**.
- **Question Bank (Ranked)**: Priority ranking table + full searchable, filterable question bank grouped by department, company, difficulty, status (`Not Started` / `Practicing` / `Review` / `Mastered`), bookmarking, and personal study notes.
- **GenAI / LLM / Agents**: Dedicated module covering all 9 priority sub-topics, recommended courses checklist, architecture tables, and the full GenAI/LLM/Agent question bank.
- **Resources & Sources Vault**: Consolidated, deduplicated directory of books, courses, repos, articles, and official docs across all screenshots, sorted by department with read/done tracking.
- **Study Log, Patch List, Flashcards & Backup**: Daily journal (replaces `weekly-log.md`), SM-2 spaced-repetition mistake flashcards, auto-populated Week-6 Patch List, and one-click **Export/Import JSON** backup for committing to your private GitHub repo.

## Quick Start (Local Only)

### Option A — One-Click Windows Launcher
Double-click **`start-prep.bat`** inside the repo folder. It installs dependencies (first run only), builds the local app, starts it at `http://127.0.0.1:4173`, and opens your browser.

### Option B — Command Line
```powershell
npm.cmd install
npm.cmd run dev
```
Open `http://127.0.0.1:5173`.

## Backing Up Progress to Your Private GitHub Repo

Your daily streak, notes, flashcards, checkmarks, and study logs are stored locally in browser `localStorage` (`de-prep-hub:v1`).

To keep a permanent backup across machines (still 100% inside your private GitHub repo):
1. Open **Study Log & Backup** → click **Export JSON**.
2. Save the file as `backups/progress.json`.
3. Commit and push to your **private** GitHub repo:
   ```powershell
   git add backups/progress.json
   git commit -m "backup: update DE prep progress"
   git push
   ```
4. To restore on another laptop or browser, click **Import JSON** and pick `backups/progress.json`.
