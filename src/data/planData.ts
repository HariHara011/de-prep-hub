import type {
  PlanSection,
  PrepDataset,
  PrepWeek,
} from '../types/prep';

export const prepMeta: Omit<PrepDataset['meta'], 'genAIQuestionCount'> = {
  title: 'Staff Data Engineer — Interview Prep Pack',
  subtitle:
    'A day-by-day 6-week preparation programme, a ranked and grouped question bank for Big Tech India and fintech / data-heavy SaaS, and a dedicated GenAI / LLM / Agents question bank covering the new AI round in senior DE loops.',
  sourceCount: 47,
  totalHoursLabel: '~123 hours over 6 weeks',
  planDate: '2026-09-14',
  targetCompanies: [
    'Google',
    'Amazon',
    'Microsoft',
    'Meta',
    'Apple',
    'Uber',
    'LinkedIn',
    'Salesforce',
    'Adobe',
    'Walmart Global Tech',
    'Oracle',
    'Visa',
    'PayPal',
    'Mastercard',
    'Stripe',
    'Databricks',
    'Snowflake',
    'Confluent',
    'ThoughtSpot',
    'Atlassian',
  ],
  targetLocations: ['Bengaluru', 'Hyderabad', 'Pune', 'Gurgaon'],
  targetLevels: [
    'Staff / Senior-Staff DE',
    'Google L6',
    'Meta E6',
    'Amazon L6/L7',
    'Microsoft 65/66',
    'Uber L5a/L5b',
  ],
};

export const provenanceLegend: PrepDataset['provenanceLegend'] = [
  {
    tag: 'official',
    meaning: 'Vendor/first-party documentation page.',
  },
  {
    tag: 'snippet-indexed',
    meaning: 'Verbatim text pulled from search-engine snippets of the real page.',
  },
  {
    tag: 'aggregator-cite',
    meaning:
      'A prep site claims the attribution, not independently confirmed (company label unconfirmed; question is still real and worth drilling).',
  },
  {
    tag: 'untagged',
    meaning:
      'No provenance tag present on the original row, or community/general reference where exact tag was omitted.',
  },
];

export const timeBudget: PrepDataset['timeBudget'] = {
  totalCommitment: {
    heading: '1.1 Total commitment',
    description:
      'A compressed variant (working professional, 12 h/week) is in §9.',
    columns: ['Track', 'Hours/week', '6-week total'],
    rows: [
      ['Weekday core (Mon–Fri, 2.5 h/day)', '12.5', '75'],
      ['Weekend deep blocks (Sat + Sun, 4 h/day)', '8', '48'],
      ['Total', '20.5', '~123 hours'],
    ],
  },
  weekdaySlots: [
    {
      slot: '0:00–0:15',
      minutes: 15,
      activity:
        "Anki / flashcard review — spaced repetition of yesterday's + resurfaced cards",
    },
    {
      slot: '0:15–1:00',
      minutes: 45,
      activity: 'SQL or coding, no IDE autocomplete — timed, 2 problems',
    },
    {
      slot: '1:00–1:50',
      minutes: 50,
      activity:
        "Topic deep-dive — that week's theme (docs, book chapter, or lab)",
    },
    {
      slot: '1:50–2:20',
      minutes: 30,
      activity:
        'Design or GenAI drill — verbalize out loud, whiteboard/draw.io',
    },
    {
      slot: '2:20–2:30',
      minutes: 10,
      activity:
        "Log it — update weekly-log.md, add 3 new Anki cards from today's mistakes",
    },
  ],
  weekendSlots: [
    {
      slot: '0:00–1:30',
      minutes: 90,
      activity:
        'Weekend deep block 1 — timed mixed problem set, lab build, or full simulated loop (§3.3, §7.5, §8.4)',
    },
    {
      slot: '1:30–3:00',
      minutes: 90,
      activity:
        'Weekend deep block 2 — AdvancedSQLPuzzles, NL2SQL study, Python-for-data utilities, or recording review',
    },
    {
      slot: '3:00–4:00',
      minutes: 60,
      activity:
        'Weekend deep block 3 — cheatsheet/artifacts, Anki deck build from weekly errors, checkpoint, or light review',
    },
  ],
  topicSplit: [
    {
      topic: 'SQL',
      share: '25%',
      percent: 25,
      why: 'Highest-frequency round; screen-killer if weak',
      department: 'SQL',
    },
    {
      topic: 'System / data design',
      share: '22%',
      percent: 22,
      why: 'The Staff differentiator',
      department: 'System Design',
    },
    {
      topic: 'Spark + distributed processing',
      share: '15%',
      percent: 15,
      why: 'Deepest technical round at data-platform companies',
      department: 'Spark',
    },
    {
      topic: 'GenAI / LLM / Agents',
      share: '12%',
      percent: 12,
      why: 'New round in 2025–26 senior DE loops; see §7',
      department: 'GenAI',
    },
    {
      topic: 'Streaming (Kafka/Flink)',
      share: '10%',
      percent: 10,
      why: 'Required at Uber/LinkedIn/Confluent/Atlassian',
      department: 'Streaming',
    },
    {
      topic: 'Python / DSA',
      share: '8%',
      percent: 8,
      why: 'Data-manipulation flavored, not pure LeetCode',
      department: 'Python/DSA',
    },
    {
      topic: 'Data modeling',
      share: '5%',
      percent: 5,
      why: 'Concentrated in Week 2',
      department: 'Data Modeling',
    },
    {
      topic: 'Behavioral / Staff scope',
      share: '3% baseline + Week 6 surge',
      percent: 3,
      why: 'Rehearsed daily in small doses, then surged',
      department: 'Behavioral',
    },
  ],
  noIdeRule:
    'The "no IDE" rule matters: CoderPad, CodeSignal, and Karat give you a bare editor. If you only ever practice with autocomplete you will freeze.',
};

export const planSections: PlanSection[] = [
  {
    id: 'sec-0',
    number: '0',
    title: 'How to read this plan',
    summary:
      'Staff Data Engineer — In-Depth 6-Week Interview Preparation Plan (Big Tech India + Fintech/Data-SaaS · with a full GenAI / LLM / Agents module). Date: 2026-09-14. Companion file: /tmp/staff-de-interview-question-bank.md — the ranked, grouped question bank this plan drills against. Pack badges: 2024–2026 sources · ~123 hours over 6 weeks · 74 GenAI / LLM / agent questions · Provenance-tagged — no fabricated links.',
    callout:
      'Provenance tags on every link (WebFetch was blocked on Glassdoor/LeetCode/Medium/Blind/Reddit in this environment, so provenance is labeled honestly): [snippet-indexed] = verbatim text pulled from search-engine snippets of the real page · [aggregator-cite] = a prep site claims the attribution, not independently confirmed · [official] = vendor/first-party documentation page.',
    tables: [
      {
        heading: 'Legend of plan elements',
        columns: ['Element', 'Meaning'],
        rows: [
          [
            'Drill',
            'A specific, countable practice task ("solve 4 window-function problems on StrataScratch")',
          ],
          [
            'Artifact',
            'Something you must produce and keep (a design doc, an Anki deck, a notebook) — these are what turn reading into recall',
          ],
          [
            'Checkpoint',
            'A timed, self-scored exercise at the end of the week. Score < 3/5 → that topic rolls into the Week-6 patch list',
          ],
          ['Q#', 'Cross-reference into the question bank file'],
        ],
      },
    ],
    sourceScreenshots: ['[001]', '[002]'],
  },
  {
    id: 'sec-1',
    number: '1',
    title: 'Time budget and the split that actually matters at Staff level',
    summary:
      'A compressed variant (working professional, 12 h/week) is in §9.',
    bullets: [
      '1.2 The senior-level weighting shift: At L5+/Staff, the evaluation weight moves off coding and onto design and scope. Reported weighting at senior DE level: system design ~40% of evaluation weight vs ~20% at mid-level; coding drops to ~40% — datadriven.io/mock-interview/senior-data-engineer [snippet-indexed].',
      'Topic frequency across loops (InterviewQuery, from 17,368 submissions): SQL 85%, Python coding 70%, System Design 65%, Data Modeling 55% — interviewquery.com [snippet-indexed].',
    ],
    callout:
      'The "no IDE" rule matters: CoderPad, CodeSignal, and Karat give you a bare editor. If you only ever practice with autocomplete you will freeze.',
    tables: [
      {
        heading: '1.1 Total commitment',
        columns: ['Track', 'Hours/week', '6-week total'],
        rows: [
          ['Weekday core (Mon–Fri, 2.5 h/day)', '12.5', '75'],
          ['Weekend deep blocks (Sat + Sun, 4 h/day)', '8', '48'],
          ['Total', '20.5', '~123 hours'],
        ],
      },
      {
        heading: '1.3 Daily allocation (2.5 h weekday block)',
        columns: ['Slot', 'Minutes', 'Activity'],
        rows: [
          [
            '0:00–0:15',
            '15',
            "Anki / flashcard review — spaced repetition of yesterday's + resurfaced cards",
          ],
          [
            '0:15–1:00',
            '45',
            'SQL or coding, no IDE autocomplete — timed, 2 problems',
          ],
          [
            '1:00–1:50',
            '50',
            "Topic deep-dive — that week's theme (docs, book chapter, or lab)",
          ],
          [
            '1:50–2:20',
            '30',
            'Design or GenAI drill — verbalize out loud, whiteboard/draw.io',
          ],
          [
            '2:20–2:30',
            '10',
            "Log it — update weekly-log.md, add 3 new Anki cards from today's mistakes",
          ],
        ],
      },
      {
        heading: '1.4 Overall percentage split across the 6 weeks',
        columns: ['Topic', 'Share', 'Why'],
        rows: [
          ['SQL', '25%', 'Highest-frequency round; screen-killer if weak'],
          ['System / data design', '22%', 'The Staff differentiator'],
          [
            'Spark + distributed processing',
            '15%',
            'Deepest technical round at data-platform companies',
          ],
          [
            'Streaming (Kafka/Flink)',
            '10%',
            'Required at Uber/LinkedIn/Confluent/Atlassian',
          ],
          [
            'GenAI / LLM / Agents',
            '12%',
            'New round in 2025–26 senior DE loops; see §7',
          ],
          [
            'Python / DSA',
            '8%',
            'Data-manipulation flavored, not pure LeetCode',
          ],
          ['Data modeling', '5%', 'Concentrated in Week 2'],
          [
            'Behavioral / Staff scope',
            '3% baseline + Week 6 surge',
            'Rehearsed daily in small doses, then surged',
          ],
        ],
      },
    ],
    links: [
      {
        label: 'datadriven.io/mock-interview/senior-data-engineer',
        url: 'https://datadriven.io/mock-interview/senior-data-engineer',
        provenance: 'snippet-indexed',
      },
      {
        label: 'interviewquery.com',
        url: 'https://interviewquery.com',
        provenance: 'snippet-indexed',
      },
    ],
    sourceScreenshots: ['[002]', '[003]', '[004]', '[005]'],
  },
  {
    id: 'sec-2-1',
    number: '2.1',
    title: 'Set up your scaffolding — The repo (Day 0, 2 hours, before Week 1)',
    summary:
      'Create this exact repository structure before starting Week 1.',
    bullets: [
      'de-interview-prep/README.md — your 6-week tracker, checked off daily',
      "de-interview-prep/weekly-log.md — 5 lines a day: what I did, what I got wrong, what I'll redo",
      'de-interview-prep/sql/ — one .sql file per pattern, with your own commented solution',
      'de-interview-prep/coding/ — python; one file per pattern',
      'de-interview-prep/spark/ — notebooks + Spark UI screenshots of skew/spill you caused deliberately',
      'de-interview-prep/streaming/ — kafka/flink configs + failure-mode notes',
      'de-interview-prep/system-design/ — one .md per design, using the Google design-doc template',
      'de-interview-prep/genai/ — RAG lab, eval harness, agent lab',
      'de-interview-prep/behavioral/ — STAR story bank (8-12 stories)',
      'de-interview-prep/anki/ — exported .apkg decks per domain',
    ],
    sourceScreenshots: ['[005]', '[006]'],
  },
  {
    id: 'sec-2-2',
    number: '2.2',
    title: 'Mock-interview log (Google Sheet or CSV)',
    summary:
      'Header-only template table to track every mock interview across Weeks 1–6.',
    tables: [
      {
        heading: 'Mock-interview log columns',
        columns: [
          'Date',
          'Platform',
          'Type',
          'Company/Difficulty',
          'Performance 1–5',
          'Mistakes',
          'Follow-up topics',
        ],
        rows: [
          ['', '', '', '', '', '', ''],
        ],
      },
    ],
    sourceScreenshots: ['[006]'],
  },
  {
    id: 'sec-2-3',
    number: '2.3',
    title: 'Anki decks — install these Day 0',
    callout:
      'There is no public repo that is exclusively a "data engineer interview Anki deck." You will build most of your DE deck yourself — 3 cards/day × 42 days = ~126 cards, which is exactly the right size. Every card must come from a mistake you actually made.',
    tables: [
      {
        heading: 'Starter Anki decks',
        columns: ['Deck', 'URL', 'Content'],
        rows: [
          [
            'teivah/algodeck',
            'github.com/teivah/algodeck',
            '200+ algo/DS cards, .apkg download [snippet-indexed]',
          ],
          [
            'prius/leetcode-anki',
            'github.com/prius/leetcode-anki',
            'Generator script — builds a deck from the LeetCode API [snippet-indexed]',
          ],
          [
            'Coding Interview DSA (AnkiWeb)',
            'ankiweb.net/shared/info/2011444025',
            'DS&A interview cards [snippet-indexed]',
          ],
          [
            'shpatrickguo/ds-flashcards',
            'github.com/shpatrickguo/ds-flashcards',
            'DS Q&A, Anki-formatted [snippet-indexed]',
          ],
          [
            'GCP official flashcards',
            'github.com/GoogleCloudPlatform/google-cloud-flashcards',
            'Official GCP cert decks — useful for cloud DE rounds [snippet-indexed]',
          ],
          [
            'SQL deck (paid, ₹-cheap)',
            'tminima.gumroad.com/l/ankisql',
            '104 SQL flashcards [snippet-indexed]',
          ],
          [
            'DBMS + distributed (paid)',
            'tminima.gumroad.com/l/ankidbms',
            '164 cards: SQL, distributed systems, DE [snippet-indexed]',
          ],
        ],
      },
    ],
    links: [
      {
        label: 'teivah/algodeck',
        url: 'https://github.com/teivah/algodeck',
        provenance: 'snippet-indexed',
      },
      {
        label: 'prius/leetcode-anki',
        url: 'https://github.com/prius/leetcode-anki',
        provenance: 'snippet-indexed',
      },
      {
        label: 'Coding Interview DSA (AnkiWeb)',
        url: 'https://ankiweb.net/shared/info/2011444025',
        provenance: 'snippet-indexed',
      },
      {
        label: 'shpatrickguo/ds-flashcards',
        url: 'https://github.com/shpatrickguo/ds-flashcards',
        provenance: 'snippet-indexed',
      },
      {
        label: 'GCP official flashcards',
        url: 'https://github.com/GoogleCloudPlatform/google-cloud-flashcards',
        provenance: 'snippet-indexed',
      },
      {
        label: 'SQL deck (paid, ₹-cheap)',
        url: 'https://tminima.gumroad.com/l/ankisql',
        provenance: 'snippet-indexed',
      },
      {
        label: 'DBMS + distributed (paid)',
        url: 'https://tminima.gumroad.com/l/ankidbms',
        provenance: 'snippet-indexed',
      },
    ],
    sourceScreenshots: ['[006]', '[007]'],
  },
  {
    id: 'sec-2-4',
    number: '2.4',
    title: 'Baseline self-assessment (60 min, Day 0)',
    summary:
      'Time yourself. Score honestly 1–5. This determines where you spend your Week-6 surge.',
    bullets: [
      '1. Write a gaps-and-islands query for longest consecutive login streak per user — 15 min',
      '2. Explain SCD Type 2 merge idempotency, including the exactly-one-open-record invariant — 5 min out loud',
      "3. Diagnose: a Spark job's stage has 200 tasks, 199 finish in 30s, one runs 40 min. What do you do? — 5 min out loud",
      '4. Design a near-real-time trending-items dashboard for 500 cities — 20 min',
      '5. Tell your strongest cross-team influence story — 3 min out loud, recorded',
      '6. Explain chunking strategy tradeoffs in a RAG pipeline — 5 min out loud',
    ],
    sourceScreenshots: ['[007]', '[008]'],
  },
  {
    id: 'sec-3-1',
    number: '3.1',
    title: 'Week 1 — 14 SQL patterns to master (~90% of real DE SQL rounds)',
    summary:
      'Theme: eliminate the screen-killer. 85% of loops have a SQL round; Staff candidates get filtered on tie handling, grain, and NULL semantics, not on syntax.',
    bullets: [
      '1. Window functions: ROW_NUMBER / RANK / DENSE_RANK / LAG / LEAD / NTILE',
      '2. Top-N per group with explicit tie handling (the follow-up that catches people)',
      '3. Gaps-and-islands (date − ROW_NUMBER() trick) for consecutive streaks',
      '4. Sessionization: LAG + cumulative SUM over a 30-min inactivity boundary',
      '5. Cohort retention with a LEFT JOIN denominator (so the 0% cohorts still appear)',
      '6. Rolling / trailing aggregates — and ROWS vs RANGE semantics',
      '7. Funnel conversion (multi-step, with drop-off percentages)',
      '8. Deduplication via ROW_NUMBER() = 1 with a deterministic tiebreak',
      '9. Median / percentiles — PERCENTILE_CONT vs PERCENTILE_DISC',
      '10. Anti-joins three ways: LEFT JOIN … IS NULL, NOT EXISTS, NOT IN — and why NOT IN breaks on NULLs',
      '11. Conditional aggregation (pivot without PIVOT)',
      '12. First-touch / last-touch attribution',
      '13. Second-degree relationships (self-join graph traversal — mutual friends, referral chains)',
      '14. Running balance / inventory reconciliation with signed events',
    ],
    sourceScreenshots: ['[008]', '[009]'],
  },
  {
    id: 'sec-3-2',
    number: '3.2',
    title: 'Week 1 — SQL platforms, problem counts & caveats',
    callout:
      'LeetCode caveat: it does not support PostgreSQL — only MySQL, MS SQL Server, and Oracle [snippet-indexed]. If you\'re targeting Snowflake/BigQuery shops, do the bulk of your reps on StrataScratch/DataLemur instead. | Microsoft caveat: Microsoft India rounds are T-SQL, not Postgres — TOP not LIMIT, ISNULL not COALESCE habits, and heavy ROW_NUMBER/RANK/LAG/LEAD/SUM OVER usage [snippet-indexed].',
    tables: [
      {
        heading: 'Platforms and exact problem counts',
        columns: ['Platform', 'What to use', 'Count this week', 'Cost', 'URL'],
        rows: [
          [
            'StrataScratch',
            '413 DE-tagged problems; "Data Engineering 75" track',
            '20',
            '~$39/mo, $159/yr',
            'platform.stratascratch.com/coding [snippet-indexed]',
          ],
          [
            'DataLemur',
            '~101 SQL questions (45 premium)',
            '10',
            '$15/mo, $60/yr, $300 lifetime',
            'datalemur.com/questions [snippet-indexed]',
          ],
          [
            'LeetCode SQL 50',
            'Curated study plan',
            '15',
            'Freemium',
            'leetcode.com/studyplan/top-sql-50 [snippet-indexed]',
          ],
          [
            'AdvancedSQLPuzzles',
            'Free, genuinely hard, no hand-holding',
            '5',
            'Free',
            'github.com/smpetersgithub/AdvancedSQLPuzzles [snippet-indexed]',
          ],
          [
            'PGExercises',
            'Window-function section only',
            '8',
            'Free',
            'pgexercises.com [snippet-indexed]',
          ],
        ],
      },
    ],
    links: [
      {
        label: 'StrataScratch Coding',
        url: 'https://platform.stratascratch.com/coding',
        provenance: 'snippet-indexed',
      },
      {
        label: 'DataLemur Questions',
        url: 'https://datalemur.com/questions',
        provenance: 'snippet-indexed',
      },
      {
        label: 'LeetCode SQL 50',
        url: 'https://leetcode.com/studyplan/top-sql-50',
        provenance: 'snippet-indexed',
      },
      {
        label: 'AdvancedSQLPuzzles',
        url: 'https://github.com/smpetersgithub/AdvancedSQLPuzzles',
        provenance: 'snippet-indexed',
      },
      {
        label: 'PGExercises',
        url: 'https://pgexercises.com',
        provenance: 'snippet-indexed',
      },
    ],
    sourceScreenshots: ['[009]', '[010]'],
  },
  {
    id: 'sec-3-4',
    number: '3.4',
    title: 'Week 1 — Python-for-data drills (weekend, ~3 h)',
    summary:
      'DE coding rounds are not LeetCode — they\'re data manipulation: chunking, sessionization, dedup, retries, interval merging, hash partitioning, schema evolution [snippet-indexed, datadriven.io handbook]. Write these six from scratch, no libraries:',
    bullets: [
      '1. Flatten arbitrarily-nested JSON into dotted-path columns',
      '2. Merge overlapping intervals (then: merge with a tolerance gap)',
      '3. Sessionize a list of (user, timestamp) events with a 30-min gap',
      '4. Deduplicate records keeping latest by updated_at, with a deterministic tiebreak',
      '5. A retry decorator with exponential backoff + jitter + max attempts',
      '6. Chunk an iterator into fixed-size batches without loading it all into memory',
    ],
    callout:
      'Reference: startdataengineering.com/post/de_interview_dsa [snippet-indexed] — argues that for most DE roles only arrays, dicts, sets, and control flow are truly needed; skip trees/linked-lists unless the JD demands them.',
    links: [
      {
        label: 'startdataengineering.com/post/de_interview_dsa',
        url: 'https://startdataengineering.com/post/de_interview_dsa',
        provenance: 'snippet-indexed',
      },
    ],
    sourceScreenshots: ['[011]', '[012]'],
  },
  {
    id: 'sec-4-1',
    number: '4.1',
    title: 'Week 2 — Data modeling & warehouse internals must-own concepts',
    summary:
      'Theme: grain, SCDs, and "why is this table wrong." This is where Staff candidates separate from Senior — a Senior gets the star schema right; a Staff engineer names the mixed-grain trap before being asked. Target bank clusters: C10 (Grain & fact design), C11 (SCD & history), C12 (Kimball vs Vault vs Medallion), C13 (Warehouse physical design & pruning).',
    bullets: [
      'Kimball dimensional modeling: fact grain declaration, conformed dimensions, star vs snowflake, degenerate dimensions, factless facts, junk dimensions',
      'SCD Type 1 / 2 / 3 — and Type 2 as an idempotent merge with the exactly-one-open-record invariant',
      'The SCD2 row-explosion trap: joining two SCD2 dimensions without interval intersection logic',
      'Mixed-grain fact tables — why they break SUM() and how to detect them',
      'Role-playing dimensions (one date dim, three FK roles) and bridge tables for multi-valued dims',
      'Point-in-time joins — "as of" correctness, the #1 source of silent metric bugs',
      'Kimball vs Inmon vs Data Vault — Hubs / Links / Satellites, PIT tables, hash keys (MD5 vs SHA-256 collision reasoning)',
      'Medallion Bronze / Silver / Gold and where SCD2 actually lives',
      'dbt snapshots — timestamp vs check strategy and when each silently misses changes',
      'Warehouse internals: Snowflake micro-partitions + pruning + clustering keys + 3-tier caching; BigQuery slots vs on-demand, partitioning + clustering; Redshift DISTKEY / SORTKEY, KEY vs EVEN vs ALL, compound vs interleaved sort keys, svv_table_info.skew_rows',
    ],
    tables: [
      {
        heading: '4.2 Week 2 Resources',
        columns: ['Resource', 'URL', 'Use'],
        rows: [
          [
            'Kimball Group dimensional modeling techniques',
            'kimballgroup.com/data-warehouse-business-intelligence-resources/kimball-techniques/dimensional-modeling-techniques',
            'Canonical reference; read all technique summaries [official]',
          ],
          [
            'dbt Learn catalog',
            'learn.getdbt.com/catalog',
            'dbt Fundamentals + Advanced Materializations [official]',
          ],
          [
            'Pipeline2Insights Week 4 — Data Modelling Pt 1',
            'pipeline2insights.substack.com/p/week-433-data-modelling-for-data',
            'OLTP vs OLAP, SCDs, Kimball vs Inmon [snippet-indexed]',
          ],
          [
            'Pipeline2Insights Week 5 — Data Modelling Pt 2',
            'pipeline2insights.substack.com/p/week3-data-modelling-interview-questions',
            'Interview-shaped modeling questions [snippet-indexed]',
          ],
          [
            'Pipeline2Insights Week 6 — Data Vault',
            'pipeline2insights.substack.com/p/week-633-data-vault-data-modelling-interviews-for-data-engineers',
            'Hubs/Links/Satellites for interviews [snippet-indexed]',
          ],
          [
            'Data Engineer Handbook (Zach Wilson)',
            'github.com/DataExpert-io/data-engineer-handbook',
            'Modeling + interview section [snippet-indexed]',
          ],
          [
            'Snowflake micro-partitions & clustering',
            'docs.snowflake.com/en/user-guide/tables-clustering-micropartitions',
            'Pruning mechanics [official]',
          ],
          [
            'BigQuery partitioning & clustering',
            'cloud.google.com/bigquery/docs/partitioned-tables',
            'Slot model + pruning [official]',
          ],
          [
            'Redshift tuning',
            'docs.aws.amazon.com/redshift/latest/dg/c_designing-tables-best-practices.html',
            'DISTKEY/SORTKEY [official]',
          ],
        ],
      },
    ],
    sourceScreenshots: ['[012]', '[013]', '[014]', '[015]'],
  },
  {
    id: 'sec-5-1',
    number: '5.1',
    title: 'Week 3 — Spark, lakehouse concepts, Databricks Academy path & diagnostic script',
    summary:
      'Theme: you will be asked "this job is slow / OOMing — debug it." The answer must be a diagnostic procedure, not a list of tuning flags. Bank clusters: C20 (Spark internals), C21 (Skew & shuffle), C22 (Memory & OOM), C23 (Delta/Iceberg/Hudi), C24 (File formats & layout).',
    bullets: [
      'Spark core: Catalyst\'s 4 phases (analysis → logical optimization → physical planning → code generation); Tungsten + whole-stage codegen + off-heap memory; DAG → stages → tasks; narrow vs wide transformations; shuffle mechanics; spark.sql.shuffle.partitions; AQE (coalesce shuffle partitions, switch join strategy, skew-join splitting); Dynamic Partition Pruning.',
      'Performance: data skew + salting; broadcast joins and spark.sql.autoBroadcastJoinThreshold; repartition vs coalesce; partitioning vs bucketing; cache vs persist and when caching actively hurts; spill-to-disk diagnosis; spark.executor.memoryOverhead; Pandas/vectorized UDFs vs Python UDFs; reading the Spark UI (stage timeline, task skew histogram, shuffle read/write, spill columns).',
      'Lakehouse: Delta Lake _delta_log, ACID via optimistic concurrency, time travel, OPTIMIZE vs VACUUM, Z-ordering, mergeSchema, the small-files problem; Iceberg hidden partitioning + partition evolution + spec versions; Hudi CoW vs MoR; Parquet/ORC/Avro layout and predicate pushdown.',
      'Databricks Academy course order (confirmed community learning path [snippet-indexed], community.databricks.com/t5/community-articles/from-associate-to-professional-my-learning-plan-to-ace-all/td-p/79457): 1. Introduction to Python for Data Science and DE → 2. Fundamentals of the Databricks Lakehouse Platform (+ free accreditation) → 3. Introduction to Apache Spark Architecture → 4. Get Started with Databricks for DE (Medallion, Delta, jobs) → 5. Data Engineering with Databricks → 6. Advanced DE with Databricks → 7. Performance Optimization / Spark Tuning → 8. Automated Deployment with Declarative Automation Bundles.',
    ],
    callout:
      '5.4 The diagnostic script you must be able to recite — When asked "the job is slow," say this in order: 1. Is it skew? Spark UI → stage → task duration histogram. One task ≫ median → skew. 2. Is it spill? Spill (Disk) column non-zero → memory pressure. 3. Is it shuffle volume? Shuffle Read/Write bytes vs input size — are you shuffling more than you read? 4. Is it partition count? Tasks ≪ cores → under-parallelized. Tasks ≫ 10× cores with <100ms each → scheduling overhead. 5. Is it small files? Input file count vs input bytes. 6. Is it the plan? df.explain(True) — did the broadcast happen? Did DPP fire? Is there an unexpected Exchange? 7. Only then tune flags.',
    tables: [
      {
        heading: '5.2 Week 3 Resources',
        columns: ['Resource', 'URL', 'Use'],
        rows: [
          [
            'Learning Spark 2nd Ed (free PDF)',
            'pages.databricks.com/rs/094-YMS-629/images/LearningSpark2.0.pdf',
            'Ch. 3–7 this week [official]',
          ],
          [
            'Spark SQL performance tuning (official)',
            'spark.apache.org/docs/latest/sql-performance-tuning.html',
            'AQE + skew join + broadcast [official]',
          ],
          [
            'Jacek Laskowski — Spark internals',
            'japila-books.github.io/apache-spark-internals',
            'Catalyst / Tungsten depth [official-ish, community]',
          ],
          [
            'Databricks Academy',
            'databricks.com/learn/training/home',
            'Course order below [official]',
          ],
          [
            'Data Engineering with Databricks',
            'databricks.com/training/catalog/data-engineering-with-databricks-911',
            '~12 h, 4 modules × 4 h [snippet-indexed]',
          ],
          [
            'Advanced Data Engineering with Databricks',
            'databricks.com/training/catalog/advanced-data-engineering-with-databricks-971',
            'Free; declarative pipelines, streaming, DQ [snippet-indexed]',
          ],
          [
            'Iceberg: The Definitive Guide (free)',
            'hello.dremio.com/wp-apache-iceberg-the-definitive-guide-reg.html',
            'Ch. 1–4 [official]',
          ],
          [
            'Delta Lake docs',
            'docs.delta.io',
            '_delta_log, OPTIMIZE, VACUUM [official]',
          ],
          [
            'Apache Hudi docs',
            'hudi.apache.org/docs/overview',
            'CoW vs MoR [official]',
          ],
        ],
      },
    ],
    sourceScreenshots: ['[016]', '[017]', '[018]', '[019]'],
  },
  {
    id: 'sec-6-1',
    number: '6.1',
    title: 'Week 4 — Streaming, orchestration, and pipeline reliability concepts',
    summary:
      'Theme: exactly-once, late data, and backfills. Uber, LinkedIn, Confluent, Atlassian, and Walmart all probe here hard. Bank clusters: C30 (Kafka internals & semantics), C31 (Flink/time & state), C32 (CDC & schema evolution), C33 (Orchestration & idempotency), C34 (Real-time OLAP serving).',
    bullets: [
      'Kafka: partitions and ordering guarantees; ISR, high watermark vs LEO, min.insync.replicas, unclean leader election; KRaft vs ZooKeeper; log compaction and tombstones; __consumer_offsets; consumer-group rebalancing (eager vs cooperative-sticky, KIP-848, rebalance storms); delivery semantics — at-most-once / at-least-once / exactly-once; idempotent producer (PID + sequence number); transactions and zombie fencing via producer epoch; the acks=all + enable.idempotence=true + transactional.id triad.',
      'Flink: event vs ingestion vs processing time; watermarks and allowed lateness; tumbling / sliding / session windows; state backends incl. RocksDB; aligned vs unaligned checkpoints; barrier alignment; buffer debloating; backpressure diagnosis; savepoints vs checkpoints.',
      'Architecture: Lambda vs Kappa; CDC with Debezium (replication slots, at-least-once, snapshot phase); Kafka Connect; Schema Registry and compatibility modes; MirrorMaker 2; real-time OLAP — Pinot (controller/broker/server, minion, upserts, hybrid tables), Druid, ClickHouse (MergeTree, primary key vs sorting key, materialized views).',
      'Orchestration: Airflow (CeleryExecutor vs KubernetesExecutor, catchup/backfill semantics, XCom limits, metadata DB as the scaling bottleneck); dbt incremental models and CI on changed models + downstream; idempotency as a design property; safe backfill strategy.',
    ],
    tables: [
      {
        heading: '6.2 Week 4 Resources',
        columns: ['Resource', 'URL', 'Use'],
        rows: [
          [
            'Confluent Developer free courses',
            'developer.confluent.io/courses',
            'Kafka Fundamentals → Internals → Streams [official]',
          ],
          [
            'Kafka: The Definitive Guide (free PDF)',
            'confluent.io/wp-content/uploads/confluent-kafka-definitive-guide-complete.pdf',
            'Ch. 3–7 [official]',
          ],
          [
            'Designing Event-Driven Systems (free)',
            'confluent.io/designing-event-driven-systems',
            'Architecture patterns [official]',
          ],
          [
            'Flink docs (concepts)',
            'nightlies.apache.org/flink/flink-docs-stable/docs/concepts/overview',
            'Time, watermarks, state, checkpointing [official]',
          ],
          [
            'Debezium docs',
            'debezium.io/documentation',
            'CDC internals [official]',
          ],
          [
            'Apache Pinot docs',
            'docs.pinot.apache.org',
            'Real-time OLAP [official]',
          ],
          [
            'Pipeline2Insights Week 23 — Real-Time',
            'pipeline2insights.substack.com/p/week-2334-real-time-processing-for-data-engineering-interview',
            'Interview-shaped streaming Qs [snippet-indexed]',
          ],
          [
            'Pipeline2Insights Week 16 — Orchestration',
            'pipeline2insights.substack.com/p/week-16-34-data-pipelines-and-orchestration-for-data-engineering-interviews-part1',
            'Airflow/dbt Qs [snippet-indexed]',
          ],
          [
            'Stephane Maarek — Kafka for Beginners v3',
            'udemy.com/course/apache-kafka',
            'If you need hands-on Java producers/consumers [snippet-indexed]',
          ],
        ],
      },
    ],
    sourceScreenshots: ['[019]', '[020]', '[021]'],
  },
  {
    id: 'sec-7-1',
    number: '7',
    title: 'Week 5 — GenAI / LLM / Agents module (evidence, 9 sub-topics, courses, docs, 7 answers & certs)',
    summary:
      'Theme: since 2025, senior DE loops at data-platform companies have added an AI round. You do not need to be an ML researcher. You need to be the engineer who can productionize an LLM system — which is exactly a data engineering problem wearing a new hat. (Sub-topics, courses & full 74-question bank are also in the GenAI / LLM / Agents tab.) Bank clusters: C40–C48 (the nine GenAI themes, Q1–Q74 in the question bank).',
    callout:
      'Evidence this round is real: "The AI Round Hit Senior DE Loops and Nobody Warned You" — dataexpert.medium.com [snippet-indexed]. DataExpert.io\'s bootcamp now ships an "LLM-Driven Data Engineering" lesson inside its 17-lesson interview module [snippet-indexed]. India-confirmed examples: Deloitte Gen AI Engineer, Bengaluru — "How do you access a very big RAG?" / "What are the types of chunking?" / "How do you deal with PDFs containing images?" [snippet-indexed, Glassdoor]. o9 Solutions LLM Architect, India — "Design a SQL chatbot." / "How will you build a RAG if you get a lot of Word, PDF, or PPT files?" [snippet-indexed, Glassdoor].',
    bullets: [
      '7.6 Memorize Cold #1 — Chunking: "Fixed-size is the baseline; recursive for narrative prose; structure-aware for sectioned docs — it\'s worth 5–10% accuracy on those. For tables, extract rows as records with headers preserved. I tune empirically against retrieval MRR on a held-out golden set, not end-to-end accuracy."',
      '7.6 Memorize Cold #2 — Why hybrid search: "Pure vector search cannot retrieve error code 5043. That needs BM25. I fuse sparse + dense with reciprocal rank fusion."',
      '7.6 Memorize Cold #3 — Embedding upgrade: "Old and new vectors live in different geometric spaces — ANN distances across versions are meaningless and retrieval degrades silently. It\'s a corpus-wide migration, not a config change: dual-write with version tags, shadow index, A/B on a golden set, atomic flip of query embedder and index together, keep the old index for rollback."',
      '7.6 Memorize Cold #4 — Freshness: "Event-driven embed-on-write via Kafka/SQS. Track source_version, modified_at, and model_version per chunk. Atomic delete-then-rewrite on update. A reconciliation job diffs vector-store IDs against source IDs. The vector store is a derived artifact, never the source of truth."',
      '7.6 Memorize Cold #5 — Retrieval vs generation failure: "Log retrieved chunks for every failing query. Wrong chunks → retrieval failure (embedding domain mismatch, chunking, missing metadata filter). Right chunks, wrong answer → generation failure. High Context Precision with low Faithfulness is the signature of the generator hallucinating past good context."',
      '7.6 Memorize Cold #6 — Multi-tenant isolation: "Pre-filter at ANN search time, never post-filter — post-filtering wastes compute and can return fewer than top-k. Shard by tenant where feasible; push the metadata filter into HNSW traversal."',
      '7.6 Memorize Cold #7 — Prompt-injection defense on a tool-using agent: "Sanitize inputs before tool dispatch; validate tool-call schemas and reject malformed args; least-privilege tools (read-only default, writes need confirmation); filter outputs before they reach downstream tools; human-in-the-loop for high-risk actions; audit-log every tool call."',
      '7.7 Certification honest advice: inside a 6-week window, a cert is a distraction. Lab G1\'s measured golden-set table will impress a Staff interviewer far more than a badge. Do the cert after you have offers, or if you\'re 12+ weeks out.',
    ],
    tables: [
      {
        heading: '7.1 The nine sub-topics, in priority order for a DE',
        columns: ['#', 'Sub-topic', 'Why a DE gets asked it', 'Weight'],
        rows: [
          ['1', 'RAG pipeline design', "It's an ETL pipeline with an embedding step", '5/5 (★★★★★)'],
          ['2', 'Embedding pipelines at scale', 'Batch vs streaming, backfill, re-embedding = pure DE', '5/5 (★★★★★)'],
          ['3', 'Vector DB selection & ops', 'Storage engine tradeoffs, sharding, indexing — DE core', '4/5 (★★★★☆)'],
          ['4', 'Evaluation & observability', 'Data quality, golden datasets, drift — DE core', '4/5 (★★★★☆)'],
          ['5', 'NL-to-SQL / semantic layer', 'Directly touches your warehouse and governance', '4/5 (★★★★☆)'],
          ['6', 'LLM cost & latency engineering', 'Cost engineering is a Staff DE expectation', '4/5 (★★★★☆)'],
          ['7', 'Agentic data workflows', 'Orchestration, retries, idempotency — DE core with new vocabulary', '4/5 (★★★★☆)'],
          ['8', 'Data platform for AI', 'Feature store vs vector store, PII, lineage', '3/5 (★★★☆☆)'],
          ['9', 'Behavioral GenAI', 'Build-vs-buy, failed AI project', '3/5 (★★★☆☆)'],
        ],
      },
      {
        heading: '7.2 Courses — pick 4, ~12 hours total',
        columns: ['Course', 'Duration', 'URL'],
        rows: [
          ['DeepLearning.AI — Building and Evaluating Advanced RAG', '~1 h', 'deeplearning.ai/short-courses [official]'],
          ['DeepLearning.AI — AI Agents in LangGraph', '~1.5 h', 'deeplearning.ai/short-courses [official]'],
          ['DeepLearning.AI — Building Agentic RAG with LlamaIndex', '~1.5 h', 'deeplearning.ai/short-courses [official]'],
          ['DeepLearning.AI — Knowledge Graphs for RAG', '~1.5 h', 'deeplearning.ai/short-courses [official]'],
          ['Hugging Face Agents Course', '~6 h', 'huggingface.co/learn/agents-course [official]'],
          ['Chip Huyen — AI Engineering (book) + blog', 'Book; blog ~2 h', 'huyenchip.com/blog · github.com/chiphuyen/aie-book [official]'],
        ],
      },
      {
        heading: '7.3 Reference docs to skim (not read cover to cover)',
        columns: ['Topic', 'URL'],
        rows: [
          ['LangGraph', 'langchain-ai.github.io/langgraph [official]'],
          ['Anthropic MCP', 'modelcontextprotocol.io [official]'],
          ['RAGAS (eval framework)', 'docs.ragas.io [official]'],
          ['Langfuse (observability)', 'langfuse.com/docs [official]'],
          ['pgvector', 'github.com/pgvector/pgvector [official]'],
          ['Qdrant concepts', 'qdrant.tech/documentation/concepts [official]'],
          ['Databricks Mosaic AI', 'docs.databricks.com/en/generative-ai/index.html [official]'],
          ['Snowflake Cortex', 'docs.snowflake.com/en/user-guide/snowflake-cortex/overview [official]'],
          ['Uber QueryGPT (NL→SQL at scale)', 'uber.com/en-IN/blog/query-gpt [official]'],
          ['CIDR 2024 — "NL2SQL is a solved problem... Not!"', 'cidrdb.org/cidr2024/papers/p74-floratou.pdf [official]'],
          ['KalyanKS-NLP RAG interview hub', 'github.com/KalyanKS-NLP/RAG-Interview-Questions-and-Answers-Hub [snippet-indexed]'],
          ['amitshekhariitbhu — AI engineering interview questions', 'github.com/amitshekhariitbhu/ai-engineering-interview-questions [snippet-indexed]'],
        ],
      },
      {
        heading: '7.7 Optional certification (only if you have runway beyond 6 weeks)',
        columns: ['Cert', 'Cost', 'Format', 'URL'],
        rows: [
          [
            'Databricks Certified Generative AI Engineer Associate',
            '$200',
            '56 Q / 90 min / 2-yr validity. Domains: App Dev 30%, Assembling & Deploying 22%, Design 14%, Eval & Monitoring 12%, Governance 8%. ~20–30 h focused study',
            'databricks.com/learn/certification/genai-engineer-associate [snippet-indexed]',
          ],
          [
            'SnowPro Specialty: Gen AI (GES-C01)',
            '$225 ($180 in India)',
            '55 Q / 85 min / pass 750. Domains: Gen AI & LLM Functions 40%, Overview 26%, Governance 22%, Document AI 12%. Recommended prep 6–10 weeks',
            'learn.snowflake.com/en/certifications/snowpro-GenAI [snippet-indexed]',
          ],
          [
            'SnowPro Advanced: Data Engineer (DEA-C02)',
            '$375 ($300 in India)',
            '65 Q / 115 min; 2+ yrs Snowflake experience expected',
            'learn.snowflake.com/en/certifications/snowpro-advanced-dataengineer-C02 [snippet-indexed]',
          ],
          [
            'Microsoft AI-102 (Azure AI Engineer)',
            '$165',
            '40–60 items / 100 min / pass 700; 12-month validity, free online renewal',
            'learn.microsoft.com/en-us/credentials/certifications/resources/study-guides/ai-102 [snippet-indexed]',
          ],
          [
            'Confluent CCDAK',
            '$150',
            '55 Q, 2-yr validity; 6–12 months Confluent experience expected',
            'developer.confluent.io/certification [snippet-indexed]',
          ],
        ],
      },
    ],
    sourceScreenshots: ['[023]', '[024]', '[025]', '[026]', '[027]', '[029]', '[030]', '[031]', '[032]'],
  },
  {
    id: 'sec-8-1',
    number: '8.1',
    title: 'Week 6 — System design timing, 8 prompts (SD1–SD8) & Staff behaviors',
    summary:
      'Staff-level timing inside a 45-min design round [snippet-indexed, hellointerview.com]: 0–5 min: clarifying questions (scale, features, constraints, SLA) · 5–15 min: core data entities + interfaces/contracts · 15–35 min: high-level architecture — ingestion, storage, processing, serving · 35–45 min: deep dives and explicit trade-off discussion.',
    callout:
      'Every design doc uses this template (industrialempathy.com/posts/design-docs-at-google [snippet-indexed]): Overview → Background/Motivation → Goals & Non-Goals → Proposed Design → Alternatives Considered → Trade-offs & Risks → Implementation Plan → Success Metrics → Open Questions. Alternatives Considered is the Staff signal. Junior engineers present only the chosen path.',
    bullets: [
      'Five behaviors that read as Staff in a design round [snippet-indexed, hellointerview.com/blog/staff-level-system-design]:',
      "1. Don't over-explain basics to a Staff+ interviewer — it signals you just learned it, and burns clock.",
      '2. Gravitate toward the technically risky part instinctively.',
      "3. Favor simplicity — you've lived through overengineered systems.",
      '4. Ask "where does this system not need to scale?"',
      '5. Expect at least two design rounds in a Staff loop.',
    ],
    tables: [
      {
        heading: '8 designs, 45 min each, timed, out loud',
        columns: ['#', 'Design prompt', 'Signature trap'],
        rows: [
          ['SD1', 'Near-real-time trending items per city (Uber Hyderabad, Q73)', 'Window-size tradeoff + hot-city skew + cold start'],
          ['SD2', 'Event-driven CDC platform for 500 source tables', 'Schema evolution + backfill without starving live ingest'],
          ['SD3', 'A/B experimentation metrics platform', 'Grain of the exposure fact; late-arriving exposures'],
          ['SD4', 'Fraud detection sub-second with a feature store', 'Training-serving skew; point-in-time correctness'],
          ['SD5', 'Multi-tenant usage-metering & billing pipeline', 'Exactly-once and reconciliation; you cannot double-bill'],
          ['SD6', 'Data quality / observability platform across 10k tables', 'Cost of checks; anomaly detection vs static thresholds'],
          ['SD7', 'Enterprise RAG over internal docs with ACLs (Q1, Q26)', 'ACL pre-filter; freshness SLA; embedding versioning'],
          ['SD8', 'NL-to-SQL assistant over the warehouse (Q51–Q55)', 'Schema selection funnel; semantic layer; governance inheritance'],
        ],
      },
    ],
    links: [
      {
        label: 'Google Design Docs template',
        url: 'https://industrialempathy.com/posts/design-docs-at-google',
        provenance: 'snippet-indexed',
      },
      {
        label: 'Hello Interview — Staff-level system design',
        url: 'https://hellointerview.com/blog/staff-level-system-design',
        provenance: 'snippet-indexed',
      },
    ],
    sourceScreenshots: ['[032]', '[033]', '[034]'],
  },
  {
    id: 'sec-8-2',
    number: '8.2',
    title: 'Week 6 — Behavioral surge (8–12 stories, 6–8 cold, 12 slots)',
    summary:
      'Consensus story count: 8–12 core stories, 6–8 known cold, each adaptable to 2–3 question types. Amazon specifically: 12–15 STAR stories from the last 2–3 years, each mapped to 2–3 Leadership Principles [snippet-indexed]. Time allocation inside a single answer [snippet-indexed]: Situation ~20% · Task ~10% · Action ~60% · Result ~20%. Target 2–3 minutes, then 5–10 minutes of follow-up. Most candidates under-invest in Action — that\'s where evaluation happens.',
    bullets: [
      'DE-flavored STAR variants: STAR-IR — adds Incident Response: monitoring added, prevention strategy. The DE-specific addition.',
      'STAR-R — adds Reflection ("what I\'d do differently"). Reads as senior.',
      'STAR-D (Amazon) — adds explicit Decision-principle mapping to an LP.',
      'DE-STAR — datavidhya.com/learn/behavioral/foundations/star-method [snippet-indexed]',
      'Two sentences that make a Staff story land: Lead with the business one-liner ("Redesigned the billing pipeline → cut invoice failures 70% → reduced support tickets.") and state the counterfactual ("Without this, the team would have kept spending 15 hours/week on manual reconciliation."). This converts invisible infra work into narrative.',
      'Scope-signal phrases to work in naturally: "coordinating across N engineers in M time zones;" "migrating X TB with zero downtime;" "adopted by N teams;" "became the default pattern for the org."',
      'Reading: staffeng.com (real Staff stories) · Will Larson, Staff Engineer · Tanya Reilly, The Staff Engineer\'s Path · dataengineeracademy.com/blog/data-engineer-portfolio-review-checklist-2026-what-hiring-managers-actually-score [snippet-indexed]',
    ],
    tables: [
      {
        heading: 'The 12 story slots to fill',
        columns: ['#', 'Slot', 'Staff-specific requirement'],
        rows: [
          ['1', 'Largest technical scope you owned', 'Must be a platform, not a pipeline'],
          ['2', 'Cross-team influence without authority', 'Name the proposal, the data you presented, the behavior that changed'],
          ['3', 'A production incident you led', 'Detection → mitigation → root cause → systemic prevention'],
          ['4', 'A decision you made with incomplete data', "Name what you'd have needed and why you shipped anyway"],
          ['5', 'Disagreement with a senior stakeholder', 'Resolution mechanism, not just "we talked"'],
          ['6', 'A project that failed', 'Real failure, real learning, systemic change'],
          ['7', 'Raising the quality bar on something accepted', 'Databricks value: "We raise the bar"'],
          ['8', 'Mentoring / multiplying other engineers', 'Staff = force multiplier'],
          ['9', 'A migration with zero downtime', 'Scope multiplier: "XTB migrated, N teams, M time zones"'],
          ['10', 'Cost / efficiency win', 'Quantified, with the counterfactual'],
          ['11', 'Pushing back on a bad requirement', 'Shows judgment, not compliance'],
          ['12', 'An AI/LLM project decision (build vs buy, or one that underperformed)', 'New in 2025–26 loops — see bank Q62–Q67'],
        ],
      },
    ],
    links: [
      {
        label: 'DE-STAR method',
        url: 'https://datavidhya.com/learn/behavioral/foundations/star-method',
        provenance: 'snippet-indexed',
      },
      {
        label: 'StaffEng',
        url: 'https://staffeng.com',
        provenance: 'untagged',
      },
      {
        label: 'DE Portfolio Review Checklist 2026',
        url: 'https://dataengineeracademy.com/blog/data-engineer-portfolio-review-checklist-2026-what-hiring-managers-actually-score',
        provenance: 'snippet-indexed',
      },
    ],
    sourceScreenshots: ['[034]', '[035]', '[036]'],
  },
  {
    id: 'sec-8-3',
    number: '8.3',
    title: 'Week 6 — Mock interviews cadence & platforms',
    summary:
      'Consensus: 4–6 full mocks across the 6 weeks, concentrated in Weeks 5–6. Weeks 1–4 = solo reps; Week 5 = 1–2 baseline mocks; Week 6 = 3–4 full loops [snippet-indexed, datadriven.io].',
    callout:
      "Book at least one human mock. AI mocks can't tell you that you mumble through trade-offs or that you never paused for the interviewer to redirect you.",
    tables: [
      {
        heading: 'Mock interview platforms',
        columns: ['Platform', 'Cost', 'Coverage', 'URL'],
        rows: [
          [
            'interviewing.io',
            '$179–$339/session; $2,000 for a 3-session package; "Pay Later" defers until employed; free AI Interviewer',
            'SWE-first, DE covered; FAANG-branded slots can have multi-week waits',
            'interviewing.io [snippet-indexed]',
          ],
          [
            'Preplaced (India)',
            '~₹1,799–₹2,500/session or /month; free 30-min trial',
            'India-focused mentors from Walmart/Google/Amazon',
            'preplaced.in [snippet-indexed]',
          ],
          [
            'Aced / Exponent',
            'Free peer credits monthly; paid unlimited',
            'SQL, System Design, Behavioral; peer slots daily; AI auto-grading for behavioral',
            'tryexponent.com/practice [snippet-indexed]',
          ],
          [
            'DataDriven.io mock',
            'Free',
            'DE-specific 4-round format; 1,570+ questions (SQL 400+, Python 250+, Modeling 200+, Pipeline Arch 150+, Spark 75+)',
            'datadriven.io/data-engineer-mock-interview [snippet-indexed]',
          ],
          [
            'IGotAnOffer',
            'Paid',
            'DE-specific; 45-min mock + 15-min feedback',
            'igotanoffer.com/en/mock-interviews/data- [URL tail & badge cut off at bottom edge of screenshot [036]]',
          ],
        ],
      },
    ],
    sourceScreenshots: ['[036]', '[037]'],
  },
  {
    id: 'sec-8-5',
    number: '8.5',
    title: 'Week 6 — Company-specific mapping (Friday of Week 6)',
    tables: [
      {
        heading: 'What to load into working memory per company',
        columns: ['Company', 'What to load into working memory', 'Source'],
        rows: [
          [
            'Amazon',
            'LPs are assessed in every round — there is no separate LP round; each interviewer probes 2–3 LPs. Bar Raiser has veto; Dive Deep and Deliver Results are the most common veto triggers. ~25% of engineers who clear the technical bar are rejected on behavioral. Allocate ~40% of prep to LPs. Top LPs for DE: Ownership, Dive Deep, Customer Obsession, Deliver Results, Insist on Highest Standards.',
            'tryexponent.com/guides/amazon-data-engineer-interview · interviewing.io/guides/amazon-leadership-principles [snippet-indexed]',
          ],
          [
            'Meta',
            '4 interviews: 3 × 1 h technical + 1 × 30 min Ownership. Ownership probes XFN leadership, conflict resolution, operational excellence; senior bar = ownership of projects affecting 3+ people, conception → completion. Early prep on SQL for the screen, then pivot to design + modeling.',
            'igotanoffer.com/blogs/tech/facebook-data-engineer-interview · hellointerview.com/guides/meta/e6 [snippet-indexed]',
          ],
          [
            'Google',
            'Longest process: 6–12 weeks, plus 1–4 weeks team matching. Hiring Committee decides, not your interviewers — they read written summaries, so be quotable. Four scored attributes: GCA, RRK, Googleyness, Leadership. Consistency matters more than a peak — strong design will not offset weak coding. Ask 2–3 clarifying questions at the start of every round.',
            'hellointerview.com/guides/google/l6 [snippet-indexed]',
          ],
          [
            'Microsoft',
            'T-SQL, not Postgres. Azure-specific: Event Hubs, Data Factory, Synapse. The AA ("As Appropriate") round fires only if the first three go well; the AA interviewer sees no prior feedback and their verdict carries disproportionate weight — an extra round is signal-gathering, not punishment. Growth Mindset is more prominent since 2024.',
            'prepfully.com/interview-guides/microsoft-data-engineer [snippet-indexed]',
          ],
          [
            'Databricks',
            '5–6 stages incl. a take-home and a concurrency round. Values round maps to the 6 values: customer obsessed · raise the bar · truth seeking · first principles · bias for action · company first. References are weighted heavily (1 manager + 2 senior peers).',
            'databricks.com/company/careers/interview-prep [snippet-indexed]',
          ],
          [
            'Snowflake',
            'Values: Own It · Put Customers First · Make Each Other Better · Get It Done · Think Big. Expect deep micro-partition/pruning/clustering questions.',
            'learn.snowflake.com/en/certifications [official]',
          ],
          [
            'Confluent',
            'Dedicated "Engineering Values" round; expect Kafka internals at ISR/epoch/transaction depth.',
            'developer.confluent.io/courses [official]',
          ],
          [
            'Uber / Atlassian / ThoughtSpot (India)',
            'Confirmed real prompts: Uber Hyderabad — trending-dishes dashboard (Q73). Atlassian Bengaluru — Kafka + Flink + Cassandra real-time challenges (Q74). ThoughtSpot Bengaluru Staff — design a Sentiment Analysis Service (Q72).',
            'leetcode.com/discuss · Glassdoor [snippet-indexed]',
          ],
        ],
      },
    ],
    sourceScreenshots: ['[037]', '[038]', '[039]'],
  },
  {
    id: 'sec-9',
    number: '9',
    title: 'Compressed variant — 12 hours/week',
    summary:
      "If 20 h/week isn't realistic, cut in this order (drop from the bottom):",
    callout:
      'Drop first: certifications, Hudi, Druid/ClickHouse depth, GraphRAG, multi-agent orchestration beyond a single agent, DSA beyond arrays/dicts/sets. Never drop: SQL daily reps, one design per week, the STAR story bank, Lab G1.',
    tables: [
      {
        heading: '12 h/week schedule',
        columns: ['Keep', 'Hours/week'],
        rows: [
          ['SQL daily reps (1 problem/day, 5/week)', '2.5'],
          ['One system design per week, timed, recorded', '1.5'],
          [
            'One deep-dive topic per week (rotate: modeling → Spark → streaming → GenAI)',
            '4',
          ],
          ['Behavioral: one story written per week', '1'],
          ['Anki, 15 min/day', '1.75'],
          ['One mock every other week', '1.25'],
          ['Total', '12'],
        ],
      },
    ],
    sourceScreenshots: ['[039]', '[040]'],
  },
  {
    id: 'sec-11',
    number: '11',
    title: 'Weekly checkpoint scorecard — print this',
    tables: [
      {
        heading: 'Weekly checkpoints',
        columns: [
          'Week',
          'Checkpoint',
          'Score /5',
          'Rolls into Week 6 patch list if < 3',
        ],
        rows: [
          ['1', '3 unseen hard SQL in 45 min', '☐', '☐'],
          [
            '2',
            'Model a marketplace + find the double-count, 45 min',
            '☐',
            '☐',
          ],
          [
            '3',
            '"Job went 40 min → 4 h, nothing changed" diagnostic, 30 min',
            '☐',
            '☐',
          ],
          [
            '4',
            'Streaming design + "where does exactly-once break?", 45 min',
            '☐',
            '☐',
          ],
          [
            '5',
            'RAG design + retrieval-vs-generation diagnosis, 45 min',
            '☐',
            '☐',
          ],
          ['6', 'Full simulated loop, all four rounds', '☐', '—'],
        ],
      },
    ],
    sourceScreenshots: ['[046]', '[047]'],
  },
  {
    id: 'sec-12',
    number: '12',
    title: 'Provenance and honesty note',
    summary:
      'WebFetch was blocked on Glassdoor, LeetCode, Medium, Blind, Reddit, GeeksforGeeks, DataLemur, StrataScratch, and InterviewQuery in the research environment. Every question and URL in this plan and in the companion question bank was extracted from real search-engine-indexed content and is tagged accordingly. Nothing was invented. Where a company attribution came from a prep aggregator rather than a first-hand report, it is tagged [aggregator-cite] and you should treat the company label as unconfirmed — the question is still real and worth drilling.',
    bullets: [
      'Highest-confidence sources: official vendor documentation and certification pages, the Pipeline2Insights Substack series, the named GitHub repositories, and the Uber/LinkedIn engineering blogs.',
      'Lowest-confidence: company attributions on prep-aggregator sites.',
      'Generated 2026-09-14 · Sources are search-indexed and provenance-tagged. Where exact interview wording could not be verified through a blocked domain, the canonical pattern is stated rather than an invented quote.',
    ],
    sourceScreenshots: ['[046]', '[047]'],
  },
];

export const prepWeeks: PrepWeek[] = [
  {
    weekNumber: 1,
    title: 'SQL depth + Python-for-data foundations',
    theme:
      'Eliminate the screen-killer. 85% of loops have a SQL round; Staff candidates get filtered on tie handling, grain, and NULL semantics, not on syntax.',
    goal:
      'Master all 14 SQL patterns (~90% of real DE SQL rounds) + 6 from-scratch Python-for-data utilities. Target bank clusters: C1 (Window functions & ranking), C2 (Sessionization & streaks), C3 (Cohort/retention/funnel), C4 (Dedup & data-quality SQL).',
    hours: '20.5 h (Mon–Fri 2.5 h/day + Sat/Sun 4 h/day)',
    reading: [
      {
        label: 'Mode SQL Tutorial (advanced window section)',
        url: 'https://mode.com/sql-tutorial',
        provenance: 'untagged',
      },
      {
        label: 'StrataScratch — 413 DE-tagged / DE 75 track (20 problems this week, ~$39/mo, $159/yr)',
        url: 'https://platform.stratascratch.com/coding',
        provenance: 'snippet-indexed',
      },
      {
        label: 'DataLemur — ~101 SQL Qs, 45 premium (10 problems this week, $15/mo, $60/yr, $300 lifetime)',
        url: 'https://datalemur.com/questions',
        provenance: 'snippet-indexed',
      },
      {
        label: 'LeetCode SQL 50 — caveat: no PostgreSQL support (15 problems this week, Freemium)',
        url: 'https://leetcode.com/studyplan/top-sql-50',
        provenance: 'snippet-indexed',
      },
      {
        label: 'AdvancedSQLPuzzles (5 problems this week, Free)',
        url: 'https://github.com/smpetersgithub/AdvancedSQLPuzzles',
        provenance: 'snippet-indexed',
      },
      {
        label: 'PGExercises — window-function section only (8 problems this week, Free)',
        url: 'https://pgexercises.com',
        provenance: 'snippet-indexed',
      },
      {
        label: 'Chip Huyen blog (latest 2 posts)',
        url: 'https://huyenchip.com/blog',
        provenance: 'official',
      },
      {
        label: 'Start Data Engineering — DE Interview DSA',
        url: 'https://startdataengineering.com/post/de_interview_dsa',
        provenance: 'snippet-indexed',
      },
    ],
    days: [
      {
        id: 'w1-mon',
        dayLabel: 'Mon',
        title: 'Window functions',
        duration: '2.5 h',
        focus: 'Morning 45 min · Deep-dive 50 min · Design/GenAI 30 min (+15m Anki, +10m log)',
        drills: [
          {
            id: 'w1-mon-1',
            text: 'Morning (45 min): Solve 2 window-function problems (no IDE autocomplete).',
            questionRefs: ['C1'],
          },
          {
            id: 'w1-mon-2',
            text: 'Deep-dive (50 min): Read Mode SQL Tutorial advanced window section.',
            links: [
              {
                label: 'mode.com/sql-tutorial',
                url: 'https://mode.com/sql-tutorial',
                provenance: 'untagged',
              },
            ],
          },
          {
            id: 'w1-mon-3',
            text: 'Design/GenAI (30 min): Out loud — "explain ROWS vs RANGE to a junior".',
          },
        ],
      },
      {
        id: 'w1-tue',
        dayLabel: 'Tue',
        title: 'Top-N per group & tie handling',
        duration: '2.5 h',
        focus: 'Morning 45 min · Deep-dive 50 min · Design/GenAI 30 min (+15m Anki, +10m log)',
        drills: [
          {
            id: 'w1-tue-1',
            text: 'Morning (45 min): Solve 2 top-N-per-group problems (force a tie in your test data).',
            questionRefs: ['C1'],
          },
          {
            id: 'w1-tue-2',
            text: 'Deep-dive (50 min): Write your own sql/01_topn.sql with 3 tie-break variants.',
          },
          {
            id: 'w1-tue-3',
            text: 'Design/GenAI (30 min): GenAI primer — skim huyenchip.com/blog latest 2 posts.',
            links: [
              {
                label: 'huyenchip.com/blog',
                url: 'https://huyenchip.com/blog',
                provenance: 'official',
              },
            ],
          },
        ],
        artifacts: ['sql/01_topn.sql'],
      },
      {
        id: 'w1-wed',
        dayLabel: 'Wed',
        title: 'Gaps-and-islands & NULL anti-joins',
        duration: '2.5 h',
        focus: 'Morning 45 min · Deep-dive 50 min · Design/GenAI 30 min (+15m Anki, +10m log)',
        drills: [
          {
            id: 'w1-wed-1',
            text: 'Morning (45 min): Solve 2 gaps-and-islands problems.',
            questionRefs: ['C2'],
          },
          {
            id: 'w1-wed-2',
            text: 'Deep-dive (50 min): Derive the date−ROW_NUMBER trick from scratch on paper. Do not copy it.',
          },
          {
            id: 'w1-wed-3',
            text: 'Design/GenAI (30 min): Out loud — "why does NOT IN return zero rows with a NULL?"',
            questionRefs: ['C4'],
          },
        ],
      },
      {
        id: 'w1-thu',
        dayLabel: 'Thu',
        title: 'Sessionization',
        duration: '2.5 h',
        focus: 'Morning 45 min · Deep-dive 50 min · Design/GenAI 30 min (+15m Anki, +10m log)',
        drills: [
          {
            id: 'w1-thu-1',
            text: 'Morning (45 min): Solve 2 sessionization problems.',
            questionRefs: ['C2'],
          },
          {
            id: 'w1-thu-2',
            text: 'Deep-dive (50 min): Build a 30-min-inactivity sessionizer end to end on a fake events table.',
          },
          {
            id: 'w1-thu-3',
            text: 'Design/GenAI (30 min): Sketch sessionization in Spark vs SQL — same logic, different cost.',
          },
        ],
      },
      {
        id: 'w1-fri',
        dayLabel: 'Fri',
        title: 'Cohort retention',
        duration: '2.5 h',
        focus: 'Morning 45 min · Deep-dive 50 min · Design/GenAI 30 min (+15m Anki, +10m log)',
        drills: [
          {
            id: 'w1-fri-1',
            text: 'Morning (45 min): Solve 2 cohort retention problems.',
            questionRefs: ['C3'],
          },
          {
            id: 'w1-fri-2',
            text: 'Deep-dive (50 min): Left-join denominator pattern; produce a triangle retention matrix.',
          },
          {
            id: 'w1-fri-3',
            text: 'Design/GenAI (30 min): Out loud — explain your retention query to a "PM".',
          },
        ],
      },
    ],
    weekend: [
      {
        id: 'w1-sat',
        dayLabel: 'Sat',
        title: 'Timed SQL surge + 6 Python-for-data drills (no libraries)',
        duration: '4 h',
        focus:
          'DE coding rounds are not LeetCode — they are data manipulation: chunking, sessionization, dedup, retries, interval merging, hash partitioning, schema evolution (§3.4).',
        drills: [
          {
            id: 'w1-sat-1',
            text: 'Solve 8 mixed SQL problems, timed 12 min each (no IDE autocomplete).',
            questionRefs: ['C1', 'C2', 'C3', 'C4'],
          },
          {
            id: 'w1-sat-2',
            text: 'Solve AdvancedSQLPuzzles ×5.',
            links: [
              {
                label: 'github.com/smpetersgithub/AdvancedSQLPuzzles',
                url: 'https://github.com/smpetersgithub/AdvancedSQLPuzzles',
                provenance: 'snippet-indexed',
              },
            ],
          },
          {
            id: 'w1-sat-py1',
            text: 'Python #1 (no libraries): Flatten arbitrarily-nested JSON into dotted-path columns.',
          },
          {
            id: 'w1-sat-py2',
            text: 'Python #2 (no libraries): Merge overlapping intervals (then: merge with a tolerance gap).',
          },
          {
            id: 'w1-sat-py3',
            text: 'Python #3 (no libraries): Sessionize a list of (user, timestamp) events with a 30-min gap.',
          },
          {
            id: 'w1-sat-py4',
            text: 'Python #4 (no libraries): Deduplicate records keeping latest by updated_at, with a deterministic tiebreak.',
          },
          {
            id: 'w1-sat-py5',
            text: 'Python #5 (no libraries): A retry decorator with exponential backoff + jitter + max attempts.',
          },
          {
            id: 'w1-sat-py6',
            text: 'Python #6 (no libraries): Chunk an iterator into fixed-size batches without loading it all into memory.',
          },
        ],
        artifacts: ['6 Python utilities in coding/'],
      },
      {
        id: 'w1-sun',
        dayLabel: 'Sun',
        title: 'Error-pattern drilling, cheatsheet & Anki build',
        duration: '4 h',
        focus: 'Consolidate weak patterns, produce Week 1 artifacts, and run the 45-min timed checkpoint.',
        drills: [
          {
            id: 'w1-sun-1',
            text: 'Solve 6 SQL problems, all from patterns you got wrong this week.',
            questionRefs: ['C1', 'C2', 'C3', 'C4'],
          },
          {
            id: 'w1-sun-2',
            text: 'Write sql/CHEATSHEET.md in your own words.',
          },
          {
            id: 'w1-sun-3',
            text: "Build 20 Anki cards from the week's errors.",
          },
        ],
        artifacts: ['sql/CHEATSHEET.md', '20 Anki cards'],
      },
    ],
    checkpoint: {
      id: 'cp-w1',
      weekNumber: 1,
      title: 'Week 1 Checkpoint (Sunday, 45 min, timed)',
      criteria:
        'Solve 3 unseen StrataScratch hard problems in 15 min each. Score = number fully correct on first run (out of 3 / scorecard out of 5). < 2 (and < 3/5 on scorecard) → SQL rolls into Week 6 patch list.',
      passThreshold: '≥ 2/3 unseen hard SQL on first run (scorecard ≥ 3/5)',
      questionRefs: ['C1', 'C2', 'C3', 'C4'],
    },
    artifacts: ['sql/CHEATSHEET.md', '6 Python utilities in coding/', '20 Anki cards'],
    sourceScreenshots: ['[008]', '[009]', '[010]', '[011]', '[012]', '[046]'],
  },
  {
    weekNumber: 2,
    title: 'Data modeling + warehouse internals',
    theme:
      'Grain, SCDs, and "why is this table wrong." This is where Staff candidates separate from Senior — a Senior gets the star schema right; a Staff engineer names the mixed-grain trap before being asked.',
    goal:
      'Own Kimball, SCD2 idempotency, Data Vault, Medallion, dbt snapshots, and Snowflake/BigQuery/Redshift pruning. Bank clusters: C10 (Grain & fact design), C11 (SCD & history), C12 (Kimball vs Vault vs Medallion), C13 (Warehouse physical design & pruning).',
    hours: '20.5 h',
    reading: [
      {
        label: 'Kimball Group dimensional modeling techniques',
        url: 'https://www.kimballgroup.com/data-warehouse-business-intelligence-resources/kimball-techniques/dimensional-modeling-techniques/',
        provenance: 'official',
      },
      {
        label: 'dbt Learn catalog (Fundamentals + Advanced Materializations)',
        url: 'https://learn.getdbt.com/catalog',
        provenance: 'official',
      },
      {
        label: 'Pipeline2Insights Week 4 — Data Modelling Pt 1',
        url: 'https://pipeline2insights.substack.com/p/week-433-data-modelling-for-data',
        provenance: 'snippet-indexed',
      },
      {
        label: 'Pipeline2Insights Week 5 — Data Modelling Pt 2',
        url: 'https://pipeline2insights.substack.com/p/week3-data-modelling-interview-questions',
        provenance: 'snippet-indexed',
      },
      {
        label: 'Pipeline2Insights Week 6 — Data Vault',
        url: 'https://pipeline2insights.substack.com/p/week-633-data-vault-data-modelling-interviews-for-data-engineers',
        provenance: 'snippet-indexed',
      },
      {
        label: 'Data Engineer Handbook (Zach Wilson)',
        url: 'https://github.com/DataExpert-io/data-engineer-handbook',
        provenance: 'snippet-indexed',
      },
      {
        label: 'Snowflake micro-partitions & clustering',
        url: 'https://docs.snowflake.com/en/user-guide/tables-clustering-micropartitions',
        provenance: 'official',
      },
      {
        label: 'BigQuery partitioning & clustering',
        url: 'https://cloud.google.com/bigquery/docs/partitioned-tables',
        provenance: 'official',
      },
      {
        label: 'Redshift tuning (DISTKEY/SORTKEY)',
        url: 'https://docs.aws.amazon.com/redshift/latest/dg/c_designing-tables-best-practices.html',
        provenance: 'official',
      },
    ],
    days: [
      {
        id: 'w2-d1',
        dayLabel: 'Drill 1',
        title: 'D2.1 — Model ride-hailing trips end-to-end',
        focus: 'Bank clusters: C10 (Grain & fact design), C12 (Kimball vs Vault vs Medallion).',
        drills: [
          {
            id: 'w2-d2-1',
            text: 'D2.1 Model ride-hailing trips end-to-end → system-design/02-rides-model.md — declare the grain in the first sentence. Facts: fct_trip, fct_trip_status_event. Dims: rider, driver, vehicle, city, date, payment method, promo.',
            questionRefs: ['C10', 'C12'],
          },
        ],
        artifacts: ['system-design/02-rides-model.md'],
      },
      {
        id: 'w2-d2',
        dayLabel: 'Drill 2',
        title: 'D2.2 — Implement SCD2 merge in SQL',
        focus: 'Exactly-one-open-record invariant.',
        drills: [
          {
            id: 'w2-d2-2',
            text: 'D2.2 Implement SCD2 merge in SQL — Idempotent MERGE that can be re-run 5× with identical output. Prove it.',
            questionRefs: ['C11'],
          },
        ],
      },
      {
        id: 'w2-d3',
        dayLabel: 'Drill 3',
        title: 'D2.3 — Break SCD2 merge deliberately',
        focus: 'Out-of-order late records.',
        drills: [
          {
            id: 'w2-d2-3',
            text: 'D2.3 Break it deliberately — Run the SCD2 merge with an out-of-order late record. Document the corruption, then fix with an effective-dating guard.',
            questionRefs: ['C11'],
          },
        ],
      },
      {
        id: 'w2-d4',
        dayLabel: 'Drill 4',
        title: 'D2.4 — Join two SCD2 dims correctly',
        focus: 'Avoid the SCD2 row-explosion trap.',
        drills: [
          {
            id: 'w2-d2-4',
            text: 'D2.4 Join two SCD2 dims correctly — Interval-intersection join; count rows before and after to show the explosion you avoided.',
            questionRefs: ['C11'],
          },
        ],
      },
      {
        id: 'w2-d5',
        dayLabel: 'Drill 5',
        title: 'D2.5 — Mixed-grain detection query',
        focus: 'Detect silent double-counting in fact tables.',
        drills: [
          {
            id: 'w2-d2-5',
            text: 'D2.5 Mixed-grain detection query — Write a query that detects a mixed-grain fact table by comparing COUNT(*) against COUNT(DISTINCT grain_key).',
            questionRefs: ['C10'],
          },
        ],
      },
    ],
    weekend: [
      {
        id: 'w2-sat',
        dayLabel: 'Sat',
        title: 'D2.6 dbt snapshot lab',
        duration: '4 h',
        drills: [
          {
            id: 'w2-d2-6',
            text: 'D2.6 dbt snapshot lab — Build one timestamp-strategy and one check-strategy snapshot; construct a change that the timestamp strategy misses.',
            questionRefs: ['C11', 'C12'],
            links: [
              {
                label: 'dbt Learn catalog',
                url: 'https://learn.getdbt.com/catalog',
                provenance: 'official',
              },
            ],
          },
        ],
      },
      {
        id: 'w2-sun',
        dayLabel: 'Sun',
        title: 'D2.7 Warehouse pruning lab + Week 2 checkpoint',
        duration: '4 h',
        drills: [
          {
            id: 'w2-d2-7',
            text: 'D2.7 Warehouse pruning lab — Same query with and without a clustering key / partition filter; capture bytes scanned for both.',
            questionRefs: ['C13'],
            links: [
              {
                label: 'Snowflake micro-partitions',
                url: 'https://docs.snowflake.com/en/user-guide/tables-clustering-micropartitions',
                provenance: 'official',
              },
              {
                label: 'BigQuery partitioned tables',
                url: 'https://cloud.google.com/bigquery/docs/partitioned-tables',
                provenance: 'official',
              },
              {
                label: 'Redshift table design',
                url: 'https://docs.aws.amazon.com/redshift/latest/dg/c_designing-tables-best-practices.html',
                provenance: 'official',
              },
            ],
          },
        ],
      },
    ],
    checkpoint: {
      id: 'cp-w2',
      weekNumber: 2,
      title: 'Week 2 Checkpoint (45 min, timed, out loud, recorded)',
      criteria:
        '"Model the data warehouse for a food-delivery marketplace. Then: the analytics team says GMV is double-counting. Find it." Score yourself on: declared grain in <60s (1pt), named conformed dims (1pt), chose SCD type with justification (1pt), found the double-count root cause (1pt), proposed a detection test not just a fix (1pt).',
      passThreshold: '≥ 3/5',
      questionRefs: ['C10', 'C11', 'C12', 'C13'],
    },
    artifacts: ['system-design/02-rides-model.md', 'Idempotent SCD2 MERGE + late-record fix', 'dbt snapshots', 'Warehouse pruning bytes comparison'],
    sourceScreenshots: ['[012]', '[013]', '[014]', '[015]', '[016]', '[046]'],
  },
  {
    weekNumber: 3,
    title: 'Spark, lakehouse, and the performance-debug round',
    theme:
      'You will be asked "this job is slow / OOMing — debug it." The answer must be a diagnostic procedure, not a list of tuning flags.',
    goal:
      'Cause the failures deliberately in labs L3.1–L3.8, save Spark UI screenshots, and recite the 7-step diagnostic script cold. Bank clusters: C20 (Spark internals), C21 (Skew & shuffle), C22 (Memory & OOM), C23 (Delta/Iceberg/Hudi), C24 (File formats & layout).',
    hours: '20.5 h',
    reading: [
      {
        label: 'Learning Spark 2nd Ed (free PDF, Ch. 3–7 this week)',
        url: 'https://pages.databricks.com/rs/094-YMS-629/images/LearningSpark2.0.pdf',
        provenance: 'official',
      },
      {
        label: 'Spark SQL performance tuning (AQE + skew join + broadcast)',
        url: 'https://spark.apache.org/docs/latest/sql-performance-tuning.html',
        provenance: 'official',
      },
      {
        label: 'Jacek Laskowski — Spark internals (official-ish, community)',
        url: 'https://japila-books.github.io/apache-spark-internals',
        provenance: 'untagged',
      },
      {
        label: 'Databricks Academy (see 8-course order in §5.2)',
        url: 'https://www.databricks.com/learn/training/home',
        provenance: 'official',
      },
      {
        label: 'Data Engineering with Databricks (~12 h, 4 modules × 4 h)',
        url: 'https://www.databricks.com/training/catalog/data-engineering-with-databricks-911',
        provenance: 'snippet-indexed',
      },
      {
        label: 'Advanced Data Engineering with Databricks (Free)',
        url: 'https://www.databricks.com/training/catalog/advanced-data-engineering-with-databricks-971',
        provenance: 'snippet-indexed',
      },
      {
        label: 'Iceberg: The Definitive Guide (free, Ch. 1–4)',
        url: 'https://hello.dremio.com/wp-apache-iceberg-the-definitive-guide-reg.html',
        provenance: 'official',
      },
      {
        label: 'Delta Lake docs',
        url: 'https://docs.delta.io',
        provenance: 'official',
      },
      {
        label: 'Apache Hudi docs (CoW vs MoR)',
        url: 'https://hudi.apache.org/docs/overview',
        provenance: 'official',
      },
    ],
    days: [
      {
        id: 'w3-l1',
        dayLabel: 'Lab 1',
        title: 'L3.1 — Skew lab',
        focus: 'Cause the skew deliberately and capture Spark UI evidence.',
        drills: [
          {
            id: 'w3-l3-1',
            text: 'L3.1 Skew lab — Generate a key distribution where one key is 60% of rows. Join it. Screenshot the Spark UI stage showing 1 straggler task. Fix with (a) AQE skew join, (b) manual salting. Compare wall-clock for both.',
            questionRefs: ['C21'],
          },
        ],
        artifacts: ['spark/ Spark UI screenshot of straggler task + wall-clock comparison'],
      },
      {
        id: 'w3-l2',
        dayLabel: 'Lab 2',
        title: 'L3.2 — Broadcast lab',
        drills: [
          {
            id: 'w3-l3-2',
            text: 'L3.2 Broadcast lab — Same join with broadcast enabled/disabled. Capture shuffle read bytes for both. Then make the "small" side 2 GB and show the driver OOM.',
            questionRefs: ['C20', 'C21', 'C22'],
          },
        ],
      },
      {
        id: 'w3-l3',
        dayLabel: 'Lab 3',
        title: 'L3.3 — Spill lab',
        drills: [
          {
            id: 'w3-l3-3',
            text: 'L3.3 Spill lab — Force spill by shrinking executor memory. Identify spill in the UI\'s Spill (Memory) / Spill (Disk) columns.',
            questionRefs: ['C22'],
          },
        ],
      },
      {
        id: 'w3-l4',
        dayLabel: 'Lab 4',
        title: 'L3.4 — Partition-count lab',
        drills: [
          {
            id: 'w3-l3-4',
            text: 'L3.4 Partition-count lab — Run the same job with shuffle.partitions = 8, 200, 2000. Plot runtime. Explain the U-curve.',
            questionRefs: ['C21'],
          },
        ],
      },
      {
        id: 'w3-l5',
        dayLabel: 'Lab 5',
        title: 'L3.5 — Cache-hurts lab',
        drills: [
          {
            id: 'w3-l3-5',
            text: 'L3.5 Cache-hurts lab — Construct a case where .cache() makes the job slower (single-pass job + memory pressure evicting shuffle data).',
            questionRefs: ['C22'],
          },
        ],
      },
    ],
    weekend: [
      {
        id: 'w3-sat',
        dayLabel: 'Sat',
        title: 'Lakehouse labs — L3.6 Small-files & L3.7 Iceberg partition evolution',
        duration: '4 h',
        drills: [
          {
            id: 'w3-l3-6',
            text: 'L3.6 Small-files lab — Write 10,000 tiny Parquet files, measure read time, run OPTIMIZE, measure again. Then run VACUUM and explain why time travel broke.',
            questionRefs: ['C23', 'C24'],
          },
          {
            id: 'w3-l3-7',
            text: "L3.7 Iceberg partition evolution — Change a table's partition spec and query across the boundary. Explain what hidden partitioning did for you.",
            questionRefs: ['C23'],
          },
        ],
      },
      {
        id: 'w3-sun',
        dayLabel: 'Sun',
        title: 'L3.8 UDF lab + Diagnostic script recitation + Checkpoint',
        duration: '4 h',
        drills: [
          {
            id: 'w3-l3-8',
            text: 'L3.8 UDF lab — Same transform as Python UDF → Pandas UDF → native Spark SQL expression. Time all three.',
            questionRefs: ['C20'],
          },
          {
            id: 'w3-diag',
            text: 'Recite the 7-step diagnostic script (§5.4) out loud in order: 1. Skew → 2. Spill → 3. Shuffle volume → 4. Partition count → 5. Small files → 6. Physical plan df.explain(True) → 7. Only then tune flags.',
          },
        ],
      },
    ],
    checkpoint: {
      id: 'cp-w3',
      weekNumber: 3,
      title: 'Week 3 Checkpoint (30 min, out loud)',
      criteria:
        '"A nightly Spark job that used to take 40 minutes now takes 4 hours. Nothing in the code changed. Walk me through your investigation." Score on: asked about data volume change first (1pt), named skew as a hypothesis with how to confirm (1pt), named small-files/compaction (1pt), mentioned checking the physical plan diff (1pt), proposed a monitoring fix so it\'s caught earlier next time (1pt – this is the Staff point).',
      passThreshold: '≥ 3/5',
      questionRefs: ['C20', 'C21', 'C22', 'C23', 'C24'],
    },
    artifacts: ['spark/ notebooks + Spark UI screenshots (skew, broadcast OOM, spill, U-curve, small-files OPTIMIZE/VACUUM, UDF benchmarks)'],
    sourceScreenshots: ['[016]', '[017]', '[018]', '[019]', '[046]'],
  },
  {
    weekNumber: 4,
    title: 'Streaming, orchestration, and pipeline reliability',
    theme:
      'Exactly-once, late data, and backfills. Uber, LinkedIn, Confluent, Atlassian, and Walmart all probe here hard.',
    goal:
      'Run hands-on failure labs L4.1–L4.7 and write 1-page designs for D4.1–D4.5. Bank clusters: C30 (Kafka internals & semantics), C31 (Flink/time & state), C32 (CDC & schema evolution), C33 (Orchestration & idempotency), C34 (Real-time OLAP serving).',
    hours: '20.5 h',
    reading: [
      {
        label: 'Confluent Developer free courses (Kafka Fundamentals → Internals → Streams)',
        url: 'https://developer.confluent.io/courses',
        provenance: 'official',
      },
      {
        label: 'Kafka: The Definitive Guide (free PDF, Ch. 3–7)',
        url: 'https://www.confluent.io/wp-content/uploads/confluent-kafka-definitive-guide-complete.pdf',
        provenance: 'official',
      },
      {
        label: 'Designing Event-Driven Systems (free)',
        url: 'https://www.confluent.io/designing-event-driven-systems',
        provenance: 'official',
      },
      {
        label: 'Flink docs (concepts: time, watermarks, state, checkpointing)',
        url: 'https://nightlies.apache.org/flink/flink-docs-stable/docs/concepts/overview',
        provenance: 'official',
      },
      {
        label: 'Debezium docs (CDC internals)',
        url: 'https://debezium.io/documentation',
        provenance: 'official',
      },
      {
        label: 'Apache Pinot docs (Real-time OLAP)',
        url: 'https://docs.pinot.apache.org',
        provenance: 'official',
      },
      {
        label: 'Pipeline2Insights Week 23 — Real-Time',
        url: 'https://pipeline2insights.substack.com/p/week-2334-real-time-processing-for-data-engineering-interview',
        provenance: 'snippet-indexed',
      },
      {
        label: 'Pipeline2Insights Week 16 — Orchestration',
        url: 'https://pipeline2insights.substack.com/p/week-16-34-data-pipelines-and-orchestration-for-data-engineering-interviews-part1',
        provenance: 'snippet-indexed',
      },
      {
        label: 'Stephane Maarek — Kafka for Beginners v3',
        url: 'https://www.udemy.com/course/apache-kafka',
        provenance: 'snippet-indexed',
      },
    ],
    days: [
      {
        id: 'w4-mon',
        dayLabel: 'Mon',
        title: 'Kafka durability + D4.1 trending dishes design',
        drills: [
          {
            id: 'w4-l4-1',
            text: 'L4.1 Local Kafka (Docker) — produce with acks=1, kill the leader mid-write, prove data loss. Repeat with acks=all + min.insync.replicas=2. Output: A written failure-mode note in streaming/.',
            questionRefs: ['C30'],
          },
          {
            id: 'w4-d4-1',
            text: 'D4.1 (25 min out loud, then write 1 page): Near-real-time trending dishes per city (this is a real Uber Hyderabad question — Q73 in the bank).',
            questionRefs: ['Q73', 'C34'],
          },
        ],
        artifacts: ['streaming/ failure-mode note', '1-page D4.1 design'],
      },
      {
        id: 'w4-tue',
        dayLabel: 'Tue',
        title: 'Rebalance storms + D4.2 fraud detection design',
        drills: [
          {
            id: 'w4-l4-2',
            text: 'L4.2 Trigger a rebalance storm: set max.poll.interval.ms too low with slow processing. Observe. Fix with cooperative-sticky. Output: Config diff + observation log.',
            questionRefs: ['C30'],
          },
          {
            id: 'w4-d4-2',
            text: 'D4.2 (25 min out loud, then write 1 page): Fraud detection on card transactions, sub-second decision, with a feature store.',
            questionRefs: ['C31', 'C34'],
          },
        ],
        artifacts: ['Config diff + observation log', '1-page D4.2 design'],
      },
      {
        id: 'w4-wed',
        dayLabel: 'Wed',
        title: 'Kafka transactions + D4.3 exactly-once OLTP → lakehouse',
        drills: [
          {
            id: 'w4-l4-3',
            text: 'L4.3 Exactly-once: build a consume–transform–produce loop with transactional.id. Kill it mid-transaction. Prove no duplicates downstream. Output: Working code.',
            questionRefs: ['C30'],
          },
          {
            id: 'w4-d4-3',
            text: 'D4.3 (25 min out loud, then write 1 page): Exactly-once order-events pipeline from OLTP → lakehouse.',
            questionRefs: ['C30', 'C32'],
          },
        ],
        artifacts: ['Working transactional consume-transform-produce code', '1-page D4.3 design'],
      },
      {
        id: 'w4-thu',
        dayLabel: 'Thu',
        title: 'Flink watermarks & late data + D4.4 CDC platform',
        drills: [
          {
            id: 'w4-l4-4',
            text: 'L4.4 Flink: windowed aggregation with out-of-order events; tune watermark delay; show records dropped vs allowed-lateness side output. Output: Chart of dropped-events vs watermark delay.',
            questionRefs: ['C31'],
          },
          {
            id: 'w4-d4-4',
            text: 'D4.4 (25 min out loud, then write 1 page): Change-data-capture platform serving 500 source tables with schema evolution.',
            questionRefs: ['C32'],
          },
        ],
        artifacts: ['Chart of dropped-events vs watermark delay', '1-page D4.4 design'],
      },
      {
        id: 'w4-fri',
        dayLabel: 'Fri',
        title: 'Debezium CDC + D4.5 multi-region Kafka DR',
        drills: [
          {
            id: 'w4-l4-5',
            text: 'L4.5 CDC: Postgres → Debezium → Kafka. Do an UPDATE and a DELETE; inspect the envelope (before/after/op). Explain tombstones. Output: Annotated message samples.',
            questionRefs: ['C32'],
          },
          {
            id: 'w4-d4-5',
            text: 'D4.5 (25 min out loud, then write 1 page): Multi-region Kafka with disaster recovery (MirrorMaker 2, active-active vs active-passive).',
            questionRefs: ['C30'],
          },
        ],
        artifacts: ['Annotated Debezium message samples', '1-page D4.5 design'],
      },
    ],
    weekend: [
      {
        id: 'w4-sat',
        dayLabel: 'Sat',
        title: 'Orchestration reliability labs — L4.6 Airflow & L4.7 dbt',
        duration: '4 h',
        drills: [
          {
            id: 'w4-l4-6',
            text: 'L4.6 Airflow backfill: write a DAG that is genuinely idempotent (delete-insert by partition), then a non-idempotent one. Backfill both twice. Diff the row counts. Output: Two DAGs + proof.',
            questionRefs: ['C33'],
          },
          {
            id: 'w4-l4-7',
            text: 'L4.7 dbt incremental with a late-arriving-data window (lookback). Show what breaks without the lookback. Output: Model + before/after.',
            questionRefs: ['C33'],
          },
        ],
        artifacts: ['Two Airflow DAGs + row-count proof', 'dbt incremental model + before/after'],
      },
      {
        id: 'w4-sun',
        dayLabel: 'Sun',
        title: 'Real-time OLAP synthesis + Week 4 checkpoint',
        duration: '4 h',
        drills: [
          {
            id: 'w4-sun-1',
            text: 'Review Pinot (controller/broker/server, minion, upserts, hybrid tables), Druid, and ClickHouse (MergeTree, primary key vs sorting key, materialized views) against D4.1 and D4.2.',
            questionRefs: ['C34'],
          },
          {
            id: 'w4-sun-2',
            text: 'Run Week 4 checkpoint (45 min) + update weekly-log.md and add Anki cards from streaming mistakes.',
          },
        ],
      },
    ],
    checkpoint: {
      id: 'cp-w4',
      weekNumber: 4,
      title: 'Week 4 Checkpoint (45 min)',
      criteria:
        'Design an end-to-end streaming pipeline with an explicit exactly-once claim. Then defend: "where exactly does your exactly-once guarantee break?" A Staff answer names the boundary (usually the external sink) and describes idempotent writes or a two-phase commit sink.',
      passThreshold: '≥ 3/5',
      questionRefs: ['C30', 'C31', 'C32', 'C33', 'C34'],
    },
    artifacts: ['streaming/ failure-mode notes & configs', 'D4.1–D4.5 1-page designs', 'Labs L4.1–L4.7 outputs'],
    sourceScreenshots: ['[019]', '[020]', '[021]', '[022]', '[023]', '[046]'],
  },
  {
    weekNumber: 5,
    title: 'The GenAI / LLM / Agents module (the new round)',
    theme:
      'Since 2025, senior DE loops at data-platform companies have added an AI round. You do not need to be an ML researcher. You need to be the engineer who can productionize an LLM system — which is exactly a data engineering problem wearing a new hat.',
    goal:
      'Build all 4 labs (G1–G4), memorize the 7 cold answers (§7.6), and drill bank clusters C40–C48 (Q1–Q74 in the GenAI / LLM / Agents tab).',
    hours: '20.5 h',
    reading: [
      {
        label: 'DeepLearning.AI short courses (Advanced RAG ~1 h, AI Agents in LangGraph ~1.5 h, Agentic RAG with LlamaIndex ~1.5 h, Knowledge Graphs for RAG ~1.5 h)',
        url: 'https://www.deeplearning.ai/short-courses',
        provenance: 'official',
      },
      {
        label: 'Hugging Face Agents Course (~6 h)',
        url: 'https://huggingface.co/learn/agents-course',
        provenance: 'official',
      },
      {
        label: 'Chip Huyen — AI Engineering + blog (~2 h blog)',
        url: 'https://huyenchip.com/blog',
        provenance: 'official',
      },
      {
        label: 'Uber QueryGPT (NL→SQL at scale)',
        url: 'https://www.uber.com/en-IN/blog/query-gpt',
        provenance: 'official',
      },
      {
        label: 'CIDR 2024 — "NL2SQL is a solved problem... Not!"',
        url: 'https://cidrdb.org/cidr2024/papers/p74-floratou.pdf',
        provenance: 'official',
      },
      {
        label: 'LangGraph docs',
        url: 'https://langchain-ai.github.io/langgraph',
        provenance: 'official',
      },
      {
        label: 'Anthropic MCP',
        url: 'https://modelcontextprotocol.io',
        provenance: 'official',
      },
      {
        label: 'RAGAS (eval framework)',
        url: 'https://docs.ragas.io',
        provenance: 'official',
      },
      {
        label: 'Langfuse (observability)',
        url: 'https://langfuse.com/docs',
        provenance: 'official',
      },
    ],
    days: [
      {
        id: 'w5-mon',
        dayLabel: 'Mon',
        title: 'Advanced RAG course + Q1–Q12',
        duration: '2.5 h',
        drills: [
          {
            id: 'w5-mon-1',
            text: 'Morning (45 min): 2 SQL (maintenance reps).',
          },
          {
            id: 'w5-mon-2',
            text: 'Deep-dive (50 min): DeepLearning.AI Advanced RAG course.',
            links: [
              {
                label: 'deeplearning.ai/short-courses',
                url: 'https://www.deeplearning.ai/short-courses',
                provenance: 'official',
              },
            ],
          },
          {
            id: 'w5-mon-3',
            text: 'Evening (30 min): Bank Q1–Q12 out loud (RAG design).',
            questionRefs: ['Q1–Q12', 'C40'],
          },
        ],
      },
      {
        id: 'w5-tue',
        dayLabel: 'Tue',
        title: 'Lab G1 part 1 (ingestion + 3 chunkers) + Q13–Q20',
        duration: '2.5 h',
        drills: [
          {
            id: 'w5-tue-1',
            text: 'Morning (45 min): 2 SQL (maintenance reps).',
          },
          {
            id: 'w5-tue-2',
            text: 'Deep-dive: Lab G1 part 1 (Production-shaped RAG, 4 h total) — Ingest 500 mixed PDFs/DOCX/PPTX. Implement three chunking strategies (fixed 512-token, recursive, structure-aware/markdown) and measure against a 30-question golden set. Per-chunk metadata: {doc_id, chunk_id, model_name, model_version, embedding_timestamp, source_hash, acl_group}.',
            questionRefs: ['C40', 'C41'],
          },
          {
            id: 'w5-tue-3',
            text: 'Evening (30 min): Bank Q13–Q20 (embedding pipelines).',
            questionRefs: ['Q13–Q20', 'C41'],
          },
        ],
      },
      {
        id: 'w5-wed',
        dayLabel: 'Wed',
        title: 'Lab G1 part 2 (hybrid + reranker + golden-set table) + Q21–Q26',
        duration: '2.5 h',
        drills: [
          {
            id: 'w5-wed-1',
            text: 'Morning (45 min): 1 SQL + 1 Python.',
          },
          {
            id: 'w5-wed-2',
            text: 'Deep-dive: Lab G1 part 2 — Hybrid retrieval: BM25 + dense, fused with RRF. Add a cross-encoder reranker, with a latency measurement for reranking 50 candidates. ACL pre-filtering at ANN search time (not post-filter). Deliverable: a table of retrieval MRR / NDCG@5 per chunking strategy. This single table is the most interview-useful artifact in the whole 6 weeks.',
            questionRefs: ['C40', 'C42'],
          },
          {
            id: 'w5-wed-3',
            text: 'Evening (30 min): Bank Q21–Q26 (vector DBs, HNSW vs IVF).',
            questionRefs: ['Q21–Q26', 'C42'],
          },
        ],
        artifacts: ['genai/ Lab G1 table of retrieval MRR / NDCG@5 per chunking strategy'],
      },
      {
        id: 'w5-thu',
        dayLabel: 'Thu',
        title: 'Lab G2 (embedding migration) + Q36–Q42',
        duration: '2.5 h',
        drills: [
          {
            id: 'w5-thu-1',
            text: 'Morning (45 min): 1 SQL.',
          },
          {
            id: 'w5-thu-2',
            text: 'Deep-dive: Lab G2 — Embedding migration (2 h). Re-embed the corpus with a second model using the four-step runbook: dual-write with version tags → shadow index → A/B validate recall on the golden set → atomic flip of both the query embedder and the index. Then answer out loud: "what happens if you flip the index but forget the query embedder?"',
            questionRefs: ['C41'],
          },
          {
            id: 'w5-thu-3',
            text: 'Evening (30 min): Bank Q36–Q42 (cost & latency).',
            questionRefs: ['Q36–Q42', 'C45'],
          },
        ],
        artifacts: ['genai/ Lab G2 embedding migration runbook'],
      },
      {
        id: 'w5-fri',
        dayLabel: 'Fri',
        title: 'Lab G3 (RAGAS + Langfuse + CI gate) + Q43–Q50',
        duration: '2.5 h',
        drills: [
          {
            id: 'w5-fri-1',
            text: 'Morning (45 min): 1 SQL.',
          },
          {
            id: 'w5-fri-2',
            text: 'Deep-dive: Lab G3 — Eval + observability harness (3 h). Wire RAGAS (Faithfulness, Answer Relevancy, Context Precision, Context Recall) into a script. Instrument the pipeline with Langfuse traces capturing chunk IDs and similarity scores per node. Then deliberately degrade retrieval precision 15% and show the faithfulness score move. Build it as a CI quality gate: fail the build if faithfulness regresses >5% vs baseline.',
            questionRefs: ['C43'],
            links: [
              {
                label: 'docs.ragas.io',
                url: 'https://docs.ragas.io',
                provenance: 'official',
              },
              {
                label: 'langfuse.com/docs',
                url: 'https://langfuse.com/docs',
                provenance: 'official',
              },
            ],
          },
          {
            id: 'w5-fri-3',
            text: 'Evening (30 min): Bank Q43–Q50 (eval & observability).',
            questionRefs: ['Q43–Q50', 'C43'],
          },
        ],
        artifacts: ['genai/ Lab G3 RAGAS + Langfuse + CI quality gate'],
      },
    ],
    weekend: [
      {
        id: 'w5-sat',
        dayLabel: 'Sat',
        title: 'Lab G4 (LangGraph agent + guardrails) + Q27–Q35',
        duration: '4 h',
        drills: [
          {
            id: 'w5-sat-1',
            text: 'Lab G4 — Agent with guardrails (3 h). A LangGraph agent with two tools (a read-only SQL tool over a local Postgres, and a summarizer). Requirements: reducer defined on every state field written by parallel branches (otherwise: silent last-write-wins corruption); checkpointing before every side-effecting call (durable execution, not naive retry); idempotency keys on tool calls; retry decision tree (transient → backoff+jitter; permanent → fail fast + alert; partial → compensating action); output guardrail (PII NER scan + off-topic check before returning). Then break it: inject a prompt-injection string inside a retrieved document and show your defense catching it.',
            questionRefs: ['C46'],
            links: [
              {
                label: 'langchain-ai.github.io/langgraph',
                url: 'https://langchain-ai.github.io/langgraph',
                provenance: 'official',
              },
            ],
          },
          {
            id: 'w5-sat-2',
            text: 'Evening: Bank Q27–Q35 (agentic).',
            questionRefs: ['Q27–Q35', 'C46'],
          },
        ],
        artifacts: ['genai/ Lab G4 LangGraph agent + prompt-injection defense demo'],
      },
      {
        id: 'w5-sun',
        dayLabel: 'Sun',
        title: 'NL2SQL study + Q51–Q70 + 7 answers memorized cold',
        duration: '4 h',
        drills: [
          {
            id: 'w5-sun-1',
            text: 'NL2SQL study: read Uber QueryGPT blog + CIDR 2024 paper; sketch your own NL2SQL design.',
            links: [
              {
                label: 'uber.com/en-IN/blog/query-gpt',
                url: 'https://www.uber.com/en-IN/blog/query-gpt',
                provenance: 'official',
              },
              {
                label: 'CIDR 2024 NL2SQL paper',
                url: 'https://cidrdb.org/cidr2024/papers/p74-floratou.pdf',
                provenance: 'official',
              },
            ],
            questionRefs: ['C44'],
          },
          {
            id: 'w5-sun-2',
            text: 'Bank Q51–Q61 (NL2SQL + data platform for AI) + Q62–Q70 (behavioral GenAI).',
            questionRefs: ['Q51–Q61', 'Q62–Q70', 'C44', 'C47', 'C48'],
          },
          {
            id: 'w5-sun-3',
            text: 'Memorize cold all 7 answers in §7.6: Chunking · Why hybrid search · Embedding upgrade · Freshness · Retrieval vs generation failure · Multi-tenant isolation · Prompt-injection defense on a tool-using agent.',
          },
        ],
        artifacts: ['NL2SQL architecture sketch'],
      },
    ],
    checkpoint: {
      id: 'cp-w5',
      weekNumber: 5,
      title: 'Week 5 Checkpoint (45 min, from §11 scorecard)',
      criteria:
        'RAG design + retrieval-vs-generation diagnosis, 45 min. Defend chunking, hybrid BM25+dense+RRF, ACL pre-filtering, embedding migration runbook, and how High Context Precision + low Faithfulness indicates generation hallucination. Score < 3/5 → rolls into Week 6 patch list.',
      passThreshold: '≥ 3/5',
      questionRefs: ['C40–C48', 'Q1–Q74'],
    },
    artifacts: [
      'Lab G1 MRR / NDCG@5 golden-set table',
      'Lab G2 embedding migration runbook',
      'Lab G3 RAGAS + Langfuse + CI gate',
      'Lab G4 LangGraph agent + prompt-injection test',
      'NL2SQL design sketch',
    ],
    sourceScreenshots: ['[023]', '[024]', '[025]', '[026]', '[027]', '[028]', '[029]', '[030]', '[031]', '[032]', '[046]'],
  },
  {
    weekNumber: 6,
    title: 'System design synthesis, behavioral surge, and mock loops',
    theme: 'Stop learning. Start performing. This week is almost entirely output.',
    goal:
      'Complete 8 timed 45-min system designs (SD1–SD8) using the Google design-doc template, write & rehearse 12 behavioral STAR stories, run 4 mocks + full simulated loop on Saturday, and load company-specific mapping (§8.5).',
    hours: '20.5 h',
    reading: [
      {
        label: 'Google Design Docs template (industrialempathy.com)',
        url: 'https://industrialempathy.com/posts/design-docs-at-google',
        provenance: 'snippet-indexed',
      },
      {
        label: 'Hello Interview — Staff-level system design',
        url: 'https://hellointerview.com/blog/staff-level-system-design',
        provenance: 'snippet-indexed',
      },
      {
        label: 'DE-STAR method (datavidhya.com)',
        url: 'https://datavidhya.com/learn/behavioral/foundations/star-method',
        provenance: 'snippet-indexed',
      },
      {
        label: 'StaffEng (Will Larson, Staff Engineer; Tanya Reilly, The Staff Engineer\'s Path)',
        url: 'https://staffeng.com',
        provenance: 'untagged',
      },
      {
        label: 'Data Engineer Portfolio Review Checklist 2026',
        url: 'https://dataengineeracademy.com/blog/data-engineer-portfolio-review-checklist-2026-what-hiring-managers-actually-score',
        provenance: 'snippet-indexed',
      },
      {
        label: 'Preplaced (India mentors from Walmart/Google/Amazon)',
        url: 'https://preplaced.in',
        provenance: 'snippet-indexed',
      },
      {
        label: 'DataDriven.io DE mock interview (free 4-round format)',
        url: 'https://datadriven.io/data-engineer-mock-interview',
        provenance: 'snippet-indexed',
      },
      {
        label: 'Exponent practice (peer + AI behavioral)',
        url: 'https://tryexponent.com/practice',
        provenance: 'snippet-indexed',
      },
      {
        label: 'interviewing.io',
        url: 'https://interviewing.io',
        provenance: 'snippet-indexed',
      },
    ],
    days: [
      {
        id: 'w6-mon',
        dayLabel: 'Mon',
        title: 'SD1 + SD2 · Stories 1–4 · Anki',
        drills: [
          {
            id: 'w6-sd1',
            text: 'SD1 (45 min, recorded): Near-real-time trending items per city (Uber Hyderabad, Q73). Signature trap: Window-size tradeoff + hot-city skew + cold start.',
            questionRefs: ['Q73'],
          },
          {
            id: 'w6-sd2',
            text: 'SD2 (45 min, recorded): Event-driven CDC platform for 500 source tables. Signature trap: Schema evolution + backfill without starving live ingest.',
          },
          {
            id: 'w6-st-1-4',
            text: 'Write stories 1–4: (1) Largest technical scope (platform, not pipeline); (2) Cross-team influence without authority; (3) Production incident you led; (4) Decision with incomplete data.',
          },
          {
            id: 'w6-mon-anki',
            text: '15 min Anki review.',
          },
        ],
        artifacts: ['system-design/ SD1 & SD2', 'behavioral/ stories 1–4'],
      },
      {
        id: 'w6-tue',
        dayLabel: 'Tue',
        title: 'SD3 + SD4 · Stories 5–8 · Mock #1',
        drills: [
          {
            id: 'w6-sd3',
            text: 'SD3 (45 min, timed, out loud): A/B experimentation metrics platform. Signature trap: Grain of the exposure fact; late-arriving exposures.',
          },
          {
            id: 'w6-sd4',
            text: 'SD4 (45 min, timed, out loud): Fraud detection sub-second with a feature store. Signature trap: Training-serving skew; point-in-time correctness.',
          },
          {
            id: 'w6-st-5-8',
            text: 'Write stories 5–8: (5) Disagreement with a senior stakeholder; (6) A project that failed; (7) Raising the quality bar on something accepted; (8) Mentoring / multiplying other engineers.',
          },
          {
            id: 'w6-mock-1',
            text: 'Mock #1 (SQL, peer). Log performance 1–5, mistakes, and follow-ups in mock-interview log (§2.2).',
          },
        ],
        artifacts: ['system-design/ SD3 & SD4', 'behavioral/ stories 5–8'],
      },
      {
        id: 'w6-wed',
        dayLabel: 'Wed',
        title: 'SD5 + SD6 · Stories 9–12 · Mock #2',
        drills: [
          {
            id: 'w6-sd5',
            text: 'SD5 (45 min, timed, out loud): Multi-tenant usage-metering & billing pipeline. Signature trap: Exactly-once and reconciliation; you cannot double-bill.',
          },
          {
            id: 'w6-sd6',
            text: 'SD6 (45 min, timed, out loud): Data quality / observability platform across 10k tables. Signature trap: Cost of checks; anomaly detection vs static thresholds.',
          },
          {
            id: 'w6-st-9-12',
            text: 'Write stories 9–12: (9) Migration with zero downtime; (10) Cost / efficiency win with counterfactual; (11) Pushing back on a bad requirement; (12) AI/LLM project decision (build vs buy, or one that underperformed — see bank Q62–Q67).',
            questionRefs: ['Q62–Q67'],
          },
          {
            id: 'w6-mock-2',
            text: 'Mock #2 (system design, human). Remember: AI mocks cannot catch mumbling through trade-offs or failing to pause for redirection.',
          },
        ],
        artifacts: ['system-design/ SD5 & SD6', 'behavioral/ stories 9–12'],
      },
      {
        id: 'w6-thu',
        dayLabel: 'Thu',
        title: 'SD7 + SD8 (GenAI) · Rehearse stories · Mock #3',
        drills: [
          {
            id: 'w6-sd7',
            text: 'SD7 (45 min, timed, out loud): Enterprise RAG over internal docs with ACLs (Q1, Q26). Signature trap: ACL pre-filter; freshness SLA; embedding versioning.',
            questionRefs: ['Q1', 'Q26'],
          },
          {
            id: 'w6-sd8',
            text: 'SD8 (45 min, timed, out loud): NL-to-SQL assistant over the warehouse (Q51–Q55). Signature trap: Schema selection funnel; semantic layer; governance inheritance.',
            questionRefs: ['Q51–Q55'],
          },
          {
            id: 'w6-rehearse',
            text: 'Rehearse stories out loud, 3 min each, recorded; cut every one to ≤3 min (Situation ~20%, Task ~10%, Action ~60%, Result ~20%).',
          },
          {
            id: 'w6-mock-3',
            text: 'Mock #3 (behavioral).',
          },
        ],
        artifacts: ['system-design/ SD7 & SD8', 'Recorded ≤3 min behavioral stories'],
      },
      {
        id: 'w6-fri',
        dayLabel: 'Fri',
        title: 'Patch list · Company-specific mapping · Mock #4',
        drills: [
          {
            id: 'w6-patch',
            text: 'Patch list — drill the 3 weakest checkpoint topics from Weeks 1–5.',
          },
          {
            id: 'w6-company-map',
            text: 'Company-specific mapping (§8.5): Amazon (LPs, Bar Raiser), Meta (Ownership 30 min), Google (HC, GCA/RRK/Googleyness/Leadership), Microsoft (T-SQL, Azure, AA round), Databricks (take-home, concurrency, 6 values, references), Snowflake, Confluent, Uber/Atlassian/ThoughtSpot India (Q72–Q74).',
            questionRefs: ['Q72', 'Q73', 'Q74'],
          },
          {
            id: 'w6-mock-4',
            text: 'Mock #4 (full loop if available).',
          },
        ],
      },
    ],
    weekend: [
      {
        id: 'w6-sat',
        dayLabel: 'Sat',
        title: 'Full simulated loop (back to back, no breaks)',
        duration: '~3.25 h + rest',
        drills: [
          {
            id: 'w6-sat-loop',
            text: 'Full simulated loop: SQL 45 min → coding 45 min → design 60 min → behavioral 45 min, back to back, no breaks.',
          },
          {
            id: 'w6-sat-score',
            text: 'Score every round 1–5. Rest.',
          },
        ],
      },
      {
        id: 'w6-sun',
        dayLabel: 'Sun',
        title: 'Review recordings, light Anki, rest',
        drills: [
          {
            id: 'w6-sun-1',
            text: 'Review the recordings. Fix only the top 3 issues.',
          },
          {
            id: 'w6-sun-2',
            text: 'Light Anki.',
          },
          {
            id: 'w6-sun-3',
            text: 'Stop. Sleep.',
          },
        ],
      },
    ],
    checkpoint: {
      id: 'cp-w6',
      weekNumber: 6,
      title: 'Week 6 Checkpoint (Full simulated loop, all four rounds)',
      criteria:
        'SQL 45 min → coding 45 min → design 60 min → behavioral 45 min, back to back, no breaks. Score every round 1–5. Review recordings and fix only the top 3 issues.',
      passThreshold: '≥ 3/5 on every round',
    },
    artifacts: ['system-design/ SD1–SD8 design docs', 'behavioral/ 12 STAR stories (6–8 cold)', '4 mock logs + full simulated loop recording'],
    sourceScreenshots: ['[032]', '[033]', '[034]', '[035]', '[036]', '[037]', '[038]', '[039]', '[046]'],
  },
];
