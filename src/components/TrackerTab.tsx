import { useRef, useState } from 'react';
import {
  AlertTriangle,
  CheckCircle2,
  Download,
  Plus,
  RotateCcw,
  Trash2,
  Upload,
} from 'lucide-react';
import type { FlashcardItem, PrepCheckpoint, ProgressState } from '../types/prep';
import { getLocalDateKey } from '../hooks/useProgress';
import { SectionEyebrow } from './ProvenanceBadge';

interface TrackerTabProps {
  state: ProgressState;
  autoPatchCheckpoints: PrepCheckpoint[];
  dueFlashcards: FlashcardItem[];
  initialDateKey?: string;
  onSaveJournal: (
    journal: string,
    mood: 'great' | 'solid' | 'tough' | undefined,
    dateKey: string
  ) => void;
  onLogMinutes: (minutes: number, dateKey: string) => void;
  onAddFlashcard: (front: string, back: string, dept: string) => void;
  onReviewFlashcard: (id: string, quality: 'again' | 'good' | 'easy') => void;
  onDeleteFlashcard: (id: string) => void;
  onAddManualPatch: (title: string, dept: string, reason: string) => void;
  onToggleManualPatch: (id: string) => void;
  onDeleteManualPatch: (id: string) => void;
  onUpdateStreakConfig: (patch: Partial<ProgressState['streakConfig']>) => void;
  onExport: () => void;
  onImport: (file: File) => Promise<{ ok: boolean; message: string }>;
  onReset: () => void;
}

export function TrackerTab({
  state,
  autoPatchCheckpoints,
  dueFlashcards,
  initialDateKey,
  onSaveJournal,
  onLogMinutes,
  onAddFlashcard,
  onReviewFlashcard,
  onDeleteFlashcard,
  onAddManualPatch,
  onToggleManualPatch,
  onDeleteManualPatch,
  onUpdateStreakConfig,
  onExport,
  onImport,
  onReset,
}: TrackerTabProps) {
  const [dateKey, setDateKey] = useState(initialDateKey || getLocalDateKey());
  const dayEntry = state.dailyActivity[dateKey];
  const [journalDraft, setJournalDraft] = useState(dayEntry?.journal ?? '');
  const [moodDraft, setMoodDraft] = useState<'great' | 'solid' | 'tough' | undefined>(
    dayEntry?.mood
  );
  const [manualMins, setManualMins] = useState('30');
  const [saveToast, setSaveToast] = useState<string | null>(null);

  const [fcFront, setFcFront] = useState('');
  const [fcBack, setFcBack] = useState('');
  const [fcDept, setFcDept] = useState('SQL');
  const [revealed, setRevealed] = useState<Record<string, boolean>>({});

  const [patchTitle, setPatchTitle] = useState('');
  const [patchDept, setPatchDept] = useState('System Design');
  const [patchReason, setPatchReason] = useState('');

  const fileRef = useRef<HTMLInputElement>(null);
  const [backupMsg, setBackupMsg] = useState<string | null>(null);

  const handleDateChange = (nextDate: string) => {
    setDateKey(nextDate);
    const e = state.dailyActivity[nextDate];
    setJournalDraft(e?.journal ?? '');
    setMoodDraft(e?.mood);
  };

  const handleSaveLog = () => {
    onSaveJournal(journalDraft, moodDraft, dateKey);
    setSaveToast(`Saved log for ${dateKey}`);
    window.setTimeout(() => setSaveToast(null), 2500);
  };

  const recentLogs = Object.values(state.dailyActivity)
    .filter((d) => d.journal.trim() || d.minutes > 0 || d.completedIds.length > 0)
    .sort((a, b) => b.date.localeCompare(a.date))
    .slice(0, 14);

  return (
    <div className="space-y-8">
      {/* Daily Study Journal */}
      <div className="grid gap-4 lg:grid-cols-12">
        <div className="rounded-3xl bg-[#F2F2F7] p-6 lg:col-span-7">
          <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
            <div>
              <SectionEyebrow light="Daily" strong="Study Log" />
              <p className="mt-1 text-xs text-[#6E6E73]">
                Replaces weekly-log.md. Stored locally in your browser.
              </p>
            </div>
            <input
              type="date"
              value={dateKey}
              onChange={(e) => handleDateChange(e.target.value)}
              className="rounded-full border border-[#E5E5EB] bg-white px-3.5 py-1.5 font-mono text-xs text-[#1C1C1E]"
            />
          </div>

          <div className="mb-3 flex flex-wrap items-center gap-2">
            <span className="text-xs text-[#48484A]">
              Logged on <span className="font-mono font-medium text-[#007AFF]">{dateKey}</span>:{' '}
              <strong className="text-[#1C1C1E]">{dayEntry?.minutes ?? 0} min</strong> ·{' '}
              <strong className="text-[#1C1C1E]">{dayEntry?.completedIds.length ?? 0} items</strong>
            </span>
            <div className="ml-auto flex items-center gap-1.5">
              <input
                type="number"
                min={5}
                max={600}
                value={manualMins}
                onChange={(e) => setManualMins(e.target.value)}
                className="w-16 rounded-full border border-[#E5E5EB] bg-white px-3 py-1 font-mono text-xs text-[#1C1C1E]"
              />
              <button
                onClick={() => onLogMinutes(Math.max(1, Number(manualMins) || 15), dateKey)}
                className="rounded-full bg-[#1C1C1E] px-3 py-1 text-xs font-medium text-white hover:bg-[#3A3A3C]"
              >
                + Add min
              </button>
            </div>
          </div>

          <div className="mb-3 flex gap-2 text-xs">
            {(['great', 'solid', 'tough'] as const).map((m) => (
              <button
                key={m}
                onClick={() => setMoodDraft(m)}
                className={`rounded-full px-3.5 py-1.5 font-medium capitalize transition ${
                  moodDraft === m
                    ? 'bg-[#007AFF] text-white'
                    : 'bg-white text-[#48484A] hover:text-[#1C1C1E]'
                }`}
              >
                {m === 'great' ? 'Great' : m === 'solid' ? 'Solid' : 'Tough'}
              </button>
            ))}
          </div>

          <textarea
            value={journalDraft}
            onChange={(e) => setJournalDraft(e.target.value)}
            placeholder="Today's wins, SQL/Spark/Design mistakes, links revisited, and tomorrow's first task..."
            rows={5}
            className="w-full rounded-2xl border border-[#E5E5EB] bg-white px-4 py-3 text-sm text-[#1C1C1E] placeholder-[#8E8E93] focus:border-[#007AFF] focus:outline-none"
          />

          <div className="mt-3 flex items-center gap-3">
            <button
              onClick={handleSaveLog}
              className="blue-btn-shadow rounded-full px-5 py-2.5 text-xs font-medium"
            >
              Save Daily Log
            </button>
            {saveToast && <span className="text-xs font-medium text-[#009963]">{saveToast}</span>}
          </div>
        </div>

        {/* Recent Activity Timeline */}
        <div className="rounded-3xl bg-[#F2F2F7] p-6 lg:col-span-5">
          <h3 className="mb-4 text-base font-medium tracking-[-0.02em] text-[#1C1C1E]">
            Recent Study Days
          </h3>
          <div className="max-h-[300px] space-y-2 overflow-y-auto pr-1">
            {recentLogs.length === 0 ? (
              <div className="rounded-2xl bg-white p-5 text-xs text-[#6E6E73]">
                No study days logged yet. Complete a drill or save a journal entry to start your streak!
              </div>
            ) : (
              recentLogs.map((log) => (
                <button
                  key={log.date}
                  onClick={() => handleDateChange(log.date)}
                  className="w-full rounded-2xl bg-white p-3.5 text-left shadow-xs transition hover:shadow-md"
                >
                  <div className="flex items-center justify-between text-xs">
                    <span className="font-mono font-semibold text-[#007AFF]">{log.date}</span>
                    <span className="font-mono text-[#6E6E73]">
                      {log.minutes}m · {log.completedIds.length} done
                    </span>
                  </div>
                  {log.journal && (
                    <p className="mt-1 line-clamp-2 text-[11px] text-[#48484A]">{log.journal}</p>
                  )}
                </button>
              ))
            )}
          </div>
        </div>
      </div>

      {/* Week-6 Patch List */}
      <div className="rounded-3xl bg-[#F2F2F7] p-6">
        <div className="mb-2 flex items-center gap-2">
          <AlertTriangle className="h-5 w-5 text-rose-500" />
          <h3 className="text-base font-medium tracking-[-0.02em] text-[#1C1C1E]">
            Week-6 Patch List
          </h3>
        </div>
        <p className="mb-4 text-xs text-[#6E6E73]">
          Weekly checkpoints scored below 3/5 automatically appear here. Add any extra weak spots manually.
        </p>

        {autoPatchCheckpoints.length > 0 && (
          <div className="mb-4 space-y-2">
            {autoPatchCheckpoints.map((cp) => (
              <div
                key={cp.id}
                className="flex items-center justify-between rounded-2xl border border-rose-200 bg-rose-50 px-4 py-3 text-xs"
              >
                <div>
                  <span className="font-semibold text-rose-900">{cp.title}</span>
                  <p className="text-rose-700">{cp.criteria}</p>
                </div>
                <span className="font-mono font-bold text-rose-600">
                  {state.checkpointScores[cp.id]}/5
                </span>
              </div>
            ))}
          </div>
        )}

        <div className="mb-4 grid gap-2 sm:grid-cols-12">
          <input
            value={patchTitle}
            onChange={(e) => setPatchTitle(e.target.value)}
            placeholder="Topic to patch (e.g., Spark AQE skew joins)..."
            className="rounded-full border border-[#E5E5EB] bg-white px-4 py-2 text-xs text-[#1C1C1E] sm:col-span-4"
          />
          <input
            value={patchDept}
            onChange={(e) => setPatchDept(e.target.value)}
            placeholder="Department"
            className="rounded-full border border-[#E5E5EB] bg-white px-4 py-2 text-xs text-[#1C1C1E] sm:col-span-2"
          />
          <input
            value={patchReason}
            onChange={(e) => setPatchReason(e.target.value)}
            placeholder="What tripped you up?"
            className="rounded-full border border-[#E5E5EB] bg-white px-4 py-2 text-xs text-[#1C1C1E] sm:col-span-4"
          />
          <button
            onClick={() => {
              if (!patchTitle.trim()) return;
              onAddManualPatch(patchTitle, patchDept, patchReason);
              setPatchTitle('');
              setPatchReason('');
            }}
            className="black-btn-shadow inline-flex items-center justify-center gap-1 rounded-full px-4 py-2 text-xs font-medium sm:col-span-2"
          >
            <Plus className="h-3.5 w-3.5" /> Add
          </button>
        </div>

        <div className="space-y-2">
          {state.manualPatchItems.map((item) => (
            <div
              key={item.id}
              className="flex items-center justify-between gap-3 rounded-2xl bg-white px-4 py-3 text-xs shadow-xs"
            >
              <button
                onClick={() => onToggleManualPatch(item.id)}
                className="flex flex-1 items-center gap-2.5 text-left"
              >
                <CheckCircle2
                  className={`h-4 w-4 ${item.resolved ? 'text-[#009963]' : 'text-[#C7C7CC]'}`}
                />
                <div>
                  <span className={item.resolved ? 'text-[#8E8E93] line-through' : 'font-medium text-[#1C1C1E]'}>
                    {item.title}
                  </span>
                  <span className="ml-2 rounded-full bg-[#F2F2F7] px-2 py-0.5 text-[10px] text-[#48484A]">
                    {item.department}
                  </span>
                  {item.reason && <p className="text-[#6E6E73]">{item.reason}</p>}
                </div>
              </button>
              <button
                onClick={() => onDeleteManualPatch(item.id)}
                className="text-[#C7C7CC] hover:text-rose-500"
              >
                <Trash2 className="h-3.5 w-3.5" />
              </button>
            </div>
          ))}
        </div>
      </div>

      {/* Spaced-Repetition Flashcards */}
      <div className="rounded-3xl bg-[#F2F2F7] p-6">
        <div className="mb-4">
          <h3 className="text-base font-medium tracking-[-0.02em] text-[#1C1C1E]">
            Anki-Style Mistake Flashcards
          </h3>
          <p className="text-xs text-[#6E6E73]">
            {dueFlashcards.length} due today · {state.flashcards.length} total cards (Add 3 cards from today&apos;s mistakes!)
          </p>
        </div>

        <div className="mb-4 grid gap-2 sm:grid-cols-12">
          <input
            value={fcFront}
            onChange={(e) => setFcFront(e.target.value)}
            placeholder="Question / prompt..."
            className="rounded-full border border-[#E5E5EB] bg-white px-4 py-2 text-xs text-[#1C1C1E] sm:col-span-4"
          />
          <input
            value={fcBack}
            onChange={(e) => setFcBack(e.target.value)}
            placeholder="Answer / key insight..."
            className="rounded-full border border-[#E5E5EB] bg-white px-4 py-2 text-xs text-[#1C1C1E] sm:col-span-4"
          />
          <input
            value={fcDept}
            onChange={(e) => setFcDept(e.target.value)}
            placeholder="Topic"
            className="rounded-full border border-[#E5E5EB] bg-white px-4 py-2 text-xs text-[#1C1C1E] sm:col-span-2"
          />
          <button
            onClick={() => {
              if (!fcFront.trim() || !fcBack.trim()) return;
              onAddFlashcard(fcFront, fcBack, fcDept);
              setFcFront('');
              setFcBack('');
            }}
            className="blue-btn-shadow inline-flex items-center justify-center gap-1 rounded-full px-4 py-2 text-xs font-medium sm:col-span-2"
          >
            <Plus className="h-3.5 w-3.5" /> Add Card
          </button>
        </div>

        <div className="grid gap-3 md:grid-cols-2">
          {state.flashcards.map((c) => {
            const isOpen = revealed[c.id] ?? false;
            const isDue = c.nextReviewDate <= getLocalDateKey();
            return (
              <div
                key={c.id}
                className={`rounded-2xl bg-white p-4 text-xs shadow-xs ${
                  isDue ? 'ring-1 ring-[#007AFF]/40' : 'opacity-80'
                }`}
              >
                <div className="mb-2 flex items-center justify-between">
                  <span className="rounded-full bg-[#F2F2F7] px-2.5 py-0.5 text-[10px] font-medium text-[#48484A]">
                    {c.department}
                  </span>
                  <div className="flex items-center gap-2">
                    <span className="font-mono text-[10px] text-[#007AFF]">
                      {isDue ? 'Due now' : `Next: ${c.nextReviewDate}`}
                    </span>
                    <button
                      onClick={() => onDeleteFlashcard(c.id)}
                      className="text-[#C7C7CC] hover:text-rose-500"
                    >
                      <Trash2 className="h-3.5 w-3.5" />
                    </button>
                  </div>
                </div>
                <p className="text-sm font-medium text-[#1C1C1E]">{c.front}</p>
                {isOpen ? (
                  <>
                    <p className="mt-2 rounded-xl bg-[#F2F2F7] p-3 text-[#48484A]">{c.back}</p>
                    <div className="mt-2.5 flex gap-2">
                      <button
                        onClick={() => {
                          onReviewFlashcard(c.id, 'again');
                          setRevealed((r) => ({ ...r, [c.id]: false }));
                        }}
                        className="flex-1 rounded-full bg-rose-100 py-1.5 font-medium text-rose-700"
                      >
                        Again (1d)
                      </button>
                      <button
                        onClick={() => {
                          onReviewFlashcard(c.id, 'good');
                          setRevealed((r) => ({ ...r, [c.id]: false }));
                        }}
                        className="flex-1 rounded-full bg-[#007AFF]/15 py-1.5 font-medium text-[#0051B4]"
                      >
                        Good
                      </button>
                      <button
                        onClick={() => {
                          onReviewFlashcard(c.id, 'easy');
                          setRevealed((r) => ({ ...r, [c.id]: false }));
                        }}
                        className="flex-1 rounded-full bg-[#009963]/15 py-1.5 font-medium text-[#007a4f]"
                      >
                        Easy
                      </button>
                    </div>
                  </>
                ) : (
                  <button
                    onClick={() => setRevealed((r) => ({ ...r, [c.id]: true }))}
                    className="mt-3 rounded-full border border-[#E5E5EB] bg-[#F2F2F7] px-3.5 py-1.5 text-xs font-medium text-[#1C1C1E] hover:bg-[#E5E5EA]"
                  >
                    Reveal Answer
                  </button>
                )}
              </div>
            );
          })}
        </div>
      </div>

      {/* Streak Goals & Local JSON Backup */}
      <div className="grid gap-4 md:grid-cols-2">
        <div className="rounded-3xl bg-[#F2F2F7] p-6">
          <h3 className="mb-3 text-base font-medium tracking-[-0.02em] text-[#1C1C1E]">
            Streak Goals
          </h3>
          <div className="space-y-3 text-xs">
            <label className="flex items-center justify-between gap-4 rounded-2xl bg-white px-4 py-3 shadow-xs">
              <span className="text-[#48484A]">Daily target study minutes</span>
              <input
                type="number"
                min={15}
                max={480}
                value={state.streakConfig.dailyGoalMinutes}
                onChange={(e) =>
                  onUpdateStreakConfig({
                    dailyGoalMinutes: Math.max(15, Number(e.target.value) || 60),
                  })
                }
                className="w-24 rounded-full border border-[#E5E5EB] bg-[#F2F2F7] px-3 py-1.5 font-mono text-[#1C1C1E]"
              />
            </label>
            <label className="flex items-center justify-between gap-4 rounded-2xl bg-white px-4 py-3 shadow-xs">
              <span className="text-[#48484A]">Minimum minutes to keep streak</span>
              <input
                type="number"
                min={5}
                max={120}
                value={state.streakConfig.minMinutesForStreak}
                onChange={(e) =>
                  onUpdateStreakConfig({
                    minMinutesForStreak: Math.max(5, Number(e.target.value) || 15),
                  })
                }
                className="w-24 rounded-full border border-[#E5E5EB] bg-[#F2F2F7] px-3 py-1.5 font-mono text-[#1C1C1E]"
              />
            </label>
          </div>
        </div>

        <div className="rounded-3xl bg-[#1C1C1E] p-6 text-white">
          <h3 className="mb-1 text-base font-medium tracking-[-0.02em] text-white">
            Local JSON Backup
          </h3>
          <p className="mb-4 text-xs leading-relaxed text-white/70">
            Zero cloud deployment. Progress lives in browser{' '}
            <code className="rounded bg-white/10 px-1.5 py-0.5 font-mono text-white">
              localStorage
            </code>
            . Since the GitHub repo is public, keep exported personal backups safely outside git (already gitignored).
          </p>
          <div className="flex flex-wrap gap-2">
            <button
              onClick={onExport}
              className="blue-btn-shadow inline-flex items-center gap-1.5 rounded-full px-4 py-2 text-xs font-medium"
            >
              <Download className="h-3.5 w-3.5" /> Export JSON
            </button>
            <button
              onClick={() => fileRef.current?.click()}
              className="white-btn-shadow inline-flex items-center gap-1.5 rounded-full px-4 py-2 text-xs font-medium"
            >
              <Upload className="h-3.5 w-3.5" /> Import JSON
            </button>
            <button
              onClick={() => {
                if (
                  window.confirm(
                    'Reset ALL local progress, notes, flashcards, and streak history?'
                  )
                ) {
                  onReset();
                }
              }}
              className="inline-flex items-center gap-1.5 rounded-full bg-rose-500/20 px-4 py-2 text-xs font-medium text-rose-200 hover:bg-rose-500/30"
            >
              <RotateCcw className="h-3.5 w-3.5" /> Reset
            </button>
          </div>
          <input
            ref={fileRef}
            type="file"
            accept="application/json"
            className="hidden"
            onChange={async (e) => {
              const f = e.target.files?.[0];
              if (!f) return;
              const res = await onImport(f);
              setBackupMsg(res.message);
              e.target.value = '';
            }}
          />
          {backupMsg && <p className="mt-3 text-xs text-emerald-300">{backupMsg}</p>}
          {state.lastExportedAt && (
            <p className="mt-2 text-[11px] text-white/45">
              Last exported: {new Date(state.lastExportedAt).toLocaleString()}
            </p>
          )}
        </div>
      </div>
    </div>
  );
}
