import { Star } from 'lucide-react';
import type { ProvenanceTag } from '../types/prep';

export function ProvenanceBadge({ tag }: { tag: ProvenanceTag }) {
  if (tag === 'official') {
    return (
      <span className="inline-flex items-center rounded-md border border-amber-400/35 bg-amber-400/10 px-1.5 py-0.5 font-mono text-[11px] font-medium text-amber-300">
        [official]
      </span>
    );
  }
  if (tag === 'snippet-indexed') {
    return (
      <span className="inline-flex items-center rounded-md border border-teal-400/35 bg-teal-400/10 px-1.5 py-0.5 font-mono text-[11px] font-medium text-teal-300">
        [snippet-indexed]
      </span>
    );
  }
  if (tag === 'aggregator-cite') {
    return (
      <span className="inline-flex items-center rounded-md border border-indigo-400/35 bg-indigo-400/10 px-1.5 py-0.5 font-mono text-[11px] font-medium text-indigo-300">
        [aggregator-cite]
      </span>
    );
  }
  return null;
}

export function StarRating({ value, max = 5 }: { value: number; max?: number }) {
  return (
    <span className="inline-flex items-center gap-0.5" title={`${value}/${max}`}>
      {Array.from({ length: max }).map((_, i) => (
        <Star
          key={i}
          className={`h-3.5 w-3.5 ${
            i < value ? 'fill-amber-400 text-amber-400' : 'text-slate-700'
          }`}
        />
      ))}
    </span>
  );
}
