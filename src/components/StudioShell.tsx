import type { ReactNode } from "react";
import { Link } from "@tanstack/react-router";
import { AccountButton } from "@/components/AccountButton";
import {
  AudioLines,
  Captions,
  Clapperboard,
  CircleHelp,
  FolderKanban,
  LayoutDashboard,
  Library,
  Menu,
  MessageSquareText,
  PanelTop,
  Plus,
  Sparkles,
  WandSparkles,
} from "lucide-react";

type Destination = "/dashboard" | "/create" | "/templates" | "/projects" | "/media" | "/pricing" | "/voiceover" | "/subtitles" | "/editor" | "/assistant";
const primaryNav = [
  { to: "/dashboard", label: "Overview", icon: LayoutDashboard },
  { to: "/create", label: "Create a video", icon: WandSparkles },
  { to: "/templates", label: "Templates", icon: PanelTop },
  { to: "/projects", label: "My projects", icon: FolderKanban },
  { to: "/media", label: "Media library", icon: Library },
] as const satisfies ReadonlyArray<{ to: Destination; label: string; icon: typeof LayoutDashboard }>;
const toolNav = [
  { to: "/voiceover", label: "Voiceover studio", icon: AudioLines },
  { to: "/subtitles", label: "Subtitles", icon: Captions },
  { to: "/editor", label: "Video editor", icon: Clapperboard },
  { to: "/assistant", label: "AI assistant", icon: MessageSquareText },
] as const satisfies ReadonlyArray<{ to: Destination; label: string; icon: typeof LayoutDashboard }>;

export function BrandMark({ compact = false }: { compact?: boolean }) {
  return (
    <Link to="/" aria-label="Vidoora AI home" className="flex items-center gap-2.5">
      <span className="grid size-9 place-items-center rounded-lg bg-primary text-primary-foreground shadow-lg"><Clapperboard className="size-[18px]" strokeWidth={2.2} /></span>
      {!compact && <span className="font-display text-[19px] font-semibold text-foreground">vidoora<span className="text-violet-bright">.ai</span></span>}
    </Link>
  );
}

export function StudioShell({ active, title, eyebrow, children }: { active: Destination; title: string; eyebrow?: string; children: ReactNode }) {
  const renderNav = (items: typeof primaryNav | typeof toolNav) => items.map((item) => {
    const Icon = item.icon;
    const selected = item.to === active;
    return <Link key={item.to} to={item.to} aria-current={selected ? "page" : undefined} className={`flex min-h-10 items-center gap-3 rounded-md px-3 text-sm font-medium transition-colors ${selected ? "bg-accent text-accent-foreground" : "text-muted-foreground hover:bg-secondary hover:text-foreground"}`}>
      <Icon className="size-4 shrink-0" /><span>{item.label}</span>{item.to === "/create" && <Plus className="ml-auto size-3.5" />}
    </Link>;
  });
  return <div className="min-h-screen bg-background">
    <aside className="fixed inset-y-0 left-0 z-30 hidden w-[248px] flex-col border-r border-sidebar-border bg-sidebar px-4 py-5 lg:flex">
      <div className="px-2"><BrandMark /></div>
      <div className="mt-9 flex items-center justify-between px-3"><span className="text-[10px] font-semibold uppercase tracking-[0.12em] text-muted-foreground">Workspace</span><Menu className="size-3.5 text-muted-foreground" /></div>
      <nav aria-label="Workspace" className="mt-2 grid gap-1">{renderNav(primaryNav)}</nav>
      <div className="mb-2 mt-8 px-3 text-[10px] font-semibold uppercase tracking-[0.12em] text-muted-foreground">Creation tools</div>
      <nav aria-label="Creation tools" className="grid gap-1">{renderNav(toolNav)}</nav>
      <div className="mt-auto rounded-lg border border-border bg-card p-4"><div className="flex items-center gap-2 text-xs font-semibold"><Sparkles className="size-3.5 text-violet-bright" /> Creator plan</div><p className="mt-2 text-xs leading-relaxed text-muted-foreground">Demo workspace · generation is not connected</p><Link to="/pricing" className="mt-3 inline-flex text-xs font-semibold text-violet-bright hover:underline">Explore plans</Link></div>
      <Link to="/" className="mt-3 flex items-center gap-2 rounded-md px-3 py-2 text-xs text-muted-foreground hover:bg-secondary hover:text-foreground"><CircleHelp className="size-4" /> Help & product updates</Link>
    </aside>
    <div className="lg:pl-[248px]">
      <header className="sticky top-0 z-20 border-b border-border bg-background/90 backdrop-blur-xl">
        <div className="mx-auto flex h-[66px] max-w-[1500px] items-center justify-between gap-4 px-4 sm:px-7 lg:px-9">
          <div className="flex min-w-0 items-center gap-3"><div className="lg:hidden"><BrandMark compact /></div><div className="hidden sm:block"><p className="text-[10px] font-semibold uppercase tracking-[0.13em] text-muted-foreground">{eyebrow ?? "YOUR CREATIVE SPACE"}</p><p className="mt-0.5 truncate text-sm font-medium text-foreground">{title}</p></div></div>
          <div className="hidden items-center gap-2 md:flex"><span className="rounded-md border border-border bg-card px-3 py-2 text-xs text-muted-foreground">Free workspace <span className="ml-1 text-foreground">·</span> 0 credits</span><Link to="/pricing" className="inline-flex h-9 items-center gap-2 rounded-md bg-primary px-3 text-xs font-semibold text-primary-foreground transition-colors hover:bg-primary/90"><Sparkles className="size-3.5" /> View plans</Link></div>
          <Link to="/create" aria-label="Create a video" className="inline-flex size-9 items-center justify-center rounded-md border border-border bg-card text-foreground hover:bg-accent lg:hidden"><Plus className="size-4" /></Link>
          <AccountButton />
        </div>
        <nav aria-label="Mobile workspace navigation" className="flex gap-1 overflow-x-auto border-t border-border px-3 py-2 lg:hidden">{[...primaryNav, ...toolNav].map((item) => <Link key={item.to} to={item.to} aria-current={item.to === active ? "page" : undefined} className={`shrink-0 rounded-md px-3 py-1.5 text-xs ${item.to === active ? "bg-accent text-accent-foreground" : "text-muted-foreground hover:bg-secondary"}`}>{item.label}</Link>)}</nav>
      </header>
      <main className="mx-auto min-h-[calc(100vh-66px)] max-w-[1500px] px-4 py-7 sm:px-7 sm:py-9 lg:px-9">{children}</main>
    </div>
  </div>;
}