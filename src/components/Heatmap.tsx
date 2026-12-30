import { useMemo, useState } from 'react';
import type { DailyActivityEntry } from '../types/prep';
import { addDays, getLocalDateKey } from '../hooks/useProgress';

interface HeatmapProps {
  dailyActivity: Record<string, DailyActivityEntry>;
  dailyGoalMinutes: number;
  minMinutesForStreak: number;
  onSelectDate?: (dateKey: string) => void;
}

function getIntensity(entry: DailyActivityEntry | undefined, goal: number, minMin: number): number {
  if (!entry) return 0;
  const active =
    entry.minutes >= minMin ||
    entry.completedIds.length > 0 ||
    entry.slotsDone.length > 0 ||
    entry.journal.trim().length > 0;
  if (!active) return 0;
  const score = entry.minutes + entry.completedIds.length * 10;
  if (score >= goal) return 4;
  if (score >= goal * 0.65) return 3;
  if (score >= goal * 0.35) return 2;
  return 1;
}

const LEVEL_COLORS = [
  'bg-slate-800/70 border-slate-700/40',
  'bg-emerald-950 border-emerald-800/60',
  'bg-emerald-800/80 border-emerald-600/60',
  'bg-emerald-600 border-emerald-400/60',
  'bg-teal-400 border-teal-200/80',
];

export function Heatmap({
  dailyActivity,
  dailyGoalMinutes,
  minMinutesForStreak,
  onSelectDate,
}: HeatmapProps) {
  const [weeksCount, setWeeksCount] = useState<number>(20);
  const [hovered, setHovered] = useState<{ dateKey: string; entry?: DailyActivityEntry } | null>(
    null
  );

  const todayKey = getLocalDateKey();

  const { columns, monthLabels } = useMemo(() => {
    const todayDate = new Date();
    const todayDow = todayDate.getDay(); // 0=Sun..6=Sat
    const totalDays = weeksCount * 7;
    const endKey = addDays(todayKey, 6 - todayDow);
    const startKey = addDays(endKey, -(totalDays - 1));

    const cols: string[][] = [];
    const labels: { colIndex: number; label: string }[] = [];
    let lastMonth = -1;

    for (let w = 0; w < weeksCount; w++) {
      const col: string[] = [];
      for (let d = 0; d < 7; d++) {
        const key = addDays(startKey, w * 7 + d);
        col.push(key);
        if (d === 0) {
          const [y, m, day] = key.split('-').map(Number);
          const dt = new Date(y, m - 1, day);
          if (dt.getMonth() !== lastMonth) {
            lastMonth = dt.getMonth();
            labels.push({
              colIndex: w,
              label: dt.toLocaleString('en-US', { month: 'short' }),
            });
          }
        }
      }
      cols.push(col);
    }
    return { columns: cols, monthLabels: labels };
  }, [todayKey, weeksCount]);

  return (
    <div className="rounded-2xl border border-slate-800 bg-[#121922] p-5">
      <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
        <div>
          <h3 className="text-sm font-semibold text-slate-100">Daily Study Streak Heatmap</h3>
          <p className="text-xs text-slate-400">
            Every day with ≥{minMinutesForStreak}m logged or ≥1 item completed extends your streak.
          </p>
        </div>
        <div className="flex items-center gap-1 rounded-lg border border-slate-800 bg-[#0d131b] p-1 text-xs">
          {[12, 20, 36].map((w) => (
            <button
              key={w}
              onClick={() => setWeeksCount(w)}
              className={`rounded-md px-2.5 py-1 transition ${
                weeksCount === w
                  ? 'bg-teal-500/20 font-medium text-teal-300'
                  : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              {w === 12 ? '3 mo' : w === 20 ? '5 mo' : '9 mo'}
            </button>
          ))}
        </div>
      </div>

      <div className="overflow-x-auto pb-2">
        <div className="inline-block min-w-max">
          <div className="mb-1.5 flex pl-8 text-[10px] text-slate-500">
            {columns.map((_, i) => {
              const found = monthLabels.find((m) => m.colIndex === i);
              return (
                <div key={i} className="mr-1 w-3.5 shrink-0">
                  {found ? found.label : ''}
                </div>
              );
            })}
          </div>
          <div className="flex gap-1">
            <div className="mr-1 flex flex-col justify-between py-0.5 text-[10px] text-slate-500">
              <span>Sun</span>
              <span>Tue</span>
              <span>Thu</span>
              <span>Sat</span>
            </div>
            {columns.map((col, ci) => (
              <div key={ci} className="flex flex-col gap-1">
                {col.map((dateKey) => {
                  const isFuture = dateKey > todayKey;
                  const entry = dailyActivity[dateKey];
                  const level = isFuture ? -1 : getIntensity(entry, dailyGoalMinutes, minMinutesForStreak);
                  const isToday = dateKey === todayKey;

                  return (
                    <button
                      key={dateKey}
                      type="button"
                      disabled={isFuture}
                      onMouseEnter={() => !isFuture && setHovered({ dateKey, entry })}
                      onMouseLeave={() => setHovered(null)}
                      onClick={() => !isFuture && onSelectDate?.(dateKey)}
                      className={`h-3.5 w-3.5 rounded-[3px] border transition ${
                        isFuture
                          ? 'border-transparent bg-slate-900/30'
                          : `${LEVEL_COLORS[level]} hover:scale-110 hover:border-teal-300`
                      } ${isToday ? 'ring-1 ring-teal-300 ring-offset-1 ring-offset-[#121922]' : ''}`}
                      title={
                        isFuture
                          ? dateKey
                          : `${dateKey}: ${entry?.minutes ?? 0}m, ${entry?.completedIds.length ?? 0} done`
                      }
                    />
                  );
                })}
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="mt-3 flex flex-wrap items-center justify-between gap-2 text-xs">
        <div className="min-h-[18px] text-slate-400">
          {hovered ? (
            <span>
              <span className="font-mono text-slate-200">{hovered.dateKey}</span>
              {' · '}
              <span className="text-emerald-300">{hovered.entry?.minutes ?? 0} min</span>
              {' · '}
              <span className="text-teal-300">
                {hovered.entry?.completedIds.length ?? 0} items completed
              </span>
              {hovered.entry?.journal ? ' · 📝 note saved' : ''}
            </span>
          ) : (
            <span>Click any past square to jump to that day&apos;s study log.</span>
          )}
        </div>
        <div className="flex items-center gap-1.5 text-[11px] text-slate-500">
          <span>Less</span>
          {LEVEL_COLORS.map((cls, i) => (
            <span key={i} className={`inline-block h-3 w-3 rounded-[3px] border ${cls}`} />
          ))}
          <span>More</span>
        </div>
      </div>
    </div>
  );
}
