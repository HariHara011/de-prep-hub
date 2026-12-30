import { useEffect, useState } from 'react';
import { CheckCircle2, Circle, Pause, Play, Plus, RotateCcw, Timer } from 'lucide-react';
import type { StudyBlock } from '../types/prep';

interface StudyTimerProps {
  mode: 'weekday' | 'weekend';
  onModeChange: (mode: 'weekday' | 'weekend') => void;
  weekdaySlots: StudyBlock[];
  weekendSlots: StudyBlock[];
  todayMinutes: number;
  dailyGoalMinutes: number;
  slotsDone: string[];
  onToggleSlot: (slotId: string) => void;
  onLogMinutes: (minutes: number) => void;
}

export function StudyTimer({
  mode,
  onModeChange,
  weekdaySlots,
  weekendSlots,
  todayMinutes,
  dailyGoalMinutes,
  slotsDone,
  onToggleSlot,
  onLogMinutes,
}: StudyTimerProps) {
  const [secondsLeft, setSecondsLeft] = useState(25 * 60);
  const [running, setRunning] = useState(false);
  const [presetMinutes, setPresetMinutes] = useState(25);
  const [elapsedInSession, setElapsedInSession] = useState(0);

  useEffect(() => {
    if (!running) return;
    const id = window.setInterval(() => {
      setSecondsLeft((prev) => {
        if (prev <= 1) {
          setRunning(false);
          onLogMinutes(presetMinutes);
          setElapsedInSession(0);
          return presetMinutes * 60;
        }
        return prev - 1;
      });
      setElapsedInSession((e) => e + 1);
    }, 1000);
    return () => window.clearInterval(id);
  }, [running, presetMinutes, onLogMinutes]);

  const applyPreset = (min: number) => {
    setRunning(false);
    setPresetMinutes(min);
    setSecondsLeft(min * 60);
    setElapsedInSession(0);
  };

  const handleSaveElapsed = () => {
    const mins = Math.max(1, Math.round(elapsedInSession / 60));
    if (elapsedInSession >= 30) {
      onLogMinutes(mins);
      setElapsedInSession(0);
    }
    setRunning(false);
  };

  const slots = mode === 'weekday' ? weekdaySlots : weekendSlots;
  const mm = String(Math.floor(secondsLeft / 60)).padStart(2, '0');
  const ss = String(secondsLeft % 60).padStart(2, '0');
  const pct = Math.min(100, Math.round((todayMinutes / Math.max(1, dailyGoalMinutes)) * 100));

  return (
    <div className="grid gap-4 lg:grid-cols-12">
      {/* Focus Timer */}
      <div className="rounded-2xl border border-slate-800 bg-[#121922] p-5 lg:col-span-5">
        <div className="mb-4 flex items-center justify-between">
          <div className="flex items-center gap-2 text-sm font-semibold text-slate-100">
            <Timer className="h-4 w-4 text-teal-400" />
            Focus Timer
          </div>
          <span className="font-mono text-xs text-slate-400">
            Today: <span className="text-teal-300">{todayMinutes}m</span> / {dailyGoalMinutes}m ({pct}%)
          </span>
        </div>

        <div className="mb-4 rounded-xl border border-slate-800/80 bg-[#0d131b] px-4 py-6 text-center">
          <div className="font-mono text-5xl font-bold tracking-tight text-slate-50">
            {mm}:{ss}
          </div>
          <div className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-slate-800">
            <div
              className="h-full rounded-full bg-gradient-to-r from-teal-400 to-indigo-400 transition-all duration-500"
              style={{ width: `${pct}%` }}
            />
          </div>
          <div className="mt-3 flex justify-center gap-2">
            {[15, 25, 45, 50].map((m) => (
              <button
                key={m}
                onClick={() => applyPreset(m)}
                className={`rounded-md border px-2.5 py-1 font-mono text-xs transition ${
                  presetMinutes === m
                    ? 'border-teal-400/50 bg-teal-400/15 text-teal-300'
                    : 'border-slate-700/70 bg-slate-800/50 text-slate-400 hover:text-slate-200'
                }`}
              >
                {m}m
              </button>
            ))}
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            onClick={() => setRunning((r) => !r)}
            className="flex flex-1 items-center justify-center gap-2 rounded-xl bg-teal-500 px-4 py-2.5 text-sm font-semibold text-slate-950 transition hover:bg-teal-400"
          >
            {running ? <Pause className="h-4 w-4" /> : <Play className="h-4 w-4" />}
            {running ? 'Pause' : 'Start Timer'}
          </button>
          <button
            onClick={() => applyPreset(presetMinutes)}
            className="rounded-xl border border-slate-700 bg-slate-800/60 p-2.5 text-slate-300 transition hover:bg-slate-700"
            title="Reset timer"
          >
            <RotateCcw className="h-4 w-4" />
          </button>
          {elapsedInSession >= 30 && (
            <button
              onClick={handleSaveElapsed}
              className="rounded-xl border border-emerald-500/40 bg-emerald-500/15 px-3 py-2.5 text-xs font-medium text-emerald-300 transition hover:bg-emerald-500/25"
            >
              Log +{Math.max(1, Math.round(elapsedInSession / 60))}m
            </button>
          )}
        </div>

        <div className="mt-4 border-t border-slate-800 pt-3">
          <div className="mb-2 text-[11px] font-medium uppercase tracking-wider text-slate-500">
            Quick log study time
          </div>
          <div className="flex flex-wrap gap-2">
            {[15, 30, 45, 60].map((m) => (
              <button
                key={m}
                onClick={() => onLogMinutes(m)}
                className="inline-flex items-center gap-1 rounded-lg border border-slate-700/80 bg-[#0d131b] px-2.5 py-1.5 text-xs font-medium text-slate-300 transition hover:border-teal-400/50 hover:text-teal-300"
              >
                <Plus className="h-3 w-3" />
                {m} min
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Daily Slot Checklist */}
      <div className="rounded-2xl border border-slate-800 bg-[#121922] p-5 lg:col-span-7">
        <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
          <div>
            <h3 className="text-sm font-semibold text-slate-100">Today&apos;s Study Block Checklist</h3>
            <p className="text-xs text-slate-400">
              Follow the time-boxed routine from Section 1.3 (no IDE autocomplete for coding blocks).
            </p>
          </div>
          <div className="flex items-center gap-1 rounded-lg border border-slate-800 bg-[#0d131b] p-1 text-xs">
            <button
              onClick={() => onModeChange('weekday')}
              className={`rounded-md px-2.5 py-1 transition ${
                mode === 'weekday'
                  ? 'bg-indigo-500/20 font-medium text-indigo-300'
                  : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              Weekday (2.5h)
            </button>
            <button
              onClick={() => onModeChange('weekend')}
              className={`rounded-md px-2.5 py-1 transition ${
                mode === 'weekend'
                  ? 'bg-indigo-500/20 font-medium text-indigo-300'
                  : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              Weekend (4h)
            </button>
          </div>
        </div>

        <div className="space-y-2">
          {slots.map((s, idx) => {
            const slotId = `${mode}-${idx}`;
            const done = slotsDone.includes(slotId);
            return (
              <div
                key={slotId}
                className={`flex items-center justify-between gap-3 rounded-xl border px-3.5 py-3 transition ${
                  done
                    ? 'border-emerald-500/30 bg-emerald-500/10'
                    : 'border-slate-800 bg-[#0d131b] hover:border-slate-700'
                }`}
              >
                <button
                  onClick={() => onToggleSlot(slotId)}
                  className="flex flex-1 items-start gap-3 text-left"
                >
                  {done ? (
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-400" />
                  ) : (
                    <Circle className="mt-0.5 h-4 w-4 shrink-0 text-slate-500" />
                  )}
                  <div>
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="font-mono text-xs text-teal-300">{s.slot}</span>
                      <span className="rounded bg-slate-800 px-1.5 py-0.5 font-mono text-[10px] text-slate-300">
                        {s.minutes}m
                      </span>
                    </div>
                    <p
                      className={`mt-0.5 text-sm ${
                        done ? 'text-slate-400 line-through' : 'text-slate-200'
                      }`}
                    >
                      {s.activity}
                    </p>
                  </div>
                </button>
                <button
                  onClick={() => applyPreset(s.minutes)}
                  className="shrink-0 rounded-lg border border-slate-700 px-2.5 py-1 text-[11px] font-medium text-slate-300 transition hover:border-teal-400/50 hover:text-teal-300"
                  title="Load this block duration into Focus Timer"
                >
                  Load {s.minutes}m
                </button>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
