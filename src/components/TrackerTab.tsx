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

interface TrackerTabProps {
  state: ProgressState;
  autoPatchCheckpoints: PrepCheckpoint[];
  dueFlashcards: FlashcardItem[];
  initialDateKey?: string;
  onSaveJournal: (journal: string, mood: 'great' | 'solid' | 'tough' | undefined, dateKey: string) => void;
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
  const [moodDraft, setMoodDraft] = useState<'great' | 'solid' | 'tough' | undefined>(dayEntry?.mood);
  const [manualMins, setManualMins] = useState('30');
  const [saveToast, setSaveToast] = useState<string | null>(null);

  // Flashcards state
  const [fcFront, setFcFront] = useState('');
  const [fcBack, setFcBack] = useState('');
  const [fcDept, setFcDept] = useState('SQL');
  const [revealed, setRevealed] = useState<Record<string, boolean>>({});

  // Manual patch list state
  const [patchTitle, setPatchTitle] = useState('');
  const [patchDept, setPatchDept] = useState('System Design');
  const [patchReason, setPatchReason] = useState('');

  // Backup import state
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
    <div className="space-y-6">
      {/* Daily Study Journal */}
      <div className="grid gap-4 lg:grid-cols-12">
        <div className="rounded-2xl border border-slate-800 bg-[#121922] p-5 lg:col-span-7">
          <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
            <div>
              <h2 className="text-base font-bold text-white">Daily Study Log (replaces weekly-log.md)</h2>
              <p className="text-xs text-slate-400">
                Record what you practiced, mistakes caught, and minutes studied. Stored locally in your browser.
              </p>
            </div>
            <input
              type="date"
              value={dateKey}
              onChange={(e) => handleDateChange(e.target.value)}
              className="rounded-xl border border-slate-700 bg-[#0d131b] px-3 py-1.5 font-mono text-xs text-slate-200"
            />
          </div>

          <div className="mb-3 flex flex-wrap items-center gap-2">
            <span className="text-xs text-slate-400">
              Logged on <span className="font-mono text-teal-300">{dateKey}</span>:{' '}
              <strong className="text-white">{dayEntry?.minutes ?? 0} min</strong> ·{' '}
              <strong className="text-white">{dayEntry?.completedIds.length ?? 0} items</strong>
            </span>
            <div className="ml-auto flex items-center gap-1.5">
              <input
                type="number"
                min={5}
                max={600}
                value={manualMins}
                onChange={(e) => setManualMins(e.target.value)}
                className="w-16 rounded-lg border border-slate-700 bg-[#0d131b] px-2 py-1 font-mono text-xs text-slate-100"
              />
              <button
                onClick={() => onLogMinutes(Math.max(1, Number(manualMins) || 15), dateKey)}
                className="rounded-lg bg-teal-500/20 px-2.5 py-1 text-xs font-semibold text-teal-300 hover:bg-teal-500/30"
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
                className={`rounded-lg border px-3 py-1 capitalize transition ${
                  moodDraft === m
                    ? 'border-teal-400/50 bg-teal-400/15 text-teal-200'
                    : 'border-slate-700 bg-[#0d131b] text-slate-400'
                }`}
              >
                {m === 'great' ? '🔥 Great' : m === 'solid' ? '✅ Solid' : '💪 Tough'}
              </button>
            ))}
          </div>

          <textarea
            value={journalDraft}
            onChange={(e) => setJournalDraft(e.target.value)}
            placeholder="Today's wins, SQL/Spark/Design mistakes, links revisited, and tomorrow's first task..."
            rows={5}
            className="w-full rounded-xl border border-slate-700 bg-[#0d131b] px-3.5 py-3 text-sm text-slate-100 placeholder-slate-500 focus:border-teal-400 focus:outline-none"
          />

          <div className="mt-3 flex items-center gap-3">
            <button
              onClick={handleSaveLog}
              className="rounded-xl bg-teal-500 px-4 py-2 text-xs font-semibold text-slate-950 transition hover:bg-teal-400"
            >
              Save Daily Log
            </button>
            {saveToast && <span className="text-xs text-emerald-300">{saveToast}</span>}
          </div>
        </div>

        {/* Recent Activity Timeline */}
        <div className="rounded-2xl border border-slate-800 bg-[#121922] p-5 lg:col-span-5">
          <h3 className="mb-3 text-sm font-bold text-white">Recent Study Days</h3>
          <div className="max-h-[300px] space-y-2 overflow-y-auto pr-1">
            {recentLogs.length === 0 ? (
              <p className="text-xs text-slate-500">
                No study days logged yet. Complete a drill or save a journal entry to start your streak!
              </p>
            ) : (
              recentLogs.map((log) => (
                <button
                  key={log.date}
                  onClick={() => handleDateChange(log.date)}
                  className="w-full rounded-xl border border-slate-800 bg-[#0d131b] p-3 text-left transition hover:border-slate-700"
                >
                  <div className="flex items-center justify-between text-xs">
                    <span className="font-mono font-semibold text-teal-300">{log.date}</span>
                    <span className="font-mono text-slate-400">
                      {log.minutes}m · {log.completedIds.length} done
                    </span>
                  </div>
                  {log.journal && (
                    <p className="mt-1 line-clamp-2 text-[11px] text-slate-300">{log.journal}</p>
                  )}
                </button>
              ))
            )}
          </div>
        </div>
      </div>

      {/* Week-6 Patch List */}
      <div className="rounded-2xl border border-slate-800 bg-[#121922] p-5">
        <div className="mb-3 flex items-center gap-2">
          <AlertTriangle className="h-5 w-5 text-rose-400" />
          <h3 className="text-base font-bold text-white">Week-6 Patch List</h3>
        </div>
        <p className="mb-4 text-xs text-slate-400">
          Weekly checkpoints scored below 3/5 automatically appear here. Add any extra weak spots manually.
        </p>

        {autoPatchCheckpoints.length > 0 && (
          <div className="mb-4 space-y-2">
            {autoPatchCheckpoints.map((cp) => (
              <div
                key={cp.id}
                className="flex items-center justify-between rounded-xl border border-rose-500/35 bg-rose-500/10 px-3.5 py-2.5 text-xs"
              >
                <div>
                  <span className="font-semibold text-rose-200">{cp.title}</span>
                  <p className="text-rose-200/70">{cp.criteria}</p>
                </div>
                <span className="font-mono font-bold text-rose-300">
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
            className="rounded-xl border border-slate-700 bg-[#0d131b] px-3 py-2 text-xs text-slate-100 sm:col-span-4"
          />
          <input
            value={patchDept}
            onChange={(e) => setPatchDept(e.target.value)}
            placeholder="Department"
            className="rounded-xl border border-slate-700 bg-[#0d131b] px-3 py-2 text-xs text-slate-100 sm:col-span-2"
          />
          <input
            value={patchReason}
            onChange={(e) => setPatchReason(e.target.value)}
            placeholder="What tripped you up?"
            className="rounded-xl border border-slate-700 bg-[#0d131b] px-3 py-2 text-xs text-slate-100 sm:col-span-4"
          />
          <button
            onClick={() => {
              if (!patchTitle.trim()) return;
              onAddManualPatch(patchTitle, patchDept, patchReason);
              setPatchTitle('');
              setPatchReason('');
            }}
            className="inline-flex items-center justify-center gap-1 rounded-xl bg-rose-500/20 px-3 py-2 text-xs font-semibold text-rose-200 hover:bg-rose-500/30 sm:col-span-2"
          >
            <Plus className="h-3.5 w-3.5" /> Add
          </button>
        </div>

        <div className="space-y-2">
          {state.manualPatchItems.map((item) => (
            <div
              key={item.id}
              className="flex items-center justify-between gap-3 rounded-xl border border-slate-800 bg-[#0d131b] px-3.5 py-2.5 text-xs"
            >
              <button
                onClick={() => onToggleManualPatch(item.id)}
                className="flex flex-1 items-center gap-2.5 text-left"
              >
                <CheckCircle2
                  className={`h-4 w-4 ${item.resolved ? 'text-emerald-400' : 'text-slate-600'}`}
                />
                <div>
                  <span className={item.resolved ? 'text-slate-500 line-through' : 'font-medium text-slate-100'}>
                    {item.title}
                  </span>
                  <span className="ml-2 rounded bg-slate-800 px-1.5 py-0.5 text-[10px] text-slate-400">
                    {item.department}
                  </span>
                  {item.reason && <p className="text-slate-400">{item.reason}</p>}
                </div>
              </button>
              <button
                onClick={() => onDeleteManualPatch(item.id)}
                className="text-slate-600 hover:text-rose-400"
              >
                <Trash2 className="h-3.5 w-3.5" />
              </button>
            </div>
          ))}
        </div>
      </div>

      {/* Spaced-Repetition Flashcards */}
      <div className="rounded-2xl border border-slate-800 bg-[#121922] p-5">
        <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
          <div>
            <h3 className="text-base font-bold text-white">Anki-Style Mistake Flashcards</h3>
            <p className="text-xs text-slate-400">
              {dueFlashcards.length} due today · {state.flashcards.length} total cards (Add 3 cards from today&apos;s mistakes!)
            </p>
          </div>
        </div>

        <div className="mb-4 grid gap-2 sm:grid-cols-12">
          <input
            value={fcFront}
            onChange={(e) => setFcFront(e.target.value)}
            placeholder="Question / prompt..."
            className="rounded-xl border border-slate-700 bg-[#0d131b] px-3 py-2 text-xs text-slate-100 sm:col-span-4"
          />
          <input
            value={fcBack}
            onChange={(e) => setFcBack(e.target.value)}
            placeholder="Answer / key insight..."
            className="rounded-xl border border-slate-700 bg-[#0d131b] px-3 py-2 text-xs text-slate-100 sm:col-span-4"
          />
          <input
            value={fcDept}
            onChange={(e) => setFcDept(e.target.value)}
            placeholder="Topic"
            className="rounded-xl border border-slate-700 bg-[#0d131b] px-3 py-2 text-xs text-slate-100 sm:col-span-2"
          />
          <button
            onClick={() => {
              if (!fcFront.trim() || !fcBack.trim()) return;
              onAddFlashcard(fcFront, fcBack, fcDept);
              setFcFront('');
              setFcBack('');
            }}
            className="inline-flex items-center justify-center gap-1 rounded-xl bg-indigo-500/20 px-3 py-2 text-xs font-semibold text-indigo-200 hover:bg-indigo-500/30 sm:col-span-2"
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
                className={`rounded-xl border p-4 text-xs ${
                  isDue ? 'border-teal-500/40 bg-[#0d131b]' : 'border-slate-800 bg-[#0d131b]/60'
                }`}
              >
                <div className="mb-1.5 flex items-center justify-between">
                  <span className="rounded bg-slate-800 px-1.5 py-0.5 text-[10px] text-slate-300">
                    {c.department}
                  </span>
                  <div className="flex items-center gap-2">
                    <span className="font-mono text-[10px] text-slate-400">
                      {isDue ? 'Due now' : `Next: ${c.nextReviewDate}`}
                    </span>
                    <button
                      onClick={() => onDeleteFlashcard(c.id)}
                      className="text-slate-600 hover:text-rose-400"
                    >
                      <Trash2 className="h-3.5 w-3.5" />
                    </button>
                  </div>
                </div>
                <p className="text-sm font-medium text-slate-100">{c.front}</p>
                {isOpen ? (
                  <>
                    <p className="mt-2 rounded-lg border border-slate-800 bg-[#121922] p-2.5 text-slate-300">
                      {c.back}
                    </p>
                    <div className="mt-2.5 flex gap-2">
                      <button
                        onClick={() => {
                          onReviewFlashcard(c.id, 'again');
                          setRevealed((r) => ({ ...r, [c.id]: false }));
                        }}
                        className="flex-1 rounded-lg bg-rose-500/20 py-1.5 font-semibold text-rose-300"
                      >
                        Again (1d)
                      </button>
                      <button
                        onClick={() => {
                          onReviewFlashcard(c.id, 'good');
                          setRevealed((r) => ({ ...r, [c.id]: false }));
                        }}
                        className="flex-1 rounded-lg bg-teal-500/20 py-1.5 font-semibold text-teal-300"
                      >
                        Good
                      </button>
                      <button
                        onClick={() => {
                          onReviewFlashcard(c.id, 'easy');
                          setRevealed((r) => ({ ...r, [c.id]: false }));
                        }}
                        className="flex-1 rounded-lg bg-emerald-500/20 py-1.5 font-semibold text-emerald-300"
                      >
                        Easy
                      </button>
                    </div>
                  </>
                ) : (
                  <button
                    onClick={() => setRevealed((r) => ({ ...r, [c.id]: true }))}
                    className="mt-3 rounded-lg border border-slate-700 px-3 py-1.5 text-xs text-slate-300 hover:border-teal-400"
                  >
                    Reveal Answer
                  </button>
                )}
              </div>
            );
          })}
        </div>
      </div>

      {/* Private GitHub Backup & Streak Config */}
      <div className="grid gap-4 md:grid-cols-2">
        <div className="rounded-2xl border border-slate-800 bg-[#121922] p-5">
          <h3 className="mb-2 text-base font-bold text-white">Streak Goals</h3>
          <div className="space-y-3 text-xs">
            <label className="flex items-center justify-between gap-4">
              <span className="text-slate-300">Daily target study minutes</span>
              <input
                type="number"
                min={15}
                max={480}
                value={state.streakConfig.dailyGoalMinutes}
                onChange={(e) =>
                  onUpdateStreakConfig({ dailyGoalMinutes: Math.max(15, Number(e.target.value) || 60) })
                }
                className="w-24 rounded-lg border border-slate-700 bg-[#0d131b] px-2.5 py-1.5 font-mono text-slate-100"
              />
            </label>
            <label className="flex items-center justify-between gap-4">
              <span className="text-slate-300">Minimum minutes to keep streak</span>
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
                className="w-24 rounded-lg border border-slate-700 bg-[#0d131b] px-2.5 py-1.5 font-mono text-slate-100"
              />
            </label>
          </div>
        </div>

        <div className="rounded-2xl border border-slate-800 bg-[#121922] p-5">
          <h3 className="mb-1 text-base font-bold text-white">Private GitHub Backup (JSON)</h3>
          <p className="mb-3 text-xs text-slate-400">
            Save exported JSON into{' '}
            <code className="rounded bg-slate-900 px-1 font-mono text-slate-300">
              backups/progress.json
            </code>{' '}
            and commit to your private GitHub repo. Zero cloud required.
          </p>
          <div className="flex flex-wrap gap-2">
            <button
              onClick={onExport}
              className="inline-flex items-center gap-1.5 rounded-xl bg-teal-500 px-3.5 py-2 text-xs font-semibold text-slate-950 hover:bg-teal-400"
            >
              <Download className="h-3.5 w-3.5" /> Export JSON
            </button>
            <button
              onClick={() => fileRef.current?.click()}
              className="inline-flex items-center gap-1.5 rounded-xl border border-slate-700 bg-[#0d131b] px-3.5 py-2 text-xs font-semibold text-slate-200 hover:border-teal-400"
            >
              <Upload className="h-3.5 w-3.5" /> Import JSON
            </button>
            <button
              onClick={() => {
                if (window.confirm('Reset ALL local progress, notes, flashcards, and streak history?')) {
                  onReset();
                }
              }}
              className="inline-flex items-center gap-1.5 rounded-xl border border-rose-500/30 bg-rose-500/10 px-3 py-2 text-xs font-semibold text-rose-300 hover:bg-rose-500/20"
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
          {backupMsg && <p className="mt-2 text-xs text-emerald-300">{backupMsg}</p>}
          {state.lastExportedAt && (
            <p className="mt-2 text-[11px] text-slate-500">
              Last exported: {new Date(state.lastExportedAt).toLocaleString()}
            </p>
          )}
        </div>
      </div>
    </div>
  );
}
