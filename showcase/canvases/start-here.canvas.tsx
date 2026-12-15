import {
  CollapsibleSection,
  Divider,
  H1,
  H2,
  Stack,
  Table,
  Text,
  type StackProps,
} from "cursor/canvas";

const SCENARIOS_CANVAS_URL =
  "https://cursor.com/canvas/store-3a9932a7-1909-4590-a1cc-a2b2403ead38/aa1ee473-96e7-46c0-b1c2-e144623b489a";

const STORE_ROOT = "/cursor/stores/bc-d6414bfd-42f1-4cf6-832d-e069ab87143f";

const DEMO_QUESTIONS_URL = `${STORE_ROOT}/docs/team/demo-questions.md`;

const ROLES = [
  ["PM", "Product management", "Catalog, PRDs, scope"],
  ["Designer", "Design and accessibility", "Tokens, themes, accessibility"],
  ["Frontend", "Frontend engineering", "Pages, shared components, dashboard"],
  ["Backend", "Backend engineering", "Schema, seed, APIs, dispute credit"],
  ["QA", "Quality assurance", "Tests, the a11y suite, release checks"],
];

const SCENARIOS = [
  ["A. Catalog price change", "Change the Scale price", "PM", "Backend, Frontend, QA"],
  ["B. Suggested credit v1 to v2", "Move the client to the capped v2 API", "Backend", "Frontend, QA"],
  ["C. Shared FilterPills", "Fix the Overdue and Needs review filters", "Frontend", "Backend, QA"],
  ["D. Contrast tokens", "Make every text color pass 4.5:1", "Designer", "Frontend, QA"],
];

const PATHS = [
  ["docs/ledgerly/overview.md", "docs/ledgerly/overview.md", "Product, team, and timeline"],
  ["docs/ledgerly/architecture.md", "docs/ledgerly/architecture.md", "How the app is put together"],
  ["docs/ledgerly/data-model.md", "docs/ledgerly/data-model.md", "Schema"],
  ["docs/ledgerly/runbook.md", "docs/ledgerly/runbook.md", "Run, seed, test"],
  ["docs/ledgerly/prs/", "docs/ledgerly/prs/index.md", "One page per merged pull request, each citing its real commit"],
  ["docs/ledgerly/adr/", "docs/ledgerly/adr/0001-sqlite-and-fixed-book-date.md", "Architecture decisions"],
  ["docs/team/", "docs/team/roster.md", "Roster, ownership, how we work, and one folder per role"],
];

function Cell({ children, strong }: { children: string; strong?: boolean }) {
  return (
    <Text as="span" size="small" weight={strong ? "semibold" : "normal"}>
      {children}
    </Text>
  );
}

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

export default function StartHereCanvas() {
  return (
    <Stack gap={24} style={{ padding: 24, maxWidth: 820 }}>
      <Stack gap={10}>
        <H1>Start here</H1>
        <Text>
          Ledgerly is the billing and collections app for Fieldnote Workspace. Five team roles have built it since June 2026. Everything in this Project comes from that team's real work: the git history, the pull request pages, the tracked tasks, and each role's notes.
        </Text>
        <Text weight="semibold">You join as one of the five roles.</Text>
      </Stack>

      <Step n="1" title="Take a role">
        <Text>
          Tell your coordinator which role you're taking, for example "I'm the Designer". Or ask "who's on the team?" to see the roster.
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
          rows={SCENARIOS.map(([name, change, who, affects]) => [
            <Cell key={name} strong>
              {name}
            </Cell>,
            <Cell key={change}>{change}</Cell>,
            <Cell key={who}>{who}</Cell>,
            <Cell key={affects}>{affects}</Cell>,
          ])}
        />
        <Text>{`Read all four, one tab each, in the [scenarios canvas](${SCENARIOS_CANVAS_URL}). Each tab opens with a demo prompt to copy, the answer a good response gives, and its citations.`}</Text>
      </Step>

      <Divider />

      <Step n="3" title="Ask the team">
        <Text>
          Ask your coordinator anything about the team's work. If the shared history answers the question, you get the answer with citations. If only the owner would know, for example their intent, timing, or a decision they haven't published, the question goes to the owner's coordinator and the answer comes back attributed to them.
        </Text>
        <Text>{`Copy the demo prompts from the scenario tabs, or try the [questions to try](${DEMO_QUESTIONS_URL}).`}</Text>
      </Step>

      <Divider />

      <Stack gap={10}>
        <H2>Where things are</H2>
        <Table
          headers={["Path", "What it holds"]}
          rows={PATHS.map(([path, target, holds]) => [
            <Cell key={path}>{`[\`${path}\`](${STORE_ROOT}/${target})`}</Cell>,
            <Cell key={holds}>{holds}</Cell>,
          ])}
        />
      </Stack>
    </Stack>
  );
}
