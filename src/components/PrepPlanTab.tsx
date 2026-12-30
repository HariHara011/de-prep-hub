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
import { ProvenanceBadge, SectionEyebrow } from './ProvenanceBadge';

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
    <div className="space-y-8">
      {/* Header & Week Pills */}
      <div className="rounded-3xl bg-[#F2F2F7] p-6">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div>
            <SectionEyebrow light="Structured" strong="6-Week Roadmap" />
            <p className="mt-2 text-sm text-[#48484A]">
              {dataset.meta.totalHoursLabel} · Target companies:{' '}
              {dataset.meta.targetCompanies.slice(0, 8).join(', ')}
              {dataset.meta.targetCompanies.length > 8
                ? ` +${dataset.meta.targetCompanies.length - 8} more`
                : ''}
            </p>
          </div>
          <div className="flex flex-wrap gap-1.5">
            {dataset.provenanceLegend
              .filter((p) => p.tag !== 'untagged')
              .map((p) => (
                <div
                  key={p.tag}
                  className="inline-flex items-center rounded-full bg-white px-2.5 py-1 shadow-xs"
                  title={p.meaning}
                >
                  <ProvenanceBadge tag={p.tag} />
                </div>
              ))}
          </div>
        </div>

        <div className="mt-5 flex flex-wrap gap-2">
          <button
            onClick={() => setSelectedWeek('overview')}
            className={`rounded-full px-4 py-2 text-xs font-medium transition ${
              selectedWeek === 'overview'
                ? 'bg-[#1C1C1E] text-white'
                : 'bg-white text-[#48484A] hover:text-[#1C1C1E]'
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
                className={`rounded-full px-4 py-2 text-xs font-medium transition ${
                  selectedWeek === w.weekNumber
                    ? 'bg-[#007AFF] text-white shadow-sm'
                    : 'bg-white text-[#48484A] hover:text-[#1C1C1E]'
                }`}
              >
                Week {w.weekNumber} <span className="font-mono opacity-80">({done}/{allDrills.length})</span>
              </button>
            );
          })}
          <button
            onClick={() => setSelectedWeek('all')}
            className={`rounded-full px-4 py-2 text-xs font-medium transition ${
              selectedWeek === 'all'
                ? 'bg-[#1C1C1E] text-white'
                : 'border border-[#D1D1D6] bg-white text-[#1C1C1E]'
            }`}
          >
            Show All
          </button>
        </div>
      </div>

      {/* Overview Sections */}
      {(selectedWeek === 'overview' || selectedWeek === 'all') && (
        <div className="space-y-6">
          {/* Topic Split Chart */}
          <div className="rounded-3xl bg-[#F2F2F7] p-6">
            <h3 className="text-lg font-medium tracking-[-0.02em] text-[#1C1C1E]">
              Overall Percentage Split Across the 6 Weeks
            </h3>
            <p className="mt-1 mb-5 text-xs text-[#6E6E73]">{dataset.timeBudget.noIdeRule}</p>
            <div className="space-y-3.5">
              {dataset.timeBudget.topicSplit.map((item) => (
                <div key={item.topic} className="rounded-2xl bg-white p-4 shadow-xs">
                  <div className="mb-2 flex flex-wrap items-center justify-between gap-2 text-xs">
                    <span className="font-semibold text-[#1C1C1E]">{item.topic}</span>
                    <span className="text-[#6E6E73]">{item.why}</span>
                    <span className="font-mono font-semibold text-[#007AFF]">{item.share}</span>
                  </div>
                  <div className="h-2 w-full overflow-hidden rounded-full bg-[#F2F2F7]">
                    <div
                      className="h-full rounded-full bg-gradient-to-r from-[#2C64FC] to-[#007AFF]"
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
                className={`rounded-3xl border border-[#E5E5EB] bg-white p-6 ${
                  (sec.tables?.length ?? 0) > 0 && (sec.tables?.[0].columns.length ?? 0) >= 4
                    ? 'lg:col-span-2'
                    : ''
                }`}
              >
                <div className="mb-3 flex items-center gap-2.5">
                  {sec.number && (
                    <span className="rounded-full bg-[#007AFF]/10 px-2.5 py-0.5 font-mono text-xs font-medium text-[#0051B4]">
                      §{sec.number}
                    </span>
                  )}
                  <h3 className="text-base font-medium tracking-[-0.02em] text-[#1C1C1E]">
                    {sec.title}
                  </h3>
                </div>
                {sec.summary && (
                  <p className="mb-3 text-sm leading-relaxed text-[#48484A]">{sec.summary}</p>
                )}
                {sec.callout && (
                  <div className="mb-3 rounded-2xl bg-[#F2F2F7] px-4 py-3 text-xs text-[#1C1C1E]">
                    {sec.callout}
                  </div>
                )}
                {sec.bullets && sec.bullets.length > 0 && (
                  <ul className="mb-3 space-y-2 text-sm text-[#48484A]">
                    {sec.bullets.map((b, i) => (
                      <li key={i} className="flex gap-2.5">
                        <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#007AFF]" />
                        <span>{b}</span>
                      </li>
                    ))}
                  </ul>
                )}
                {sec.tables?.map((tbl, ti) => (
                  <div key={ti} className="mt-4 overflow-x-auto rounded-2xl bg-[#F2F2F7] p-3">
                    {tbl.heading && (
                      <div className="mb-2 px-2 text-xs font-semibold text-[#1C1C1E]">
                        {tbl.heading}
                      </div>
                    )}
                    <table className="w-full border-collapse text-left text-xs">
                      <thead>
                        <tr className="border-b border-[#E5E5EB] text-[#6E6E73]">
                          {tbl.columns.map((c, ci) => (
                            <th key={ci} className="px-3 py-2 font-medium">
                              {c}
                            </th>
                          ))}
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-[#E5E5EB]/70">
                        {tbl.rows.map((row, ri) => (
                          <tr key={ri} className="hover:bg-white/70">
                            {row.map((cell, ci) => (
                              <td key={ci} className="px-3 py-2.5 text-[#1C1C1E]">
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
                  <div className="mt-4 flex flex-wrap gap-2">
                    {sec.links.map((lnk, li) => (
                      <a
                        key={li}
                        href={lnk.url}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-1.5 rounded-full border border-[#E5E5EB] bg-[#F2F2F7] px-3 py-1.5 text-xs font-medium text-[#0051B4] transition hover:border-[#007AFF]/50 hover:bg-white"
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
            className="rounded-3xl bg-[#F2F2F7] p-6"
          >
            <div className="mb-5 flex flex-wrap items-start justify-between gap-4 border-b border-[#E5E5EB] pb-5">
              <div>
                <div className="flex flex-wrap items-center gap-2">
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-[#1C1C1E] px-3 py-1 font-mono text-xs font-medium text-white">
                    <Calendar className="h-3.5 w-3.5" />
                    WEEK {week.weekNumber}
                  </span>
                  {week.hours && (
                    <span className="rounded-full bg-white px-2.5 py-1 font-mono text-xs text-[#48484A]">
                      {week.hours}
                    </span>
                  )}
                </div>
                <h3 className="mt-3 text-xl font-medium tracking-[-0.02em] text-[#1C1C1E]">
                  {week.title}
                </h3>
                {week.theme && <p className="mt-0.5 text-sm font-medium text-[#007AFF]">{week.theme}</p>}
                {week.goal && <p className="mt-1 text-xs text-[#6E6E73]">{week.goal}</p>}
              </div>
              <div className="min-w-[180px] rounded-2xl bg-white p-4 text-right shadow-xs">
                <div className="font-mono text-base font-semibold text-[#1C1C1E]">
                  {doneDrills}/{allDrills.length} drills ({pct}%)
                </div>
                <div className="mt-2 h-2 w-full overflow-hidden rounded-full bg-[#F2F2F7]">
                  <div
                    className="h-full rounded-full bg-[#007AFF] transition-all"
                    style={{ width: `${pct}%` }}
                  />
                </div>
              </div>
            </div>

            {week.reading && week.reading.length > 0 && (
              <div className="mb-4 rounded-2xl bg-white p-4 shadow-xs">
                <div className="mb-2 flex items-center gap-1.5 text-xs font-semibold text-[#1C1C1E]">
                  <FileText className="h-3.5 w-3.5 text-[#007AFF]" />
                  Primary Reading & Resources
                </div>
                <ul className="space-y-1.5 text-xs text-[#48484A]">
                  {week.reading.map((r, ri) => (
                    <li key={ri} className="flex flex-wrap items-center gap-2">
                      {r.url ? (
                        <a
                          href={r.url}
                          target="_blank"
                          rel="noreferrer"
                          className="inline-flex items-center gap-1 font-medium text-[#0051B4] hover:underline"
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

            <div className="space-y-3">
              {allDays.map((day) => {
                const isOpen = openDays[day.id] ?? true;
                const dDone = day.drills.filter((dr) => state.completedItems[dr.id]).length;
                return (
                  <div
                    key={day.id}
                    className="overflow-hidden rounded-2xl bg-white shadow-xs"
                  >
                    <button
                      onClick={() => toggleDay(day.id)}
                      className="flex w-full items-center justify-between gap-3 px-4 py-3.5 text-left transition hover:bg-[#FBFAFC]"
                    >
                      <div className="flex items-center gap-2.5">
                        {isOpen ? (
                          <ChevronDown className="h-4 w-4 text-[#8E8E93]" />
                        ) : (
                          <ChevronRight className="h-4 w-4 text-[#8E8E93]" />
                        )}
                        <span className="rounded-full bg-[#007AFF]/10 px-2.5 py-0.5 font-mono text-xs font-medium text-[#0051B4]">
                          {day.dayLabel}
                        </span>
                        <span className="text-sm font-medium text-[#1C1C1E]">{day.title}</span>
                      </div>
                      <span className="font-mono text-xs text-[#6E6E73]">
                        {dDone}/{day.drills.length}
                      </span>
                    </button>

                    {isOpen && (
                      <div className="space-y-2.5 border-t border-[#E5E5EB] px-4 py-4">
                        {day.focus && <p className="text-xs text-[#6E6E73]">{day.focus}</p>}
                        <div className="space-y-2">
                          {day.drills.map((drill) => {
                            const checked = Boolean(state.completedItems[drill.id]);
                            return (
                              <div
                                key={drill.id}
                                className={`flex items-start gap-3 rounded-xl px-3.5 py-3 transition ${
                                  checked
                                    ? 'bg-[#009963]/10'
                                    : 'bg-[#F2F2F7]/70 hover:bg-[#F2F2F7]'
                                }`}
                              >
                                <button
                                  onClick={() => onToggleCompleted(drill.id)}
                                  className="mt-0.5 shrink-0"
                                >
                                  {checked ? (
                                    <CheckCircle2 className="h-4 w-4 text-[#009963]" />
                                  ) : (
                                    <Circle className="h-4 w-4 text-[#8E8E93] hover:text-[#007AFF]" />
                                  )}
                                </button>
                                <div className="flex-1 text-xs leading-relaxed">
                                  <span
                                    className={
                                      checked ? 'text-[#6E6E73] line-through' : 'text-[#1C1C1E]'
                                    }
                                  >
                                    {drill.text}
                                  </span>
                                  {drill.questionRefs && drill.questionRefs.length > 0 && (
                                    <span className="ml-2 inline-flex flex-wrap gap-1">
                                      {drill.questionRefs.map((qr) => (
                                        <span
                                          key={qr}
                                          className="rounded-full bg-[#5962D2]/15 px-2 py-0.5 font-mono text-[10px] font-medium text-[#4048b8]"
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
                                          className="inline-flex items-center gap-1 text-[11px] font-medium text-[#0051B4] hover:underline"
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
                          <div className="rounded-xl bg-[#007AFF]/5 px-3.5 py-2.5 text-xs text-[#0051B4]">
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

            {week.checkpoint && (
              <div
                className={`mt-5 rounded-2xl p-5 ${
                  isPatch
                    ? 'border border-rose-300 bg-rose-50'
                    : 'bg-[#1C1C1E] text-white'
                }`}
              >
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div>
                    <div className="flex flex-wrap items-center gap-2 text-sm font-semibold">
                      <Sparkles className={`h-4 w-4 ${isPatch ? 'text-rose-500' : 'text-[#007AFF]'}`} />
                      <span className={isPatch ? 'text-rose-900' : 'text-white'}>
                        {week.checkpoint.title}
                      </span>
                      {isPatch && (
                        <span className="inline-flex items-center gap-1 rounded-full bg-rose-600 px-2.5 py-0.5 text-[11px] text-white">
                          <AlertTriangle className="h-3 w-3" />
                          Rolled to Week-6 Patch List
                        </span>
                      )}
                    </div>
                    <p className={`mt-1 text-xs ${isPatch ? 'text-rose-800' : 'text-white/75'}`}>
                      {week.checkpoint.criteria}
                    </p>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <span className={`mr-1 text-xs ${isPatch ? 'text-rose-700' : 'text-white/70'}`}>
                      Score:
                    </span>
                    {[0, 1, 2, 3, 4, 5].map((score) => (
                      <button
                        key={score}
                        onClick={() => onSetCheckpointScore(week.checkpoint!.id, score)}
                        className={`h-8 w-8 rounded-full font-mono text-xs font-semibold transition ${
                          cpScore === score
                            ? score < 3
                              ? 'bg-rose-500 text-white'
                              : 'bg-[#009963] text-white'
                            : isPatch
                            ? 'bg-white text-rose-800 hover:bg-rose-100'
                            : 'bg-white/10 text-white hover:bg-white/20'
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
                  className={`mt-3 w-full rounded-xl px-3.5 py-2.5 text-xs focus:outline-none ${
                    isPatch
                      ? 'border border-rose-200 bg-white text-[#1C1C1E] placeholder-rose-400'
                      : 'bg-white/10 text-white placeholder-white/40 focus:ring-1 focus:ring-[#007AFF]'
                  }`}
                />
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}
