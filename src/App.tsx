import { useMemo, useState } from 'react';
import {
  ArrowUpRight,
  BookOpen,
  Calendar,
  Compass,
  LayoutDashboard,
  Layers,
  NotebookPen,
  Sparkles,
} from 'lucide-react';
import { prepDataset } from './data/dataset';
import { useProgress } from './hooks/useProgress';
import type { DepartmentId, PrepCheckpoint, TrackId } from './types/prep';
import { OverviewTab } from './components/OverviewTab';
import { TracksTab } from './components/TracksTab';
import { PrepPlanTab } from './components/PrepPlanTab';
import { QuestionBankTab } from './components/QuestionBankTab';
import { GenAITab } from './components/GenAITab';
import { ResourcesTab } from './components/ResourcesTab';
import { TrackerTab } from './components/TrackerTab';

const NAV_ITEMS: { id: DepartmentId; shortLabel: string; label: string; icon: typeof LayoutDashboard }[] = [
  { id: 'overview', shortLabel: 'Today', label: 'Overview & Today', icon: LayoutDashboard },
  { id: 'tracks', shortLabel: 'Tracks', label: 'Study Tracks (By Subject)', icon: Compass },
  { id: 'plan', shortLabel: '6-Week', label: '6-Week Prep Plan', icon: Calendar },
  { id: 'questions', shortLabel: 'Questions', label: 'Question Bank (Ranked)', icon: Layers },
  { id: 'genai', shortLabel: 'GenAI', label: 'GenAI / LLM / Agents', icon: Sparkles },
  { id: 'resources', shortLabel: 'Resources', label: 'Resources Vault', icon: BookOpen },
  { id: 'tracker', shortLabel: 'Log', label: 'Study Log & Backup', icon: NotebookPen },
];

export default function App() {
  const [activeTab, setActiveTab] = useState<DepartmentId>('overview');
  const [selectedTrack, setSelectedTrack] = useState<TrackId>('sql');
  const [trackerDateKey, setTrackerDateKey] = useState<string | undefined>(undefined);

  const allCheckpoints = useMemo<PrepCheckpoint[]>(
    () => prepDataset.weeks.map((w) => w.checkpoint).filter((c): c is PrepCheckpoint => Boolean(c)),
    []
  );

  const progress = useProgress(allCheckpoints);

  const handleNavigate = (tab: DepartmentId, opts?: { dateKey?: string; track?: TrackId }) => {
    if (opts?.dateKey) setTrackerDateKey(opts.dateKey);
    if (opts?.track) setSelectedTrack(opts.track);
    setActiveTab(tab);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const totalPatchCount =
    progress.autoPatchCheckpoints.length +
    progress.state.manualPatchItems.filter((p) => !p.resolved).length;

  return (
    <div className="min-h-screen bg-white text-[#1C1C1E] pb-28">
      {/* Minimal Editorial Top Brand Bar */}
      <header className="hero-wash border-b border-[#E5E5EB]">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
          <div className="flex h-16 items-center justify-between gap-4">
            <button
              onClick={() => handleNavigate('overview')}
              className="flex items-center gap-2.5 text-left"
            >
              <span className="eyebrow-sqr" />
              <span className="text-[15px] font-semibold tracking-[-0.02em] text-[#1C1C1E]">
                de.prep<span className="text-[#8E8E93] font-normal">/studio</span>
              </span>
            </button>

            <div className="flex items-center gap-2.5">
              <span className="hidden items-center gap-1.5 rounded-full border border-[#E5E5EB] bg-[#F2F2F7] px-3 py-1 text-[11px] font-medium text-[#48484A] sm:inline-flex">
                <span className="h-1.5 w-1.5 rounded-full bg-[#009963]" />
                Local-Only · No Cloud · Public GitHub
              </span>
              <button
                onClick={() => handleNavigate('tracker')}
                className="black-btn-shadow inline-flex h-9 items-center gap-2 rounded-full pl-3.5 pr-1 text-xs font-medium transition"
              >
                <span>{progress.streakStats.currentStreak}d streak</span>
                <span className="flex h-7 w-7 items-center justify-center rounded-full bg-white text-[#1C1C1E]">
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </span>
              </button>
            </div>
          </div>

          {/* Editorial Hero Title */}
          {activeTab === 'overview' ? (
            <div className="pb-12 pt-10 sm:pb-16 sm:pt-14">
              <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-[#E5E5EB] bg-white px-3.5 py-1.5 text-xs font-medium text-[#48484A] shadow-xs">
                <span className="relative flex h-2 w-2">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#009963] opacity-60" />
                  <span className="relative inline-flex h-2 w-2 rounded-full bg-[#009963]" />
                </span>
                {prepDataset.meta.sourceCount} screenshots preserved · {prepDataset.meta.totalHoursLabel} · {prepDataset.genAI.questions.length} GenAI Qs
              </div>

              <h1 className="max-w-4xl text-[2.6rem] font-medium leading-[1.06] tracking-[-0.04em] text-[#1C1C1E] sm:text-[3.75rem] lg:text-[4.6rem]">
                Staff Data Engineer{' '}
                <span className="text-[#8E8E93]">prep, built for</span> daily streaks.
              </h1>

              <p className="mt-5 max-w-2xl text-base leading-relaxed text-[#48484A] sm:text-[17px]">
                Pick a track (SQL, Python, System Design, Cloud, Spark, Streaming, Pattern Questions, GenAI) to study its patterns, questions, drills, and resources together in one place.
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-3">
                <button
                  onClick={() => handleNavigate('tracks', { track: 'sql' })}
                  className="blue-btn-shadow inline-flex h-13 items-center gap-3 rounded-full pl-6 pr-1.5 text-sm font-medium transition"
                >
                  <span>Explore Study Tracks</span>
                  <span className="flex h-10 w-10 items-center justify-center rounded-full bg-white text-[#007AFF]">
                    <ArrowUpRight className="h-4 w-4" />
                  </span>
                </button>
                <button
                  onClick={() => handleNavigate('plan')}
                  className="white-btn-shadow inline-flex h-13 items-center gap-3 rounded-full pl-6 pr-1.5 text-sm font-medium transition"
                >
                  <span>Open 6-Week Plan</span>
                  <span className="flex h-10 w-10 items-center justify-center rounded-full bg-[#1C1C1E] text-white">
                    <ArrowUpRight className="h-4 w-4" />
                  </span>
                </button>
              </div>
            </div>
          ) : (
            <div className="pb-8 pt-6">
              <h1 className="text-3xl font-medium tracking-[-0.035em] text-[#1C1C1E] sm:text-4xl">
                {NAV_ITEMS.find((n) => n.id === activeTab)?.label}
              </h1>
              <p className="mt-1.5 text-sm text-[#6E6E73]">
                {prepDataset.meta.sourceCount} screenshots preserved · Provenance-tagged · Local-only storage
              </p>
            </div>
          )}
        </div>
      </header>

      {/* Main Content */}
      <main className="mx-auto max-w-7xl px-5 py-8 sm:px-8 lg:px-12">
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

        {activeTab === 'tracks' && (
          <TracksTab
            dataset={prepDataset}
            state={progress.state}
            selectedTrack={selectedTrack}
            onSelectTrack={setSelectedTrack}
            onToggleCompleted={progress.toggleCompleted}
            onSetQuestionStatus={progress.setQuestionStatus}
            onSetNote={progress.setItemNote}
            onToggleBookmark={progress.toggleBookmark}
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

      {/* Clean Footer */}
      <footer className="mt-8 border-t border-[#E5E5EB] py-8 text-center text-xs text-[#6E6E73]">
        Local-only Data Engineering Prep Hub · Zero cloud deployment, zero telemetry · Progress stored in{' '}
        <code className="rounded bg-[#F2F2F7] px-1.5 py-0.5 font-mono text-[#1C1C1E]">
          localStorage
        </code>{' '}
        with JSON backup for your public GitHub repo.
      </footer>

      {/* Signature Floating Bottom Navigation Dock (dmazing.studio style) */}
      <nav
        aria-label="Primary sections"
        className="floating-dock fixed bottom-5 left-1/2 z-40 flex max-w-[calc(100vw-24px)] -translate-x-1/2 items-center gap-1 rounded-full p-1.5"
      >
        <div className="flex items-center gap-0.5 overflow-x-auto rounded-full bg-[#3D3D3D] p-1">
          {NAV_ITEMS.map((item) => {
            const Icon = item.icon;
            const isActive = activeTab === item.id;
            return (
              <button
                key={item.id}
                onClick={() => handleNavigate(item.id)}
                className={`relative flex shrink-0 items-center gap-1.5 rounded-full px-3 py-2 text-xs font-medium transition ${
                  isActive
                    ? 'bg-white text-[#1C1C1E] shadow-sm'
                    : 'text-white/75 hover:bg-white/10 hover:text-white'
                }`}
              >
                <Icon className="h-3.5 w-3.5" />
                <span className="hidden sm:inline">{item.shortLabel}</span>
                {item.id === 'tracker' && totalPatchCount > 0 && (
                  <span
                    className={`rounded-full px-1.5 py-0.5 font-mono text-[10px] leading-none ${
                      isActive ? 'bg-rose-500 text-white' : 'bg-rose-500/80 text-white'
                    }`}
                  >
                    {totalPatchCount}
                  </span>
                )}
              </button>
            );
          })}
        </div>
      </nav>

      {/* Floating Bottom-Right Live Status Pill (desktop) */}
      <button
        onClick={() => handleNavigate('tracker')}
        className="floating-dock fixed bottom-5 right-5 z-40 hidden items-center gap-2 rounded-full bg-[#2C2C2E] px-3.5 py-2.5 text-xs font-medium text-white transition hover:scale-[1.02] xl:flex"
      >
        <span className="relative flex h-2 w-2">
          <span
            className={`absolute inline-flex h-full w-full rounded-full opacity-75 ${
              progress.streakStats.isTodayActive ? 'animate-ping bg-[#009963]' : 'bg-[#007AFF]'
            }`}
          />
          <span
            className={`relative inline-flex h-2 w-2 rounded-full ${
              progress.streakStats.isTodayActive ? 'bg-[#009963]' : 'bg-[#007AFF]'
            }`}
          />
        </span>
        <span className="font-mono">
          {progress.streakStats.isTodayActive ? 'Streak active' : 'Log today'} ·{' '}
          {progress.streakStats.todayMinutes}m
        </span>
      </button>
    </div>
  );
}
