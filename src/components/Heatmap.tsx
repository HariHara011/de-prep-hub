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
  'bg-white border-[#E5E5EB]',
  'bg-[#007AFF]/20 border-[#007AFF]/25',
  'bg-[#007AFF]/45 border-[#007AFF]/45',
  'bg-[#007AFF]/75 border-[#007AFF]/75',
  'bg-[#0051B4] border-[#0051B4]',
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
    const todayDow = todayDate.getDay();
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
    <div className="rounded-3xl bg-[#F2F2F7] p-6">
      <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
        <div>
          <h3 className="text-base font-medium tracking-[-0.02em] text-[#1C1C1E]">
            Daily Study Streak Heatmap
          </h3>
          <p className="text-xs text-[#6E6E73]">
            Every day with ≥{minMinutesForStreak}m logged or ≥1 item completed extends your streak.
          </p>
        </div>
        <div className="flex items-center gap-1 rounded-full border border-[#E5E5EB] bg-white p-1 text-xs">
          {[12, 20, 36].map((w) => (
            <button
              key={w}
              onClick={() => setWeeksCount(w)}
              className={`rounded-full px-3 py-1 font-medium transition ${
                weeksCount === w
                  ? 'bg-[#1C1C1E] text-white'
                  : 'text-[#6E6E73] hover:text-[#1C1C1E]'
              }`}
            >
              {w === 12 ? '3 mo' : w === 20 ? '5 mo' : '9 mo'}
            </button>
          ))}
        </div>
      </div>

      <div className="overflow-x-auto pb-2">
        <div className="inline-block min-w-max rounded-2xl bg-white p-4">
          <div className="mb-1.5 flex pl-8 text-[10px] font-medium text-[#8E8E93]">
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
            <div className="mr-1 flex flex-col justify-between py-0.5 text-[10px] text-[#8E8E93]">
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
                  const level = isFuture
                    ? -1
                    : getIntensity(entry, dailyGoalMinutes, minMinutesForStreak);
                  const isToday = dateKey === todayKey;

                  return (
                    <button
                      key={dateKey}
                      type="button"
                      disabled={isFuture}
                      onMouseEnter={() => !isFuture && setHovered({ dateKey, entry })}
                      onMouseLeave={() => setHovered(null)}
                      onClick={() => !isFuture && onSelectDate?.(dateKey)}
                      className={`h-3.5 w-3.5 rounded-[4px] border transition ${
                        isFuture
                          ? 'border-transparent bg-[#F2F2F7]'
                          : `${LEVEL_COLORS[level]} hover:scale-110 hover:border-[#007AFF]`
                      } ${isToday ? 'ring-2 ring-[#009963] ring-offset-1 ring-offset-white' : ''}`}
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
        <div className="min-h-[18px] text-[#48484A]">
          {hovered ? (
            <span>
              <span className="font-mono font-medium text-[#1C1C1E]">{hovered.dateKey}</span>
              {' · '}
              <span className="font-medium text-[#007AFF]">{hovered.entry?.minutes ?? 0} min</span>
              {' · '}
              <span className="font-medium text-[#009963]">
                {hovered.entry?.completedIds.length ?? 0} items completed
              </span>
              {hovered.entry?.journal ? ' · note saved' : ''}
            </span>
          ) : (
            <span className="text-[#6E6E73]">Click any past square to jump to that day&apos;s study log.</span>
          )}
        </div>
        <div className="flex items-center gap-1.5 text-[11px] text-[#6E6E73]">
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
