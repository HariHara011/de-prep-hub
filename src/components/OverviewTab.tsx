import {
  AlertTriangle,
  ArrowRight,
  BookOpen,
  Calendar,
  CheckCircle2,
  Flame,
  Layers,
  Sparkles,
  Target,
  Trophy,
} from 'lucide-react';
import type {
  DepartmentId,
  PrepDataset,
  ProgressState,
} from '../types/prep';
import type { StreakStats } from '../hooks/useProgress';
import { getLocalDateKey } from '../hooks/useProgress';
import { Heatmap } from './Heatmap';
import { StudyTimer } from './StudyTimer';

interface OverviewTabProps {
  dataset: PrepDataset;
  state: ProgressState;
  streakStats: StreakStats;
  patchCount: number;
  dueFlashcardsCount: number;
  onNavigate: (tab: DepartmentId, opts?: { dateKey?: string }) => void;
  onLogMinutes: (minutes: number) => void;
  onToggleSlot: (slotId: string) => void;
  onModeChange: (mode: 'weekday' | 'weekend') => void;
}

export function OverviewTab({
  dataset,
  state,
  streakStats,
  patchCount,
  dueFlashcardsCount,
  onNavigate,
  onLogMinutes,
  onToggleSlot,
  onModeChange,
}: OverviewTabProps) {
  const todayKey = getLocalDateKey();
  const todayEntry = state.dailyActivity[todayKey];

  // Compute real progress counts
  const totalDrills = dataset.weeks.reduce(
    (sum, w) =>
      sum +
      w.days.reduce((dSum, d) => dSum + d.drills.length, 0) +
      (w.weekend ?? []).reduce((dSum, d) => dSum + d.drills.length, 0),
    0
  );
  const doneDrills = dataset.weeks.reduce(
    (sum, w) =>
      sum +
      w.days.reduce(
        (dSum, d) => dSum + d.drills.filter((dr) => state.completedItems[dr.id]).length,
        0
      ) +
      (w.weekend ?? []).reduce(
        (dSum, d) => dSum + d.drills.filter((dr) => state.completedItems[dr.id]).length,
        0
      ),
    0
  );

  const allQuestions = [...dataset.questions, ...dataset.genAI.questions];
  const masteredCoreQ = dataset.questions.filter(
    (q) => state.questionStatus[q.id] === 'mastered'
  ).length;
  const masteredGenAIQ = dataset.genAI.questions.filter(
    (q) => state.questionStatus[q.id] === 'mastered'
  ).length;
  const doneResources = dataset.resources.filter((r) => state.completedItems[r.id]).length;
  const doneCourses = dataset.genAI.courses.filter((c) => state.completedItems[c.id]).length;

  // Department breakdown from question bank
  const deptCounts = new Map<string, { total: number; done: number }>();
  for (const q of allQuestions) {
    const cur = deptCounts.get(q.department) ?? { total: 0, done: 0 };
    cur.total += 1;
    if (state.questionStatus[q.id] === 'mastered') cur.done += 1;
    deptCounts.set(q.department, cur);
  }
  const deptStats = Array.from(deptCounts.entries())
    .map(([dept, stats]) => ({ dept, ...stats, pct: stats.total ? Math.round((stats.done / stats.total) * 100) : 0 }))
    .sort((a, b) => b.total - a.total);

  return (
    <div className="space-y-6">
      {/* Backup reminder */}
      {streakStats.daysSinceExport !== null && streakStats.daysSinceExport >= 3 && (
        <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-amber-500/35 bg-amber-500/10 px-4 py-3 text-sm text-amber-200">
          <div className="flex items-center gap-2">
            <AlertTriangle className="h-4 w-4 shrink-0 text-amber-400" />
            <span>
              Last JSON backup was {streakStats.daysSinceExport} days ago. Export to{' '}
              <code className="rounded bg-slate-900/60 px-1.5 py-0.5 font-mono text-xs">
                backups/progress.json
              </code>{' '}
              and commit to your private GitHub repo.
            </span>
          </div>
          <button
            onClick={() => onNavigate('tracker')}
            className="rounded-lg bg-amber-400/20 px-3 py-1 text-xs font-semibold text-amber-200 transition hover:bg-amber-400/30"
          >
            Open Backups
          </button>
        </div>
      )}

      {/* Top KPI Cards */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <div className="relative overflow-hidden rounded-2xl border border-emerald-500/25 bg-gradient-to-br from-emerald-500/15 via-[#121922] to-[#121922] p-5">
          <div className="flex items-center justify-between">
            <span className="text-xs font-medium uppercase tracking-wider text-emerald-300">
              Current Streak
            </span>
            <Flame className={`h-5 w-5 ${streakStats.currentStreak > 0 ? 'text-orange-400' : 'text-slate-600'}`} />
          </div>
          <div className="mt-2 flex items-baseline gap-2">
            <span className="font-mono text-4xl font-bold text-white">
              {streakStats.currentStreak}
            </span>
            <span className="text-sm text-slate-400">
              {streakStats.currentStreak === 1 ? 'day' : 'days'}
            </span>
          </div>
          <p className="mt-1 text-xs text-slate-400">
            {streakStats.isTodayActive ? (
              <span className="text-emerald-300">Streak locked in today</span>
            ) : (
              <span>Log ≥{state.streakConfig.minMinutesForStreak}m or complete 1 item today</span>
            )}
          </p>
        </div>

        <div className="rounded-2xl border border-slate-800 bg-[#121922] p-5">
          <div className="flex items-center justify-between">
            <span className="text-xs font-medium uppercase tracking-wider text-slate-400">
              Longest / Active Days
            </span>
            <Trophy className="h-5 w-5 text-amber-400" />
          </div>
          <div className="mt-2 flex items-baseline gap-2">
            <span className="font-mono text-4xl font-bold text-white">
              {streakStats.longestStreak}
            </span>
            <span className="text-sm text-slate-400">best · {streakStats.totalActiveDays} total</span>
          </div>
          <p className="mt-1 text-xs text-slate-400">
            {streakStats.totalHours}h logged of ~123h target
          </p>
        </div>

        <div className="rounded-2xl border border-slate-800 bg-[#121922] p-5">
          <div className="flex items-center justify-between">
            <span className="text-xs font-medium uppercase tracking-wider text-slate-400">
              Questions Mastered
            </span>
            <Target className="h-5 w-5 text-teal-400" />
          </div>
          <div className="mt-2 flex items-baseline gap-2">
            <span className="font-mono text-4xl font-bold text-white">
              {masteredCoreQ + masteredGenAIQ}
            </span>
            <span className="text-sm text-slate-400">/ {allQuestions.length}</span>
          </div>
          <p className="mt-1 text-xs text-slate-400">
            Core: {masteredCoreQ}/{dataset.questions.length} · GenAI: {masteredGenAIQ}/{dataset.genAI.questions.length}
          </p>
        </div>

        <div className="rounded-2xl border border-slate-800 bg-[#121922] p-5">
          <div className="flex items-center justify-between">
            <span className="text-xs font-medium uppercase tracking-wider text-slate-400">
              Drills & Resources
            </span>
            <CheckCircle2 className="h-5 w-5 text-indigo-400" />
          </div>
          <div className="mt-2 flex items-baseline gap-2">
            <span className="font-mono text-4xl font-bold text-white">
              {doneDrills + doneResources + doneCourses}
            </span>
            <span className="text-sm text-slate-400">
              / {totalDrills + dataset.resources.length + dataset.genAI.courses.length}
            </span>
          </div>
          <p className="mt-1 text-xs text-slate-400">
            Patch list: {patchCount} · Due cards: {dueFlashcardsCount}
          </p>
        </div>
      </div>

      {/* Heatmap */}
      <Heatmap
        dailyActivity={state.dailyActivity}
        dailyGoalMinutes={state.streakConfig.dailyGoalMinutes}
        minMinutesForStreak={state.streakConfig.minMinutesForStreak}
        onSelectDate={(dateKey) => onNavigate('tracker', { dateKey })}
      />

      {/* Timer + Daily Slot Checklist */}
      <StudyTimer
        mode={state.streakConfig.mode}
        onModeChange={onModeChange}
        weekdaySlots={dataset.timeBudget.weekdaySlots}
        weekendSlots={dataset.timeBudget.weekendSlots}
        todayMinutes={streakStats.todayMinutes}
        dailyGoalMinutes={state.streakConfig.dailyGoalMinutes}
        slotsDone={todayEntry?.slotsDone ?? []}
        onToggleSlot={onToggleSlot}
        onLogMinutes={onLogMinutes}
      />

      {/* Department Mastery + Quick Jump */}
      <div className="grid gap-4 lg:grid-cols-12">
        <div className="rounded-2xl border border-slate-800 bg-[#121922] p-5 lg:col-span-7">
          <div className="mb-4 flex items-center justify-between">
            <div>
              <h3 className="text-sm font-semibold text-slate-100">Mastery by Department</h3>
              <p className="text-xs text-slate-400">
                Sorted cleanly across every topic captured from all {dataset.meta.sourceCount} screenshots.
              </p>
            </div>
            <button
              onClick={() => onNavigate('questions')}
              className="text-xs font-medium text-teal-300 hover:text-teal-200"
            >
              Browse Bank →
            </button>
          </div>
          <div className="space-y-3">
            {deptStats.map((d) => (
              <div key={d.dept}>
                <div className="mb-1 flex items-center justify-between text-xs">
                  <span className="font-medium text-slate-200">{d.dept}</span>
                  <span className="font-mono text-slate-400">
                    {d.done} / {d.total} ({d.pct}%)
                  </span>
                </div>
                <div className="h-2 w-full overflow-hidden rounded-full bg-slate-800">
                  <div
                    className="h-full rounded-full bg-gradient-to-r from-teal-400 to-indigo-400 transition-all duration-300"
                    style={{ width: `${d.pct}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="space-y-3 lg:col-span-5">
          {[
            {
              tab: 'plan' as DepartmentId,
              icon: Calendar,
              title: '6-Week Prep Plan',
              desc: `${dataset.weeks.length} weeks · ${totalDrills} drills · checkpoints & patch list`,
              color: 'text-teal-300',
            },
            {
              tab: 'questions' as DepartmentId,
              icon: Layers,
              title: 'Question Bank (Ranked)',
              desc: `${dataset.questions.length} core questions + ${dataset.priorityRankings.length} priority rankings`,
              color: 'text-indigo-300',
            },
            {
              tab: 'genai' as DepartmentId,
              icon: Sparkles,
              title: 'GenAI / LLM / Agents',
              desc: `${dataset.genAI.subTopics.length} priority sub-topics · ${dataset.genAI.questions.length} questions · ${dataset.genAI.courses.length} courses`,
              color: 'text-amber-300',
            },
            {
              tab: 'resources' as DepartmentId,
              icon: BookOpen,
              title: 'Resources & Sources Vault',
              desc: `${dataset.resources.length} deduplicated docs, repos, courses & links`,
              color: 'text-emerald-300',
            },
          ].map((card) => (
            <button
              key={card.tab}
              onClick={() => onNavigate(card.tab)}
              className="group flex w-full items-center justify-between gap-3 rounded-2xl border border-slate-800 bg-[#121922] p-4 text-left transition hover:border-slate-700 hover:bg-[#161f2c]"
            >
              <div className="flex items-center gap-3">
                <div className="rounded-xl border border-slate-800 bg-[#0d131b] p-2.5">
                  <card.icon className={`h-5 w-5 ${card.color}`} />
                </div>
                <div>
                  <div className="text-sm font-semibold text-slate-100">{card.title}</div>
                  <div className="text-xs text-slate-400">{card.desc}</div>
                </div>
              </div>
              <ArrowRight className="h-4 w-4 text-slate-500 transition group-hover:translate-x-0.5 group-hover:text-teal-300" />
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
