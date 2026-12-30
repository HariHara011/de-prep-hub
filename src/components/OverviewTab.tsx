import {
  AlertTriangle,
  ArrowUpRight,
  BookOpen,
  Calendar,
  CheckCircle2,
  Flame,
  Layers,
  Sparkles,
  Target,
  Trophy,
} from 'lucide-react';
import type { DepartmentId, PrepDataset, ProgressState, TrackId } from '../types/prep';
import type { StreakStats } from '../hooks/useProgress';
import { getLocalDateKey } from '../hooks/useProgress';
import { Heatmap } from './Heatmap';
import { StudyTimer } from './StudyTimer';
import { SectionEyebrow } from './ProvenanceBadge';
import { TRACK_DEFS } from './TracksTab';

interface OverviewTabProps {
  dataset: PrepDataset;
  state: ProgressState;
  streakStats: StreakStats;
  patchCount: number;
  dueFlashcardsCount: number;
  onNavigate: (tab: DepartmentId, opts?: { dateKey?: string; track?: TrackId }) => void;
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

  const deptCounts = new Map<string, { total: number; done: number }>();
  for (const q of allQuestions) {
    const cur = deptCounts.get(q.department) ?? { total: 0, done: 0 };
    cur.total += 1;
    if (state.questionStatus[q.id] === 'mastered') cur.done += 1;
    deptCounts.set(q.department, cur);
  }
  const deptStats = Array.from(deptCounts.entries())
    .map(([dept, stats]) => ({
      dept,
      ...stats,
      pct: stats.total ? Math.round((stats.done / stats.total) * 100) : 0,
    }))
    .sort((a, b) => b.total - a.total);

  return (
    <div className="space-y-12">
      {/* Backup reminder */}
      {streakStats.daysSinceExport !== null && streakStats.daysSinceExport >= 3 && (
        <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-amber-300 bg-amber-50 px-4 py-3 text-sm text-amber-900">
          <div className="flex items-center gap-2">
            <AlertTriangle className="h-4 w-4 shrink-0 text-amber-600" />
            <span>
              Last JSON backup was {streakStats.daysSinceExport} days ago. Save an export to stay safe.
            </span>
          </div>
          <button
            onClick={() => onNavigate('tracker')}
            className="rounded-full bg-amber-900 px-3.5 py-1 text-xs font-medium text-white"
          >
            Open Backup
          </button>
        </div>
      )}

      {/* High-Contrast Dark Showcase Band (signature dmazing.studio rhythm) */}
      <section className="dark-band -mx-5 rounded-[32px] px-6 py-10 sm:mx-0 sm:px-10 sm:py-12">
        <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
          <div>
            <SectionEyebrow light="Live" strong="Streak & Progress" dark />
            <h2 className="mt-3 text-3xl font-medium tracking-[-0.03em] text-white sm:text-4xl">
              Consistency beats cramming.
            </h2>
          </div>
          <button
            onClick={() => onNavigate('tracker')}
            className="white-btn-shadow inline-flex h-11 items-center gap-2.5 rounded-full pl-5 pr-1.5 text-xs font-medium transition"
          >
            <span>Open Study Log</span>
            <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[#1C1C1E] text-white">
              <ArrowUpRight className="h-3.5 w-3.5" />
            </span>
          </button>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <div className="perk-blue relative overflow-hidden rounded-3xl p-6">
            <div className="flex items-center justify-between">
              <span className="font-mono text-xs text-white/75">01 · CURRENT STREAK</span>
              <Flame className="h-5 w-5 text-white/90" />
            </div>
            <div className="mt-6 flex items-baseline gap-2">
              <span className="font-mono text-5xl font-semibold tracking-tight text-white">
                {streakStats.currentStreak}
              </span>
              <span className="text-sm text-white/80">
                {streakStats.currentStreak === 1 ? 'day' : 'days'}
              </span>
            </div>
            <p className="mt-2 text-xs text-white/80">
              {streakStats.isTodayActive
                ? 'Locked in today — keep going!'
                : `Log ≥${state.streakConfig.minMinutesForStreak}m or finish 1 item today`}
            </p>
          </div>

          <div className="perk-indigo relative overflow-hidden rounded-3xl p-6">
            <div className="flex items-center justify-between">
              <span className="font-mono text-xs text-white/75">02 · BEST & HOURS</span>
              <Trophy className="h-5 w-5 text-white/90" />
            </div>
            <div className="mt-6 flex items-baseline gap-2">
              <span className="font-mono text-5xl font-semibold tracking-tight text-white">
                {streakStats.longestStreak}
              </span>
              <span className="text-sm text-white/80">best</span>
            </div>
            <p className="mt-2 text-xs text-white/80">
              {streakStats.totalActiveDays} active days · {streakStats.totalHours}h of ~123h
            </p>
          </div>

          <div className="perk-emerald relative overflow-hidden rounded-3xl p-6">
            <div className="flex items-center justify-between">
              <span className="font-mono text-xs text-white/75">03 · QUESTIONS</span>
              <Target className="h-5 w-5 text-white/90" />
            </div>
            <div className="mt-6 flex items-baseline gap-2">
              <span className="font-mono text-5xl font-semibold tracking-tight text-white">
                {masteredCoreQ + masteredGenAIQ}
              </span>
              <span className="text-sm text-white/80">/ {allQuestions.length}</span>
            </div>
            <p className="mt-2 text-xs text-white/80">
              Core {masteredCoreQ}/{dataset.questions.length} · GenAI {masteredGenAIQ}/{dataset.genAI.questions.length}
            </p>
          </div>

          <div className="perk-charcoal relative overflow-hidden rounded-3xl border border-white/10 p-6">
            <div className="flex items-center justify-between">
              <span className="font-mono text-xs text-white/60">04 · DRILLS & DOCS</span>
              <CheckCircle2 className="h-5 w-5 text-white/80" />
            </div>
            <div className="mt-6 flex items-baseline gap-2">
              <span className="font-mono text-5xl font-semibold tracking-tight text-white">
                {doneDrills + doneResources + doneCourses}
              </span>
              <span className="text-sm text-white/60">
                / {totalDrills + dataset.resources.length + dataset.genAI.courses.length}
              </span>
            </div>
            <p className="mt-2 text-xs text-white/65">
              Patch list: {patchCount} · Due cards: {dueFlashcardsCount}
            </p>
          </div>
        </div>
      </section>

      {/* Quick-Jump Subject Tracks (SQL, Python, System Design, Cloud, Patterns, etc.) */}
      <section className="space-y-5">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <SectionEyebrow light="Study by" strong="Language & Track" />
          <span className="text-xs text-[#6E6E73]">
            Click any subject to see its patterns, questions, drills & resources together.
          </span>
        </div>
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {TRACK_DEFS.map((t) => {
            const Icon = t.icon;
            return (
              <button
                key={t.id}
                onClick={() => onNavigate('tracks', { track: t.id })}
                className="group flex items-start gap-3.5 rounded-2xl bg-[#F2F2F7] p-5 text-left transition duration-200 hover:-translate-y-0.5 hover:bg-[#FBFAFC] hover:shadow-md"
              >
                <span className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl ${t.accentBg} ${t.accentText}`}>
                  <Icon className="h-5 w-5" />
                </span>
                <div className="min-w-0 flex-1">
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-sm font-semibold text-[#1C1C1E]">{t.title}</span>
                    <ArrowUpRight className="h-3.5 w-3.5 text-[#8E8E93] transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#007AFF]" />
                  </div>
                  <p className="mt-1 text-xs leading-snug text-[#6E6E73]">{t.tagline}</p>
                </div>
              </button>
            );
          })}
        </div>
      </section>

      {/* Heatmap + Timer */}
      <section className="space-y-6">
        <SectionEyebrow light="Daily" strong="Study Rhythm" />
        <Heatmap
          dailyActivity={state.dailyActivity}
          dailyGoalMinutes={state.streakConfig.dailyGoalMinutes}
          minMinutesForStreak={state.streakConfig.minMinutesForStreak}
          onSelectDate={(dateKey) => onNavigate('tracker', { dateKey })}
        />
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
      </section>

      {/* Departments Bento Grid */}
      <section className="space-y-6">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <SectionEyebrow light="Explore" strong="Departments" />
          <span className="text-xs text-[#6E6E73]">
            Sorted cleanly across all {dataset.meta.sourceCount} screenshots
          </span>
        </div>

        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
          {[
            {
              tab: 'plan' as DepartmentId,
              num: '01',
              icon: Calendar,
              title: '6-Week Prep Plan',
              desc: `${dataset.weeks.length} weeks · ${totalDrills} drills · checkpoints & patch list`,
            },
            {
              tab: 'questions' as DepartmentId,
              num: '02',
              icon: Layers,
              title: 'Question Bank',
              desc: `${dataset.questions.length} core clusters + ${dataset.priorityRankings.length} priority rankings`,
            },
            {
              tab: 'genai' as DepartmentId,
              num: '03',
              icon: Sparkles,
              title: 'GenAI / LLM / Agents',
              desc: `${dataset.genAI.subTopics.length} sub-topics · ${dataset.genAI.questions.length} Qs · ${dataset.genAI.courses.length} courses`,
            },
            {
              tab: 'resources' as DepartmentId,
              num: '04',
              icon: BookOpen,
              title: 'Resources Vault',
              desc: `${dataset.resources.length} deduplicated docs, repos, courses & links`,
            },
          ].map((card) => (
            <button
              key={card.tab}
              onClick={() => onNavigate(card.tab)}
              className="group flex flex-col justify-between rounded-2xl bg-[#F2F2F7] p-6 text-left transition duration-200 hover:-translate-y-0.5 hover:bg-[#FBFAFC] hover:shadow-lg"
            >
              <div>
                <div className="flex items-center justify-between">
                  <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-white shadow-xs">
                    <card.icon className="h-5 w-5 text-[#1C1C1E]" />
                  </span>
                  <span className="font-mono text-xs text-[#8E8E93]">{card.num}</span>
                </div>
                <h3 className="mt-5 text-lg font-medium tracking-[-0.02em] text-[#1C1C1E]">
                  {card.title}
                </h3>
                <p className="mt-1.5 text-xs leading-relaxed text-[#6E6E73]">{card.desc}</p>
              </div>
              <div className="mt-5 inline-flex items-center gap-1 text-xs font-medium text-[#007AFF]">
                Open section
                <ArrowUpRight className="h-3.5 w-3.5 transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </div>
            </button>
          ))}
        </div>

        {/* Mastery by Department Bars */}
        <div className="rounded-3xl bg-[#F2F2F7] p-6">
          <div className="mb-5 flex items-center justify-between">
            <div>
              <h3 className="text-base font-medium tracking-[-0.02em] text-[#1C1C1E]">
                Mastery by Topic Department
              </h3>
              <p className="text-xs text-[#6E6E73]">
                Live completion tracking across core and GenAI question banks.
              </p>
            </div>
            <button
              onClick={() => onNavigate('questions')}
              className="text-xs font-medium text-[#007AFF] hover:underline"
            >
              Browse Bank →
            </button>
          </div>
          <div className="grid gap-x-8 gap-y-4 md:grid-cols-2">
            {deptStats.map((d) => (
              <div key={d.dept}>
                <div className="mb-1.5 flex items-center justify-between text-xs">
                  <span className="font-medium text-[#1C1C1E]">{d.dept}</span>
                  <span className="font-mono text-[#6E6E73]">
                    {d.done}/{d.total} ({d.pct}%)
                  </span>
                </div>
                <div className="h-2 w-full overflow-hidden rounded-full bg-white">
                  <div
                    className="h-full rounded-full bg-gradient-to-r from-[#2C64FC] to-[#007AFF] transition-all duration-300"
                    style={{ width: `${d.pct}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
