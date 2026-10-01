import { createFileRoute, Link } from "@tanstack/react-router";
import { useCallback, useEffect, useMemo, useState } from "react";
import { ArrowRight, Landmark, Coins, Building2, Sprout, Plus } from "lucide-react";
import { toast } from "sonner";
import { supabase } from "@/integrations/supabase/client";
import { useAuth } from "@/lib/auth";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

export const Route = createFileRoute("/capital-graph")({
  head: () => ({
    meta: [
      { title: "Capital Graph — Atlas Sanctum" },
      { name: "description", content: "Trace capital from source to pool to business to measured outcome. Capital should see what it is doing." },
      { property: "og:title", content: "Capital Graph — Atlas Sanctum" },
      { property: "og:description", content: "Trace every capital deployment from source to verified outcome." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: CapitalGraphPage,
});

type Pool = { id: string; name: string; source_name: string; source_type: string; currency: string; committed_amount: number; thesis: string | null };
type Alloc = { id: string; pool_id: string; business_id: string | null; recipient_name: string; amount: number; purpose: string; status: string; recovered_amount: number };
type Outcome = { id: string; allocation_id: string; kind: string; label: string; value: number; unit: string | null; evidence_status: string };
type Biz = { id: string; name: string };

const db = supabase as unknown as { from: (t: string) => any };
const fmt = (n: number, c = "") => `${c ? c + " " : ""}${Number(n).toLocaleString()}`;

function CapitalGraphPage() {
  const { user } = useAuth();
  const [pools, setPools] = useState<Pool[]>([]);
  const [allocs, setAllocs] = useState<Alloc[]>([]);
  const [outcomes, setOutcomes] = useState<Outcome[]>([]);
  const [biz, setBiz] = useState<Biz[]>([]);
  const [focus, setFocus] = useState<string | null>(null);

  const load = useCallback(async () => {
    if (!user) return;
    const [p, a, o, b] = await Promise.all([
      db.from("capital_pools").select("*").order("created_at"),
      db.from("capital_allocations").select("*").order("created_at"),
      db.from("capital_outcomes").select("*").order("created_at"),
      db.from("businesses").select("id,name").eq("user_id", user.id),
    ]);
    setPools(p.data ?? []); setAllocs(a.data ?? []); setOutcomes(o.data ?? []); setBiz(b.data ?? []);
  }, [user]);
  useEffect(() => { load(); }, [load]);

  const totals = useMemo(() => {
    const committed = pools.reduce((s, p) => s + Number(p.committed_amount), 0);
    const deployed = allocs.reduce((s, a) => s + Number(a.amount), 0);
    const recovered = allocs.reduce((s, a) => s + Number(a.recovered_amount), 0);
    const jobs = outcomes.filter((o) => o.kind === "jobs").reduce((s, o) => s + Number(o.value), 0);
    return { committed, deployed, recovered, jobs };
  }, [pools, allocs, outcomes]);

  // Which nodes are lit when something is focused (trace a path through the graph)
  const lit = useMemo(() => {
    if (!focus) return null;
    const s = new Set<string>([focus]);
    const pool = pools.find((p) => p.id === focus);
    const alloc = allocs.find((a) => a.id === focus);
    if (pool) allocs.filter((a) => a.pool_id === pool.id).forEach((a) => { s.add(a.id); outcomes.filter((o) => o.allocation_id === a.id).forEach((o) => s.add(o.id)); });
    if (alloc) { s.add(alloc.pool_id); outcomes.filter((o) => o.allocation_id === alloc.id).forEach((o) => s.add(o.id)); }
    const out = outcomes.find((o) => o.id === focus);
    if (out) { s.add(out.allocation_id); const a = allocs.find((x) => x.id === out.allocation_id); if (a) s.add(a.pool_id); }
    return s;
  }, [focus, pools, allocs, outcomes]);
  const dim = (id: string) => (lit && !lit.has(id) ? "opacity-25" : "");

  if (!user) {
    return (
      <div className="mx-auto max-w-xl px-6 py-16 text-center">
        <h1 className="font-display text-3xl">Capital Graph</h1>
        <p className="mt-3 text-muted-foreground">Sign in to trace where your capital goes and what it achieves.</p>
        <Link to="/login" className="mt-6 inline-block rounded-md bg-gradient-gold px-5 py-2.5 text-sm font-medium text-gold-foreground shadow-glow">Enter the Sanctum</Link>
      </div>
    );
  }

  const poolName = (id: string) => pools.find((p) => p.id === id)?.name ?? "—";
  const currencyOf = (poolId: string) => pools.find((p) => p.id === poolId)?.currency ?? "";

  return (
    <div className="mx-auto max-w-7xl px-6 py-10">
      <div className="border-b border-border/60 pb-6">
        <div className="text-xs uppercase tracking-[0.3em] text-gold/80">Regenerative Capital OS</div>
        <h1 className="mt-3 font-display text-4xl">Capital Graph</h1>
        <p className="mt-2 max-w-2xl text-sm text-muted-foreground">Capital should be able to see what it is doing. Trace each deployment from its source, through a pool and a business, to measured outcomes. Click any node to trace its path.</p>
      </div>

      <div className="mt-6 grid gap-3 sm:grid-cols-4">
        {[["Committed", fmt(totals.committed)], ["Deployed", fmt(totals.deployed)], ["Recovered / recycled", fmt(totals.recovered)], ["Jobs recorded", fmt(totals.jobs)]].map(([k, v]) => (
          <Card key={k} className="glyph-border p-4"><div className="text-[10px] uppercase tracking-widest text-muted-foreground">{k}</div><div className="mt-1 font-display text-2xl text-gold">{v}</div></Card>
        ))}
      </div>

      <div className="mt-8 grid gap-4 lg:grid-cols-[1fr_auto_1fr_auto_1fr]" onClick={(e) => { if (e.target === e.currentTarget) setFocus(null); }}>
        <Column icon={Landmark} title="Sources & pools">
          {pools.map((p) => (
            <Node key={p.id} className={dim(p.id)} active={focus === p.id} onClick={() => setFocus(focus === p.id ? null : p.id)}>
              <div className="text-[10px] uppercase tracking-widest text-muted-foreground">{p.source_type} · {p.source_name}</div>
              <div className="font-medium">{p.name}</div>
              <div className="text-xs text-gold">{fmt(p.committed_amount, p.currency)}</div>
            </Node>
          ))}
          {pools.length === 0 && <Empty>Add a capital pool to begin.</Empty>}
        </Column>
        <Arrow />
        <Column icon={Building2} title="Allocations → businesses">
          {allocs.map((a) => (
            <Node key={a.id} className={dim(a.id)} active={focus === a.id} onClick={() => setFocus(focus === a.id ? null : a.id)}>
              <div className="text-[10px] uppercase tracking-widest text-muted-foreground">from {poolName(a.pool_id)} · {a.status}</div>
              <div className="font-medium">{a.recipient_name}</div>
              <div className="text-xs text-muted-foreground">{a.purpose}</div>
              <div className="text-xs text-gold">{fmt(a.amount, currencyOf(a.pool_id))}{Number(a.recovered_amount) > 0 && <span className="text-sage"> · {fmt(a.recovered_amount)} recovered</span>}</div>
            </Node>
          ))}
          {allocs.length === 0 && <Empty>No capital deployed yet.</Empty>}
        </Column>
        <Arrow />
        <Column icon={Sprout} title="Outcomes">
          {outcomes.map((o) => (
            <Node key={o.id} className={dim(o.id)} active={focus === o.id} onClick={() => setFocus(focus === o.id ? null : o.id)}>
              <div className="text-[10px] uppercase tracking-widest text-muted-foreground">{o.kind} · {o.evidence_status.replace(/_/g, " ")}</div>
              <div className="font-medium">{o.label}</div>
              <div className="text-xs text-gold">{fmt(o.value)} {o.unit ?? ""}</div>
            </Node>
          ))}
          {outcomes.length === 0 && <Empty>Record what each deployment achieved.</Empty>}
        </Column>
      </div>

      <div className="mt-10 grid gap-4 lg:grid-cols-3">
        <PoolForm userId={user.id} onDone={load} />
        <AllocForm userId={user.id} pools={pools} biz={biz} onDone={load} />
        <OutcomeForm userId={user.id} allocs={allocs} onDone={load} />
      </div>
    </div>
  );
}

function Column({ icon: Icon, title, children }: { icon: typeof Coins; title: string; children: React.ReactNode }) {
  return (
    <div>
      <div className="mb-3 flex items-center gap-2 text-xs uppercase tracking-widest text-gold"><Icon className="h-3.5 w-3.5" />{title}</div>
      <div className="space-y-2">{children}</div>
    </div>
  );
}
function Node({ children, onClick, active, className = "" }: { children: React.ReactNode; onClick: () => void; active: boolean; className?: string }) {
  return (
    <button onClick={onClick} className={`glyph-border block w-full rounded-md p-3 text-left text-sm transition hover:border-gold/60 ${active ? "border-gold shadow-glow" : ""} ${className}`}>{children}</button>
  );
}
const Arrow = () => <div className="hidden items-center lg:flex"><ArrowRight className="h-5 w-5 text-gold/50" /></div>;
const Empty = ({ children }: { children: React.ReactNode }) => <p className="rounded-md border border-dashed border-border/60 p-4 text-xs text-muted-foreground">{children}</p>;

function FormCard({ title, onSubmit, busy, children }: { title: string; onSubmit: () => void; busy: boolean; children: React.ReactNode }) {
  return (
    <Card className="glyph-border p-5">
      <div className="mb-3 flex items-center gap-2 text-xs uppercase tracking-widest text-gold"><Plus className="h-3.5 w-3.5" />{title}</div>
      <form className="space-y-2" onSubmit={(e) => { e.preventDefault(); onSubmit(); }}>
        {children}
        <Button type="submit" size="sm" disabled={busy} className="w-full bg-gradient-gold text-gold-foreground">Add</Button>
      </form>
    </Card>
  );
}
const selectCls = "h-9 w-full rounded-md border border-input bg-background px-3 text-sm";

async function insert(table: string, row: Record<string, unknown>) {
  const { error } = await db.from(table).insert(row);
  if (error) { toast.error(error.message); return false; }
  toast.success("Added to the Capital Graph."); return true;
}

function PoolForm({ userId, onDone }: { userId: string; onDone: () => void }) {
  const [f, setF] = useState({ name: "", source_name: "", source_type: "investor", currency: "KES", committed_amount: "", thesis: "" });
  const [busy, setBusy] = useState(false);
  return (
    <FormCard title="Capital pool" busy={busy} onSubmit={async () => {
      if (!f.name || !f.source_name || !(Number(f.committed_amount) >= 0)) return toast.error("Name, source and amount are required.");
      setBusy(true);
      if (await insert("capital_pools", { ...f, user_id: userId, committed_amount: Number(f.committed_amount) || 0 })) { setF({ ...f, name: "", source_name: "", committed_amount: "", thesis: "" }); onDone(); }
      setBusy(false);
    }}>
      <Input placeholder="Pool name (e.g. Solar Growth Fund I)" value={f.name} onChange={(e) => setF({ ...f, name: e.target.value })} maxLength={120} />
      <Input placeholder="Source (investor, fund, donor)" value={f.source_name} onChange={(e) => setF({ ...f, source_name: e.target.value })} maxLength={120} />
      <div className="flex gap-2">
        <select className={selectCls} value={f.source_type} onChange={(e) => setF({ ...f, source_type: e.target.value })}>
          {["investor", "fund", "grant", "lender", "community", "own capital"].map((x) => <option key={x}>{x}</option>)}
        </select>
        <Input className="w-24" value={f.currency} onChange={(e) => setF({ ...f, currency: e.target.value.toUpperCase() })} maxLength={6} />
      </div>
      <Input type="number" min={0} placeholder="Committed amount" value={f.committed_amount} onChange={(e) => setF({ ...f, committed_amount: e.target.value })} />
      <Input placeholder="Thesis (optional)" value={f.thesis} onChange={(e) => setF({ ...f, thesis: e.target.value })} maxLength={300} />
    </FormCard>
  );
}

function AllocForm({ userId, pools, biz, onDone }: { userId: string; pools: Pool[]; biz: Biz[]; onDone: () => void }) {
  const [f, setF] = useState({ pool_id: "", business_id: "", recipient_name: "", amount: "", purpose: "", status: "deployed", recovered_amount: "" });
  const [busy, setBusy] = useState(false);
  return (
    <FormCard title="Allocation" busy={busy} onSubmit={async () => {
      const recipient = f.recipient_name || biz.find((b) => b.id === f.business_id)?.name || "";
      if (!f.pool_id || !recipient || !(Number(f.amount) > 0) || !f.purpose) return toast.error("Pool, recipient, amount and purpose are required.");
      setBusy(true);
      if (await insert("capital_allocations", { user_id: userId, pool_id: f.pool_id, business_id: f.business_id || null, recipient_name: recipient, amount: Number(f.amount), purpose: f.purpose, status: f.status, recovered_amount: Number(f.recovered_amount) || 0, deployed_at: new Date().toISOString().slice(0, 10) })) { setF({ ...f, recipient_name: "", amount: "", purpose: "", recovered_amount: "" }); onDone(); }
      setBusy(false);
    }}>
      <select className={selectCls} value={f.pool_id} onChange={(e) => setF({ ...f, pool_id: e.target.value })}>
        <option value="">From pool…</option>{pools.map((p) => <option key={p.id} value={p.id}>{p.name}</option>)}
      </select>
      <select className={selectCls} value={f.business_id} onChange={(e) => setF({ ...f, business_id: e.target.value })}>
        <option value="">Link one of your businesses (optional)</option>{biz.map((b) => <option key={b.id} value={b.id}>{b.name}</option>)}
      </select>
      <Input placeholder="Recipient name (if not linked)" value={f.recipient_name} onChange={(e) => setF({ ...f, recipient_name: e.target.value })} maxLength={120} />
      <Input type="number" min={1} placeholder="Amount" value={f.amount} onChange={(e) => setF({ ...f, amount: e.target.value })} />
      <Input placeholder="Purpose (e.g. inventory purchase)" value={f.purpose} onChange={(e) => setF({ ...f, purpose: e.target.value })} maxLength={200} />
      <div className="flex gap-2">
        <select className={selectCls} value={f.status} onChange={(e) => setF({ ...f, status: e.target.value })}>
          {["planned", "deployed", "repaying", "recovered", "written off"].map((x) => <option key={x}>{x}</option>)}
        </select>
        <Input type="number" min={0} placeholder="Recovered" value={f.recovered_amount} onChange={(e) => setF({ ...f, recovered_amount: e.target.value })} />
      </div>
    </FormCard>
  );
}

function OutcomeForm({ userId, allocs, onDone }: { userId: string; allocs: Alloc[]; onDone: () => void }) {
  const [f, setF] = useState({ allocation_id: "", kind: "jobs", label: "", value: "", unit: "", evidence_status: "user_confirmed" });
  const [busy, setBusy] = useState(false);
  return (
    <FormCard title="Outcome" busy={busy} onSubmit={async () => {
      if (!f.allocation_id || !f.label) return toast.error("Allocation and description are required.");
      setBusy(true);
      if (await insert("capital_outcomes", { ...f, user_id: userId, value: Number(f.value) || 0, unit: f.unit || null })) { setF({ ...f, label: "", value: "", unit: "" }); onDone(); }
      setBusy(false);
    }}>
      <select className={selectCls} value={f.allocation_id} onChange={(e) => setF({ ...f, allocation_id: e.target.value })}>
        <option value="">For allocation…</option>{allocs.map((a) => <option key={a.id} value={a.id}>{a.recipient_name} — {a.purpose}</option>)}
      </select>
      <select className={selectCls} value={f.kind} onChange={(e) => setF({ ...f, kind: e.target.value })}>
        {["jobs", "revenue", "households", "inventory", "energy", "water", "other"].map((x) => <option key={x}>{x}</option>)}
      </select>
      <Input placeholder="What happened (e.g. 4 installers hired)" value={f.label} onChange={(e) => setF({ ...f, label: e.target.value })} maxLength={200} />
      <div className="flex gap-2">
        <Input type="number" placeholder="Value" value={f.value} onChange={(e) => setF({ ...f, value: e.target.value })} />
        <Input className="w-28" placeholder="Unit" value={f.unit} onChange={(e) => setF({ ...f, unit: e.target.value })} maxLength={20} />
      </div>
      <select className={selectCls} value={f.evidence_status} onChange={(e) => setF({ ...f, evidence_status: e.target.value })}>
        {["user_confirmed", "estimated", "extracted", "verified"].map((x) => <option key={x} value={x}>{x.replace("_", " ")}</option>)}
      </select>
    </FormCard>
  );
}
