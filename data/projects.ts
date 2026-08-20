export type Pill = {
  label: string;
};

export type SpecRow = {
  term: string;
  detail: string;
};

export type Metric = {
  value: string;
  suffix?: string;
  label: string;
};

export type TableRow = {
  cell: string[];
};

export type Chapter = {
  kicker: string;
  title: string;
  lead?: string;
  paragraphs?: string[];
  quote?: string;
  quoteBy?: string;
  bullets?: { title: string; body: string }[];
  pills?: string[];
  tableTitle?: string;
  tableHead?: string[];
  table?: TableRow[];
};

export type Project = {
  slug: string;
  index: string;
  title: string;
  productKind: string;
  tagline: string;
  url: string;
  visitLabel: string;
  color: string;
  softColor: string;
  gradient: string;
  chips: string[];
  role: string;
  scope: string;
  market: string;
  stack: string[];
  strategy: string;
  metrics: Metric[];
  chapters: Chapter[];
  bottomLine: string;
  takeaways: { keep: string[]; iterate: string[] };
  decided: string;
  version: string;
};

export const projects: Project[] = [
  {
    slug: "sabiquot",
    index: "01",
    title: "SabiQuot",
    productKind: "Collaborative Invoicing Platform",
    tagline:
      "Turning invoice PDFs into a negotiation-first deal room for Nigerian SMEs — the middle of the B2B deal nobody owned.",
    url: "https://www.sabiquot.com/",
    visitLabel: "Visit SabiQuot",
    color: "#D6FF3F",
    softColor: "rgba(214,255,63,0.08)",
    gradient: "from-[#D6FF3F]/30 via-[#D6FF3F]/5 to-transparent",
    chips: ["From-scratch", "Solo PM + Design", "Production"],
    role: "Solo Product Lead — PM + Product Design, MVP to production, Nigerian + global SME market",
    scope:
      "23 features shipped · 48 test cases · 45 passed · 0 critical defects · live on production",
    market: "B2B invoicing for SMEs, agencies, consultants & freelancers issuing high-value invoices",
    stack: [
      "Figma",
      "AI mockup tools",
      "React + Vite",
      "Supabase (PostgreSQL)",
      "jsPDF",
      "SheetJS",
      "Vercel",
    ],
    strategy:
      "Don't take on invoice.ng feature-for-feature. Own the negotiation-first workflow instead — position as 'agree on the invoice, then get paid'.",
    metrics: [
      { value: "<2", suffix: "min", label: "invoice creation (user-timed)" },
      { value: "45/45", label: "executed tests passed" },
      { value: "0", label: "critical or high defects" },
      { value: "Live", label: "on production via Vercel" },
    ],
    chapters: [
      {
        kicker: "Problem & Context",
        title: "A one-way PDF drop",
        lead:
          "Nigeria's invoicing market is owned by payment-first incumbents — invoice.ng alone claims 50,000+ customers behind a freemium subscription.",
        paragraphs: [
          "These tools promise 'get paid faster', but they treat invoicing as a one-way PDF drop: create → send → hope. The unserved gap is the middle of the deal — 60–70% of B2B invoices involve back-and-forth negotiation before finalization, yet that entire workflow happens in email chains, spreadsheets, and WhatsApp threads.",
          "A structured competitive analysis against invoice.ng (feature matrix, UX flow comparison, pricing review) exposed clear whitespace: real-time preview, signature capture, Excel export, guest access — and, most critically, no platform on the market owns collaborative negotiation.",
        ],
        quote:
          "60–70% of B2B invoices involve negotiation before finalization — yet that workflow lives in email chains, spreadsheets, and WhatsApp.",
        bullets: [
          {
            title: "Target persona",
            body: "B2B service providers — agencies, consultants, contractors — plus freelancers issuing high-value invoices (₦500k+) where pricing is routinely negotiated.",
          },
          {
            title: "Payment-first gap",
            body: "Incumbents equate value with collecting money faster; the actual friction is agreeing on the invoice at all.",
          },
        ],
      },
      {
        kicker: "Strategy & Trade-offs",
        title: "Win the middle of the deal",
        lead:
          "Position SabiQuot as the negotiation-first collaborative platform — the differentiator is owning the deal-finalization phase, not the payment phase.",
        paragraphs: [
          "Feature-parity head-on with invoice.ng (Paystack, email/SMS delivery, FIRS tax compliance, payment reminders) was deprioritized on RICE — high effort, long backend timelines, and zero differentiation in a crowded space. Chasing parity first would have produced a slower, me-too product.",
        ],
        tableTitle: "Where we invested instead",
        tableHead: ["Decision", "Rationale"],
        table: [
          {
            cell: [
              "Guest mode first (Kano: delight)",
              "Full invoice creation with no account; sign-up prompt only at save/export. Drastically lowers the barrier to entry vs. incumbents who gate the builder behind a sign-up.",
            ],
          },
          {
            cell: [
              "Negotiation workflow (RICE: highest impact)",
              "Per-line-item pricing, collective counter-offers, full audit timeline, inline builder re-PDF. A defensible moat — no Nigerian (or most global) competitor does this.",
            ],
          },
          {
            cell: [
              "Real-time preview (satisfier → delight)",
              "Every keystroke reflects in the live invoice preview — eliminates the submit-and-wait pattern.",
            ],
          },
          {
            cell: [
              "Scoped out: payments, delivery, tax compliance",
              "Deferred to a Phase-1 roadmap (P0) to protect speed-to-market; documented rather than ignored.",
            ],
          },
        ],
      },
      {
        kicker: "AI Prototyping & Intentional Design",
        title: "Mockups that carried the spec",
        lead:
          "AI-accelerated prototyping moved us from strategy to a spec-annotated, interactive product without burning engineering cycles on throwaway code.",
        paragraphs: [
          "The mockups carried the product spec inside them — not just visual screens, but complete flows and edge cases. Four full journeys designed up front: guest → create → preview → signup prompt; signed-in → builder → history → load-into-builder; negotiate → collective counter-offer → inline re-PDF; request → pre-filled builder.",
        ],
        bullets: [
          {
            title: "Intentional UX logic",
            body: "Real-time preview driven by a single invoice state; status lifecycle Draft → Saved → Submitted → Negotiating → Approved → Rejected; one action per button to reduce cognitive load for non-technical users.",
          },
          {
            title: "Edge cases baked in",
            body: "Empty states with helpful microcopy, loading and error states, guest vs. authenticated permission gating, and a 9-step guided onboarding tour with keyboard navigation and scroll-lock so first-time users never bounce on confusion.",
          },
          {
            title: "Design system decisions",
            body: "Navy (#1A1A2E) + yellow (#FFFA71) brand theme, 4 responsive breakpoints (1024/768/640/480), accessibility-minded touch targets.",
          },
        ],
      },
      {
        kicker: "Execution & Alignment",
        title: "The visual spec as source of truth",
        lead:
          "Every screen mapped to a user flow, a business requirement (BR-1 through BR-8), and an acceptance criterion — engineering and QA never had to interpret intent.",
        paragraphs: [
          "23 features delivered across the register — from invoice builder to RFQ management, negotiation timeline, and onboarding — each with a stated business purpose and impacted roles. QA rigor: 48 test cases executed, 45 passed, 0 failed, 2 blocked; 17 features validated, 16 passed. Zero critical or high-severity defects across the release.",
        ],
        bullets: [
          {
            title: "Execution pivots & constraints",
            body: "Backend not deployed at launch → email delivery blocked, guest data stored in localStorage (accepted risk with a documented migration path).",
          },
          {
            title: "Negotiation shipped on mock data",
            body: "De-risked the UI/UX before wiring the API.",
          },
          {
            title: "Defect triage",
            body: "5 defects resolved pre-launch — including a production-only TDZ build error and a landing-page flash from navigation state re-init. Each logged with impact, workaround, and a future enhancement.",
          },
        ],
      },
      {
        kicker: "Impact & Key Learnings",
        title: "A wedge, proven",
        quote:
          "In a commodity market, the winning wedge isn't the invoice — it's what happens around the invoice.",
        bullets: [
          {
            title: "What worked",
            body: "The guest-first flow delivered value before authentication friction — the conversion lever for a market that distrusts forced sign-ups. Real-time preview via state-driven rendering made the product feel alive. The negotiation differentiator earned a genuine positioning moat.",
          },
          {
            title: "Ship backend integration early",
            body: "Mock data delays real API testing and blocked email delivery at launch.",
          },
          {
            title: "Close the payment funnel (P0)",
            body: "Paystack, delivery, and payment tracking before any marketing spend — otherwise the app is a demo, not a product.",
          },
          {
            title: "Instrument analytics from day one",
            body: "Track negotiation frequency, disputed line items, and negotiation-to-close time to prove the hero feature's value with data.",
          },
        ],
      },
    ],
    decided:
      "The negotiation differentiator — per-line-item offers, counter-offers, and audit timelines — gave SabiQuot a defensible moat no Nigerian or global competitor owns.",
    bottomLine:
      "SabiQuot proved that in a commodity market, the winning wedge isn't the invoice — it's what happens around it. By owning the negotiation workflow and removing sign-up friction, we built a product with a defensible position, a clear next-phase roadmap, and a measurable bar for quality.",
    takeaways: {
      keep: [
        "Guest-first delivery before auth friction",
        "Real-time preview via state-driven rendering",
        "Negotiation-first positioning moat",
      ],
      iterate: [
        "Backend integration early",
        "Paystack payment funnel (P0)",
        "Analytics from day one",
        "Two-sided client view — 'Accept & Pay'",
        "Dynamic imports for jsPDF / SheetJS bundle",
      ],
    },
    version: "MVP → production · Vercel auto-deploy from main",
  },
  {
    slug: "buildos",
    index: "02",
    title: "BuildOS",
    productKind: "Construction ERP — Double-Entry Ledger",
    tagline:
      "A 7-module construction ERP where every naira flows through a double-entry ledger that refuses to be out of balance — one auditable source of truth for Nigeria's largest build workflows.",
    url: "https://build-os-delta.vercel.app/",
    visitLabel: "Visit BuildOS",
    color: "#C4B5FD",
    softColor: "rgba(196,181,253,0.08)",
    gradient: "from-[#C4B5FD]/25 via-[#C4B5FD]/5 to-transparent",
    chips: ["7-module suite", "Lead PM & Solo Creator", "Prototype-as-spec"],
    role: "Lead PM & Solo Creator — product strategy, UX logic, and interactive spec design for the Nigerian enterprise construction market",
    scope:
      "18/21 review requirements shipped · 32 money-bearing processes mapped · zero unbalanced postings by construction",
    market: "Nigerian enterprise construction — ₦500M–₦6.2B projects with a heavy PAYE / VAT / WHT compliance stack",
    stack: [
      "AI-accelerated prototyping",
      "React + Vite",
      "Tailwind",
      "Requirement trackers",
      "Process/amount reference docs",
      "CSV export",
      "PDF generation",
    ],
    strategy:
      "BuildOS is a Google-Workspace-style multi-app suite over one vision: one ledger of record; drafts never post; balances always traceable.",
    metrics: [
      { value: "18/21", label: "review requirements shipped (86%)" },
      { value: "32", label: "money-bearing processes mapped" },
      { value: "₦17.2B", label: "aggregate project portfolio modeled" },
      { value: "0", label: "unbalanced postings possible" },
    ],
    chapters: [
      {
        kicker: "Problem & Context",
        title: "Every department keeps its own number",
        lead:
          "Nigerian construction runs on projects worth ₦500M–₦6.2B, razor-thin margins, and a heavy compliance stack: PAYE (up to 24%), VAT (7.5–15%), WHT (5% contractor / 10% professional). Money moves across procurement, the store, payroll, and project sites every day.",
        paragraphs: [
          "Target persona: finance controllers and procurement officers who currently run the business on Excel sheets, WhatsApp price chats, and paper GRNs. They ask the same question every month: 'Where exactly did the money go, and is it balanced?'",
          "Core friction: each department keeps its own number. The store values cement one way, the procurement PO prices it another, payroll posts salaries, and nobody can trace a disbursement from requisition → receipt → ledger.",
        ],
        quote:
          "Where exactly did the money go, and is it balanced?",
        bullets: [
          {
            title: "Validation — inventoried end-to-end",
            body: "32 money-bearing processes (6 procurement, 7 HR, 5 project, 5 storefront, 4 ESS, 5 finance) with the exact monetary field for each — documented in a process/amount reference used as the single source of truth.",
          },
          {
            title: "A 21-item product review spec",
            body: "Formalized which gaps to close, prioritized by audit risk — not convenience.",
          },
        ],
      },
      {
        kicker: "Strategy & Trade-offs",
        title: "One ledger of record",
        lead:
          "Construction, Finance, Procurement, HR/Payroll, Storefront, ESS — one product vision governs all of them: one ledger of record; drafts never post; balances always traceable.",
        tableTitle: "Alternatives considered & rejected",
        tableHead: ["Alternative", "Verdict", "Why rejected"],
        table: [
          {
            cell: ["Stay with Excel + WhatsApp", "✗", "Zero audit trail, no cross-module traceability, manual reconciliation."],
          },
          {
            cell: ["Big-box ERP (SAP / Oracle)", "✗", "No local-format logic (PAYE/WHT/₦), heavy deployment, long sales cycle."],
          },
          {
            cell: ["Standalone tools (QuickBooks + SAGE + store app)", "✗", "Re-creates two-books fragmentation; no handoff between modules."],
          },
          {
            cell: ["Freestyle (non-double-entry) posting", "✗", "Breaks auditor trust at the core — an unbalancable ledger is a hard Kano must-have."],
          },
        ],
        bullets: [
          {
            title: "Where config lives",
            body: "Payment terms and signatories appeared on both Procurement and Finance screens — two sources of truth. I consolidated them into a single shared reactive store under Procurement Settings and deleted the Finance duplicate. One home, one changelog.",
          },
          {
            title: "Posting discipline",
            body: "There is no auto-post anywhere: Send for Approval → Approved → Post to Ledger → Posted. Drafts can never touch balances — a RICE-weighted call where audit integrity scored far above click-reduction.",
          },
        ],
      },
      {
        kicker: "AI Prototyping & Intentional Design",
        title: "Balance by construction",
        lead:
          "No static Figma frames — every mockup is a working, data-real, clickable prototype with real ₦ amounts, real workflow states, and real edge-case handling, built so fast iteration was the default.",
        bullets: [
          {
            title: "Balance-by-construction",
            body: "The journal editor is a double-entry table where debits/credits validate live and the footer reads 'Entry is balanced' or '⚠ Debits/Credits exceed by ₦X'. You literally cannot save an unbalanced entry.",
          },
          {
            title: "Intelligent aggregations",
            body: "Materials are structured as Material → Types (Cement → Ordinary Portland vs Rapid-Hardening). The parent row accumulates Total/Available/Reserved across types with a quantity-weighted average unit cost; expanding a row drills into each type's stock.",
          },
          {
            title: "Completeness-enforced flows",
            body: "Payment-term builders won't save until tranche percentages total exactly 100%; purchase orders are formal documents with signatories; GRNs track ordered/accepted/rejected quantities.",
          },
          {
            title: "Compliance, encoded",
            body: "Payroll posting maps DR 5100 Labour (gross) → CR 2140 PAYE → CR 1110 Cash (net) — one click produces a balanced, auditable posting. Edge cases covered: drafts that never post, MR→PR duplicate-raises blocked, low-stock reorder routes, return-to-store flows.",
          },
        ],
        quote:
          "Every number on screen must be derived, explainable, or validated — never aspirational. That's what makes a mockup a spec.",
      },
      {
        kicker: "Execution & Alignment",
        title: "The prototype WAS the spec",
        lead:
          "Because the prototype carried the requirements, cross-functional alignment became fast.",
        bullets: [
          {
            title: "For engineering",
            body: "Data models, status vocabularies (New → Pending Approval → Approved → Posted), conditional flows, and validation rules were all observable in the mockup — not implied in a doc.",
          },
          {
            title: "For finance & stakeholders",
            body: "A shared changelog live-fed from the store records every workflow change; the 21-item tracker became the acceptance suite, updated continuously.",
          },
          {
            title: "Technical constraints navigated",
            body: "Prototype-stage persistence simulated with shared stores hoisted at the app level — a PO created in Procurement appears automatically in Finance's invoice screen with payment terms and GRN state intact.",
          },
          {
            title: "Collaborative pivot",
            body: "After an internal review, Finance's separate Purchase Orders page was removed — Purchase Invoice became the single PO-of-record surface, reusing shared PO/GRN data. One scene of record, less drift.",
          },
          {
            title: "Respect for expertise",
            body: "R19 (granular pension/allowance debit-credit posting) is blocked pending qualified-accountant sign-off — a compliance constraint honored over delivery speed.",
          },
        ],
      },
      {
        kicker: "Impact & Key Learnings",
        title: "Zero unbalanced postings",
        quote:
          "Enforcing invariants in the mockup — balance checks, 100% tranches, mapping fallbacks — means the UI literally teaches users correct accounting.",
        bullets: [
          {
            title: "Prototype-as-spec was the unlock",
            body: "Engineers never had to reverse-engineer intent; PMs demoed the real flow in stakeholder meetings. Derived data over duplicated data eliminated the two-books problem by construction.",
          },
          {
            title: "What I'd iterate on next",
            body: "R12 attachments to close the audit trail, backend persistence + real auth to move from prototype to production, a mobile-responsive pass for site-level field teams, and in-market telemetry (conversion, posting-error rate) once live.",
          },
        ],
      },
    ],
    decided:
      "Posting discipline — Send for Approval → Post to Ledger, drafts never touch balances — and a single shared config store. Audit integrity scored over click-reduction, and it's enforced by construction, not policy.",
    bottomLine:
      "BuildOS shows what prototype-as-spec makes possible: a 7-module construction ERP with 18/21 review items shipped, ₦17.2B and ₦142.8M carried consistently across modules, 5 cross-module handoffs working in one session — and zero unbalanced postings possible by construction.",
    takeaways: {
      keep: [
        "Prototype-as-spec as the alignment artifact",
        "Derived data over duplicated data",
        "Enforcing invariants inside the mockup",
        "Respect finance expertise (R19 gated)",
      ],
      iterate: [
        "R12 attachments — close the audit trail",
        "Backend persistence + real auth",
        "Mobile-responsive pass for field teams",
        "In-market telemetry once live",
      ],
    },
    version: "Prototype-as-spec · 7 modules · shared reactive store · 0 unbalanced postings",
  },
  {
    slug: "wdutt",
    index: "03",
    title: "wdutt",
    productKind: "Multi-Channel Reminder PWA",
    tagline:
      "A reminder product that treats follow-through as the KPI — right channel, right time, in the user's own local day.",
    url: "https://www.wdutt.com/",
    visitLabel: "Visit WDUTT",
    color: "#FF5C38",
    softColor: "rgba(255,92,56,0.08)",
    gradient: "from-[#FF5C38]/25 via-[#FF5C38]/5 to-transparent",
    chips: ["Solo Creator", "Mobile-first PWA", "Production"],
    role: "Lead PM / Solo Creator — strategy, UX, design, and end-to-end delivery. Consumer productivity, mobile-first PWA",
    scope:
      "Strategy → production solo · email + push + digest + study sync · zero clarification round-trips",
    market: "Consumer productivity — busy knowledge workers who need to actually show up",
    stack: [
      "Pencil canvas + executable specs",
      "React + Tailwind PWA (Vite)",
      "Supabase (Postgres, Edge Functions, cron)",
      "Resend + Brevo",
      "Web Push (VAPID/WebPush)",
      "SQL migrations",
    ],
    strategy:
      "Reminders are a reliability product, not a calendar clone. North-star KPI: the user showing up — verified delivery + returned habit.",
    metrics: [
      { value: "100%", label: "verified delivery, email + push" },
      { value: "2", label: "independent channels, one fan-out" },
      { value: "Idempotent", label: "dedupe-safe re-fires" },
      { value: "0", label: "clarification round-trips" },
    ],
    chapters: [
      {
        kicker: "Problem & Context",
        title: "The friction is follow-through",
        lead:
          "Scheduling isn't the problem — showing up is. Existing tools deliver one channel at one generic time, and silently fail when that channel is ignored.",
        paragraphs: [
          "Email alone drowns in the inbox; push alone gets opted out. The gap wasn't 'send a reminder' — it was the right channel, at the right time, expressed in the user's own local day.",
        ],
        bullets: [
          {
            title: "Channel reliability",
            body: "Single-channel delivery has no graceful degradation — if the user ignores the one ping, the product silently fails its core promise.",
          },
          {
            title: "Localization is a correctness bug",
            body: "Reminders computed against the wrong timezone are wrong, silently. Interval-based crons only work if the user's canonical day is well-defined.",
          },
        ],
        quote:
          "Two data points drove the whole architecture: channel reliability, and localization as a correctness bug — not a feature.",
      },
      {
        kicker: "Strategy & Trade-offs",
        title: "Reliability is the strategy",
        lead:
          "Designed for multi-channel fan-out + per-user local-time evaluation + a day-at-a-glance digest — the digest became the retention vehicle, not an afterthought.",
        paragraphs: [
          "The meeting reminder is the must-be — table stakes, invisible when right, fatal when wrong. The 6am digest and study-goal layer are the delighters that convert a utility into a daily habit.",
        ],
        tableTitle: "Options evaluated with RICE",
        tableHead: ["Option", "Reach", "Impact", "Confidence", "Effort", "Verdict"],
        table: [
          { cell: ["SMS-based alerts", "High", "High", "Med", "High (cost)", "✗"] },
          { cell: ["Email-only reminders", "High", "Med", "High", "Low", "✗"] },
          { cell: ["Full native calendar sync", "High", "Med", "Med", "High", "—"] },
          { cell: ["Email + PWA Push + local digest", "High", "High", "High", "Med", "✓ Chosen"] },
        ],
        bullets: [
          {
            title: "The decision I'd defend most",
            body: "Study progress collapsed from a 7-type material taxonomy into a universal unit-based model — progress = SUM(units)/total, with fallback to MAX(percent) then time-based estimation for legacy plans. A rigid taxonomy produces designed certainty; honest units produce retention.",
          },
        ],
      },
      {
        kicker: "AI Prototyping & Intentional Design",
        title: "Rendered product specs",
        lead:
          "The mockups were rendered product specs, not decoration — each screen carried the user flow, edge-case handling, and the actual payloads that would hit the API.",
        paragraphs: [
          "Design decisions and technical contracts live in the artifact the team actually reviews.",
        ],
        bullets: [
          {
            title: "The focus timer as an auto-log",
            body: "Logging a session is friction, so I inverted it — the timer is the form. Stopping it deserializes start_time, end_time, and duration_minutes into the session form's defaults, verified at component level with a useEffect reset.",
          },
          {
            title: "Habit signal, not completion signal",
            body: "Streak + weekly-minutes chips on plan cards — glancing at the habit beats glancing at a percentage bar.",
          },
          {
            title: "One view of the day",
            body: "The 6am digest lists study rows beside meetings — same template engine, same layout, study rows rendered with their own local-weekday schedule predicate.",
          },
          {
            title: "Edge cases designed up front",
            body: "Empty states that push action, dayless 'every day' schedules, and a dedupe tag schema (dayof-<user>-<date>) making the digest retry-safe.",
          },
        ],
      },
      {
        kicker: "Execution & Alignment",
        title: "Clickable mockups were the alignment artifact",
        lead:
          "Stakeholders and engineers reviewed flows in the medium users experience — not a static styleguide. That killed 'what did you mean?' loops before shipping.",
        bullets: [
          {
            title: "Cron fragility",
            body: "A routine unschedule deleted a live job — recovered by recreating it and freezing cron ops mid-waterfall; runbook now says: never unschedule, only pause/resume.",
          },
          {
            title: "Push-infra mismatch",
            body: "Client and server VAPID keys didn't match — malformed secret JSON. Fixed at the secret layer, verified byte-identical derivation. No key regeneration, no re-subscription, zero downtime.",
          },
          {
            title: "Data plumbing gotchas",
            body: "Direct SQL inserts fail against BEFORE INSERT triggers — scripted disable/enable inside a DO block instead of touching schema. Email backfill derives from auth.users.",
          },
          {
            title: "Deterministic test strategy",
            body: "No direct Edge Function console → validated with live invoke tests: a fresh per-minute meeting reliably returns sent:1 + emailsSent:1, and the 6am digest was staged by shifting a profile to a timezone currently at hour-6.",
          },
        ],
      },
      {
        kicker: "Impact & Key Learnings",
        title: "Verified, idempotent, shipped",
        quote:
          "Every cron, tag, and delivery had a load-test path — nothing shipped on vibes.",
        bullets: [
          {
            title: "Delivery reliability",
            body: "100% verified send success across email + push, confirmed per event for both owner and participant.",
          },
          {
            title: "Idempotent reminders",
            body: "Digest delivered at 6am local with dedupe confirmed — consecutive re-invokes return emailsSent:0, so overlapping cron runs can't double-email.",
          },
          {
            title: "Speed to ship",
            body: "The full pipeline shipped solo from strategy to production, with the AI-prototyping loop as the primary accelerator — no dedicated design/engineering handoff.",
          },
        ],
      },
    ],
    decided:
      "Multi-channel-by-design: reliability is the core promise, not a QA checklist — collapsed taxonomy into honest units, and shipped design-as-spec with verifiable increments.",
    bottomLine:
      "wdutt is a reminder app that treats showing up as the KPI. AI-accelerated prototyping didn't just make the UI faster to build — it made the product thinking faster to agree on, and reliability became the strategy.",
    takeaways: {
      keep: [
        "Multi-channel by design, not bolt-on",
        "Collapsing taxonomy → honest units",
        "Design-as-spec pipeline",
        "Verifiable increments",
      ],
      iterate: [
        "Digest-combined live test",
        "Structured logs + send-failure alerting",
        "Push lifecycle — re-engagement prompts",
      ],
    },
    version: "Strategy → production solo · built on customer-verified delivery",
  },
];

export function getProject(slug: string): Project | undefined {
  return projects.find((p) => p.slug === slug);
}