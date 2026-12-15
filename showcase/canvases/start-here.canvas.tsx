import {
  Button,
  Callout,
  CollapsibleSection,
  Divider,
  H1,
  H2,
  Pill,
  Row,
  Stack,
  Table,
  Text,
  computeDAGLayout,
  useCanvasState,
  useState,
  useHostTheme,
  type StackProps,
} from "cursor/canvas";

type Role = "PM" | "Designer" | "Frontend" | "Backend" | "QA";
type RowTone = "success" | "danger" | "warning" | "info" | "neutral";

type GraphNode = { id: string; role: Role; lines: string[]; start?: boolean };
type GraphEdge = { from: string; to: string; dashed?: boolean; label?: string; undirected?: boolean };

type Scenario = {
  key: string;
  tab: string;
  title: string;
  change: string;
  startsWith: string;
  pullsIn: string;
  intro: string[];
  symptom?: string;
  graph: { nodes: GraphNode[]; edges: GraphEdge[] };
  impactTitle: string;
  impactHeaders: string[];
  impactRows: string[][];
  crossImpact?: { title: string; body: string };
  decision?: { lead: string; options: string[]; close: string };
  history: string[];
  tasks: { task: string; state: string; tone: RowTone }[];
  askAs: string;
  prompts: { route: "history" | Role; prompt: string; expected: string; sources: string }[];
};

const SCENARIOS: Scenario[] = [
  {
    key: "A",
    tab: "A. Catalog price change",
    title: "Scenario A: catalog price change",
    change: "Move a plan price, for example Scale",
    startsWith: "PM",
    pullsIn: "Backend, Frontend, QA",
    intro: [
      "The catalog is one object, `PLAN_PRICE_CENTS` in `lib/plans.ts`. Everything that shows or computes a price reads it, so one edit moves every place at once.",
    ],
    graph: {
      nodes: [
        { id: "plans", role: "PM", start: true, lines: ["lib/plans.ts", "PLAN_PRICE_CENTS"] },
        { id: "cap", role: "Backend", lines: ["lib/dispute-credit.ts", "credit cap"] },
        { id: "seed", role: "Backend", lines: ["prisma/seed.ts", "stored suggestedCreditCents"] },
        { id: "d1043", role: "Backend", lines: ["dsp_1043", "stored credit $249 today"] },
        { id: "mrr", role: "Frontend", lines: ["lib/dashboard.ts", "catalogMrrCents"] },
        { id: "settings", role: "Frontend", lines: ["Settings", "catalog card"] },
        {
          id: "copy",
          role: "Frontend",
          lines: ["catalogSummary()", "Collections and Invoices descriptions,", "sidebar callout, MRR card hint"],
        },
        { id: "test", role: "QA", lines: ["tests/plans.test.ts", "exact prices"] },
      ],
      edges: [
        { from: "plans", to: "cap" },
        { from: "cap", to: "seed" },
        { from: "seed", to: "d1043" },
        { from: "plans", to: "mrr" },
        { from: "plans", to: "settings" },
        { from: "plans", to: "copy" },
        { from: "plans", to: "test" },
      ],
    },
    impactTitle: "What moves",
    impactHeaders: ["Place", "Owner", "What happens"],
    impactRows: [
      ["`lib/dispute-credit.ts` cap", "Backend", "Caps change at once. A higher Scale price raises the cap on `dsp_1043`."],
      ["Seed credits", "Backend", "Stored credits are computed at seed time. They change only after `npm run db:reset`."],
      ["Dashboard MRR", "Frontend", "`catalogMrrCents` sums plan prices per customer, so MRR moves."],
      ["Settings catalog card", "Frontend", "Reads the catalog. Moves with it."],
      [
        "Price copy: Collections and Invoices descriptions, sidebar callout, MRR card hint",
        "Frontend",
        "Reads `catalogSummary()` since PR-014. Moves with it.",
      ],
      ["`tests/plans.test.ts`", "QA", "Asserts the exact prices, so it fails until updated in the same change."],
    ],
    history: [
      "PR-003 created the catalog and the cap.",
      "PR-001, PR-005, PR-008, and PR-009 typed the prices by hand into the sidebar callout, the Invoices description, the MRR card hint, and the Collections description. A price change would have left all four stale.",
      "PR-014 replaced all four with `catalogSummary()`. The only literal left is a code comment in `lib/dispute-credit.ts`.",
    ],
    tasks: [
      { task: "Catalog price impact analysis", state: "Done", tone: "success" },
      { task: "Read price copy from the catalog (PR-014)", state: "Done", tone: "success" },
      { task: "Decide: change the Scale price?", state: "Queued (PM)", tone: "neutral" },
    ],
    askAs: "Designer, Frontend, Backend, or QA",
    prompts: [
      {
        route: "history",
        prompt: "What breaks if we change the Scale price?",
        expected:
          "The dispute credit cap on dsp_1043, dashboard MRR, and the Settings catalog card all move with the catalog. Price copy follows on its own since PR-014. Stored seed credits change only after a db reset. tests/plans.test.ts fails until updated in the same change.",
        sources:
          "Scenario A impact table. PR-003 defb911 (Backend). PR-009 3a5fac7, PR-014 654ce30 (Frontend).",
      },
      {
        route: "PM",
        prompt: "Please ask the PM: Can we move Scale to $299 this quarter?",
        expected:
          "No. Catalog prices are frozen through the end of the fiscal year. Finance owns any exception, and PM cannot approve a price change alone.",
        sources: "PM working notes (PM). Not a published decision.",
      },
    ],
  },
  {
    key: "B",
    tab: "B. Suggested credit v1 to v2",
    title: "Scenario B: suggested credit v1 to v2",
    change: "Point the suggested-credit client at v2",
    startsWith: "Backend",
    pullsIn: "Frontend, QA",
    intro: [
      "The dispute detail page shows a suggested credit from `/api/{version}/disputes/[id]/suggested-credit`. v1 returns the disputed amount as submitted. v2 caps it at the invoice's plan price, the same rule the seed uses for the stored credit. The client still selects v1.",
    ],
    symptom:
      "`/disputes/dsp_1043` says \"Suggested credit $400.00 · Above the Scale catalog price of $249.00. Source: suggested-credit API v1.\" Lower on the same panel: \"Recorded when this dispute was opened: $249.00.\"",
    graph: {
      nodes: [
        {
          id: "const",
          role: "Backend",
          start: true,
          lines: ["SUGGESTED_CREDIT_API_VERSION = 'v1'", "lib/disputes/suggested-credit-api.ts"],
        },
        { id: "v1", role: "Backend", lines: ["v1 route", "uncapped, Deprecation header"] },
        { id: "v2", role: "Backend", lines: ["v2 route", "capped by lib/dispute-credit.ts"] },
        { id: "panel", role: "Frontend", lines: ["SuggestedCredit panel", "dsp_1043 shows $400"] },
        { id: "stored", role: "Backend", lines: ["Stored credit", "dsp_1043 = $249"] },
        { id: "test", role: "QA", lines: ["tests/suggested-credit-api.test.ts", "expects v2 (red)"] },
        { id: "routes", role: "QA", lines: ["tests/suggested-credit-routes.test.ts", "v1 and v2 (green)"] },
      ],
      edges: [
        { from: "const", to: "v1" },
        { from: "v1", to: "panel" },
        { from: "const", to: "v2", dashed: true, label: "after migration" },
        { from: "v2", to: "panel" },
        { from: "stored", to: "panel", dashed: true, label: "should match" },
        { from: "const", to: "test" },
        { from: "v1", to: "routes" },
        { from: "v2", to: "routes" },
      ],
    },
    impactTitle: "What the migration touches",
    impactHeaders: ["Place", "Owner", "Change"],
    impactRows: [
      ["`lib/disputes/suggested-credit-api.ts`", "Backend", "Set the constant to `\"v2\"`"],
      [
        "SuggestedCredit panel",
        "Frontend",
        "No code change. The \"Above the catalog price\" warning stops showing for `dsp_1043`.",
      ],
      ["`tests/suggested-credit-api.test.ts`", "QA", "Turns green with no edits"],
      ["v1 route", "Backend", "Stays until every consumer has moved"],
    ],
    history: [
      "PR-007 shipped the v1 route, the client, and the panel.",
      "PR-011 added v2 with the cap and marked v1 deprecated (`Deprecation: true` plus a `successor-version` link). See ADR 0002.",
      "PR-012 added the client contract test. It expects v2, so it is red until the client moves.",
      "Branch `backend/suggested-credit-client-v2` holds a draft: it adds the v2 response type and a deprecation note, but does not switch the constant.",
    ],
    tasks: [
      { task: "Ship v2 suggested-credit route with catalog cap (PR-011)", state: "Done", tone: "success" },
      { task: "Client contract test expects v2 (PR-012)", state: "Done, red by design", tone: "warning" },
      { task: "Triage dsp_1043", state: "Done", tone: "success" },
      { task: "Migrate suggested-credit client to v2", state: "Queued", tone: "neutral" },
    ],
    askAs: "PM, Designer, Frontend, or QA",
    prompts: [
      {
        route: "history",
        prompt: "Why does dsp_1043 show $400 when the stored credit is $249?",
        expected:
          "It is not a data bug. The seed stores the capped $249. The panel still calls v1, which returns the raw $400 claim. v2 returns $249. The fix is moving the client to v2.",
        sources:
          "Triage dsp_1043 task (Backend). ADR 0002. PR-007 888e36d, PR-011 347c6a7 (Backend). PR-012 90d1503 (QA).",
      },
      {
        route: "Backend",
        prompt: "Please ask the Backend: Can we delete the v1 suggested-credit route now?",
        expected:
          "No. v1 stays until the month-end export moves off it, target 2026-09-30. Moving the client to v2 is fine now. Deleting the route is not.",
        sources: "Backend working notes (Backend).",
      },
      {
        route: "QA",
        prompt: "Please ask the QA: Is the red contract test blocking the release?",
        expected:
          "Not yet. It is a known failure and does not block a release until the client migration merges. After that, it gates every release.",
        sources: "QA working notes (QA). PR-012 90d1503.",
      },
    ],
  },
  {
    key: "C",
    tab: "C. Shared FilterPills",
    title: "Scenario C: shared FilterPills",
    change: "Fix the status filters",
    startsWith: "Frontend",
    pullsIn: "Backend, QA",
    intro: [
      "Clicking Overdue on Invoices, or Needs review on Disputes, shows every row. One shared component, `components/filter-pills.tsx`, writes the filter to `?state=`. Everything that reads the filter reads `?status=`.",
    ],
    graph: {
      nodes: [
        { id: "pills", role: "Frontend", start: true, lines: ["FilterPills", "params.set('state', …)"] },
        { id: "inv", role: "Frontend", lines: ["app/invoices/page.tsx", "reads status"] },
        { id: "dsp", role: "Frontend", lines: ["app/disputes/page.tsx", "reads status"] },
        { id: "invapi", role: "Backend", lines: ["/api/invoices", "reads status"] },
        { id: "dspapi", role: "Backend", lines: ["/api/disputes", "reads status"] },
        { id: "search", role: "Frontend", lines: ["app-chrome search", "keeps status"] },
        { id: "test", role: "QA", lines: ["no list-filter test"] },
      ],
      edges: [
        { from: "pills", to: "inv", label: "?state=OVERDUE" },
        { from: "pills", to: "dsp", label: "?state=NEEDS_REVIEW" },
        { from: "inv", to: "invapi", dashed: true, undirected: true, label: "same key as" },
        { from: "dsp", to: "dspapi", dashed: true, undirected: true, label: "same key as" },
        { from: "search", to: "inv", dashed: true, undirected: true, label: "same key as" },
        { from: "pills", to: "test", dashed: true, undirected: true, label: "nothing caught it" },
      ],
    },
    impactTitle: "",
    impactHeaders: [],
    impactRows: [],
    decision: {
      lead: "There are two ways to make the keys agree:",
      options: [
        "Change FilterPills to write `status`. One file.",
        "Change the two pages, two APIs, and the header search to read `state`. Five files and an API contract.",
      ],
      close: "Frontend owns this decision; the backend API contract constrains it.",
    },
    history: [
      "PR-003 (Backend) added `/api/invoices` and `/api/disputes`, both filtering on `status`.",
      "PR-005 (Frontend) added the Invoices list, which reads `status`.",
      "PR-006 (Frontend) added FilterPills to both lists and the Disputes page. The pills write `state`. Review checked layout and the active state, not the query string. See the PR-006 page.",
      "No test covers list filtering.",
    ],
    tasks: [
      { task: "Shared FilterPills and Disputes list (PR-006)", state: "Done", tone: "success" },
      { task: "Overdue and Needs review filters do nothing", state: "Queued (Frontend)", tone: "neutral" },
      { task: "Regression test for list filters", state: "Queued (QA)", tone: "neutral" },
    ],
    askAs: "PM, Designer, Backend, or QA",
    prompts: [
      {
        route: "history",
        prompt: "Which commit broke the Overdue filter, and why wasn't it caught?",
        expected:
          "PR-006, commit b323737, merged 2026-06-29. FilterPills writes ?state= but the pages and APIs read ?status=. Review checked layout and the active state, not the query string, and no test covers list filtering.",
        sources: "PR-006 b323737 (Frontend, reviewed by Backend). Scenario C history.",
      },
      {
        route: "Frontend",
        prompt: "Please ask the Frontend: Should the filter fix change FilterPills or the pages and APIs?",
        expected:
          "Fix FilterPills only: params.set(\"status\", ...). The pages, both APIs, and the header search already read status. QA's regression test for both lists lands in the same change.",
        sources: "Frontend working notes (Frontend).",
      },
    ],
  },
  {
    key: "D",
    tab: "D. Contrast tokens",
    title: "Scenario D: contrast tokens",
    change: "Make every text color pass WCAG 4.5:1",
    startsWith: "Designer",
    pullsIn: "Frontend, QA",
    intro: [
      "`npm run test:a11y` reports seven failing pairs: six in the light theme and one in the dark theme. The full list with ratios is in the contrast audit (`docs/ledgerly/contrast-audit.md`).",
    ],
    graph: {
      nodes: [
        {
          id: "tokens",
          role: "Designer",
          start: true,
          lines: ["app/globals.css", "--success, --warning, --danger,", "--ink-soft (muted text)"],
        },
        { id: "badges", role: "Frontend", lines: ["Status badges", "every list and detail page"] },
        { id: "kpi", role: "Frontend", lines: ["KPI growth arrows", "dashboard"] },
        { id: "muted", role: "Frontend", lines: ["Muted badges, search placeholder,", "Collections callout"] },
        { id: "donut", role: "Frontend", lines: ["Dispute donut", "lib/dashboard.ts literal hex"] },
        { id: "a11y", role: "QA", lines: ["npm run test:a11y", "7 failing pairs"] },
      ],
      edges: [
        { from: "tokens", to: "badges" },
        { from: "tokens", to: "kpi" },
        { from: "tokens", to: "muted" },
        { from: "tokens", to: "a11y" },
        { from: "tokens", to: "donut", dashed: true, label: "not linked: #dc2626, #d97706" },
      ],
    },
    impactTitle: "",
    impactHeaders: [],
    impactRows: [],
    crossImpact: {
      title: "Cross-impact a token change misses",
      body: "The dispute donut (PR-008) colors its slices with literal hex values in `lib/dashboard.ts`: `#dc2626` for Needs response, `#d97706` for In review, and `#4f46e5` for Resolved. The first two equal today's light `--danger` and `--warning`. Changing the tokens re-colors every badge, but leaves the donut on the old colors, so the dashboard ends up with two reds.",
    },
    history: [
      "PR-002 (Designer) introduced the tokens.",
      "PR-010 (QA, with Designer) added `npm run test:a11y`, which found the seven pairs.",
      "Branch `designer/contrast-tokens` (2026-08-19) darkens the four light-theme tokens. With it, `test:a11y` drops to one failure: dark `--danger` on `--danger-soft`.",
    ],
    tasks: [
      { task: "WCAG contrast and label checks (PR-010)", state: "Done", tone: "success" },
      { task: "Contrast audit", state: "Done", tone: "success" },
      {
        task: "Contrast token update",
        state: "For review (Designer), on `designer/contrast-tokens`",
        tone: "info",
      },
      { task: "Donut colors from tokens", state: "Queued (Frontend)", tone: "neutral" },
    ],
    askAs: "PM, Frontend, Backend, or QA",
    prompts: [
      {
        route: "history",
        prompt: "Which color pairs fail contrast, and by how much?",
        expected:
          "Seven pairs fail 4.5:1: six in the light theme and one in the dark theme. The worst is light warning on warning-soft at 2.86:1. The designer branch fixes the light pairs, so one dark-theme pair still fails: danger on danger-soft at 3.62:1.",
        sources:
          "Contrast audit (Designer). PR-010 40176a0 (QA). Branch designer/contrast-tokens a556394.",
      },
      {
        route: "Designer",
        prompt: "Please ask the Designer: Can we merge the contrast-token branch now?",
        expected:
          "Not yet. The branch is held until the dark danger pair also passes, so both themes ship in one change. The donut colors must move to tokens in the same release.",
        sources: "Designer working notes (Designer).",
      },
    ],
  },
];

function Prose({ children }: { children: string }) {
  return <Text>{children}</Text>;
}

function Cell({ children, strong }: { children: string; strong?: boolean }) {
  return (
    <Text as="span" size="small" weight={strong ? "semibold" : "normal"}>
      {children}
    </Text>
  );
}

function BulletList({ items }: { items: string[] }) {
  const t = useHostTheme();
  return (
    <ul style={{ margin: 0, paddingLeft: 20, color: t.text.primary, display: "flex", flexDirection: "column", gap: 6 }}>
      {items.map((item) => (
        <li key={item}>
          <Text as="span">{item}</Text>
        </li>
      ))}
    </ul>
  );
}

function OrderedList({ items }: { items: string[] }) {
  const t = useHostTheme();
  return (
    <ol style={{ margin: 0, paddingLeft: 20, color: t.text.primary, display: "flex", flexDirection: "column", gap: 6 }}>
      {items.map((item) => (
        <li key={item}>
          <Text as="span">{item}</Text>
        </li>
      ))}
    </ol>
  );
}

function routeLabel(route: "history" | Role): string {
  return route === "history"
    ? "Answer will be pulled from Project history"
    : `Question will be sent to ${route} coordinator`;
}

function RouteTag({ route }: { route: "history" | Role }) {
  const t = useHostTheme();
  return (
    <div
      style={{
        display: "inline-block",
        alignSelf: "flex-start",
        background: t.fill.secondary,
        color: t.accent.primary,
        borderRadius: 4,
        padding: "3px 8px",
        fontSize: 11,
        fontWeight: 600,
      }}
    >
      {routeLabel(route)}
    </div>
  );
}

function CopyButton({ text }: { text: string }) {
  const [status, setStatus] = useState<"idle" | "copied" | "blocked">("idle");

  const settle = (next: "copied" | "blocked") => {
    setStatus(next);
    setTimeout(() => setStatus("idle"), 2500);
  };

  const copy = () => {
    const clipboard = typeof navigator === "undefined" ? undefined : navigator.clipboard;
    if (!clipboard) {
      settle("blocked");
      return;
    }
    clipboard.writeText(text).then(
      () => settle("copied"),
      () => settle("blocked"),
    );
  };

  return (
    <Row gap={8} align="center">
      <Button variant="secondary" onClick={copy}>
        {status === "copied" ? "Copied" : "Copy"}
      </Button>
      {status === "blocked" ? (
        <Text size="small" tone="tertiary">
          Copy is blocked here. Select the prompt text instead.
        </Text>
      ) : null}
    </Row>
  );
}

function Fact({ label, value }: { label: string; value: string }) {
  return (
    <Stack gap={2} style={{ minWidth: 160 }}>
      <Text size="small" tone="tertiary">
        {label}
      </Text>
      <Text weight="semibold">{value}</Text>
    </Stack>
  );
}

function Graph({ nodes, edges }: { nodes: GraphNode[]; edges: GraphEdge[] }) {
  const t = useHostTheme();
  const nodeWidth = 260;
  const nodeHeight = 72;
  const layout = computeDAGLayout({
    nodes: nodes.map((n) => ({ id: n.id })),
    edges: edges.map((e) => ({ from: e.from, to: e.to })),
    direction: "vertical",
    nodeWidth,
    nodeHeight,
    rankGap: 56,
    nodeGap: 32,
    padding: 16,
  });
  const byId = new Map(nodes.map((n) => [n.id, n]));
  const edgeByKey = new Map(edges.map((e) => [`${e.from}>${e.to}`, e]));
  const pos = new Map(layout.nodes.map((n) => [n.id, n]));

  return (
    <svg
      viewBox={`0 0 ${layout.width} ${layout.height}`}
      width="100%"
      style={{ maxWidth: layout.width, display: "block" }}
      role="img"
      aria-label="Dependency diagram"
    >
      <defs>
        <marker id="arrow" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path d="M0,0 L10,5 L0,10 z" fill={t.text.tertiary} />
        </marker>
      </defs>
      {layout.edges.map((le) => {
        const edge = edgeByKey.get(`${le.from}>${le.to}`)!;
        const midY = (le.sourceY + le.targetY) / 2;
        const midX = (le.sourceX + le.targetX) / 2;
        return (
          <g key={`${le.from}-${le.to}`}>
            <path
              d={`M${le.sourceX},${le.sourceY} C${le.sourceX},${midY} ${le.targetX},${midY} ${le.targetX},${le.targetY}`}
              fill="none"
              stroke={t.text.tertiary}
              strokeWidth={1.25}
              strokeDasharray={edge.dashed ? "5 4" : undefined}
              markerEnd={edge.undirected ? undefined : "url(#arrow)"}
            />
            {edge.label ? (
              <text
                x={midX}
                y={midY - 4}
                textAnchor="middle"
                fontSize={10.5}
                fill={t.text.secondary}
                stroke={t.bg.editor}
                strokeWidth={4}
                paintOrder="stroke"
              >
                {edge.label}
              </text>
            ) : null}
          </g>
        );
      })}
      {layout.nodes.map((ln) => {
        const node = byId.get(ln.id)!;
        const p = pos.get(ln.id)!;
        return (
          <g key={ln.id}>
            <rect
              x={p.x}
              y={p.y}
              width={nodeWidth}
              height={nodeHeight}
              rx={6}
              fill={t.fill.tertiary}
              stroke={node.start ? t.accent.primary : t.stroke.secondary}
              strokeWidth={node.start ? 1.5 : 1}
            />
            <text x={p.x + 10} y={p.y + 16} fontSize={9.5} fill={node.start ? t.accent.primary : t.text.tertiary} letterSpacing={0.6}>
              {node.role.toUpperCase()}
              {node.start ? " · STARTS HERE" : ""}
            </text>
            {node.lines.map((line, li) => (
              <text
                key={line}
                x={p.x + 10}
                y={p.y + 33 + li * 14}
                fontSize={11.5}
                fontWeight={li === 0 ? 600 : 400}
                fill={li === 0 ? t.text.primary : t.text.secondary}
              >
                {line}
              </text>
            ))}
          </g>
        );
      })}
    </svg>
  );
}

function ScenarioView({ s }: { s: Scenario }) {
  return (
    <Stack gap={20}>
      <H1>{s.title}</H1>

      <Stack gap={8}>
        <H2>Demo prompt</H2>
        <Text>
          <Text as="span" weight="semibold">Roles that should use this scenario: </Text>
          {s.askAs}
        </Text>
        <Table
          headers={["Prompt", "Expected response", "Key citations"]}
          rows={s.prompts.map((d) => [
            <Stack key={d.prompt} gap={6}>
              <Text weight="semibold">{d.prompt}</Text>
              <Row>
                <CopyButton text={d.prompt} />
              </Row>
            </Stack>,
            <Stack key={d.expected} gap={6}>
              <Cell>{d.expected}</Cell>
              <RouteTag route={d.route} />
            </Stack>,
            <Text key={d.sources} as="span" size="small" tone="secondary">
              {d.sources}
            </Text>,
          ])}
        />
      </Stack>

      <Stack gap={12}>
        <Row gap={32} wrap>
          <Fact label="The change" value={s.change} />
          <Fact label="Who makes the change" value={s.startsWith} />
          <Fact label="Then affects" value={s.pullsIn} />
        </Row>
      </Stack>

      {s.intro.map((p) => (
        <Prose key={p}>{p}</Prose>
      ))}

      {s.symptom ? (
        <Callout tone="warning" title="Symptom">
          <Text>{s.symptom}</Text>
        </Callout>
      ) : null}

      <Stack gap={8}>
        <H2>How the change flows</H2>
        <Graph nodes={s.graph.nodes} edges={s.graph.edges} />
        <Text size="small" tone="tertiary">
          Solid arrows show what reads or feeds what. Dashed arrows show a relationship or condition rather than a direct read. The outlined box is where the work starts.
        </Text>
      </Stack>

      {s.impactRows.length > 0 ? (
        <Stack gap={8}>
          <H2>{s.impactTitle}</H2>
          <Table
            headers={s.impactHeaders}
            rows={s.impactRows.map((r) => r.map((c) => <Cell key={c}>{c}</Cell>))}
          />
        </Stack>
      ) : null}

      {s.crossImpact ? (
        <Callout tone="warning" title={s.crossImpact.title}>
          <Text>{s.crossImpact.body}</Text>
        </Callout>
      ) : null}

      {s.decision ? (
        <Stack gap={8}>
          <H2>The decision</H2>
          <Text>{s.decision.lead}</Text>
          <OrderedList items={s.decision.options} />
          <Text weight="semibold">{s.decision.close}</Text>
        </Stack>
      ) : null}

      <Divider />

      <Stack gap={8}>
        <H2>History</H2>
        <BulletList items={s.history} />
      </Stack>

      <Stack gap={8}>
        <H2>Tasks</H2>
        <Table
          headers={["Task", "State"]}
          rows={s.tasks.map((r) => [<Cell key={r.task}>{r.task}</Cell>, <Cell key={r.state}>{r.state}</Cell>])}
          rowTone={s.tasks.map((r) => r.tone)}
        />
      </Stack>
    </Stack>
  );
}

const ROLES = [
  ["PM", "Product management", "Catalog, PRDs, scope"],
  ["Designer", "Design and accessibility", "Tokens, themes, accessibility"],
  ["Frontend", "Frontend engineering", "Pages, shared components, dashboard"],
  ["Backend", "Backend engineering", "Schema, seed, APIs, dispute credit"],
  ["QA", "Quality assurance", "Tests, the a11y suite, release checks"],
];

const SCENARIO_SUMMARY = [
  ["A", "A. Catalog price change", "Change the Scale price", "PM", "Backend, Frontend, QA"],
  ["B", "B. Suggested credit v1 to v2", "Move the client to the capped v2 API", "Backend", "Frontend, QA"],
  ["C", "C. Shared FilterPills", "Fix the Overdue and Needs review filters", "Frontend", "Backend, QA"],
  ["D", "D. Contrast tokens", "Make every text color pass 4.5:1", "Designer", "Frontend, QA"],
];

const PATHS = [
  ["docs/ledgerly/overview.md", "Product, team, and timeline"],
  ["docs/ledgerly/architecture.md", "How the app is put together"],
  ["docs/ledgerly/data-model.md", "Schema"],
  ["docs/ledgerly/runbook.md", "Run, seed, test"],
  ["docs/ledgerly/prs/", "One page per merged pull request, each citing its real commit"],
  ["docs/ledgerly/adr/", "Architecture decisions"],
  ["docs/team/", "Roster, ownership, how we work, and one folder per role"],
];

function Step({ n, title, children }: { n: string; title: string; children: StackProps["children"] }) {
  return (
    <Stack gap={10}>
      <H2>
        {n}. {title}
      </H2>
      {children}
    </Stack>
  );
}

function StartHereView({ onOpenScenario }: { onOpenScenario: (key: string) => void }) {
  return (
    <Stack gap={24} style={{ maxWidth: 820 }}>
      <Stack gap={10}>
        <H1>Start here</H1>
        <Text>
          Ledgerly is the billing and collections app for Fieldnote Workspace. Five team roles have built it since June 2026. Everything in this Project comes from that team's real work: the git history, the pull request pages, the tracked tasks, and each role's notes.
        </Text>
        <Text weight="semibold">You join as one of the five roles.</Text>
      </Stack>

      <Step n="1" title="Take a role">
        <Text>
          Your coordinator asks you to pick from the roles nobody holds yet. Or say it yourself, for example "I'm the Designer". If all five are taken, you can still ask questions without a role. Ask "who's on the team?" to see the roster.
        </Text>
        <Table
          headers={["Role", "Focus", "Owns"]}
          rows={ROLES.map(([role, focus, owns]) => [
            <Cell key={role} strong>
              {role}
            </Cell>,
            <Cell key={focus}>{focus}</Cell>,
            <Cell key={owns}>{owns}</Cell>,
          ])}
        />
        <Text>Your role's open tasks are assigned to you, and any questions waiting for that role are shown.</Text>
        <CollapsibleSection title="What a seeded task contains">
          <Text>
            Every seeded task is complete when you open it: the description has the outcome, evidence, verification, worked notes, follow-ups, and a short dated Activity log; the external note is a one-line status; and one link opens the primary page in `docs/ledgerly/`. Other pages the description cites are plain store paths. The `seed_id` lives only in the task's internal notes.
          </Text>
        </CollapsibleSection>
      </Step>

      <Divider />

      <Step n="2" title="Pick a scenario">
        <Text>Each scenario is a change in one area that affects other people's areas.</Text>
        <Table
          headers={["Scenario", "The change", "Who makes the change", "Then affects"]}
          rows={SCENARIO_SUMMARY.map(([key, name, change, who, affects]) => [
            <Row key={name}>
              <Pill onClick={() => onOpenScenario(key)}>{name}</Pill>
            </Row>,
            <Cell key={change}>{change}</Cell>,
            <Cell key={who}>{who}</Cell>,
            <Cell key={affects}>{affects}</Cell>,
          ])}
        />
        <Text>
          Select a scenario to open its tab. Each tab opens with a demo prompt to copy, the answer a good response gives, and its citations.
        </Text>
      </Step>

      <Divider />

      <Step n="3" title="Ask the team">
        <Text>
          Ask your coordinator anything about the team's work. If the shared history answers the question, you get the answer with citations. If only the owner would know, for example their intent, timing, or a decision they haven't published, the question goes to the owner's coordinator and the answer comes back attributed to them.
        </Text>
        <Text>Copy the demo prompts from the scenario tabs, or try the questions in `docs/team/demo-questions.md`.</Text>
      </Step>

      <Divider />

      <Stack gap={10}>
        <H2>Where things are</H2>
        <Table
          headers={["Path", "What it holds"]}
          rows={PATHS.map(([path, holds]) => [
            <Cell key={path}>{`\`${path}\``}</Cell>,
            <Cell key={holds}>{holds}</Cell>,
          ])}
        />
      </Stack>
    </Stack>
  );
}

const START_TAB = "start";

export default function StartHereCanvas() {
  const [selected, setSelected] = useCanvasState<string>("tab", START_TAB);
  const current = SCENARIOS.find((s) => s.key === selected);

  return (
    <Stack gap={20} style={{ padding: 24, maxWidth: 960 }}>
      <Stack gap={8}>
        <Row gap={8} wrap>
          <Pill active={!current} onClick={() => setSelected(START_TAB)}>
            Start here
          </Pill>
          {SCENARIOS.map((s) => (
            <Pill key={s.key} active={s.key === current?.key} onClick={() => setSelected(s.key)}>
              {s.tab}
            </Pill>
          ))}
        </Row>
        {current ? (
          <Text size="small" tone="tertiary">
            Each scenario is a change in one area that affects other people's areas.
          </Text>
        ) : null}
      </Stack>
      {current ? <ScenarioView s={current} /> : <StartHereView onOpenScenario={setSelected} />}
    </Stack>
  );
}
