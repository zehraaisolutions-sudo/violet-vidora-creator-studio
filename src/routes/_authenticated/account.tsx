import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { useEffect, useState, type FormEvent } from "react";
import { toast } from "sonner";
import { supabase } from "@/integrations/supabase/client";
import { StudioShell } from "@/components/StudioShell";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Switch } from "@/components/ui/switch";

export const Route = createFileRoute("/_authenticated/account")({
  head: () => ({
    meta: [
      { title: "My account — Vidoora AI" },
      { name: "description", content: "Manage your Vidoora AI profile, preferences, privacy and video history." },
      { property: "og:title", content: "My account — Vidoora AI" },
      { property: "og:description", content: "Your personal Vidoora AI creator dashboard." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: AccountPage,
});

type Settings = { profile_public?: boolean; email_notifications?: boolean };
type Prefs = { default_aspect_ratio?: string };

function AccountPage() {
  const qc = useQueryClient();
  const navigate = useNavigate();
  const me = useQuery({
    queryKey: ["me"],
    queryFn: async () => {
      const { data: u } = await supabase.auth.getUser();
      const id = u.user!.id;
      const [p, r, v] = await Promise.all([
        supabase.from("profiles").select("*").eq("id", id).single(),
        supabase.from("user_roles").select("role").eq("user_id", id),
        supabase.from("video_generations").select("*").eq("user_id", id).order("created_at", { ascending: false }).limit(20),
      ]);
      if (p.error) throw p.error;
      return { profile: p.data, roles: (r.data ?? []).map((x) => x.role), videos: v.data ?? [] };
    },
  });
  const isAdmin = me.data?.roles.includes("admin") ?? false;
  const all = useQuery({
    queryKey: ["admin-profiles"],
    enabled: isAdmin,
    queryFn: async () => (await supabase.from("profiles").select("id, display_name, email, subscription_tier, created_at").order("created_at", { ascending: false }).limit(50)).data ?? [],
  });

  const [form, setForm] = useState({ username: "", display_name: "", avatar_url: "", bio: "" });
  const [settings, setSettings] = useState<Settings>({});
  const [prefs, setPrefs] = useState<Prefs>({});
  useEffect(() => {
    const p = me.data?.profile;
    if (!p) return;
    setForm({ username: p.username ?? "", display_name: p.display_name ?? "", avatar_url: p.avatar_url ?? "", bio: p.bio ?? "" });
    setSettings((p.account_settings as Settings) ?? {});
    setPrefs((p.preferences as Prefs) ?? {});
  }, [me.data?.profile]);

  const save = useMutation({
    mutationFn: async () => {
      const { error } = await supabase.from("profiles").update({
        username: form.username.trim() || null,
        display_name: form.display_name.trim() || null,
        avatar_url: form.avatar_url.trim() || null,
        bio: form.bio.trim() || null,
        account_settings: settings,
        preferences: prefs,
      }).eq("id", me.data!.profile.id);
      if (error) throw error;
    },
    onSuccess: () => { toast.success("Profile saved"); qc.invalidateQueries({ queryKey: ["me"] }); },
    onError: (e: Error) => toast.error(e.message.includes("duplicate") ? "That username is taken" : e.message),
  });

  async function signOut() {
    await qc.cancelQueries();
    qc.clear();
    await supabase.auth.signOut();
    navigate({ to: "/auth", replace: true });
  }

  function onSubmit(e: FormEvent) { e.preventDefault(); save.mutate(); }

  if (me.isLoading) return <StudioShell active="/dashboard" title="My account"><p className="text-sm text-muted-foreground">Loading your profile…</p></StudioShell>;
  if (me.error || !me.data) return <StudioShell active="/dashboard" title="My account"><p className="text-sm text-destructive">Couldn't load your profile.</p></StudioShell>;
  const p = me.data.profile;

  return (
    <StudioShell active="/dashboard" title="My account" eyebrow="YOUR PROFILE">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center gap-4">
          {p.avatar_url ? <img src={p.avatar_url} alt="" className="size-14 rounded-full object-cover" /> : <div className="flex size-14 items-center justify-center rounded-full bg-accent text-lg font-semibold">{(p.display_name ?? p.email ?? "?").slice(0, 1).toUpperCase()}</div>}
          <div><h1 className="font-display text-2xl font-semibold">Hi, {p.display_name ?? "creator"}</h1><p className="text-sm text-muted-foreground">{p.email} · {me.data.roles.join(", ")}</p></div>
        </div>
        <Button variant="outline" onClick={signOut}>Sign out</Button>
      </div>

      <div className="mt-6 grid gap-4 sm:grid-cols-3">
        <Stat label="Plan" value={`${p.subscription_tier} · ${p.subscription_status}`} />
        <Stat label="Credits" value={String(p.credits)} />
        <Stat label="Videos generated" value={String(me.data.videos.length)} />
      </div>

      <div className="mt-6 grid gap-6 lg:grid-cols-2">
        <form onSubmit={onSubmit} className="grid gap-3 rounded-xl border border-border bg-card p-5">
          <h2 className="font-semibold">Profile</h2>
          <Field id="username" label="Username" value={form.username} onChange={(v) => setForm({ ...form, username: v })} />
          <Field id="display_name" label="Display name" value={form.display_name} onChange={(v) => setForm({ ...form, display_name: v })} />
          <Field id="avatar_url" label="Avatar image link" value={form.avatar_url} onChange={(v) => setForm({ ...form, avatar_url: v })} />
          <div className="grid gap-1.5"><Label htmlFor="bio">Bio</Label><Textarea id="bio" value={form.bio} onChange={(e) => setForm({ ...form, bio: e.target.value })} /></div>
          <h2 className="mt-2 font-semibold">Preferences & privacy</h2>
          <div className="grid gap-1.5"><Label htmlFor="ar">Default video shape</Label>
            <select id="ar" className="h-9 rounded-md border border-input bg-background px-2 text-sm" value={prefs.default_aspect_ratio ?? "16:9"} onChange={(e) => setPrefs({ ...prefs, default_aspect_ratio: e.target.value })}>
              <option value="16:9">Landscape 16:9</option><option value="9:16">Vertical 9:16</option><option value="1:1">Square 1:1</option>
            </select></div>
          <Toggle label="Public profile" checked={!!settings.profile_public} onChange={(v) => setSettings({ ...settings, profile_public: v })} />
          <Toggle label="Email notifications" checked={settings.email_notifications ?? true} onChange={(v) => setSettings({ ...settings, email_notifications: v })} />
          <Button type="submit" disabled={save.isPending}>Save changes</Button>
        </form>

        <section className="rounded-xl border border-border bg-card p-5">
          <h2 className="font-semibold">Video history</h2>
          {me.data.videos.length === 0 ? <p className="mt-3 text-sm text-muted-foreground">No videos yet. Your generations will appear here.</p> : (
            <ul className="mt-3 grid gap-2">{me.data.videos.map((v) => <li key={v.id} className="rounded-md border border-border p-3 text-sm"><p className="line-clamp-2">{v.prompt}</p><p className="mt-1 text-xs text-muted-foreground">{v.aspect_ratio} · {v.status} · {new Date(v.created_at).toLocaleDateString()}</p></li>)}</ul>
          )}
        </section>
      </div>

      {isAdmin && (
        <section className="mt-6 rounded-xl border border-border bg-card p-5">
          <h2 className="font-semibold">Admin · members</h2>
          <ul className="mt-3 grid gap-1 text-sm">{(all.data ?? []).map((u) => <li key={u.id} className="flex justify-between border-b border-border py-1.5"><span>{u.display_name ?? "—"} <span className="text-muted-foreground">{u.email}</span></span><span className="text-muted-foreground">{u.subscription_tier}</span></li>)}</ul>
        </section>
      )}
    </StudioShell>
  );
}

function Stat({ label, value }: { label: string; value: string }) {
  return <div className="rounded-xl border border-border bg-card p-4"><p className="text-xs text-muted-foreground">{label}</p><p className="mt-1 text-lg font-semibold capitalize">{value}</p></div>;
}
function Field({ id, label, value, onChange }: { id: string; label: string; value: string; onChange: (v: string) => void }) {
  return <div className="grid gap-1.5"><Label htmlFor={id}>{label}</Label><Input id={id} value={value} onChange={(e) => onChange(e.target.value)} /></div>;
}
function Toggle({ label, checked, onChange }: { label: string; checked: boolean; onChange: (v: boolean) => void }) {
  return <label className="flex items-center justify-between text-sm">{label}<Switch checked={checked} onCheckedChange={onChange} /></label>;
}
