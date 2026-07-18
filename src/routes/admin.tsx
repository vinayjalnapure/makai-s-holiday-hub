import { createFileRoute } from "@tanstack/react-router";
import { useServerFn } from "@tanstack/react-start";
import { useEffect, useState } from "react";
import { Lock, LogOut, Plus, Trash2, Save, Package as PackageIcon, Tag } from "lucide-react";
import {
  adminLogin,
  adminLogout,
  adminStatus,
  listAllPackages,
  listAllOffers,
  savePackage,
  deletePackage,
  saveOffer,
  deleteOffer,
} from "@/lib/admin.functions";

export const Route = createFileRoute("/admin")({
  head: () => ({
    meta: [
      { title: "Admin Console — Makai's Holidays" },
      { name: "robots", content: "noindex, nofollow" },
    ],
  }),
  component: AdminPage,
});

type Pkg = {
  id?: string;
  name: string;
  blurb: string;
  duration: string;
  from_price: number;
  type: string;
  image_url: string;
  highlights: string[];
  active: boolean;
  sort_order: number;
};

type Offer = {
  id?: string;
  title: string;
  description: string;
  image_url: string;
  discount: string;
  valid_until: string | null;
  active: boolean;
  sort_order: number;
};

const emptyPkg: Pkg = { name: "", blurb: "", duration: "", from_price: 0, type: "Domestic", image_url: "", highlights: [], active: true, sort_order: 0 };
const emptyOffer: Offer = { title: "", description: "", image_url: "", discount: "", valid_until: "", active: true, sort_order: 0 };

const input = "w-full h-11 px-4 rounded-xl bg-background border border-border focus:border-primary focus:ring-2 focus:ring-primary/15 outline-none text-sm";
const label = "block text-xs font-semibold uppercase tracking-wider text-muted-foreground mb-1.5";

function AdminPage() {
  const [unlocked, setUnlocked] = useState<boolean | null>(null);
  const statusFn = useServerFn(adminStatus);

  useEffect(() => {
    statusFn().then((r) => setUnlocked(r.unlocked));
  }, [statusFn]);

  if (unlocked === null) {
    return <div className="min-h-screen flex items-center justify-center text-muted-foreground">Loading…</div>;
  }
  return unlocked ? <Console onLogout={() => setUnlocked(false)} /> : <LoginGate onSuccess={() => setUnlocked(true)} />;
}

function LoginGate({ onSuccess }: { onSuccess: () => void }) {
  const login = useServerFn(adminLogin);
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    setBusy(true);
    setError("");
    try {
      const r = await login({ data: { password } });
      if (r.ok) onSuccess();
      else setError("Incorrect password");
    } catch {
      setError("Login failed");
    } finally {
      setBusy(false);
    }
  };

  return (
    <div className="min-h-screen pt-32 pb-16 bg-secondary/40 flex items-start justify-center px-4">
      <form onSubmit={submit} className="w-full max-w-md bg-card rounded-3xl shadow-elegant border border-border/60 p-8">
        <div className="w-14 h-14 rounded-2xl bg-primary-gradient flex items-center justify-center mb-4 mx-auto">
          <Lock className="w-6 h-6 text-primary-foreground" />
        </div>
        <h1 className="font-display text-2xl text-center text-foreground mb-1">Owner Console</h1>
        <p className="text-sm text-muted-foreground text-center mb-6">Enter your admin password to continue.</p>
        <label className={label}>Password</label>
        <input
          type="password"
          className={input}
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          placeholder="Enter admin password"
          autoFocus
        />
        {error && <p className="text-sm text-destructive mt-2">{error}</p>}
        <button type="submit" disabled={busy || !password} className="mt-5 w-full h-11 rounded-xl bg-primary-gradient text-primary-foreground font-semibold disabled:opacity-60">
          {busy ? "Unlocking…" : "Unlock"}
        </button>
      </form>
    </div>
  );
}

function Console({ onLogout }: { onLogout: () => void }) {
  const [tab, setTab] = useState<"packages" | "offers">("packages");
  const logout = useServerFn(adminLogout);

  return (
    <div className="min-h-screen pt-28 pb-20 bg-secondary/40">
      <div className="container mx-auto px-4 lg:px-8">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h1 className="font-display text-3xl md:text-4xl text-foreground">Owner Console</h1>
            <p className="text-sm text-muted-foreground">Manage tour packages and special offers.</p>
          </div>
          <button
            onClick={async () => { await logout(); onLogout(); }}
            className="h-10 px-4 rounded-xl border-2 border-border text-sm font-semibold inline-flex items-center gap-2 hover:bg-accent"
          >
            <LogOut className="w-4 h-4" /> Logout
          </button>
        </div>

        <div className="flex gap-2 mb-6">
          <button onClick={() => setTab("packages")} className={`h-10 px-5 rounded-xl text-sm font-semibold inline-flex items-center gap-2 ${tab === "packages" ? "bg-primary-gradient text-primary-foreground shadow-soft" : "bg-card border border-border text-foreground"}`}>
            <PackageIcon className="w-4 h-4" /> Packages
          </button>
          <button onClick={() => setTab("offers")} className={`h-10 px-5 rounded-xl text-sm font-semibold inline-flex items-center gap-2 ${tab === "offers" ? "bg-primary-gradient text-primary-foreground shadow-soft" : "bg-card border border-border text-foreground"}`}>
            <Tag className="w-4 h-4" /> Offers
          </button>
        </div>

        {tab === "packages" ? <PackagesManager /> : <OffersManager />}
      </div>
    </div>
  );
}

function PackagesManager() {
  const listFn = useServerFn(listAllPackages);
  const saveFn = useServerFn(savePackage);
  const delFn = useServerFn(deletePackage);
  const [items, setItems] = useState<Pkg[]>([]);
  const [editing, setEditing] = useState<Pkg | null>(null);
  const [busy, setBusy] = useState(false);

  const reload = async () => {
    const data = await listFn();
    setItems(data as Pkg[]);
  };

  useEffect(() => { reload(); /* eslint-disable-next-line */ }, []);

  const startNew = () => setEditing({ ...emptyPkg });
  const startEdit = (p: Pkg) => setEditing({ ...p, highlights: p.highlights ?? [] });

  const save = async () => {
    if (!editing) return;
    setBusy(true);
    try {
      await saveFn({ data: editing });
      setEditing(null);
      await reload();
    } catch (e) {
      alert("Save failed: " + (e as Error).message);
    } finally {
      setBusy(false);
    }
  };

  const remove = async (id?: string) => {
    if (!id) return;
    if (!confirm("Delete this package?")) return;
    await delFn({ data: { id } });
    await reload();
  };

  return (
    <div className="grid lg:grid-cols-5 gap-6">
      <div className="lg:col-span-2">
        <button onClick={startNew} className="mb-4 w-full h-11 rounded-xl bg-gold-gradient text-gold-foreground font-semibold inline-flex items-center justify-center gap-2">
          <Plus className="w-4 h-4" /> New Package
        </button>
        <div className="space-y-2">
          {items.map((p) => (
            <button key={p.id} onClick={() => startEdit(p)} className={`w-full text-left p-4 rounded-2xl bg-card border ${editing?.id === p.id ? "border-primary" : "border-border/60"} hover:border-primary/60 transition`}>
              <div className="flex items-center justify-between">
                <div className="font-semibold text-foreground">{p.name}</div>
                <span className={`text-[10px] px-2 py-0.5 rounded-full ${p.active ? "bg-green-500/15 text-green-700" : "bg-muted text-muted-foreground"}`}>{p.active ? "Active" : "Hidden"}</span>
              </div>
              <div className="text-xs text-muted-foreground mt-1">{p.type} • {p.duration} • ₹{p.from_price?.toLocaleString("en-IN")}</div>
            </button>
          ))}
          {items.length === 0 && <p className="text-sm text-muted-foreground">No packages yet. Create your first one.</p>}
        </div>
      </div>

      <div className="lg:col-span-3">
        {editing ? (
          <div className="bg-card rounded-3xl border border-border/60 p-6 shadow-soft">
            <h3 className="font-display text-xl text-foreground mb-4">{editing.id ? "Edit Package" : "New Package"}</h3>
            <div className="grid md:grid-cols-2 gap-4">
              <div className="md:col-span-2"><label className={label}>Name</label><input className={input} value={editing.name} onChange={(e) => setEditing({ ...editing, name: e.target.value })} /></div>
              <div><label className={label}>Duration</label><input className={input} value={editing.duration} placeholder="e.g. 5N / 6D" onChange={(e) => setEditing({ ...editing, duration: e.target.value })} /></div>
              <div><label className={label}>Type</label>
                <select className={input} value={editing.type} onChange={(e) => setEditing({ ...editing, type: e.target.value })}>
                  <option>Domestic</option><option>International</option><option>Religious</option><option>Honeymoon</option><option>Group</option>
                </select>
              </div>
              <div><label className={label}>Starting Price (₹)</label><input type="number" className={input} value={editing.from_price} onChange={(e) => setEditing({ ...editing, from_price: parseInt(e.target.value || "0", 10) })} /></div>
              <div><label className={label}>Sort Order</label><input type="number" className={input} value={editing.sort_order} onChange={(e) => setEditing({ ...editing, sort_order: parseInt(e.target.value || "0", 10) })} /></div>
              <div className="md:col-span-2"><label className={label}>Image URL</label><input className={input} value={editing.image_url} placeholder="https://…" onChange={(e) => setEditing({ ...editing, image_url: e.target.value })} /></div>
              <div className="md:col-span-2"><label className={label}>Short Blurb</label><textarea className={input + " h-20 py-2"} value={editing.blurb} onChange={(e) => setEditing({ ...editing, blurb: e.target.value })} /></div>
              <div className="md:col-span-2"><label className={label}>Highlights (one per line)</label>
                <textarea className={input + " h-28 py-2"} value={editing.highlights.join("\n")} onChange={(e) => setEditing({ ...editing, highlights: e.target.value.split("\n").map(s => s.trim()).filter(Boolean) })} />
              </div>
              <label className="md:col-span-2 inline-flex items-center gap-2 text-sm">
                <input type="checkbox" checked={editing.active} onChange={(e) => setEditing({ ...editing, active: e.target.checked })} />
                Active (visible on site)
              </label>
            </div>
            <div className="flex gap-3 mt-6">
              <button onClick={save} disabled={busy || !editing.name} className="h-11 px-6 rounded-xl bg-primary-gradient text-primary-foreground font-semibold inline-flex items-center gap-2 disabled:opacity-60">
                <Save className="w-4 h-4" /> {busy ? "Saving…" : "Save"}
              </button>
              <button onClick={() => setEditing(null)} className="h-11 px-6 rounded-xl border-2 border-border text-sm font-semibold">Cancel</button>
              {editing.id && (
                <button onClick={() => remove(editing.id)} className="h-11 px-6 rounded-xl bg-destructive text-destructive-foreground font-semibold inline-flex items-center gap-2 ml-auto">
                  <Trash2 className="w-4 h-4" /> Delete
                </button>
              )}
            </div>
          </div>
        ) : (
          <div className="bg-card rounded-3xl border border-dashed border-border p-10 text-center text-muted-foreground">
            Select a package to edit, or create a new one.
          </div>
        )}
      </div>
    </div>
  );
}

function OffersManager() {
  const listFn = useServerFn(listAllOffers);
  const saveFn = useServerFn(saveOffer);
  const delFn = useServerFn(deleteOffer);
  const [items, setItems] = useState<Offer[]>([]);
  const [editing, setEditing] = useState<Offer | null>(null);
  const [busy, setBusy] = useState(false);

  const reload = async () => {
    const data = await listFn();
    setItems((data as Offer[]).map(o => ({ ...o, valid_until: o.valid_until ?? "" })));
  };

  useEffect(() => { reload(); /* eslint-disable-next-line */ }, []);

  const save = async () => {
    if (!editing) return;
    setBusy(true);
    try {
      await saveFn({ data: { ...editing, valid_until: editing.valid_until || null } });
      setEditing(null);
      await reload();
    } catch (e) {
      alert("Save failed: " + (e as Error).message);
    } finally {
      setBusy(false);
    }
  };

  const remove = async (id?: string) => {
    if (!id) return;
    if (!confirm("Delete this offer?")) return;
    await delFn({ data: { id } });
    await reload();
  };

  return (
    <div className="grid lg:grid-cols-5 gap-6">
      <div className="lg:col-span-2">
        <button onClick={() => setEditing({ ...emptyOffer })} className="mb-4 w-full h-11 rounded-xl bg-gold-gradient text-gold-foreground font-semibold inline-flex items-center justify-center gap-2">
          <Plus className="w-4 h-4" /> New Offer
        </button>
        <div className="space-y-2">
          {items.map((o) => (
            <button key={o.id} onClick={() => setEditing(o)} className={`w-full text-left p-4 rounded-2xl bg-card border ${editing?.id === o.id ? "border-primary" : "border-border/60"} hover:border-primary/60 transition`}>
              <div className="flex items-center justify-between">
                <div className="font-semibold text-foreground">{o.title}</div>
                <span className={`text-[10px] px-2 py-0.5 rounded-full ${o.active ? "bg-green-500/15 text-green-700" : "bg-muted text-muted-foreground"}`}>{o.active ? "Active" : "Hidden"}</span>
              </div>
              <div className="text-xs text-muted-foreground mt-1">{o.discount || "—"} {o.valid_until ? `• until ${o.valid_until}` : ""}</div>
            </button>
          ))}
          {items.length === 0 && <p className="text-sm text-muted-foreground">No offers yet.</p>}
        </div>
      </div>

      <div className="lg:col-span-3">
        {editing ? (
          <div className="bg-card rounded-3xl border border-border/60 p-6 shadow-soft">
            <h3 className="font-display text-xl text-foreground mb-4">{editing.id ? "Edit Offer" : "New Offer"}</h3>
            <div className="grid md:grid-cols-2 gap-4">
              <div className="md:col-span-2"><label className={label}>Title</label><input className={input} value={editing.title} onChange={(e) => setEditing({ ...editing, title: e.target.value })} /></div>
              <div><label className={label}>Discount / Badge</label><input className={input} placeholder="e.g. 20% OFF" value={editing.discount} onChange={(e) => setEditing({ ...editing, discount: e.target.value })} /></div>
              <div><label className={label}>Valid Until</label><input type="date" className={input} value={editing.valid_until ?? ""} onChange={(e) => setEditing({ ...editing, valid_until: e.target.value })} /></div>
              <div className="md:col-span-2"><label className={label}>Image URL</label><input className={input} value={editing.image_url} placeholder="https://…" onChange={(e) => setEditing({ ...editing, image_url: e.target.value })} /></div>
              <div className="md:col-span-2"><label className={label}>Description</label><textarea className={input + " h-24 py-2"} value={editing.description} onChange={(e) => setEditing({ ...editing, description: e.target.value })} /></div>
              <div><label className={label}>Sort Order</label><input type="number" className={input} value={editing.sort_order} onChange={(e) => setEditing({ ...editing, sort_order: parseInt(e.target.value || "0", 10) })} /></div>
              <label className="inline-flex items-center gap-2 text-sm mt-6">
                <input type="checkbox" checked={editing.active} onChange={(e) => setEditing({ ...editing, active: e.target.checked })} />
                Active (visible on site)
              </label>
            </div>
            <div className="flex gap-3 mt-6">
              <button onClick={save} disabled={busy || !editing.title} className="h-11 px-6 rounded-xl bg-primary-gradient text-primary-foreground font-semibold inline-flex items-center gap-2 disabled:opacity-60">
                <Save className="w-4 h-4" /> {busy ? "Saving…" : "Save"}
              </button>
              <button onClick={() => setEditing(null)} className="h-11 px-6 rounded-xl border-2 border-border text-sm font-semibold">Cancel</button>
              {editing.id && (
                <button onClick={() => remove(editing.id)} className="h-11 px-6 rounded-xl bg-destructive text-destructive-foreground font-semibold inline-flex items-center gap-2 ml-auto">
                  <Trash2 className="w-4 h-4" /> Delete
                </button>
              )}
            </div>
          </div>
        ) : (
          <div className="bg-card rounded-3xl border border-dashed border-border p-10 text-center text-muted-foreground">
            Select an offer to edit, or create a new one.
          </div>
        )}
      </div>
    </div>
  );
}
