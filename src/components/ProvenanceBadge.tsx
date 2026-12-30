import { Star } from 'lucide-react';
import type { ProvenanceTag } from '../types/prep';

export function ProvenanceBadge({ tag }: { tag: ProvenanceTag }) {
  if (tag === 'official') {
    return (
      <span className="inline-flex items-center rounded-full border border-[#009963]/25 bg-[#009963]/10 px-2 py-0.5 font-mono text-[10px] font-medium text-[#007a4f]">
        official
      </span>
    );
  }
  if (tag === 'snippet-indexed') {
    return (
      <span className="inline-flex items-center rounded-full border border-[#007AFF]/25 bg-[#007AFF]/10 px-2 py-0.5 font-mono text-[10px] font-medium text-[#0051B4]">
        snippet-indexed
      </span>
    );
  }
  if (tag === 'aggregator-cite') {
    return (
      <span className="inline-flex items-center rounded-full border border-[#5962D2]/25 bg-[#5962D2]/10 px-2 py-0.5 font-mono text-[10px] font-medium text-[#4048b8]">
        aggregator-cite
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
            i < value ? 'fill-[#007AFF] text-[#007AFF]' : 'text-[#D1D1D6]'
          }`}
        />
      ))}
    </span>
  );
}

export function SectionEyebrow({
  light,
  strong,
  dark = false,
}: {
  light: string;
  strong: string;
  dark?: boolean;
}) {
  return (
    <div className="inline-flex items-center gap-2.5 text-[15px] tracking-[-0.01em]">
      <span className="eyebrow-sqr" />
      <span className={dark ? 'text-white/70 font-normal' : 'text-[#48484A] font-normal'}>
        {light}
      </span>{' '}
      <span className={dark ? 'text-white font-semibold' : 'text-[#1C1C1E] font-semibold'}>
        {strong}
      </span>
    </div>
  );
}
