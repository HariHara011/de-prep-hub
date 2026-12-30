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
import { ProvenanceBadge, SectionEyebrow, StarRating } from './ProvenanceBadge';

interface GenAITabProps {
  dataset: PrepDataset;
  state: ProgressState;
  onToggleCompleted: (id: string) => void;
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
    <div className="space-y-8">
      {/* Priority Sub-Topics Table */}
      <div className="rounded-3xl bg-[#F2F2F7] p-6">
        <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2.5">
            <Sparkles className="h-5 w-5 text-[#007AFF]" />
            <SectionEyebrow light="Priority" strong="Sub-Topics" />
          </div>
          <span className="rounded-full bg-[#1C1C1E] px-3 py-1 font-mono text-xs text-white">
            {mastered}/{dataset.genAI.questions.length} mastered
          </span>
        </div>
        <div className="overflow-x-auto rounded-2xl bg-white p-3 shadow-xs">
          <table className="w-full border-collapse text-left text-xs">
            <thead>
              <tr className="border-b border-[#E5E5EB] text-[#6E6E73]">
                <th className="px-3 py-2 font-medium">#</th>
                <th className="px-3 py-2 font-medium">Sub-topic</th>
                <th className="px-3 py-2 font-medium">Why a DE gets asked it</th>
                <th className="px-3 py-2 text-right font-medium">Weight</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#E5E5EB]/70">
              {dataset.genAI.subTopics.map((t) => (
                <tr key={t.rank} className="hover:bg-[#F2F2F7]/60">
                  <td className="px-3 py-2.5 font-mono text-[#8E8E93]">{t.rank}</td>
                  <td className="px-3 py-2.5 font-medium text-[#1C1C1E]">{t.title}</td>
                  <td className="px-3 py-2.5 text-[#48484A]">{t.whyDE}</td>
                  <td className="px-3 py-2.5 text-right">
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
        <div className="rounded-3xl bg-[#F2F2F7] p-6">
          <h3 className="mb-4 text-base font-medium tracking-[-0.02em] text-[#1C1C1E]">
            Recommended Courses
          </h3>
          <div className="grid gap-3 md:grid-cols-2">
            {dataset.genAI.courses.map((c) => {
              const done = Boolean(state.completedItems[c.id]);
              return (
                <div
                  key={c.id}
                  className={`flex items-start gap-3 rounded-2xl p-4 transition ${
                    done ? 'bg-[#009963]/10' : 'bg-white shadow-xs hover:shadow-md'
                  }`}
                >
                  <button onClick={() => onToggleCompleted(c.id)} className="mt-0.5 shrink-0">
                    {done ? (
                      <CheckCircle2 className="h-4 w-4 text-[#009963]" />
                    ) : (
                      <Circle className="h-4 w-4 text-[#8E8E93]" />
                    )}
                  </button>
                  <div className="min-w-0 flex-1 text-xs">
                    <div
                      className={`text-sm font-medium ${
                        done ? 'text-[#6E6E73] line-through' : 'text-[#1C1C1E]'
                      }`}
                    >
                      {c.course}
                    </div>
                    <div className="mt-1.5 flex flex-wrap items-center gap-2">
                      {c.duration && (
                        <span className="rounded-full bg-[#F2F2F7] px-2 py-0.5 font-mono text-[#48484A]">
                          {c.duration}
                        </span>
                      )}
                      {c.url && (
                        <a
                          href={c.url.startsWith('http') ? c.url : `https://${c.url}`}
                          target="_blank"
                          rel="noreferrer"
                          className="inline-flex items-center gap-1 font-medium text-[#0051B4] hover:underline"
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
              className={`rounded-3xl border border-[#E5E5EB] bg-white p-6 ${
                (sec.tables?.length ?? 0) > 0 ? 'lg:col-span-2' : ''
              }`}
            >
              <h3 className="mb-2 text-base font-medium text-[#1C1C1E]">{sec.title}</h3>
              {sec.summary && (
                <p className="mb-2 text-xs leading-relaxed text-[#48484A]">{sec.summary}</p>
              )}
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
              {sec.tables?.map((tbl, ti) => (
                <div key={ti} className="mt-4 overflow-x-auto rounded-2xl bg-[#F2F2F7] p-3">
                  {tbl.heading && (
                    <div className="mb-1.5 px-2 text-xs font-semibold text-[#1C1C1E]">
                      {tbl.heading}
                    </div>
                  )}
                  <table className="w-full border-collapse text-left text-xs">
                    <thead>
                      <tr className="border-b border-[#E5E5EB] text-[#6E6E73]">
                        {tbl.columns.map((col, ci) => (
                          <th key={ci} className="px-3 py-2 font-medium">
                            {col}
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
            </div>
          ))}
        </div>
      )}

      {/* GenAI Question Bank */}
      <div className="space-y-4 rounded-3xl bg-[#F2F2F7] p-6">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <h3 className="text-base font-medium tracking-[-0.02em] text-[#1C1C1E]">
            GenAI / LLM / Agent Question Bank ({filtered.length}/{dataset.genAI.questions.length})
          </h3>
          <div className="relative w-full sm:w-72">
            <Search className="pointer-events-none absolute left-3.5 top-2.5 h-4 w-4 text-[#8E8E93]" />
            <input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search GenAI questions..."
              className="w-full rounded-full border border-[#E5E5EB] bg-white py-2 pl-10 pr-4 text-xs text-[#1C1C1E] placeholder-[#8E8E93] focus:border-[#007AFF] focus:outline-none"
            />
          </div>
        </div>
        <div className="flex flex-wrap gap-1.5">
          {departments.map((d) => (
            <button
              key={d}
              onClick={() => setDeptFilter(d)}
              className={`rounded-full px-3 py-1.5 text-xs font-medium transition ${
                deptFilter === d
                  ? 'bg-[#007AFF] text-white'
                  : 'bg-white text-[#48484A] hover:text-[#1C1C1E]'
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
              <div
                key={q.id}
                className="rounded-2xl bg-white p-4 shadow-xs transition hover:shadow-md"
              >
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <button
                    onClick={() => setExpanded((p) => ({ ...p, [q.id]: !p[q.id] }))}
                    className="flex flex-1 items-start gap-2 text-left"
                  >
                    {isOpen ? (
                      <ChevronDown className="mt-0.5 h-4 w-4 shrink-0 text-[#8E8E93]" />
                    ) : (
                      <ChevronRight className="mt-0.5 h-4 w-4 shrink-0 text-[#8E8E93]" />
                    )}
                    <div>
                      <div className="mb-1 flex flex-wrap items-center gap-1.5">
                        <span className="rounded-full bg-[#1C1C1E] px-2 py-0.5 font-mono text-[10px] font-medium text-white">
                          {q.qNum}
                        </span>
                        <span className="rounded-full bg-[#F2F2F7] px-2.5 py-0.5 text-[11px] text-[#48484A]">
                          {q.department}
                        </span>
                        {q.difficulty && (
                          <span className="rounded-full bg-[#007AFF]/10 px-2 py-0.5 text-[11px] text-[#0051B4]">
                            {q.difficulty}
                          </span>
                        )}
                        <ProvenanceBadge tag={q.provenance} />
                      </div>
                      <p className="text-sm font-medium text-[#1C1C1E]">{q.prompt}</p>
                    </div>
                  </button>
                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => onToggleBookmark(q.id)}
                      className={`rounded-full border p-2 ${
                        isBookmarked
                          ? 'border-[#007AFF]/40 bg-[#007AFF]/10 text-[#007AFF]'
                          : 'border-[#E5E5EB] bg-[#F2F2F7] text-[#8E8E93]'
                      }`}
                    >
                      <Bookmark className="h-3.5 w-3.5" />
                    </button>
                    <select
                      value={st}
                      onChange={(e) => onSetStatus(q.id, e.target.value as QuestionStatus)}
                      className={`rounded-full border px-3 py-1.5 text-xs font-medium ${STATUS_STYLE[st]}`}
                    >
                      <option value="not-started">Not Started</option>
                      <option value="practicing">Practicing</option>
                      <option value="review">Review</option>
                      <option value="mastered">Mastered</option>
                    </select>
                  </div>
                </div>
                {isOpen && (
                  <div className="mt-3 space-y-2.5 border-t border-[#E5E5EB] pl-6 pt-3 text-xs">
                    {q.details && (
                      <p className="whitespace-pre-line leading-relaxed text-[#48484A]">{q.details}</p>
                    )}
                    {q.keyPoints && q.keyPoints.length > 0 && (
                      <ul className="space-y-1 text-[#1C1C1E]">
                        {q.keyPoints.map((kp, i) => (
                          <li key={i} className="flex gap-2">
                            <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#007AFF]" />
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
                      className="w-full rounded-xl border border-[#E5E5EB] bg-[#F2F2F7] px-3 py-2 text-xs text-[#1C1C1E] placeholder-[#8E8E93] focus:border-[#007AFF] focus:bg-white focus:outline-none"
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
