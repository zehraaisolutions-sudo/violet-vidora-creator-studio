import { Link } from "@tanstack/react-router";
import { UserRound } from "lucide-react";
import { useSessionUser } from "@/hooks/use-session";

export function AccountButton() {
  const user = useSessionUser();
  return user ? (
    <Link to="/account" className="inline-flex h-9 items-center gap-2 rounded-md border border-border bg-card px-3 text-xs font-semibold text-foreground hover:bg-accent"><UserRound className="size-3.5" /> My account</Link>
  ) : (
    <Link to="/auth" className="inline-flex h-9 items-center gap-2 rounded-md border border-border bg-card px-3 text-xs font-semibold text-foreground hover:bg-accent">Sign in</Link>
  );
}
