import { useMemo, useState } from 'react';
import {
  BookOpen,
  Calendar,
  Flame,
  LayoutDashboard,
  Layers,
  NotebookPen,
  ShieldCheck,
  Sparkles,
} from 'lucide-react';
import { prepDataset } from './data/dataset';
import { useProgress } from './hooks/useProgress';
import type { DepartmentId, PrepCheckpoint } from './types/prep';
import { OverviewTab } from './components/OverviewTab';
import { PrepPlanTab } from './components/PrepPlanTab';
import { QuestionBankTab } from './components/QuestionBankTab';
import { GenAITab } from './components/GenAITab';
import { ResourcesTab } from './components/ResourcesTab';
import { TrackerTab } from './components/TrackerTab';

const NAV_ITEMS: { id: DepartmentId; label: string; icon: typeof LayoutDashboard }[] = [
  { id: 'overview', label: 'Overview & Today', icon: LayoutDashboard },
  { id: 'plan', label: '6-Week Prep Plan', icon: Calendar },
  { id: 'questions', label: 'Question Bank (Ranked)', icon: Layers },
  { id: 'genai', label: 'GenAI / LLM / Agents', icon: Sparkles },
  { id: 'resources', label: 'Resources Vault', icon: BookOpen },
  { id: 'tracker', label: 'Study Log & Backup', icon: NotebookPen },
];

export default function App() {
  const [activeTab, setActiveTab] = useState<DepartmentId>('overview');
  const [trackerDateKey, setTrackerDateKey] = useState<string | undefined>(undefined);

  const allCheckpoints = useMemo<PrepCheckpoint[]>(
    () => prepDataset.weeks.map((w) => w.checkpoint).filter((c): c is PrepCheckpoint => Boolean(c)),
    []
  );

  const progress = useProgress(allCheckpoints);

  const handleNavigate = (tab: DepartmentId, opts?: { dateKey?: string }) => {
    if (opts?.dateKey) setTrackerDateKey(opts.dateKey);
    setActiveTab(tab);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const totalPatchCount =
    progress.autoPatchCheckpoints.length +
    progress.state.manualPatchItems.filter((p) => !p.resolved).length;

  return (
    <div className="min-h-screen bg-[#0b1016] text-slate-100">
      {/* Hero Header */}
      <header className="hero-mesh border-b border-slate-800/80">
        <div className="mx-auto max-w-7xl px-4 pb-5 pt-7 sm:px-6 lg:px-8">
          <div className="flex flex-wrap items-start justify-between gap-4">
            <div className="max-w-3xl">
              <h1 className="text-2xl font-extrabold tracking-tight text-white sm:text-3xl">
                {prepDataset.meta.title}
              </h1>
              <p className="mt-2 text-sm leading-relaxed text-slate-300">
                {prepDataset.meta.subtitle}
              </p>
              <div className="mt-4 flex flex-wrap gap-2 text-[11px] font-medium">
                <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-400/35 bg-emerald-400/10 px-3 py-1 text-emerald-300">
                  <ShieldCheck className="h-3.5 w-3.5" />
                  Local-Only · Private GitHub
                </span>
                <span className="rounded-full border border-teal-400/35 bg-teal-400/10 px-3 py-1 text-teal-300">
                  {prepDataset.meta.sourceCount} screenshots preserved
                </span>
                <span className="rounded-full border border-indigo-400/35 bg-indigo-400/10 px-3 py-1 text-indigo-300">
                  {prepDataset.meta.totalHoursLabel}
                </span>
                <span className="rounded-full border border-amber-400/35 bg-amber-400/10 px-3 py-1 text-amber-300">
                  {prepDataset.genAI.questions.length} GenAI / LLM / agent questions
                </span>
                <span className="rounded-full border border-slate-600/50 bg-slate-800/60 px-3 py-1 text-slate-300">
                  Provenance-tagged — zero fabricated links
                </span>
              </div>
            </div>

            {/* Live Streak Pill */}
            <button
              onClick={() => handleNavigate('tracker')}
              className="flex items-center gap-3 rounded-2xl border border-slate-700/80 bg-[#0d131b]/90 px-4 py-3 text-left transition hover:border-teal-400/50"
            >
              <div className="rounded-xl bg-orange-500/15 p-2">
                <Flame
                  className={`h-5 w-5 ${
                    progress.streakStats.currentStreak > 0 ? 'text-orange-400' : 'text-slate-500'
                  }`}
                />
              </div>
              <div>
                <div className="font-mono text-xl font-bold leading-none text-white">
                  {progress.streakStats.currentStreak}d streak
                </div>
                <div className="mt-1 text-[11px] text-slate-400">
                  {progress.streakStats.todayMinutes}m today · {progress.streakStats.totalHours}h total
                </div>
              </div>
            </button>
          </div>
        </div>

        {/* Sticky Navigation Bar */}
        <nav className="sticky top-0 z-30 border-t border-slate-800/80 bg-[#0e141d]/95 backdrop-blur-md">
          <div className="mx-auto flex max-w-7xl gap-1 overflow-x-auto px-4 sm:px-6 lg:px-8">
            {NAV_ITEMS.map((item) => {
              const Icon = item.icon;
              const isActive = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => handleNavigate(item.id)}
                  className={`relative flex shrink-0 items-center gap-2 px-3.5 py-3 text-xs font-semibold transition sm:text-sm ${
                    isActive
                      ? 'text-teal-300'
                      : 'text-slate-400 hover:text-slate-200'
                  }`}
                >
                  <Icon className="h-4 w-4" />
                  <span>{item.label}</span>
                  {item.id === 'tracker' && totalPatchCount > 0 && (
                    <span className="rounded-full bg-rose-500/20 px-1.5 py-0.5 font-mono text-[10px] text-rose-300">
                      {totalPatchCount}
                    </span>
                  )}
                  {isActive && (
                    <span className="absolute inset-x-0 bottom-0 h-0.5 rounded-full bg-teal-400" />
                  )}
                </button>
              );
            })}
          </div>
        </nav>
      </header>

      {/* Main Content */}
      <main className="mx-auto max-w-7xl px-4 py-6 sm:px-6 lg:px-8">
        {activeTab === 'overview' && (
          <OverviewTab
            dataset={prepDataset}
            state={progress.state}
            streakStats={progress.streakStats}
            patchCount={totalPatchCount}
            dueFlashcardsCount={progress.dueFlashcards.length}
            onNavigate={handleNavigate}
            onLogMinutes={(m) => progress.logStudyMinutes(m)}
            onToggleSlot={(slotId) => progress.toggleSlotDone(slotId)}
            onModeChange={(mode) => progress.updateStreakConfig({ mode })}
          />
        )}

        {activeTab === 'plan' && (
          <PrepPlanTab
            dataset={prepDataset}
            state={progress.state}
            onToggleCompleted={progress.toggleCompleted}
            onSetCheckpointScore={progress.setCheckpointScore}
            onSetNote={progress.setItemNote}
          />
        )}

        {activeTab === 'questions' && (
          <QuestionBankTab
            dataset={prepDataset}
            state={progress.state}
            onSetStatus={progress.setQuestionStatus}
            onSetNote={progress.setItemNote}
            onToggleBookmark={progress.toggleBookmark}
          />
        )}

        {activeTab === 'genai' && (
          <GenAITab
            dataset={prepDataset}
            state={progress.state}
            onToggleCompleted={progress.toggleCompleted}
            onSetStatus={progress.setQuestionStatus}
            onSetNote={progress.setItemNote}
            onToggleBookmark={progress.toggleBookmark}
          />
        )}

        {activeTab === 'resources' && (
          <ResourcesTab
            dataset={prepDataset}
            state={progress.state}
            onToggleCompleted={progress.toggleCompleted}
            onToggleBookmark={progress.toggleBookmark}
          />
        )}

        {activeTab === 'tracker' && (
          <TrackerTab
            state={progress.state}
            autoPatchCheckpoints={progress.autoPatchCheckpoints}
            dueFlashcards={progress.dueFlashcards}
            initialDateKey={trackerDateKey}
            onSaveJournal={progress.saveJournal}
            onLogMinutes={progress.logStudyMinutes}
            onAddFlashcard={progress.addFlashcard}
            onReviewFlashcard={progress.reviewFlashcard}
            onDeleteFlashcard={progress.deleteFlashcard}
            onAddManualPatch={progress.addManualPatchItem}
            onToggleManualPatch={progress.toggleManualPatchResolved}
            onDeleteManualPatch={progress.deleteManualPatchItem}
            onUpdateStreakConfig={progress.updateStreakConfig}
            onExport={progress.exportProgress}
            onImport={progress.importProgress}
            onReset={progress.resetProgress}
          />
        )}
      </main>

      {/* Footer */}
      <footer className="mt-10 border-t border-slate-800/80 py-6 text-center text-xs text-slate-500">
        Local-only Data Engineering Prep Hub · Zero cloud, zero telemetry · Progress stored in{' '}
        <code className="font-mono text-slate-400">localStorage</code> with JSON backup for your private GitHub repo.
      </footer>
    </div>
  );
}
