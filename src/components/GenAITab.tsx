import { useMemo, useState } from 'react';
import {
  Bookmark,
  CheckCircle2,
  ChevronDown,
  ChevronRight,
  Circle,
  ExternalLink,
  Search,
  Sparkles,
} from 'lucide-react';
import type { PrepDataset, ProgressState, QuestionStatus } from '../types/prep';
import { ProvenanceBadge, StarRating } from './ProvenanceBadge';

interface GenAITabProps {
  dataset: PrepDataset;
  state: ProgressState;
  onToggleCompleted: (id: string) => void;
  onSetStatus: (id: string, status: QuestionStatus) => void;
  onSetNote: (id: string, note: string) => void;
  onToggleBookmark: (id: string) => void;
}

const STATUS_STYLE: Record<QuestionStatus, string> = {
  'not-started': 'border-slate-700 bg-[#0d131b] text-slate-400',
  practicing: 'border-amber-500/40 bg-amber-500/10 text-amber-300',
  review: 'border-rose-500/40 bg-rose-500/10 text-rose-300',
  mastered: 'border-emerald-500/40 bg-emerald-500/15 text-emerald-300',
};

export function GenAITab({
  dataset,
  state,
  onToggleCompleted,
  onSetStatus,
  onSetNote,
  onToggleBookmark,
}: GenAITabProps) {
  const [search, setSearch] = useState('');
  const [deptFilter, setDeptFilter] = useState('All');
  const [expanded, setExpanded] = useState<Record<string, boolean>>({});

  const departments = useMemo(() => {
    const s = new Set(dataset.genAI.questions.map((q) => q.department));
    return ['All', ...Array.from(s)];
  }, [dataset.genAI.questions]);

  const filtered = useMemo(() => {
    const term = search.trim().toLowerCase();
    return dataset.genAI.questions.filter((q) => {
      if (deptFilter !== 'All' && q.department !== deptFilter) return false;
      if (!term) return true;
      const hay = `${q.qNum} ${q.department} ${q.section} ${q.prompt} ${q.details ?? ''} ${(q.keyPoints ?? []).join(' ')}`.toLowerCase();
      return hay.includes(term);
    });
  }, [dataset.genAI.questions, deptFilter, search]);

  const mastered = dataset.genAI.questions.filter((q) => state.questionStatus[q.id] === 'mastered').length;

  return (
    <div className="space-y-6">
      {/* Priority Sub-Topics Table */}
      <div className="rounded-2xl border border-slate-800 bg-[#121922] p-5">
        <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <Sparkles className="h-5 w-5 text-amber-400" />
            <h2 className="text-lg font-bold text-white">GenAI / LLM / Agents — Priority Sub-Topics</h2>
          </div>
          <span className="rounded-lg bg-amber-500/15 px-2.5 py-1 font-mono text-xs text-amber-300">
            {mastered}/{dataset.genAI.questions.length} mastered
          </span>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full border-collapse text-left text-xs">
            <thead>
              <tr className="border-b border-slate-700/80 text-slate-400">
                <th className="px-3 py-2">#</th>
                <th className="px-3 py-2">Sub-topic</th>
                <th className="px-3 py-2">Why a DE gets asked it</th>
                <th className="px-3 py-2 text-right">Weight</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800/70">
              {dataset.genAI.subTopics.map((t) => (
                <tr key={t.rank} className="hover:bg-slate-800/30">
                  <td className="px-3 py-2 font-mono text-slate-400">{t.rank}</td>
                  <td className="px-3 py-2 font-semibold text-slate-100">{t.title}</td>
                  <td className="px-3 py-2 text-slate-300">{t.whyDE}</td>
                  <td className="px-3 py-2 text-right">
                    <StarRating value={t.weightStars} />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Courses Checklist */}
      {dataset.genAI.courses.length > 0 && (
        <div className="rounded-2xl border border-slate-800 bg-[#121922] p-5">
          <h3 className="mb-3 text-base font-bold text-white">Recommended Courses</h3>
          <div className="grid gap-2.5 md:grid-cols-2">
            {dataset.genAI.courses.map((c) => {
              const done = Boolean(state.completedItems[c.id]);
              return (
                <div
                  key={c.id}
                  className={`flex items-start gap-3 rounded-xl border p-3.5 transition ${
                    done
                      ? 'border-emerald-500/30 bg-emerald-500/5'
                      : 'border-slate-800 bg-[#0d131b] hover:border-slate-700'
                  }`}
                >
                  <button onClick={() => onToggleCompleted(c.id)} className="mt-0.5 shrink-0">
                    {done ? (
                      <CheckCircle2 className="h-4 w-4 text-emerald-400" />
                    ) : (
                      <Circle className="h-4 w-4 text-slate-500" />
                    )}
                  </button>
                  <div className="min-w-0 flex-1 text-xs">
                    <div className={`font-semibold ${done ? 'text-slate-400 line-through' : 'text-slate-100'}`}>
                      {c.course}
                    </div>
                    <div className="mt-1 flex flex-wrap items-center gap-2">
                      {c.duration && <span className="font-mono text-slate-400">{c.duration}</span>}
                      {c.url && (
                        <a
                          href={c.url.startsWith('http') ? c.url : `https://${c.url}`}
                          target="_blank"
                          rel="noreferrer"
                          className="inline-flex items-center gap-1 text-teal-300 hover:underline"
                        >
                          Open <ExternalLink className="h-3 w-3" />
                        </a>
                      )}
                      <ProvenanceBadge tag={c.provenance} />
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* Extra GenAI Guide Sections */}
      {dataset.genAI.sections.length > 0 && (
        <div className="grid gap-4 lg:grid-cols-2">
          {dataset.genAI.sections.map((sec) => (
            <div
              key={sec.id}
              className={`rounded-2xl border border-slate-800 bg-[#121922] p-5 ${
                (sec.tables?.length ?? 0) > 0 ? 'lg:col-span-2' : ''
              }`}
            >
              <h3 className="mb-2 text-base font-semibold text-white">{sec.title}</h3>
              {sec.summary && <p className="mb-2 text-xs text-slate-300">{sec.summary}</p>}
              {sec.bullets && (
                <ul className="space-y-1 text-xs text-slate-300">
                  {sec.bullets.map((b, i) => (
                    <li key={i} className="flex gap-2">
                      <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-amber-400" />
                      <span>{b}</span>
                    </li>
                  ))}
                </ul>
              )}
              {sec.tables?.map((tbl, ti) => (
                <div key={ti} className="mt-3 overflow-x-auto">
                  {tbl.heading && (
                    <div className="mb-1 text-xs font-semibold text-slate-300">{tbl.heading}</div>
                  )}
                  <table className="w-full border-collapse text-left text-xs">
                    <thead>
                      <tr className="border-b border-slate-700/80 text-slate-400">
                        {tbl.columns.map((col, ci) => (
                          <th key={ci} className="px-3 py-2 font-semibold">
                            {col}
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
            </div>
          ))}
        </div>
      )}

      {/* GenAI Question Bank */}
      <div className="rounded-2xl border border-slate-800 bg-[#121922] p-5 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <h3 className="text-base font-bold text-white">
            GenAI / LLM / Agent Question Bank ({filtered.length}/{dataset.genAI.questions.length})
          </h3>
          <div className="relative w-full sm:w-72">
            <Search className="pointer-events-none absolute left-3 top-2.5 h-4 w-4 text-slate-500" />
            <input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search GenAI questions..."
              className="w-full rounded-xl border border-slate-700 bg-[#0d131b] py-2 pl-9 pr-3 text-xs text-slate-100 placeholder-slate-500 focus:border-amber-400 focus:outline-none"
            />
          </div>
        </div>
        <div className="flex flex-wrap gap-1.5">
          {departments.map((d) => (
            <button
              key={d}
              onClick={() => setDeptFilter(d)}
              className={`rounded-lg border px-2.5 py-1 text-xs font-medium transition ${
                deptFilter === d
                  ? 'border-amber-400/50 bg-amber-400/15 text-amber-200'
                  : 'border-slate-800 bg-[#0d131b] text-slate-400 hover:text-slate-200'
              }`}
            >
              {d}
            </button>
          ))}
        </div>

        <div className="space-y-2.5">
          {filtered.map((q) => {
            const st = state.questionStatus[q.id] ?? 'not-started';
            const isOpen = expanded[q.id] ?? false;
            const isBookmarked = state.bookmarks.includes(q.id);
            return (
              <div key={q.id} className="rounded-xl border border-slate-800 bg-[#0d131b] p-3.5">
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <button
                    onClick={() => setExpanded((p) => ({ ...p, [q.id]: !p[q.id] }))}
                    className="flex flex-1 items-start gap-2 text-left"
                  >
                    {isOpen ? (
                      <ChevronDown className="mt-0.5 h-4 w-4 shrink-0 text-slate-400" />
                    ) : (
                      <ChevronRight className="mt-0.5 h-4 w-4 shrink-0 text-slate-400" />
                    )}
                    <div>
                      <div className="mb-1 flex flex-wrap items-center gap-1.5">
                        <span className="rounded bg-amber-500/15 px-1.5 py-0.5 font-mono text-[11px] font-bold text-amber-300">
                          {q.qNum}
                        </span>
                        <span className="rounded bg-slate-800 px-1.5 py-0.5 text-[11px] text-slate-300">
                          {q.department}
                        </span>
                        {q.difficulty && (
                          <span className="rounded bg-indigo-500/15 px-1.5 py-0.5 text-[11px] text-indigo-300">
                            {q.difficulty}
                          </span>
                        )}
                        <ProvenanceBadge tag={q.provenance} />
                      </div>
                      <p className="text-sm text-slate-100">{q.prompt}</p>
                    </div>
                  </button>
                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => onToggleBookmark(q.id)}
                      className={`rounded-lg border p-1.5 ${
                        isBookmarked
                          ? 'border-amber-400/50 bg-amber-400/15 text-amber-300'
                          : 'border-slate-700 bg-[#121922] text-slate-500'
                      }`}
                    >
                      <Bookmark className="h-3.5 w-3.5" />
                    </button>
                    <select
                      value={st}
                      onChange={(e) => onSetStatus(q.id, e.target.value as QuestionStatus)}
                      className={`rounded-lg border px-2 py-1.5 text-xs font-medium ${STATUS_STYLE[st]}`}
                    >
                      <option value="not-started">Not Started</option>
                      <option value="practicing">Practicing</option>
                      <option value="review">Review</option>
                      <option value="mastered">Mastered</option>
                    </select>
                  </div>
                </div>
                {isOpen && (
                  <div className="mt-3 space-y-2 border-t border-slate-800 pt-3 pl-6 text-xs">
                    {q.details && (
                      <p className="whitespace-pre-line text-slate-300">{q.details}</p>
                    )}
                    {q.keyPoints && q.keyPoints.length > 0 && (
                      <ul className="space-y-1 text-slate-300">
                        {q.keyPoints.map((kp, i) => (
                          <li key={i} className="flex gap-2">
                            <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-amber-400" />
                            <span>{kp}</span>
                          </li>
                        ))}
                      </ul>
                    )}
                    <textarea
                      value={state.itemNotes[q.id] ?? ''}
                      onChange={(e) => onSetNote(q.id, e.target.value)}
                      placeholder="Your architecture trade-offs, RAG notes, latency/cost numbers..."
                      rows={2}
                      className="w-full rounded-lg border border-slate-700 bg-[#0b1016] px-3 py-2 text-xs text-slate-200 placeholder-slate-500 focus:border-amber-400 focus:outline-none"
                    />
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
