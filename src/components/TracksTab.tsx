import { useMemo, useState } from 'react';
import {
  Bookmark,
  BookOpen,
  CheckCircle2,
  ChevronDown,
  ChevronRight,
  Circle,
  Cloud,
  Code2,
  Database,
  ExternalLink,
  Flame,
  GitBranch,
  Layers,
  MessageSquareText,
  Network,
  Search,
  Sparkles,
  Target,
} from 'lucide-react';
import type {
  PlanSection,
  PrepDataset,
  ProgressState,
  QuestionItem,
  QuestionStatus,
  ResourceLink,
  TrackId,
} from '../types/prep';
import { ProvenanceBadge, SectionEyebrow, StarRating } from './ProvenanceBadge';

interface TrackDef {
  id: TrackId;
  title: string;
  shortLabel: string;
  tagline: string;
  icon: typeof Database;
  accentBg: string;
  accentText: string;
}

export const TRACK_DEFS: TrackDef[] = [
  {
    id: 'sql',
    title: 'SQL',
    shortLabel: 'SQL',
    tagline: '14 SQL patterns, platforms, caveats, window/session/cohort questions & drills.',
    icon: Database,
    accentBg: 'bg-[#007AFF]/10',
    accentText: 'text-[#007AFF]',
  },
  {
    id: 'python',
    title: 'Python & DSA',
    shortLabel: 'Python',
    tagline: 'Data-manipulation Python drills (no libraries), coding questions & DSA links.',
    icon: Code2,
    accentBg: 'bg-[#009963]/10',
    accentText: 'text-[#009963]',
  },
  {
    id: 'system-design',
    title: 'System Design',
    shortLabel: 'System Design',
    tagline: 'SD1–SD8 prompts, CDC/streaming designs, data modeling & architecture guides.',
    icon: Network,
    accentBg: 'bg-[#5962D2]/12',
    accentText: 'text-[#4048b8]',
  },
  {
    id: 'cloud',
    title: 'Cloud & Warehouses',
    shortLabel: 'Cloud',
    tagline: 'Snowflake, BigQuery, Redshift, Databricks, AWS/GCP/Azure certs, dbt & OLAP.',
    icon: Cloud,
    accentBg: 'bg-sky-500/10',
    accentText: 'text-sky-600',
  },
  {
    id: 'spark',
    title: 'Spark & Lakehouse',
    shortLabel: 'Spark',
    tagline: 'Catalyst, AQE, skew/spill labs (L3.1–L3.8), 7-step debug script & Delta/Iceberg.',
    icon: Flame,
    accentBg: 'bg-orange-500/10',
    accentText: 'text-orange-600',
  },
  {
    id: 'streaming',
    title: 'Streaming (Kafka / Flink)',
    shortLabel: 'Streaming',
    tagline: 'Kafka, Flink watermarks, CDC/Debezium, Airflow idempotency & L4.1–L4.7 labs.',
    icon: GitBranch,
    accentBg: 'bg-teal-500/10',
    accentText: 'text-teal-700',
  },
  {
    id: 'patterns',
    title: 'Pattern Questions',
    shortLabel: 'Patterns',
    tagline: 'Top 20 ranked clusters, 14 SQL + 6 Python patterns, debug scripts & all Q&A.',
    icon: Target,
    accentBg: 'bg-[#1C1C1E]',
    accentText: 'text-white',
  },
  {
    id: 'genai',
    title: 'GenAI / LLM / Agents',
    shortLabel: 'GenAI',
    tagline: '9 priority sub-topics, 6 courses, 4 labs (G1–G4) & all 74 GenAI questions.',
    icon: Sparkles,
    accentBg: 'bg-indigo-500/10',
    accentText: 'text-indigo-600',
  },
  {
    id: 'behavioral',
    title: 'Behavioral & Staff',
    shortLabel: 'Behavioral',
    tagline: '12 STAR story slots, Tier 5 rounds, mocks cadence & company-specific mapping.',
    icon: MessageSquareText,
    accentBg: 'bg-rose-500/10',
    accentText: 'text-rose-600',
  },
];

interface FlatDrill {
  id: string;
  weekLabel: string;
  dayLabel: string;
  text: string;
  questionRefs?: string[];
  links?: { label: string; url: string }[];
}

interface TrackBundle {
  sections: PlanSection[];
  questions: QuestionItem[];
  drills: FlatDrill[];
  resources: ResourceLink[];
  showTop20?: boolean;
}

const CLOUD_RE =
  /\b(snowflake|bigquery|redshift|databricks|aws|gcp|google cloud|azure|cloud|dbt|pinot|druid|clickhouse|iam|s3|gcs|athena|glue|emr|dataproc|fabric|synapse|iceberg|delta|warehouse|data quality|great expectations)\b/i;

function buildTrackBundle(dataset: PrepDataset, trackId: TrackId): TrackBundle {
  const allPlanSec = dataset.planSections;
  const byPlanId = (ids: string[]) => allPlanSec.filter((s) => ids.includes(s.id));
  const byGenAISecId = (ids: string[]) => dataset.genAI.sections.filter((s) => ids.includes(s.id));

  const allDrills: FlatDrill[] = dataset.weeks.flatMap((w) =>
    [...w.days, ...(w.weekend ?? [])].flatMap((d) =>
      d.drills.map((dr) => ({
        id: dr.id,
        weekLabel: `Week ${w.weekNumber}`,
        dayLabel: d.dayLabel,
        text: dr.text,
        questionRefs: dr.questionRefs,
        links: dr.links,
      }))
    )
  );

  const uniqRes = (list: ResourceLink[]) => {
    const seen = new Set<string>();
    return list.filter((r) => {
      if (seen.has(r.id)) return false;
      seen.add(r.id);
      return true;
    });
  };

  switch (trackId) {
    case 'sql': {
      const drills = allDrills.filter(
        (d) =>
          (d.id.startsWith('w1-') && !d.id.includes('-py') && d.id !== 'w1-tue-3' && d.id !== 'w1-sun-3') ||
          d.id === 'w2-d2-2' ||
          d.id === 'w2-d2-3' ||
          d.id === 'w2-d2-4' ||
          d.id === 'w2-d2-5' ||
          /^\s*Morning.*SQL/i.test(d.text)
      );
      const resources = uniqRes(
        dataset.resources.filter(
          (r) =>
            r.department === 'SQL & Querying' ||
            /sql|stratascratch|datalemur|pgexercises|mode\.com\/sql/i.test(`${r.title} ${r.url}`)
        )
      );
      return {
        sections: byPlanId(['sec-3-1', 'sec-3-2']),
        questions: dataset.questions.filter((q) => q.department === 'SQL'),
        drills,
        resources,
      };
    }

    case 'python': {
      const drills = allDrills.filter(
        (d) => d.id.includes('-py') || /python|coding/i.test(d.text)
      );
      const resources = uniqRes(
        dataset.resources.filter(
          (r) =>
            r.department === 'Python / DSA & Coding' ||
            /python|leetcode|neetcode|algodeck|dsa|coding interview/i.test(`${r.title} ${r.url}`)
        )
      );
      return {
        sections: byPlanId(['sec-3-4']),
        questions: dataset.questions.filter((q) => q.department === 'Python / DSA'),
        drills,
        resources,
      };
    }

    case 'system-design': {
      const drills = allDrills.filter(
        (d) =>
          d.id.startsWith('w2-d2-') ||
          d.id.startsWith('w4-d4-') ||
          d.id.startsWith('w6-sd') ||
          d.id === 'w1-thu-3'
      );
      const resources = uniqRes(
        dataset.resources.filter(
          (r) =>
            r.department === 'System & Data Design' ||
            r.department === 'Data Modeling & Warehouses'
        )
      );
      return {
        sections: byPlanId(['sec-8-1', 'sec-4-1', 'sec-8-5']),
        questions: dataset.questions.filter(
          (q) =>
            q.department === 'System & Data Design' ||
            q.department === 'Data Modeling & Warehouse'
        ),
        drills,
        resources,
      };
    }

    case 'cloud': {
      const drills = allDrills.filter((d) =>
        ['w2-d2-6', 'w2-d2-7', 'w4-l4-7', 'w4-sun-1', 'w6-sd5', 'w6-sd6'].includes(d.id)
      );
      const resources = uniqRes(
        dataset.resources.filter((r) =>
          CLOUD_RE.test(`${r.title} ${r.url} ${r.department} ${r.notes ?? ''}`)
        )
      );
      return {
        sections: byPlanId(['sec-4-1', 'sec-7-1']),
        questions: dataset.questions.filter(
          (q) =>
            q.department === 'Data Modeling & Warehouse' ||
            q.department === 'Real-Time OLAP' ||
            q.department === 'dbt & Data Quality'
        ),
        drills,
        resources,
      };
    }

    case 'spark': {
      const drills = allDrills.filter((d) => d.id.startsWith('w3-'));
      const resources = uniqRes(
        dataset.resources.filter(
          (r) =>
            r.department === 'Spark & Lakehouse' ||
            /spark|delta|iceberg|hudi|parquet|databricks/i.test(`${r.title} ${r.url}`)
        )
      );
      return {
        sections: byPlanId(['sec-5-1']),
        questions: dataset.questions.filter((q) => q.department === 'Spark & Lakehouse'),
        drills,
        resources,
      };
    }

    case 'streaming': {
      const drills = allDrills.filter((d) => d.id.startsWith('w4-'));
      const resources = uniqRes(
        dataset.resources.filter(
          (r) =>
            r.department === 'Streaming (Kafka / Flink)' ||
            /kafka|flink|debezium|airflow|confluent|streaming/i.test(`${r.title} ${r.url}`)
        )
      );
      return {
        sections: byPlanId(['sec-6-1']),
        questions: dataset.questions.filter((q) => q.department === 'Streaming (Kafka / Flink)'),
        drills,
        resources,
      };
    }

    case 'patterns': {
      const resources = uniqRes(
        dataset.resources.filter(
          (r) =>
            r.department === 'Question Banks & Handbooks' ||
            r.department === 'Anki & Flashcards' ||
            r.department === 'India-Specific Prep'
        )
      );
      return {
        sections: [
          ...byPlanId(['sec-3-1', 'sec-3-4', 'sec-5-1']),
          ...byGenAISecId(['genai-7-answers']),
        ],
        questions: dataset.questions,
        drills: allDrills.filter((d) => d.id === 'w3-diag' || d.id === 'w5-sun-3'),
        resources,
        showTop20: true,
      };
    }

    case 'genai': {
      const drills = allDrills.filter((d) => d.id.startsWith('w5-'));
      const resources = uniqRes(
        dataset.resources.filter((r) => r.department === 'GenAI / LLM / Agents')
      );
      return {
        sections: byGenAISecId(['genai-intro-methodology', 'genai-7-answers', 'genai-ref-docs']),
        questions: dataset.genAI.questions,
        drills,
        resources,
      };
    }

    case 'behavioral': {
      const drills = allDrills.filter(
        (d) =>
          d.id.startsWith('w6-st-') ||
          d.id.startsWith('w6-mock-') ||
          d.id === 'w6-rehearse' ||
          d.id === 'w6-company-map' ||
          d.id === 'w6-sat-loop'
      );
      const resources = uniqRes(
        dataset.resources.filter((r) => r.department === 'Behavioral & Staff Scope')
      );
      return {
        sections: byPlanId(['sec-8-2', 'sec-8-3', 'sec-8-5']),
        questions: [
          ...dataset.questions.filter((q) => q.department === 'Behavioral / Staff Scope'),
          ...dataset.genAI.questions.filter((q) => q.department === 'Behavioral / Staff-Scope GenAI'),
        ],
        drills,
        resources,
      };
    }
  }
}

type SubView = 'all' | 'learn' | 'questions' | 'drills' | 'resources';

const STATUS_STYLE: Record<QuestionStatus, string> = {
  'not-started': 'border-[#E5E5EB] bg-[#F2F2F7] text-[#48484A]',
  practicing: 'border-[#007AFF]/35 bg-[#007AFF]/10 text-[#0051B4]',
  review: 'border-rose-300 bg-rose-50 text-rose-700',
  mastered: 'border-[#009963]/35 bg-[#009963]/10 text-[#007a4f]',
};

interface TracksTabProps {
  dataset: PrepDataset;
  state: ProgressState;
  selectedTrack: TrackId;
  onSelectTrack: (track: TrackId) => void;
  onToggleCompleted: (id: string) => void;
  onSetQuestionStatus: (id: string, status: QuestionStatus) => void;
  onSetNote: (id: string, note: string) => void;
  onToggleBookmark: (id: string) => void;
}

export function TracksTab({
  dataset,
  state,
  selectedTrack,
  onSelectTrack,
  onToggleCompleted,
  onSetQuestionStatus,
  onSetNote,
  onToggleBookmark,
}: TracksTabProps) {
  const [subView, setSubView] = useState<SubView>('all');
  const [search, setSearch] = useState('');
  const [expandedQ, setExpandedQ] = useState<Record<string, boolean>>({});

  const allBundles = useMemo(() => {
    const map = {} as Record<TrackId, TrackBundle>;
    for (const def of TRACK_DEFS) {
      map[def.id] = buildTrackBundle(dataset, def.id);
    }
    return map;
  }, [dataset]);

  const activeDef = TRACK_DEFS.find((d) => d.id === selectedTrack) ?? TRACK_DEFS[0];
  const bundle = allBundles[selectedTrack];

  const term = search.trim().toLowerCase();
  const filteredQuestions = useMemo(() => {
    if (!term) return bundle.questions;
    return bundle.questions.filter((q) =>
      `${q.qNum} ${q.department} ${q.prompt} ${q.details ?? ''} ${(q.keyPoints ?? []).join(' ')} ${(q.companies ?? []).join(' ')}`
        .toLowerCase()
        .includes(term)
    );
  }, [bundle.questions, term]);

  const filteredDrills = useMemo(() => {
    if (!term) return bundle.drills;
    return bundle.drills.filter((d) =>
      `${d.weekLabel} ${d.dayLabel} ${d.text}`.toLowerCase().includes(term)
    );
  }, [bundle.drills, term]);

  const filteredResources = useMemo(() => {
    if (!term) return bundle.resources;
    return bundle.resources.filter((r) =>
      `${r.title} ${r.url} ${r.department} ${r.notes ?? ''}`.toLowerCase().includes(term)
    );
  }, [bundle.resources, term]);

  const doneDrills = bundle.drills.filter((d) => state.completedItems[d.id]).length;
  const masteredQ = bundle.questions.filter((q) => state.questionStatus[q.id] === 'mastered').length;
  const doneRes = bundle.resources.filter((r) => state.completedItems[r.id]).length;
  const totalTrackItems = bundle.drills.length + bundle.questions.length + bundle.resources.length;
  const doneTrackItems = doneDrills + masteredQ + doneRes;
  const pct = totalTrackItems ? Math.round((doneTrackItems / totalTrackItems) * 100) : 0;

  const ActiveIcon = activeDef.icon;

  return (
    <div className="space-y-8">
      {/* Track Picker Grid */}
      <div className="rounded-3xl bg-[#F2F2F7] p-6">
        <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
          <SectionEyebrow light="Pick a" strong="Subject Track" />
          <span className="text-xs text-[#6E6E73]">
            One clean place per language & topic — patterns, questions, drills & resources together.
          </span>
        </div>

        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {TRACK_DEFS.map((t) => {
            const Icon = t.icon;
            const b = allBundles[t.id];
            const isSelected = t.id === selectedTrack;
            const qDone = b.questions.filter((q) => state.questionStatus[q.id] === 'mastered').length;
            const rDone = b.resources.filter((r) => state.completedItems[r.id]).length;
            return (
              <button
                key={t.id}
                onClick={() => {
                  onSelectTrack(t.id);
                  setSearch('');
                  setSubView('all');
                }}
                className={`flex items-start gap-3.5 rounded-2xl p-4 text-left transition ${
                  isSelected
                    ? 'bg-[#1C1C1E] text-white shadow-md'
                    : 'bg-white text-[#1C1C1E] shadow-xs hover:bg-[#FBFAFC] hover:shadow-md'
                }`}
              >
                <span
                  className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl ${
                    isSelected ? 'bg-[#007AFF] text-white' : `${t.accentBg} ${t.accentText}`
                  }`}
                >
                  <Icon className="h-5 w-5" />
                </span>
                <div className="min-w-0 flex-1">
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-sm font-semibold tracking-[-0.01em]">{t.title}</span>
                    <span
                      className={`font-mono text-[10px] ${
                        isSelected ? 'text-white/60' : 'text-[#8E8E93]'
                      }`}
                    >
                      {b.questions.length}Q · {b.resources.length}R
                    </span>
                  </div>
                  <p
                    className={`mt-1 line-clamp-2 text-[11px] leading-snug ${
                      isSelected ? 'text-white/70' : 'text-[#6E6E73]'
                    }`}
                  >
                    {t.tagline}
                  </p>
                  <div
                    className={`mt-2 font-mono text-[10px] ${
                      isSelected ? 'text-emerald-300' : 'text-[#009963]'
                    }`}
                  >
                    {qDone}/{b.questions.length} Q mastered · {rDone}/{b.resources.length} read
                  </div>
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* Active Track Workspace Banner */}
      <div className="rounded-3xl bg-[#1C1C1E] p-6 text-white sm:p-8">
        <div className="flex flex-wrap items-start justify-between gap-5">
          <div className="flex items-start gap-4">
            <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-[#007AFF] text-white">
              <ActiveIcon className="h-6 w-6" />
            </span>
            <div>
              <div className="font-mono text-[11px] uppercase tracking-wider text-white/60">
                Active Study Track
              </div>
              <h2 className="mt-0.5 text-2xl font-medium tracking-[-0.03em] text-white sm:text-3xl">
                {activeDef.title}
              </h2>
              <p className="mt-1 max-w-2xl text-sm text-white/70">{activeDef.tagline}</p>
            </div>
          </div>

          <div className="min-w-[200px] rounded-2xl bg-white/10 p-4">
            <div className="flex items-baseline justify-between">
              <span className="text-xs text-white/70">Track Progress</span>
              <span className="font-mono text-lg font-semibold text-white">{pct}%</span>
            </div>
            <div className="mt-2 h-2 w-full overflow-hidden rounded-full bg-white/15">
              <div
                className="h-full rounded-full bg-[#007AFF] transition-all duration-300"
                style={{ width: `${pct}%` }}
              />
            </div>
            <div className="mt-2 flex justify-between font-mono text-[10px] text-white/65">
              <span>{masteredQ}/{bundle.questions.length} Q</span>
              <span>{doneDrills}/{bundle.drills.length} drills</span>
              <span>{doneRes}/{bundle.resources.length} res</span>
            </div>
          </div>
        </div>

        {/* Sub-view filter pills + live search */}
        <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-white/10 pt-5">
          <div className="flex flex-wrap gap-1.5">
            {(
              [
                ['all', `Everything`],
                ['learn', `Patterns & Concepts (${bundle.sections.length})`],
                ['questions', `Questions (${bundle.questions.length})`],
                ['drills', `Drills & Labs (${bundle.drills.length})`],
                ['resources', `Resources (${bundle.resources.length})`],
              ] as [SubView, string][]
            ).map(([id, label]) => (
              <button
                key={id}
                onClick={() => setSubView(id)}
                className={`rounded-full px-3.5 py-1.5 text-xs font-medium transition ${
                  subView === id
                    ? 'bg-white text-[#1C1C1E]'
                    : 'bg-white/10 text-white/80 hover:bg-white/20'
                }`}
              >
                {label}
              </button>
            ))}
          </div>

          <div className="relative w-full sm:w-64">
            <Search className="pointer-events-none absolute left-3.5 top-2.5 h-3.5 w-3.5 text-white/40" />
            <input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder={`Filter ${activeDef.shortLabel}...`}
              className="w-full rounded-full bg-white/10 py-2 pl-9 pr-4 text-xs text-white placeholder-white/40 focus:bg-white/15 focus:outline-none"
            />
          </div>
        </div>
      </div>

      {/* 1. Patterns & Concepts to Learn */}
      {(subView === 'all' || subView === 'learn') &&
        (bundle.sections.length > 0 || bundle.showTop20) && (
          <section className="space-y-4">
            <SectionEyebrow light="What to Learn" strong="— Patterns & Concepts" />

            {bundle.showTop20 && (
              <div className="rounded-3xl bg-[#F2F2F7] p-6">
                <h3 className="mb-3 text-base font-medium text-[#1C1C1E]">
                  Top 20 Most-Asked Interview Pattern Clusters
                </h3>
                <div className="overflow-x-auto rounded-2xl bg-white p-3 shadow-xs">
                  <table className="w-full border-collapse text-left text-xs">
                    <thead>
                      <tr className="border-b border-[#E5E5EB] text-[#6E6E73]">
                        <th className="px-3 py-2 font-medium">#</th>
                        <th className="px-3 py-2 font-medium">Pattern Cluster</th>
                        <th className="px-3 py-2 font-medium">Frequency</th>
                        <th className="px-3 py-2 font-medium">Impact</th>
                        <th className="px-3 py-2 text-right font-medium">Score</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-[#E5E5EB]/70">
                      {dataset.priorityRankings.map((r) => (
                        <tr key={r.rank} className="hover:bg-[#F2F2F7]/60">
                          <td className="px-3 py-2 font-mono text-[#8E8E93]">{r.rank}</td>
                          <td className="px-3 py-2 font-medium text-[#1C1C1E]">
                            {r.qRef && (
                              <span className="mr-1.5 rounded bg-[#007AFF]/10 px-1.5 py-0.5 font-mono text-[10px] text-[#0051B4]">
                                {r.qRef}
                              </span>
                            )}
                            {r.topic}
                          </td>
                          <td className="px-3 py-2">
                            <StarRating value={r.freqStars} />
                          </td>
                          <td className="px-3 py-2">
                            <StarRating value={r.impactStars} />
                          </td>
                          <td className="px-3 py-2 text-right font-mono font-semibold text-[#1C1C1E]">
                            {r.score}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            )}

            <div className="grid gap-4 lg:grid-cols-2">
              {bundle.sections.map((sec) => (
                <div
                  key={sec.id}
                  className={`rounded-3xl border border-[#E5E5EB] bg-white p-6 ${
                    (sec.tables?.length ?? 0) > 0 && (sec.tables?.[0].columns.length ?? 0) >= 4
                      ? 'lg:col-span-2'
                      : ''
                  }`}
                >
                  <div className="mb-2 flex items-center gap-2">
                    {sec.number && (
                      <span className="rounded-full bg-[#007AFF]/10 px-2.5 py-0.5 font-mono text-xs font-medium text-[#0051B4]">
                        §{sec.number}
                      </span>
                    )}
                    <h3 className="text-base font-medium text-[#1C1C1E]">{sec.title}</h3>
                  </div>
                  {sec.summary && (
                    <p className="mb-3 text-xs leading-relaxed text-[#48484A]">{sec.summary}</p>
                  )}
                  {sec.callout && (
                    <div className="mb-3 rounded-2xl bg-[#F2F2F7] px-4 py-3 text-xs text-[#1C1C1E]">
                      {sec.callout}
                    </div>
                  )}
                  {sec.bullets && sec.bullets.length > 0 && (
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
                                <td key={ci} className="px-3 py-2 text-[#1C1C1E]">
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
          </section>
        )}

      {/* 2. Interview Questions */}
      {(subView === 'all' || subView === 'questions') && filteredQuestions.length > 0 && (
        <section className="space-y-4">
          <div className="flex items-center justify-between">
            <SectionEyebrow light={activeDef.shortLabel} strong="Interview Questions" />
            <span className="font-mono text-xs text-[#6E6E73]">
              {masteredQ}/{bundle.questions.length} mastered
            </span>
          </div>

          <div className="space-y-3">
            {filteredQuestions.map((q) => {
              const st = state.questionStatus[q.id] ?? 'not-started';
              const isOpen = expandedQ[q.id] ?? false;
              const isBookmarked = state.bookmarks.includes(q.id);
              return (
                <div
                  key={q.id}
                  className="rounded-2xl border border-[#E5E5EB] bg-white p-4 transition hover:border-[#D1D1D6] hover:shadow-md"
                >
                  <div className="flex flex-wrap items-start justify-between gap-3">
                    <button
                      onClick={() => setExpandedQ((p) => ({ ...p, [q.id]: !p[q.id] }))}
                      className="flex flex-1 items-start gap-2.5 text-left"
                    >
                      {isOpen ? (
                        <ChevronDown className="mt-1 h-4 w-4 shrink-0 text-[#8E8E93]" />
                      ) : (
                        <ChevronRight className="mt-1 h-4 w-4 shrink-0 text-[#8E8E93]" />
                      )}
                      <div>
                        <div className="mb-1 flex flex-wrap items-center gap-1.5">
                          <span className="rounded-full bg-[#1C1C1E] px-2 py-0.5 font-mono text-[10px] font-medium text-white">
                            {q.qNum}
                          </span>
                          <span className="rounded-full bg-[#F2F2F7] px-2.5 py-0.5 text-[11px] text-[#48484A]">
                            {q.department}
                          </span>
                          {q.score !== undefined && (
                            <span className="rounded-full bg-[#007AFF]/10 px-2 py-0.5 font-mono text-[10px] text-[#0051B4]">
                              Score {q.score}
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
                        className={`rounded-full border p-1.5 ${
                          isBookmarked
                            ? 'border-[#007AFF]/40 bg-[#007AFF]/10 text-[#007AFF]'
                            : 'border-[#E5E5EB] bg-[#F2F2F7] text-[#8E8E93]'
                        }`}
                      >
                        <Bookmark className="h-3.5 w-3.5" />
                      </button>
                      <select
                        value={st}
                        onChange={(e) => onSetQuestionStatus(q.id, e.target.value as QuestionStatus)}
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
                        <p className="whitespace-pre-line leading-relaxed text-[#48484A]">
                          {q.details}
                        </p>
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
                        placeholder={`Your ${activeDef.shortLabel} solution, edge cases, or mistakes to remember...`}
                        rows={2}
                        className="w-full rounded-xl border border-[#E5E5EB] bg-[#F2F2F7] px-3 py-2 text-xs text-[#1C1C1E] placeholder-[#8E8E93] focus:border-[#007AFF] focus:bg-white focus:outline-none"
                      />
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </section>
      )}

      {/* 3. Practice Drills & Labs */}
      {(subView === 'all' || subView === 'drills') && filteredDrills.length > 0 && (
        <section className="space-y-4">
          <div className="flex items-center justify-between">
            <SectionEyebrow light="Hands-On" strong="Drills & Labs" />
            <span className="font-mono text-xs text-[#6E6E73]">
              {doneDrills}/{bundle.drills.length} completed
            </span>
          </div>
          <div className="rounded-3xl bg-[#F2F2F7] p-5 space-y-2.5">
            {filteredDrills.map((dr) => {
              const checked = Boolean(state.completedItems[dr.id]);
              return (
                <div
                  key={dr.id}
                  className={`flex items-start gap-3 rounded-2xl px-4 py-3 transition ${
                    checked ? 'bg-[#009963]/10' : 'bg-white shadow-xs hover:bg-[#FBFAFC]'
                  }`}
                >
                  <button onClick={() => onToggleCompleted(dr.id)} className="mt-0.5 shrink-0">
                    {checked ? (
                      <CheckCircle2 className="h-4 w-4 text-[#009963]" />
                    ) : (
                      <Circle className="h-4 w-4 text-[#8E8E93] hover:text-[#007AFF]" />
                    )}
                  </button>
                  <div className="flex-1 text-xs leading-relaxed">
                    <span className="mr-2 rounded-full bg-[#F2F2F7] px-2 py-0.5 font-mono text-[10px] font-medium text-[#0051B4]">
                      {dr.weekLabel} · {dr.dayLabel}
                    </span>
                    <span className={checked ? 'text-[#6E6E73] line-through' : 'text-[#1C1C1E]'}>
                      {dr.text}
                    </span>
                  </div>
                </div>
              );
            })}
          </div>
        </section>
      )}

      {/* 4. Respective Resources to Learn */}
      {(subView === 'all' || subView === 'resources') && filteredResources.length > 0 && (
        <section className="space-y-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <BookOpen className="h-4 w-4 text-[#007AFF]" />
              <SectionEyebrow light="Learn" strong={`${activeDef.shortLabel} Resources`} />
            </div>
            <span className="font-mono text-xs text-[#6E6E73]">
              {doneRes}/{bundle.resources.length} read
            </span>
          </div>

          <div className="rounded-3xl bg-[#F2F2F7] p-5">
            <div className="grid gap-3 md:grid-cols-2">
              {filteredResources.map((r) => {
                const done = Boolean(state.completedItems[r.id]);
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
                      <div className="mt-1.5 flex flex-wrap items-center gap-1.5 text-[10px]">
                        <span className="rounded-full bg-[#F2F2F7] px-2 py-0.5 uppercase text-[#48484A]">
                          {r.type}
                        </span>
                        {r.duration && <span className="font-mono text-[#6E6E73]">{r.duration}</span>}
                        <ProvenanceBadge tag={r.provenance} />
                      </div>
                      {r.notes && <p className="mt-1 text-[11px] text-[#6E6E73]">{r.notes}</p>}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </section>
      )}
    </div>
  );
}

// Re-export icon type helper for Overview quick links
export const TrackIconFallback = Layers;
