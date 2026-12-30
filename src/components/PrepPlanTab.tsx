import { useState } from 'react';
import {
  AlertTriangle,
  Calendar,
  CheckCircle2,
  ChevronDown,
  ChevronRight,
  Circle,
  ExternalLink,
  FileText,
  Sparkles,
} from 'lucide-react';
import type { PrepDataset, ProgressState } from '../types/prep';
import { ProvenanceBadge } from './ProvenanceBadge';

interface PrepPlanTabProps {
  dataset: PrepDataset;
  state: ProgressState;
  onToggleCompleted: (id: string) => void;
  onSetCheckpointScore: (checkpointId: string, score: number) => void;
  onSetNote: (id: string, note: string) => void;
}

export function PrepPlanTab({
  dataset,
  state,
  onToggleCompleted,
  onSetCheckpointScore,
  onSetNote,
}: PrepPlanTabProps) {
  const [selectedWeek, setSelectedWeek] = useState<number | 'all' | 'overview'>('overview');
  const [openDays, setOpenDays] = useState<Record<string, boolean>>({});

  const toggleDay = (dayId: string) => {
    setOpenDays((prev) => ({ ...prev, [dayId]: !prev[dayId] }));
  };

  const visibleWeeks =
    selectedWeek === 'all'
      ? dataset.weeks
      : typeof selectedWeek === 'number'
      ? dataset.weeks.filter((w) => w.weekNumber === selectedWeek)
      : [];

  return (
    <div className="space-y-6">
      {/* Section Header & Week Filter Pills */}
      <div className="rounded-2xl border border-slate-800 bg-[#121922] p-5">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div>
            <h2 className="text-xl font-bold text-white">6-Week Interview Preparation Plan</h2>
            <p className="mt-1 text-sm text-slate-400">
              {dataset.meta.totalHoursLabel} · Target companies: {dataset.meta.targetCompanies.slice(0, 8).join(', ')}
              {dataset.meta.targetCompanies.length > 8 ? ` +${dataset.meta.targetCompanies.length - 8} more` : ''}
            </p>
          </div>
          <div className="flex flex-wrap gap-1.5">
            {dataset.provenanceLegend.map((p) => (
              <div
                key={p.tag}
                className="flex items-center gap-1.5 rounded-lg border border-slate-800 bg-[#0d131b] px-2 py-1 text-[11px] text-slate-400"
                title={p.meaning}
              >
                <ProvenanceBadge tag={p.tag} />
              </div>
            ))}
          </div>
        </div>

        <div className="mt-4 flex flex-wrap gap-2">
          <button
            onClick={() => setSelectedWeek('overview')}
            className={`rounded-xl border px-3 py-1.5 text-xs font-semibold transition ${
              selectedWeek === 'overview'
                ? 'border-teal-400/50 bg-teal-400/15 text-teal-200'
                : 'border-slate-800 bg-[#0d131b] text-slate-400 hover:text-slate-200'
            }`}
          >
            Guide & Time Budget
          </button>
          {dataset.weeks.map((w) => {
            const allDrills = [
              ...w.days.flatMap((d) => d.drills),
              ...(w.weekend ?? []).flatMap((d) => d.drills),
            ];
            const done = allDrills.filter((d) => state.completedItems[d.id]).length;
            return (
              <button
                key={w.weekNumber}
                onClick={() => setSelectedWeek(w.weekNumber)}
                className={`rounded-xl border px-3 py-1.5 text-xs font-semibold transition ${
                  selectedWeek === w.weekNumber
                    ? 'border-teal-400/50 bg-teal-400/15 text-teal-200'
                    : 'border-slate-800 bg-[#0d131b] text-slate-400 hover:text-slate-200'
                }`}
              >
                Week {w.weekNumber} ({done}/{allDrills.length})
              </button>
            );
          })}
          <button
            onClick={() => setSelectedWeek('all')}
            className={`rounded-xl border px-3 py-1.5 text-xs font-semibold transition ${
              selectedWeek === 'all'
                ? 'border-indigo-400/50 bg-indigo-400/15 text-indigo-200'
                : 'border-slate-800 bg-[#0d131b] text-slate-400 hover:text-slate-200'
            }`}
          >
            Show All Weeks
          </button>
        </div>
      </div>

      {/* Overview Sections (Section 0, 1, Time Budget, Topic Split, Rules) */}
      {(selectedWeek === 'overview' || selectedWeek === 'all') && (
        <div className="space-y-4">
          {/* Topic Split Chart */}
          <div className="rounded-2xl border border-slate-800 bg-[#121922] p-5">
            <h3 className="mb-1 text-base font-semibold text-white">
              Overall Percentage Split Across the 6 Weeks
            </h3>
            <p className="mb-4 text-xs text-slate-400">{dataset.timeBudget.noIdeRule}</p>
            <div className="space-y-3">
              {dataset.timeBudget.topicSplit.map((item) => (
                <div key={item.topic}>
                  <div className="mb-1 flex flex-wrap items-center justify-between gap-2 text-xs">
                    <span className="font-semibold text-slate-100">{item.topic}</span>
                    <span className="text-slate-400">{item.why}</span>
                    <span className="font-mono font-bold text-teal-300">{item.share}</span>
                  </div>
                  <div className="h-2.5 w-full overflow-hidden rounded-full bg-slate-800">
                    <div
                      className="h-full rounded-full bg-gradient-to-r from-teal-400 to-indigo-400"
                      style={{ width: `${Math.min(100, item.percent * 3.5)}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* All Reference Plan Sections */}
          <div className="grid gap-4 lg:grid-cols-2">
            {dataset.planSections.map((sec) => (
              <div
                key={sec.id}
                className={`rounded-2xl border border-slate-800 bg-[#121922] p-5 ${
                  (sec.tables?.length ?? 0) > 0 && (sec.tables?.[0].columns.length ?? 0) >= 4
                    ? 'lg:col-span-2'
                    : ''
                }`}
              >
                <div className="mb-2 flex items-center gap-2">
                  {sec.number && (
                    <span className="rounded-md bg-teal-500/15 px-2 py-0.5 font-mono text-xs font-semibold text-teal-300">
                      §{sec.number}
                    </span>
                  )}
                  <h3 className="text-base font-semibold text-white">{sec.title}</h3>
                </div>
                {sec.summary && <p className="mb-3 text-sm text-slate-300">{sec.summary}</p>}
                {sec.callout && (
                  <div className="mb-3 rounded-xl border border-indigo-500/30 bg-indigo-500/10 px-3.5 py-2.5 text-xs text-indigo-200">
                    {sec.callout}
                  </div>
                )}
                {sec.bullets && sec.bullets.length > 0 && (
                  <ul className="mb-3 space-y-1.5 text-sm text-slate-300">
                    {sec.bullets.map((b, i) => (
                      <li key={i} className="flex gap-2">
                        <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-teal-400" />
                        <span>{b}</span>
                      </li>
                    ))}
                  </ul>
                )}
                {sec.tables?.map((tbl, ti) => (
                  <div key={ti} className="mt-3 overflow-x-auto">
                    {tbl.heading && (
                      <div className="mb-1.5 text-xs font-semibold text-slate-300">{tbl.heading}</div>
                    )}
                    <table className="w-full border-collapse text-left text-xs">
                      <thead>
                        <tr className="border-b border-slate-700/80 text-slate-400">
                          {tbl.columns.map((c, ci) => (
                            <th key={ci} className="px-3 py-2 font-semibold">
                              {c}
                            </th>
                          ))}
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-slate-800/70">
                        {tbl.rows.map((row, ri) => (
                          <tr key={ri} className="hover:bg-slate-800/30">
                            {row.map((cell, ci) => (
                              <td key={ci} className="px-3 py-2 text-slate-300">
                                {cell}
                              </td>
                            ))}
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                ))}
                {sec.links && sec.links.length > 0 && (
                  <div className="mt-3 flex flex-wrap gap-2">
                    {sec.links.map((lnk, li) => (
                      <a
                        key={li}
                        href={lnk.url}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-1.5 rounded-lg border border-slate-700 bg-[#0d131b] px-2.5 py-1 text-xs text-teal-300 transition hover:border-teal-400/60"
                      >
                        <span>{lnk.label}</span>
                        <ExternalLink className="h-3 w-3" />
                        {lnk.provenance && <ProvenanceBadge tag={lnk.provenance} />}
                      </a>
                    ))}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Weeks 1-6 */}
      {visibleWeeks.map((week) => {
        const allDays = [...week.days, ...(week.weekend ?? [])];
        const allDrills = allDays.flatMap((d) => d.drills);
        const doneDrills = allDrills.filter((d) => state.completedItems[d.id]).length;
        const pct = allDrills.length ? Math.round((doneDrills / allDrills.length) * 100) : 0;
        const cpScore = week.checkpoint ? state.checkpointScores[week.checkpoint.id] : undefined;
        const isPatch = typeof cpScore === 'number' && cpScore < 3;

        return (
          <div
            key={week.weekNumber}
            className="rounded-2xl border border-slate-800 bg-[#121922] p-5"
          >
            <div className="mb-4 flex flex-wrap items-start justify-between gap-4 border-b border-slate-800 pb-4">
              <div>
                <div className="flex flex-wrap items-center gap-2">
                  <span className="inline-flex items-center gap-1.5 rounded-lg bg-teal-500/15 px-2.5 py-1 font-mono text-xs font-bold text-teal-300">
                    <Calendar className="h-3.5 w-3.5" />
                    WEEK {week.weekNumber}
                  </span>
                  {week.hours && (
                    <span className="rounded-lg bg-slate-800 px-2 py-0.5 font-mono text-xs text-slate-300">
                      {week.hours}
                    </span>
                  )}
                </div>
                <h3 className="mt-2 text-lg font-bold text-white">{week.title}</h3>
                {week.theme && <p className="text-sm text-teal-300/90">{week.theme}</p>}
                {week.goal && <p className="mt-1 text-xs text-slate-400">{week.goal}</p>}
              </div>
              <div className="min-w-[160px] text-right">
                <div className="font-mono text-lg font-bold text-white">
                  {doneDrills}/{allDrills.length} drills ({pct}%)
                </div>
                <div className="mt-1.5 h-2 w-full overflow-hidden rounded-full bg-slate-800">
                  <div
                    className="h-full rounded-full bg-gradient-to-r from-teal-400 to-emerald-400 transition-all"
                    style={{ width: `${pct}%` }}
                  />
                </div>
              </div>
            </div>

            {/* Week Reading */}
            {week.reading && week.reading.length > 0 && (
              <div className="mb-4 rounded-xl border border-slate-800 bg-[#0d131b] p-3.5">
                <div className="mb-2 flex items-center gap-1.5 text-xs font-semibold text-slate-300">
                  <FileText className="h-3.5 w-3.5 text-indigo-400" />
                  Primary Reading & Resources
                </div>
                <ul className="space-y-1 text-xs text-slate-300">
                  {week.reading.map((r, ri) => (
                    <li key={ri} className="flex flex-wrap items-center gap-2">
                      {r.url ? (
                        <a
                          href={r.url}
                          target="_blank"
                          rel="noreferrer"
                          className="inline-flex items-center gap-1 text-teal-300 hover:underline"
                        >
                          {r.label}
                          <ExternalLink className="h-3 w-3" />
                        </a>
                      ) : (
                        <span>{r.label}</span>
                      )}
                      {r.provenance && <ProvenanceBadge tag={r.provenance} />}
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {/* Day Cards */}
            <div className="space-y-2.5">
              {allDays.map((day) => {
                const isOpen = openDays[day.id] ?? true;
                const dDone = day.drills.filter((dr) => state.completedItems[dr.id]).length;
                return (
                  <div
                    key={day.id}
                    className="overflow-hidden rounded-xl border border-slate-800 bg-[#0d131b]"
                  >
                    <button
                      onClick={() => toggleDay(day.id)}
                      className="flex w-full items-center justify-between gap-3 px-4 py-3 text-left transition hover:bg-slate-800/40"
                    >
                      <div className="flex items-center gap-2.5">
                        {isOpen ? (
                          <ChevronDown className="h-4 w-4 text-slate-400" />
                        ) : (
                          <ChevronRight className="h-4 w-4 text-slate-400" />
                        )}
                        <span className="rounded bg-indigo-500/15 px-2 py-0.5 font-mono text-xs font-semibold text-indigo-300">
                          {day.dayLabel}
                        </span>
                        <span className="text-sm font-semibold text-slate-100">{day.title}</span>
                      </div>
                      <span className="font-mono text-xs text-slate-400">
                        {dDone}/{day.drills.length}
                      </span>
                    </button>

                    {isOpen && (
                      <div className="border-t border-slate-800/80 px-4 py-3.5 space-y-3">
                        {day.focus && <p className="text-xs text-slate-400">{day.focus}</p>}
                        <div className="space-y-2">
                          {day.drills.map((drill) => {
                            const checked = Boolean(state.completedItems[drill.id]);
                            return (
                              <div
                                key={drill.id}
                                className={`flex items-start gap-3 rounded-lg border px-3 py-2.5 transition ${
                                  checked
                                    ? 'border-emerald-500/25 bg-emerald-500/5'
                                    : 'border-slate-800/80 bg-[#121922]'
                                }`}
                              >
                                <button
                                  onClick={() => onToggleCompleted(drill.id)}
                                  className="mt-0.5 shrink-0"
                                >
                                  {checked ? (
                                    <CheckCircle2 className="h-4 w-4 text-emerald-400" />
                                  ) : (
                                    <Circle className="h-4 w-4 text-slate-500 hover:text-teal-300" />
                                  )}
                                </button>
                                <div className="flex-1 text-xs leading-relaxed">
                                  <span
                                    className={
                                      checked ? 'text-slate-400 line-through' : 'text-slate-200'
                                    }
                                  >
                                    {drill.text}
                                  </span>
                                  {drill.questionRefs && drill.questionRefs.length > 0 && (
                                    <span className="ml-2 inline-flex flex-wrap gap-1">
                                      {drill.questionRefs.map((qr) => (
                                        <span
                                          key={qr}
                                          className="rounded bg-indigo-500/15 px-1.5 py-0.5 font-mono text-[10px] text-indigo-300"
                                        >
                                          {qr}
                                        </span>
                                      ))}
                                    </span>
                                  )}
                                  {drill.links && drill.links.length > 0 && (
                                    <div className="mt-1.5 flex flex-wrap gap-2">
                                      {drill.links.map((lnk, li) => (
                                        <a
                                          key={li}
                                          href={lnk.url}
                                          target="_blank"
                                          rel="noreferrer"
                                          className="inline-flex items-center gap-1 text-[11px] text-teal-300 hover:underline"
                                        >
                                          {lnk.label}
                                          <ExternalLink className="h-2.5 w-2.5" />
                                        </a>
                                      ))}
                                    </div>
                                  )}
                                </div>
                              </div>
                            );
                          })}
                        </div>

                        {day.artifacts && day.artifacts.length > 0 && (
                          <div className="rounded-lg border border-amber-500/20 bg-amber-500/5 px-3 py-2 text-xs text-amber-200/90">
                            <span className="font-semibold">Artifacts:</span>{' '}
                            {day.artifacts.join(' · ')}
                          </div>
                        )}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>

            {/* Week Checkpoint Self-Score */}
            {week.checkpoint && (
              <div
                className={`mt-4 rounded-xl border p-4 ${
                  isPatch
                    ? 'border-rose-500/40 bg-rose-500/10'
                    : 'border-indigo-500/30 bg-indigo-500/10'
                }`}
              >
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div>
                    <div className="flex items-center gap-2 text-sm font-semibold text-white">
                      <Sparkles className="h-4 w-4 text-amber-400" />
                      {week.checkpoint.title}
                      {isPatch && (
                        <span className="inline-flex items-center gap-1 rounded-md bg-rose-500/20 px-2 py-0.5 text-[11px] text-rose-300">
                          <AlertTriangle className="h-3 w-3" />
                          Rolled to Week-6 Patch List
                        </span>
                      )}
                    </div>
                    <p className="mt-1 text-xs text-slate-300">{week.checkpoint.criteria}</p>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <span className="mr-1 text-xs text-slate-400">Self-score:</span>
                    {[0, 1, 2, 3, 4, 5].map((score) => (
                      <button
                        key={score}
                        onClick={() => onSetCheckpointScore(week.checkpoint!.id, score)}
                        className={`h-8 w-8 rounded-lg font-mono text-xs font-bold transition ${
                          cpScore === score
                            ? score < 3
                              ? 'bg-rose-500 text-white'
                              : 'bg-emerald-500 text-slate-950'
                            : 'border border-slate-700 bg-[#0d131b] text-slate-300 hover:border-teal-400'
                        }`}
                      >
                        {score}
                      </button>
                    ))}
                  </div>
                </div>
                <textarea
                  value={state.itemNotes[week.checkpoint.id] ?? ''}
                  onChange={(e) => onSetNote(week.checkpoint!.id, e.target.value)}
                  placeholder="Checkpoint notes, weak spots, or follow-up items..."
                  rows={2}
                  className="mt-3 w-full rounded-lg border border-slate-700/80 bg-[#0b1016] px-3 py-2 text-xs text-slate-200 placeholder-slate-500 focus:border-teal-400 focus:outline-none"
                />
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}
