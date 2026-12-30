import { useMemo, useState } from 'react';
import { Bookmark, ChevronDown, ChevronRight, ExternalLink, Search, Trophy } from 'lucide-react';
import type { PrepDataset, ProgressState, ProvenanceTag, QuestionStatus } from '../types/prep';
import { ProvenanceBadge, StarRating } from './ProvenanceBadge';

interface QuestionBankTabProps {
  dataset: PrepDataset;
  state: ProgressState;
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

export function QuestionBankTab({
  dataset,
  state,
  onSetStatus,
  onSetNote,
  onToggleBookmark,
}: QuestionBankTabProps) {
  const [search, setSearch] = useState('');
  const [department, setDepartment] = useState<string>('All');
  const [company, setCompany] = useState<string>('All');
  const [statusFilter, setStatusFilter] = useState<string>('All');
  const [provFilter, setProvFilter] = useState<string>('All');
  const [onlyBookmarked, setOnlyBookmarked] = useState(false);
  const [showRankings, setShowRankings] = useState(true);
  const [expanded, setExpanded] = useState<Record<string, boolean>>({});

  const departments = useMemo(() => {
    const set = new Set(dataset.questions.map((q) => q.department));
    return ['All', ...Array.from(set)];
  }, [dataset.questions]);

  const companies = useMemo(() => {
    const set = new Set<string>();
    for (const q of dataset.questions) {
      q.companies?.forEach((c) => set.add(c));
    }
    return ['All', ...Array.from(set).sort()];
  }, [dataset.questions]);

  const filtered = useMemo(() => {
    const term = search.trim().toLowerCase();
    return dataset.questions.filter((q) => {
      if (department !== 'All' && q.department !== department) return false;
      if (company !== 'All' && !(q.companies ?? []).includes(company)) return false;
      const st = state.questionStatus[q.id] ?? 'not-started';
      if (statusFilter !== 'All' && st !== statusFilter) return false;
      if (provFilter !== 'All' && q.provenance !== (provFilter as ProvenanceTag)) return false;
      if (onlyBookmarked && !state.bookmarks.includes(q.id)) return false;
      if (term) {
        const hay = `${q.qNum} ${q.department} ${q.section} ${q.prompt} ${q.details ?? ''} ${(q.keyPoints ?? []).join(' ')} ${(q.companies ?? []).join(' ')} ${(q.tags ?? []).join(' ')}`.toLowerCase();
        if (!hay.includes(term)) return false;
      }
      return true;
    });
  }, [dataset.questions, department, company, statusFilter, provFilter, onlyBookmarked, search, state.questionStatus, state.bookmarks]);

  const masteredCount = dataset.questions.filter((q) => state.questionStatus[q.id] === 'mastered').length;

  return (
    <div className="space-y-6">
      {/* Priority Rankings Table */}
      {dataset.priorityRankings.length > 0 && (
        <div className="rounded-2xl border border-slate-800 bg-[#121922] p-5">
          <button
            onClick={() => setShowRankings((s) => !s)}
            className="flex w-full items-center justify-between text-left"
          >
            <div className="flex items-center gap-2">
              <Trophy className="h-5 w-5 text-amber-400" />
              <h2 className="text-base font-bold text-white">
                Top {dataset.priorityRankings.length} Ranked Interview Topics
              </h2>
            </div>
            {showRankings ? (
              <ChevronDown className="h-4 w-4 text-slate-400" />
            ) : (
              <ChevronRight className="h-4 w-4 text-slate-400" />
            )}
          </button>

          {showRankings && (
            <div className="mt-4 overflow-x-auto">
              <table className="w-full border-collapse text-left text-xs">
                <thead>
                  <tr className="border-b border-slate-700/80 text-slate-400">
                    <th className="px-3 py-2">#</th>
                    <th className="px-3 py-2">Topic</th>
                    <th className="px-3 py-2">Frequency</th>
                    <th className="px-3 py-2">Impact</th>
                    <th className="px-3 py-2 text-right">Score</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-800/70">
                  {dataset.priorityRankings.map((r) => (
                    <tr key={r.rank} className="hover:bg-slate-800/30">
                      <td className="px-3 py-2 font-mono text-slate-400">{r.rank}</td>
                      <td className="px-3 py-2 font-medium text-slate-100">
                        {r.qRef && (
                          <span className="mr-1.5 font-mono text-teal-300">{r.qRef}</span>
                        )}
                        {r.topic}
                      </td>
                      <td className="px-3 py-2">
                        <StarRating value={r.freqStars} />
                      </td>
                      <td className="px-3 py-2">
                        <StarRating value={r.impactStars} />
                      </td>
                      <td className="px-3 py-2 text-right font-mono font-bold text-amber-300">
                        {r.score}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      )}

      {/* Filter Bar */}
      <div className="rounded-2xl border border-slate-800 bg-[#121922] p-5 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h2 className="text-lg font-bold text-white">Core Question Bank</h2>
            <p className="text-xs text-slate-400">
              Showing {filtered.length} of {dataset.questions.length} questions · {masteredCount} mastered
            </p>
          </div>
          <button
            onClick={() => setOnlyBookmarked((b) => !b)}
            className={`inline-flex items-center gap-1.5 rounded-xl border px-3 py-1.5 text-xs font-medium transition ${
              onlyBookmarked
                ? 'border-amber-400/50 bg-amber-400/15 text-amber-300'
                : 'border-slate-700 bg-[#0d131b] text-slate-300 hover:text-white'
            }`}
          >
            <Bookmark className="h-3.5 w-3.5" />
            Bookmarked ({state.bookmarks.length})
          </button>
        </div>

        <div className="grid gap-3 md:grid-cols-12">
          <div className="relative md:col-span-5">
            <Search className="pointer-events-none absolute left-3 top-2.5 h-4 w-4 text-slate-500" />
            <input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search Q#, topic, company, keyword..."
              className="w-full rounded-xl border border-slate-700 bg-[#0d131b] py-2 pl-9 pr-3 text-xs text-slate-100 placeholder-slate-500 focus:border-teal-400 focus:outline-none"
            />
          </div>
          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            className="rounded-xl border border-slate-700 bg-[#0d131b] px-3 py-2 text-xs text-slate-200 focus:border-teal-400 focus:outline-none md:col-span-2"
          >
            <option value="All">All statuses</option>
            <option value="not-started">Not Started</option>
            <option value="practicing">Practicing</option>
            <option value="review">Needs Review</option>
            <option value="mastered">Mastered</option>
          </select>
          <select
            value={company}
            onChange={(e) => setCompany(e.target.value)}
            className="rounded-xl border border-slate-700 bg-[#0d131b] px-3 py-2 text-xs text-slate-200 focus:border-teal-400 focus:outline-none md:col-span-3"
          >
            {companies.map((c) => (
              <option key={c} value={c}>
                {c === 'All' ? 'All companies' : c}
              </option>
            ))}
          </select>
          <select
            value={provFilter}
            onChange={(e) => setProvFilter(e.target.value)}
            className="rounded-xl border border-slate-700 bg-[#0d131b] px-3 py-2 text-xs text-slate-200 focus:border-teal-400 focus:outline-none md:col-span-2"
          >
            <option value="All">All provenance</option>
            <option value="official">[official]</option>
            <option value="snippet-indexed">[snippet-indexed]</option>
            <option value="aggregator-cite">[aggregator-cite]</option>
          </select>
        </div>

        {/* Department Pills */}
        <div className="flex flex-wrap gap-1.5">
          {departments.map((d) => {
            const count =
              d === 'All'
                ? dataset.questions.length
                : dataset.questions.filter((q) => q.department === d).length;
            return (
              <button
                key={d}
                onClick={() => setDepartment(d)}
                className={`rounded-lg border px-2.5 py-1 text-xs font-medium transition ${
                  department === d
                    ? 'border-teal-400/50 bg-teal-400/15 text-teal-200'
                    : 'border-slate-800 bg-[#0d131b] text-slate-400 hover:text-slate-200'
                }`}
              >
                {d} <span className="font-mono opacity-70">{count}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Questions List */}
      <div className="space-y-3">
        {filtered.map((q) => {
          const st = state.questionStatus[q.id] ?? 'not-started';
          const isOpen = expanded[q.id] ?? false;
          const isBookmarked = state.bookmarks.includes(q.id);
          return (
            <div
              key={q.id}
              className="rounded-2xl border border-slate-800 bg-[#121922] p-4 transition hover:border-slate-700"
            >
              <div className="flex flex-wrap items-start justify-between gap-3">
                <button
                  onClick={() => setExpanded((p) => ({ ...p, [q.id]: !p[q.id] }))}
                  className="flex flex-1 items-start gap-2.5 text-left"
                >
                  {isOpen ? (
                    <ChevronDown className="mt-1 h-4 w-4 shrink-0 text-slate-400" />
                  ) : (
                    <ChevronRight className="mt-1 h-4 w-4 shrink-0 text-slate-400" />
                  )}
                  <div className="flex-1">
                    <div className="mb-1 flex flex-wrap items-center gap-1.5">
                      <span className="rounded bg-teal-500/15 px-1.5 py-0.5 font-mono text-[11px] font-bold text-teal-300">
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
                      {q.score !== undefined && (
                        <span className="rounded bg-amber-500/15 px-1.5 py-0.5 font-mono text-[11px] text-amber-300">
                          Score {q.score}
                        </span>
                      )}
                      <ProvenanceBadge tag={q.provenance} />
                    </div>
                    <h4 className="text-sm font-medium leading-snug text-slate-100">{q.prompt}</h4>
                    {q.companies && q.companies.length > 0 && (
                      <div className="mt-1.5 flex flex-wrap gap-1">
                        {q.companies.map((c) => (
                          <span
                            key={c}
                            className="rounded-md border border-slate-800 bg-[#0d131b] px-1.5 py-0.5 text-[10px] text-slate-400"
                          >
                            {c}
                          </span>
                        ))}
                      </div>
                    )}
                  </div>
                </button>

                <div className="flex shrink-0 items-center gap-2">
                  <button
                    onClick={() => onToggleBookmark(q.id)}
                    className={`rounded-lg border p-1.5 transition ${
                      isBookmarked
                        ? 'border-amber-400/50 bg-amber-400/15 text-amber-300'
                        : 'border-slate-700/70 bg-[#0d131b] text-slate-500 hover:text-slate-300'
                    }`}
                    title="Bookmark question"
                  >
                    <Bookmark className="h-3.5 w-3.5" />
                  </button>
                  <select
                    value={st}
                    onChange={(e) => onSetStatus(q.id, e.target.value as QuestionStatus)}
                    className={`rounded-lg border px-2 py-1.5 text-xs font-medium focus:outline-none ${STATUS_STYLE[st]}`}
                  >
                    <option value="not-started">Not Started</option>
                    <option value="practicing">Practicing</option>
                    <option value="review">Review</option>
                    <option value="mastered">Mastered</option>
                  </select>
                </div>
              </div>

              {isOpen && (
                <div className="mt-3 space-y-3 border-t border-slate-800 pt-3 pl-6 text-xs">
                  {q.details && (
                    <p className="whitespace-pre-line leading-relaxed text-slate-300">{q.details}</p>
                  )}
                  {q.keyPoints && q.keyPoints.length > 0 && (
                    <ul className="space-y-1 text-slate-300">
                      {q.keyPoints.map((kp, i) => (
                        <li key={i} className="flex gap-2">
                          <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-teal-400" />
                          <span>{kp}</span>
                        </li>
                      ))}
                    </ul>
                  )}
                  {q.sourceUrl && (
                    <a
                      href={q.sourceUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1 text-teal-300 hover:underline"
                    >
                      {q.sourceLabel || q.sourceUrl}
                      <ExternalLink className="h-3 w-3" />
                    </a>
                  )}
                  <textarea
                    value={state.itemNotes[q.id] ?? ''}
                    onChange={(e) => onSetNote(q.id, e.target.value)}
                    placeholder="Write your SQL approach, system design notes, or mistakes to remember..."
                    rows={2}
                    className="w-full rounded-lg border border-slate-700/80 bg-[#0b1016] px-3 py-2 text-xs text-slate-200 placeholder-slate-500 focus:border-teal-400 focus:outline-none"
                  />
                </div>
              )}
            </div>
          );
        })}
        {filtered.length === 0 && (
          <div className="rounded-2xl border border-slate-800 bg-[#121922] p-10 text-center text-sm text-slate-400">
            No questions match your filters. Try clearing the search or switching department.
          </div>
        )}
      </div>

      {/* Reference Sections from Question Bank tab */}
      {dataset.questionSections.length > 0 && (
        <div className="space-y-4">
          {dataset.questionSections.map((sec) => (
            <div key={sec.id} className="rounded-2xl border border-slate-800 bg-[#121922] p-5">
              <h3 className="mb-2 text-base font-semibold text-white">{sec.title}</h3>
              {sec.summary && <p className="mb-2 text-xs text-slate-300">{sec.summary}</p>}
              {sec.bullets && (
                <ul className="space-y-1 text-xs text-slate-300">
                  {sec.bullets.map((b, i) => (
                    <li key={i} className="flex gap-2">
                      <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-indigo-400" />
                      <span>{b}</span>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
