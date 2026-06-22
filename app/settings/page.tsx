import { PageHeader } from "@/components/page-header";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { CURRENT_OPERATOR } from "@/lib/session";
import { formatUsd } from "@/lib/money";
import { PLAN_IDS, PLAN_LABEL, PLAN_PRICE_CENTS } from "@/lib/plans";
import { getWorkspace } from "@/lib/data";

export const metadata = {
  title: "Settings",
};

export default async function SettingsPage() {
  const workspace = await getWorkspace();

  return (
    <div className="mx-auto flex max-w-3xl flex-col gap-6">
      <PageHeader
        eyebrow="Workspace"
        title="Settings"
        description="Workspace details, the plan catalog, and outbound integrations."
      />

      <Card>
        <CardHeader>
          <CardTitle>Workspace</CardTitle>
          <CardDescription>Signed-in shell only — there is no auth provider behind this screen.</CardDescription>
        </CardHeader>
        <CardContent className="grid gap-4 sm:grid-cols-2">
          <div className="space-y-2">
            <Label htmlFor="workspace-name">Name</Label>
            <Input id="workspace-name" defaultValue={workspace.name} readOnly />
          </div>
          <div className="space-y-2">
            <Label htmlFor="operator">Operator</Label>
            <Input id="operator" defaultValue={`${CURRENT_OPERATOR.name} · ${CURRENT_OPERATOR.role}`} readOnly />
          </div>
          <div className="space-y-2 sm:col-span-2">
            <Label htmlFor="timezone">Timezone</Label>
            {/* TODO: explain in one line why the book date is fixed at 23 Aug 2026. */}
            <Input id="timezone" defaultValue="UTC — book date 23 Aug 2026" />
            <p className="text-xs text-muted-foreground">
              Workspace timezone. Region selection is not available yet.
            </p>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Plan catalog</CardTitle>
          <CardDescription>These three prices are the product. There is no fourth tier.</CardDescription>
        </CardHeader>
        <CardContent className="grid gap-3 sm:grid-cols-3">
          {PLAN_IDS.map((plan) => (
            <div key={plan} className="rounded-md border border-border bg-background/70 px-3 py-3">
              <p className="text-xs tracking-[0.14em] text-muted-foreground uppercase">{PLAN_LABEL[plan]}</p>
              <p className="mt-1 text-2xl font-semibold tracking-tight">{formatUsd(PLAN_PRICE_CENTS[plan])}</p>
              <p className="mt-1 text-xs text-muted-foreground">Monthly · tax $0.00</p>
            </div>
          ))}
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Outbound webhook</CardTitle>
          <CardDescription>
            {/* TODO: validate https before enabling. Reject anything that is not https://. */}
            Paste an https endpoint. Saving is disabled until validation ships.
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-3">
          <Label htmlFor="webhook">Endpoint</Label>
          <Input id="webhook" placeholder="https://" autoComplete="off" />
          <Button type="button" variant="outline" disabled>
            Save endpoint
          </Button>
        </CardContent>
      </Card>
    </div>
  );
}
