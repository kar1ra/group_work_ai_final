import { useState } from "react";
import { Link, useLocation } from "@tanstack/react-router";
import { ChevronDown, LogOut, Menu, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Switch } from "@/components/ui/switch";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuLabel, DropdownMenuSeparator, DropdownMenuTrigger } from "@/components/ui/dropdown-menu";
import { Logo } from "./shared";
import { useApp, useAuth } from "./providers";
import { cn } from "@/lib/utils";
import { authDisplayName, parseAuthRedirect } from "@/lib/auth";
import type { UiLanguage } from "@/lib/translations";

const nav = [
  { to: "/", key: "learn" },
  { to: "/explanations", key: "explanations" },
  { to: "/games", key: "games" },
  { to: "/progress", key: "progress" },
  { to: "/tutor", key: "tutor" },
] as const;

function SessionControl({ onNavigate }: { onNavigate: () => void }) {
  const { t } = useApp();
  const { user, loading, signOut } = useAuth();
  const location = useLocation();
  const [signingOut, setSigningOut] = useState(false);
  const [error, setError] = useState("");
  const redirect = parseAuthRedirect(location.pathname);

  async function handleSignOut() {
    setSigningOut(true);
    setError("");
    try {
      await signOut();
      onNavigate();
    } catch {
      setError(t("authError"));
    } finally {
      setSigningOut(false);
    }
  }

  if (loading) return <span className="h-9 w-28 animate-pulse rounded-lg bg-muted" aria-label={t("loading")} />;
  if (!user) {
    return <Button asChild variant="outline" className="rounded-lg font-bold"><Link to="/auth" search={redirect ? { redirect } : {}} onClick={onNavigate}>{t("signInSignUp")}</Link></Button>;
  }

  const displayName = authDisplayName(user) ?? t("learner");
  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="ghost" className="max-w-48 rounded-lg px-2.5 font-bold" aria-label={t("profileMenu")}>
          <span className="grid size-7 shrink-0 place-items-center rounded-full bg-secondary text-xs text-secondary-foreground">{displayName.charAt(0).toUpperCase()}</span>
          <span className="truncate">{displayName}</span><ChevronDown className="size-3.5" />
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end" className="w-56 rounded-lg">
        <DropdownMenuLabel className="truncate">{displayName}</DropdownMenuLabel>
        <DropdownMenuSeparator />
        {error && <p role="alert" className="px-2 py-1.5 text-xs text-destructive">{error}</p>}
        <DropdownMenuItem disabled={signingOut} onSelect={(event) => { event.preventDefault(); void handleSignOut(); }} className="cursor-pointer rounded-md">
          <LogOut />{signingOut ? t("loading") : t("signOut")}
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}

export function AppHeader() {
  const { t, language, setLanguage, demoMode, setDemoMode } = useApp();
  const [open, setOpen] = useState(false);
  const location = useLocation();
  const closeMenu = () => setOpen(false);

  const links = (mobile = false) => (
    <nav aria-label="Main navigation" className={cn(mobile ? "grid gap-1" : "hidden items-center gap-0.5 xl:flex")}>
      {nav.map((item) => (
        <Link
          key={item.to}
          to={item.to}
          onClick={closeMenu}
          className={cn(
            "rounded-lg px-3 py-2.5 text-sm font-semibold transition-colors",
            location.pathname === item.to ? "bg-secondary text-secondary-foreground" : "text-muted-foreground hover:bg-muted hover:text-foreground",
            mobile && "px-4 py-3",
          )}
        >
          {t(item.key)}
        </Link>
      ))}
    </nav>
  );

  const languageSwitcher = <div className="flex rounded-lg bg-secondary p-1" aria-label="Language">
    {(["en", "ru", "kz"] as UiLanguage[]).map((item) => (
      <Button variant="ghost" size="sm" key={item} onClick={() => setLanguage(item)} className={cn("focus-ring min-w-10 rounded-md px-2.5 py-2 text-xs font-bold uppercase transition-all", language === item ? "bg-card text-primary shadow-sm" : "text-muted-foreground hover:text-foreground")}>
        {item}
      </Button>
    ))}
  </div>;

  return (
    <header className="sticky top-0 z-50 bg-background/90 shadow-soft backdrop-blur-xl">
      <div className="page-container flex min-h-20 items-center justify-between gap-3 py-3">
        <Link to="/" aria-label="BrainPath home"><Logo /></Link>
        {links()}
        <div className="hidden items-center gap-3 xl:flex">
          {languageSwitcher}
          <label className="flex cursor-pointer items-center gap-2 text-xs font-bold text-muted-foreground">
            <Switch checked={demoMode} onCheckedChange={setDemoMode} />
            {t("demoMode")}
          </label>
          <SessionControl onNavigate={closeMenu} />
        </div>
        <Button variant="ghost" size="icon" className="rounded-lg xl:hidden" onClick={() => setOpen((value) => !value)} aria-label={open ? t("closeMenu") : t("openMenu")}>
          {open ? <X /> : <Menu />}
        </Button>
      </div>
      {open && (
        <div className="page-container grid gap-5 border-t pb-6 pt-4 xl:hidden">
          {links(true)}
          <div className="flex flex-wrap items-center justify-between gap-4">
            {languageSwitcher}
            <label className="flex items-center gap-2 text-xs font-bold text-muted-foreground"><Switch checked={demoMode} onCheckedChange={setDemoMode} />{t("demoMode")}</label>
          </div>
          <div><SessionControl onNavigate={closeMenu} /></div>
        </div>
      )}
    </header>
  );
}
