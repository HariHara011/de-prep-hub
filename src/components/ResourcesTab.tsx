import { useMemo, useState } from 'react';
import { Bookmark, CheckCircle2, Circle, ExternalLink, Search } from 'lucide-react';
import type { PrepDataset, ProgressState, ProvenanceTag } from '../types/prep';
import { ProvenanceBadge, SectionEyebrow } from './ProvenanceBadge';

interface ResourcesTabProps {
  dataset: PrepDataset;
  state: ProgressState;
  onToggleCompleted: (id: string) => void;
  onToggleBookmark: (id: string) => void;
}

export function ResourcesTab({
  dataset,
  state,
  onToggleCompleted,
  onToggleBookmark,
}: ResourcesTabProps) {
  const [search, setSearch] = useState('');
  const [dept, setDept] = useState('All');
  const [typeFilter, setTypeFilter] = useState('All');
  const [provFilter, setProvFilter] = useState('All');

  const departments = useMemo(() => {
    const s = new Set(dataset.resources.map((r) => r.department));
    return ['All', ...Array.from(s).sort()];
  }, [dataset.resources]);

  const types = useMemo(() => {
    const s = new Set(dataset.resources.map((r) => r.type));
    return ['All', ...Array.from(s).sort()];
  }, [dataset.resources]);

  const filtered = useMemo(() => {
    const term = search.trim().toLowerCase();
    return dataset.resources.filter((r) => {
      if (dept !== 'All' && r.department !== dept) return false;
      if (typeFilter !== 'All' && r.type !== typeFilter) return false;
      if (provFilter !== 'All' && r.provenance !== (provFilter as ProvenanceTag)) return false;
      if (term) {
        const hay = `${r.title} ${r.url} ${r.department} ${r.subCategory ?? ''} ${r.notes ?? ''}`.toLowerCase();
        if (!hay.includes(term)) return false;
      }
      return true;
    });
  }, [dataset.resources, dept, typeFilter, provFilter, search]);

  const grouped = useMemo(() => {
    const map = new Map<string, typeof filtered>();
    for (const r of filtered) {
      const list = map.get(r.department) ?? [];
      list.push(r);
      map.set(r.department, list);
    }
    return Array.from(map.entries()).sort((a, b) => a[0].localeCompare(b[0]));
  }, [filtered]);

  const doneCount = dataset.resources.filter((r) => state.completedItems[r.id]).length;

  return (
    <div className="space-y-8">
      <div className="space-y-4 rounded-3xl bg-[#F2F2F7] p-6">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <SectionEyebrow light="Curated" strong="Resources Vault" />
            <p className="mt-1 text-xs text-[#6E6E73]">
              Every deduplicated link, course, book, GitHub repo, and doc across all{' '}
              {dataset.meta.sourceCount} screenshots · {doneCount}/{dataset.resources.length} completed
            </p>
          </div>
        </div>

        <div className="grid gap-3 md:grid-cols-12">
          <div className="relative md:col-span-5">
            <Search className="pointer-events-none absolute left-3.5 top-2.5 h-4 w-4 text-[#8E8E93]" />
            <input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search title, URL, author, topic..."
              className="w-full rounded-full border border-[#E5E5EB] bg-white py-2 pl-10 pr-4 text-xs text-[#1C1C1E] placeholder-[#8E8E93] focus:border-[#007AFF] focus:outline-none"
            />
          </div>
          <select
            value={dept}
            onChange={(e) => setDept(e.target.value)}
            className="rounded-full border border-[#E5E5EB] bg-white px-3.5 py-2 text-xs text-[#1C1C1E] md:col-span-3"
          >
            {departments.map((d) => (
              <option key={d} value={d}>
                {d === 'All' ? 'All departments' : d}
              </option>
            ))}
          </select>
          <select
            value={typeFilter}
            onChange={(e) => setTypeFilter(e.target.value)}
            className="rounded-full border border-[#E5E5EB] bg-white px-3.5 py-2 text-xs text-[#1C1C1E] md:col-span-2"
          >
            {types.map((t) => (
              <option key={t} value={t}>
                {t === 'All' ? 'All types' : t}
              </option>
            ))}
          </select>
          <select
            value={provFilter}
            onChange={(e) => setProvFilter(e.target.value)}
            className="rounded-full border border-[#E5E5EB] bg-white px-3.5 py-2 text-xs text-[#1C1C1E] md:col-span-2"
          >
            <option value="All">All provenance</option>
            <option value="official">official</option>
            <option value="snippet-indexed">snippet-indexed</option>
            <option value="aggregator-cite">aggregator-cite</option>
            <option value="untagged">Untagged</option>
          </select>
        </div>
      </div>

      {grouped.map(([groupName, items]) => (
        <div key={groupName} className="rounded-3xl bg-[#F2F2F7] p-6">
          <div className="mb-4 flex items-center justify-between">
            <h3 className="text-base font-medium tracking-[-0.02em] text-[#1C1C1E]">{groupName}</h3>
            <span className="font-mono text-xs text-[#6E6E73]">
              {items.filter((i) => state.completedItems[i.id]).length}/{items.length} read
            </span>
          </div>
          <div className="grid gap-3 md:grid-cols-2">
            {items.map((r) => {
              const done = Boolean(state.completedItems[r.id]);
              const isBookmarked = state.bookmarks.includes(r.id);
              const href = r.url.startsWith('http') ? r.url : `https://${r.url}`;
              return (
                <div
                  key={r.id}
                  className={`flex items-start gap-3 rounded-2xl p-4 transition ${
                    done ? 'bg-[#009963]/10' : 'bg-white shadow-xs hover:shadow-md'
                  }`}
                >
                  <button onClick={() => onToggleCompleted(r.id)} className="mt-0.5 shrink-0">
                    {done ? (
                      <CheckCircle2 className="h-4 w-4 text-[#009963]" />
                    ) : (
                      <Circle className="h-4 w-4 text-[#8E8E93]" />
                    )}
                  </button>
                  <div className="min-w-0 flex-1">
                    <div className="flex items-start justify-between gap-2">
                      <a
                        href={href}
                        target="_blank"
                        rel="noreferrer"
                        className={`inline-flex items-start gap-1 text-xs font-medium hover:text-[#007AFF] hover:underline ${
                          done ? 'text-[#6E6E73] line-through' : 'text-[#1C1C1E]'
                        }`}
                      >
                        <span className="break-words">{r.title}</span>
                        <ExternalLink className="mt-0.5 h-3 w-3 shrink-0" />
                      </a>
                      <button
                        onClick={() => onToggleBookmark(r.id)}
                        className={isBookmarked ? 'text-[#007AFF]' : 'text-[#C7C7CC] hover:text-[#6E6E73]'}
                      >
                        <Bookmark className="h-3.5 w-3.5" />
                      </button>
                    </div>
                    <div className="mt-2 flex flex-wrap items-center gap-1.5 text-[10px]">
                      <span className="rounded-full bg-[#F2F2F7] px-2 py-0.5 uppercase tracking-wide text-[#48484A]">
                        {r.type}
                      </span>
                      {r.duration && <span className="font-mono text-[#6E6E73]">{r.duration}</span>}
                      <ProvenanceBadge tag={r.provenance} />
                    </div>
                    {r.notes && <p className="mt-1.5 text-[11px] text-[#6E6E73]">{r.notes}</p>}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      ))}
    </div>
  );
}
