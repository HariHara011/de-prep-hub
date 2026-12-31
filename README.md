# Staff Data Engineer — Local Prep Hub

A clean, tactile, **local-only** Data Engineering interview prep website hosted in a **public GitHub repository** — **no cloud hosting, no database server, no telemetry, no external deployment**. Run it locally right on your machine.

Every section, table, drill, question, course, and resource link was transcribed directly from all **123 screenshots** and sorted cleanly by department.

## Features

- **Overview & Today Dashboard**: Tactile Apple-inspired editorial UI (`dmazing.studio` reference) with a high-contrast dark streak band, live daily streak counter, longest streak, total hours vs. ~123h target, GitHub-style daily contribution heatmap, built-in Focus Timer (`15m` / `25m` / `45m` / `50m`), weekday (2.5h) & weekend (4h) time-boxed block checklist, and department mastery bars.
- **6-Week Prep Plan**: Rules, provenance tags (`official`, `snippet-indexed`, `aggregator-cite`), time budgets, percentage split bars, Weeks 1–6 day-by-day expandable drills (100 drills), artifact checklists, and self-scored checkpoints (`0–5`). Checkpoints scored `< 3/5` automatically roll into your **Week-6 Patch List**.
- **Question Bank (Ranked)**: Top 20 priority ranking table + full searchable, filterable question bank (34 clusters across 10 departments) with company, difficulty, status (`Not Started` / `Practicing` / `Review` / `Mastered`), bookmarking, and personal study notes.
- **GenAI / LLM / Agents**: Dedicated module covering all 9 priority sub-topics, 6 recommended courses checklist, architecture tables, 7 cold-memorized answers, and all **74 GenAI/LLM/Agent questions**.
- **Resources Vault**: Consolidated, deduplicated directory of **164 unique** books, courses, repos, articles, and official docs across all 12 departments with completion tracking.
- **Study Log, Patch List, Flashcards & Backup**: Daily journal (replaces `weekly-log.md`), SM-2 spaced-repetition mistake flashcards, auto-populated Week-6 Patch List, and one-click **Export/Import JSON** backup.
- **Floating Bottom Dock**: Clean bottom-center pill dock navigation + live bottom-right streak status pill.

## Quick Start (Local Only — No Cloud Deployment)

### Option A — Zero-Server Standalone File (Recommended!)
Just **double-click [`de-prep-hub.html`](./de-prep-hub.html)** — it opens directly in Chrome/Edge/Firefox with **no server, no terminal, and no internet required**. Bookmark it once and it works forever!

To rebuild `de-prep-hub.html` after editing source code:
```powershell
npm run build:offline
```

### Option B — One-Click Windows Launcher (Localhost)
Double-click **`start-prep.bat`** inside the repo folder. It installs dependencies (first run only), builds the local app, starts it at `http://127.0.0.1:4173`, and opens your browser.

### Option C — Command Line
```powershell
git clone https://github.com/HariHara011/de-prep-hub.git
cd de-prep-hub
npm install
npm run dev
```
Open `http://127.0.0.1:5173`.

## Backing Up Your Progress

Your daily streak, notes, flashcards, checkmarks, and study logs stay **100% locally in your browser** (`localStorage` key `de-prep-hub:v1`).

> **Privacy tip on public repos**: Keep your personal exported `progress.json` backups **out** of the public repo (or store them in a private local folder / cloud drive you control). Click **Export JSON** on **Study Log & Backup** to save a snapshot anytime and **Import JSON** to restore.
