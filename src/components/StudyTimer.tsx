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
      <div className="rounded-3xl bg-[#F2F2F7] p-6 lg:col-span-5">
        <div className="mb-4 flex items-center justify-between">
          <div className="flex items-center gap-2 text-base font-medium tracking-[-0.02em] text-[#1C1C1E]">
            <Timer className="h-4 w-4 text-[#007AFF]" />
            Focus Timer
          </div>
          <span className="font-mono text-xs text-[#6E6E73]">
            Today: <strong className="text-[#007AFF]">{todayMinutes}m</strong> / {dailyGoalMinutes}m ({pct}%)
          </span>
        </div>

        <div className="mb-4 rounded-2xl bg-white px-5 py-7 text-center shadow-xs">
          <div className="font-mono text-5xl font-semibold tracking-[-0.04em] text-[#1C1C1E]">
            {mm}:{ss}
          </div>
          <div className="mt-4 h-2 w-full overflow-hidden rounded-full bg-[#F2F2F7]">
            <div
              className="h-full rounded-full bg-[#007AFF] transition-all duration-500"
              style={{ width: `${pct}%` }}
            />
          </div>
          <div className="mt-4 flex justify-center gap-2">
            {[15, 25, 45, 50].map((m) => (
              <button
                key={m}
                onClick={() => applyPreset(m)}
                className={`rounded-full px-3 py-1 font-mono text-xs font-medium transition ${
                  presetMinutes === m
                    ? 'bg-[#1C1C1E] text-white'
                    : 'bg-[#F2F2F7] text-[#48484A] hover:bg-[#E5E5EA]'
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
            className="blue-btn-shadow flex h-12 flex-1 items-center justify-center gap-2 rounded-full px-5 text-sm font-medium transition"
          >
            {running ? <Pause className="h-4 w-4" /> : <Play className="h-4 w-4" />}
            {running ? 'Pause' : 'Start Timer'}
          </button>
          <button
            onClick={() => applyPreset(presetMinutes)}
            className="white-btn-shadow flex h-12 w-12 items-center justify-center rounded-full text-[#1C1C1E] transition"
            title="Reset timer"
          >
            <RotateCcw className="h-4 w-4" />
          </button>
          {elapsedInSession >= 30 && (
            <button
              onClick={handleSaveElapsed}
              className="h-12 rounded-full bg-[#009963] px-4 text-xs font-medium text-white transition hover:bg-[#007a4f]"
            >
              Log +{Math.max(1, Math.round(elapsedInSession / 60))}m
            </button>
          )}
        </div>

        <div className="mt-5 border-t border-[#E5E5EB] pt-4">
          <div className="mb-2.5 text-[11px] font-medium uppercase tracking-wider text-[#6E6E73]">
            Quick log study time
          </div>
          <div className="flex flex-wrap gap-2">
            {[15, 30, 45, 60].map((m) => (
              <button
                key={m}
                onClick={() => onLogMinutes(m)}
                className="white-btn-shadow inline-flex items-center gap-1 rounded-full px-3.5 py-1.5 text-xs font-medium text-[#1C1C1E] transition hover:border-[#007AFF]/50 hover:text-[#007AFF]"
              >
                <Plus className="h-3 w-3" />
                {m} min
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Daily Slot Checklist */}
      <div className="rounded-3xl bg-[#F2F2F7] p-6 lg:col-span-7">
        <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
          <div>
            <h3 className="text-base font-medium tracking-[-0.02em] text-[#1C1C1E]">
              Today&apos;s Study Block Checklist
            </h3>
            <p className="text-xs text-[#6E6E73]">
              Follow the time-boxed routine from Section 1.3 (no IDE autocomplete for coding blocks).
            </p>
          </div>
          <div className="flex items-center gap-1 rounded-full border border-[#E5E5EB] bg-white p-1 text-xs">
            <button
              onClick={() => onModeChange('weekday')}
              className={`rounded-full px-3 py-1 font-medium transition ${
                mode === 'weekday' ? 'bg-[#1C1C1E] text-white' : 'text-[#6E6E73] hover:text-[#1C1C1E]'
              }`}
            >
              Weekday (2.5h)
            </button>
            <button
              onClick={() => onModeChange('weekend')}
              className={`rounded-full px-3 py-1 font-medium transition ${
                mode === 'weekend' ? 'bg-[#1C1C1E] text-white' : 'text-[#6E6E73] hover:text-[#1C1C1E]'
              }`}
            >
              Weekend (4h)
            </button>
          </div>
        </div>

        <div className="space-y-2.5">
          {slots.map((s, idx) => {
            const slotId = `${mode}-${idx}`;
            const done = slotsDone.includes(slotId);
            return (
              <div
                key={slotId}
                className={`flex items-center justify-between gap-3 rounded-2xl px-4 py-3.5 transition ${
                  done
                    ? 'bg-[#009963]/10 ring-1 ring-[#009963]/20'
                    : 'bg-white shadow-xs hover:bg-[#FBFAFC]'
                }`}
              >
                <button
                  onClick={() => onToggleSlot(slotId)}
                  className="flex flex-1 items-start gap-3 text-left"
                >
                  {done ? (
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#009963]" />
                  ) : (
                    <Circle className="mt-0.5 h-4 w-4 shrink-0 text-[#8E8E93]" />
                  )}
                  <div>
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="font-mono text-xs font-medium text-[#007AFF]">{s.slot}</span>
                      <span className="rounded-full bg-[#F2F2F7] px-2 py-0.5 font-mono text-[10px] text-[#48484A]">
                        {s.minutes}m
                      </span>
                    </div>
                    <p
                      className={`mt-0.5 text-sm ${
                        done ? 'text-[#6E6E73] line-through' : 'text-[#1C1C1E]'
                      }`}
                    >
                      {s.activity}
                    </p>
                  </div>
                </button>
                <button
                  onClick={() => applyPreset(s.minutes)}
                  className="shrink-0 rounded-full border border-[#E5E5EB] bg-[#F2F2F7] px-3 py-1.5 text-[11px] font-medium text-[#1C1C1E] transition hover:bg-[#1C1C1E] hover:text-white"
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
