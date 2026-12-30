import { useMemo, useState } from 'react';
import { Bookmark, ChevronDown, ChevronRight, ExternalLink, Search, Trophy } from 'lucide-react';
import type { PrepDataset, ProgressState, ProvenanceTag, QuestionStatus } from '../types/prep';
import { ProvenanceBadge, SectionEyebrow, StarRating } from './ProvenanceBadge';

interface QuestionBankTabProps {
  dataset: PrepDataset;
  state: ProgressState;
  onSetStatus: (id: string, status: QuestionStatus) => void;
  onSetNote: (id: string, note: string) => void;
  onToggleBookmark: (id: string) => void;
}

const STATUS_STYLE: Record<QuestionStatus, string> = {
  'not-started': 'border-[#E5E5EB] bg-[#F2F2F7] text-[#48484A]',
  practicing: 'border-[#007AFF]/35 bg-[#007AFF]/10 text-[#0051B4]',
  review: 'border-rose-300 bg-rose-50 text-rose-700',
  mastered: 'border-[#009963]/35 bg-[#009963]/10 text-[#007a4f]',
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
    <div className="space-y-8">
      {/* Priority Rankings Table */}
      {dataset.priorityRankings.length > 0 && (
        <div className="rounded-3xl bg-[#F2F2F7] p-6">
          <button
            onClick={() => setShowRankings((s) => !s)}
            className="flex w-full items-center justify-between text-left"
          >
            <div className="flex items-center gap-2.5">
              <Trophy className="h-5 w-5 text-[#007AFF]" />
              <SectionEyebrow light="Top 20" strong="Priority Clusters" />
            </div>
            {showRankings ? (
              <ChevronDown className="h-4 w-4 text-[#6E6E73]" />
            ) : (
              <ChevronRight className="h-4 w-4 text-[#6E6E73]" />
            )}
          </button>

          {showRankings && (
            <div className="mt-4 overflow-x-auto rounded-2xl bg-white p-3 shadow-xs">
              <table className="w-full border-collapse text-left text-xs">
                <thead>
                  <tr className="border-b border-[#E5E5EB] text-[#6E6E73]">
                    <th className="px-3 py-2 font-medium">#</th>
                    <th className="px-3 py-2 font-medium">Topic</th>
                    <th className="px-3 py-2 font-medium">Frequency</th>
                    <th className="px-3 py-2 font-medium">Impact</th>
                    <th className="px-3 py-2 text-right font-medium">Score</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#E5E5EB]/70">
                  {dataset.priorityRankings.map((r) => (
                    <tr key={r.rank} className="hover:bg-[#F2F2F7]/60">
                      <td className="px-3 py-2.5 font-mono text-[#8E8E93]">{r.rank}</td>
                      <td className="px-3 py-2.5 font-medium text-[#1C1C1E]">
                        {r.qRef && (
                          <span className="mr-1.5 rounded bg-[#007AFF]/10 px-1.5 py-0.5 font-mono text-[11px] text-[#0051B4]">
                            {r.qRef}
                          </span>
                        )}
                        {r.topic}
                      </td>
                      <td className="px-3 py-2.5">
                        <StarRating value={r.freqStars} />
                      </td>
                      <td className="px-3 py-2.5">
                        <StarRating value={r.impactStars} />
                      </td>
                      <td className="px-3 py-2.5 text-right font-mono font-semibold text-[#1C1C1E]">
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
      <div className="space-y-4 rounded-3xl bg-[#F2F2F7] p-6">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h2 className="text-lg font-medium tracking-[-0.02em] text-[#1C1C1E]">
              Core Question Bank
            </h2>
            <p className="text-xs text-[#6E6E73]">
              Showing {filtered.length} of {dataset.questions.length} clusters · {masteredCount} mastered
            </p>
          </div>
          <button
            onClick={() => setOnlyBookmarked((b) => !b)}
            className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-medium transition ${
              onlyBookmarked
                ? 'bg-[#1C1C1E] text-white'
                : 'border border-[#E5E5EB] bg-white text-[#48484A] hover:text-[#1C1C1E]'
            }`}
          >
            <Bookmark className="h-3.5 w-3.5" />
            Bookmarked ({state.bookmarks.length})
          </button>
        </div>

        <div className="grid gap-3 md:grid-cols-12">
          <div className="relative md:col-span-5">
            <Search className="pointer-events-none absolute left-3.5 top-2.5 h-4 w-4 text-[#8E8E93]" />
            <input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search Q#, topic, company, keyword..."
              className="w-full rounded-full border border-[#E5E5EB] bg-white py-2 pl-10 pr-4 text-xs text-[#1C1C1E] placeholder-[#8E8E93] focus:border-[#007AFF] focus:outline-none"
            />
          </div>
          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            className="rounded-full border border-[#E5E5EB] bg-white px-3.5 py-2 text-xs text-[#1C1C1E] focus:border-[#007AFF] focus:outline-none md:col-span-2"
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
            className="rounded-full border border-[#E5E5EB] bg-white px-3.5 py-2 text-xs text-[#1C1C1E] focus:border-[#007AFF] focus:outline-none md:col-span-3"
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
            className="rounded-full border border-[#E5E5EB] bg-white px-3.5 py-2 text-xs text-[#1C1C1E] focus:border-[#007AFF] focus:outline-none md:col-span-2"
          >
            <option value="All">All provenance</option>
            <option value="official">official</option>
            <option value="snippet-indexed">snippet-indexed</option>
            <option value="aggregator-cite">aggregator-cite</option>
          </select>
        </div>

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
                className={`rounded-full px-3 py-1.5 text-xs font-medium transition ${
                  department === d
                    ? 'bg-[#1C1C1E] text-white'
                    : 'bg-white text-[#48484A] hover:text-[#1C1C1E]'
                }`}
              >
                {d} <span className="font-mono opacity-65">{count}</span>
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
              className="rounded-2xl border border-[#E5E5EB] bg-white p-5 transition hover:border-[#D1D1D6] hover:shadow-md"
            >
              <div className="flex flex-wrap items-start justify-between gap-3">
                <button
                  onClick={() => setExpanded((p) => ({ ...p, [q.id]: !p[q.id] }))}
                  className="flex flex-1 items-start gap-2.5 text-left"
                >
                  {isOpen ? (
                    <ChevronDown className="mt-1 h-4 w-4 shrink-0 text-[#8E8E93]" />
                  ) : (
                    <ChevronRight className="mt-1 h-4 w-4 shrink-0 text-[#8E8E93]" />
                  )}
                  <div className="flex-1">
                    <div className="mb-1.5 flex flex-wrap items-center gap-1.5">
                      <span className="rounded-full bg-[#1C1C1E] px-2 py-0.5 font-mono text-[10px] font-medium text-white">
                        {q.qNum}
                      </span>
                      <span className="rounded-full bg-[#F2F2F7] px-2.5 py-0.5 text-[11px] font-medium text-[#48484A]">
                        {q.department}
                      </span>
                      {q.difficulty && (
                        <span className="rounded-full bg-[#007AFF]/10 px-2 py-0.5 text-[11px] text-[#0051B4]">
                          {q.difficulty}
                        </span>
                      )}
                      {q.score !== undefined && (
                        <span className="rounded-full bg-[#F2F2F7] px-2 py-0.5 font-mono text-[11px] text-[#1C1C1E]">
                          Score {q.score}
                        </span>
                      )}
                      <ProvenanceBadge tag={q.provenance} />
                    </div>
                    <h4 className="text-[15px] font-medium leading-snug text-[#1C1C1E]">
                      {q.prompt}
                    </h4>
                    {q.companies && q.companies.length > 0 && (
                      <div className="mt-2 flex flex-wrap gap-1">
                        {q.companies.map((c) => (
                          <span
                            key={c}
                            className="rounded-full border border-[#E5E5EB] bg-[#FBFAFC] px-2 py-0.5 text-[10px] text-[#6E6E73]"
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
                    className={`rounded-full border p-2 transition ${
                      isBookmarked
                        ? 'border-[#007AFF]/40 bg-[#007AFF]/10 text-[#007AFF]'
                        : 'border-[#E5E5EB] bg-[#F2F2F7] text-[#8E8E93] hover:text-[#1C1C1E]'
                    }`}
                    title="Bookmark question"
                  >
                    <Bookmark className="h-3.5 w-3.5" />
                  </button>
                  <select
                    value={st}
                    onChange={(e) => onSetStatus(q.id, e.target.value as QuestionStatus)}
                    className={`rounded-full border px-3 py-1.5 text-xs font-medium focus:outline-none ${STATUS_STYLE[st]}`}
                  >
                    <option value="not-started">Not Started</option>
                    <option value="practicing">Practicing</option>
                    <option value="review">Review</option>
                    <option value="mastered">Mastered</option>
                  </select>
                </div>
              </div>

              {isOpen && (
                <div className="mt-4 space-y-3 border-t border-[#E5E5EB] pl-6 pt-4 text-xs">
                  {q.details && (
                    <p className="whitespace-pre-line leading-relaxed text-[#48484A]">{q.details}</p>
                  )}
                  {q.keyPoints && q.keyPoints.length > 0 && (
                    <ul className="space-y-1.5 text-[#1C1C1E]">
                      {q.keyPoints.map((kp, i) => (
                        <li key={i} className="flex gap-2">
                          <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#007AFF]" />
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
                      className="inline-flex items-center gap-1 font-medium text-[#0051B4] hover:underline"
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
                    className="w-full rounded-2xl border border-[#E5E5EB] bg-[#F2F2F7] px-3.5 py-2.5 text-xs text-[#1C1C1E] placeholder-[#8E8E93] focus:border-[#007AFF] focus:bg-white focus:outline-none"
                  />
                </div>
              )}
            </div>
          );
        })}
        {filtered.length === 0 && (
          <div className="rounded-3xl bg-[#F2F2F7] p-12 text-center text-sm text-[#6E6E73]">
            No questions match your filters. Try clearing the search or switching department.
          </div>
        )}
      </div>

      {dataset.questionSections.length > 0 && (
        <div className="grid gap-4 lg:grid-cols-2">
          {dataset.questionSections.map((sec) => (
            <div key={sec.id} className="rounded-3xl bg-[#F2F2F7] p-6">
              <h3 className="mb-2 text-base font-medium text-[#1C1C1E]">{sec.title}</h3>
              {sec.summary && <p className="mb-2 text-xs leading-relaxed text-[#48484A]">{sec.summary}</p>}
              {sec.bullets && (
                <ul className="space-y-1.5 text-xs text-[#48484A]">
                  {sec.bullets.map((b, i) => (
                    <li key={i} className="flex gap-2">
                      <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#007AFF]" />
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
