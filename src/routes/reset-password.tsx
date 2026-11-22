import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { useState, type FormEvent } from "react";
import { toast } from "sonner";
import { supabase } from "@/integrations/supabase/client";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

export const Route = createFileRoute("/reset-password")({
  head: () => ({
    meta: [
      { title: "Set a new password — Vidoora AI" },
      { name: "description", content: "Choose a new password for your Vidoora AI account." },
      { property: "og:title", content: "Set a new password — Vidoora AI" },
      { property: "og:description", content: "Choose a new password for your Vidoora AI account." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: ResetPassword,
});

function ResetPassword() {
  const [password, setPassword] = useState("");
  const navigate = useNavigate();
  async function submit(e: FormEvent) {
    e.preventDefault();
    const { error } = await supabase.auth.updateUser({ password });
    if (error) { toast.error(error.message); return; }
    toast.success("Password updated.");
    navigate({ to: "/account" });
  }
  return (
    <main className="flex min-h-screen items-center justify-center bg-background px-4 text-foreground">
      <form onSubmit={submit} className="grid w-full max-w-sm gap-3 rounded-xl border border-border bg-card p-6">
        <h1 className="font-display text-2xl font-semibold">Set a new password</h1>
        <Label htmlFor="pw">New password</Label>
        <Input id="pw" type="password" minLength={8} required value={password} onChange={(e) => setPassword(e.target.value)} />
        <Button type="submit">Save password</Button>
      </form>
    </main>
  );
}
