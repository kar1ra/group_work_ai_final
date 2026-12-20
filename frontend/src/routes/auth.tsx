import { useEffect, useState, type FormEvent } from "react";
import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { LoadingState } from "@/components/shared";
import { useApp, useAuth } from "@/components/providers";
import { lovable } from "@/integrations/lovable";
import { supabase } from "@/integrations/supabase/client";
import { authErrorTranslation, parseAuthRedirect, validVideoId, validateAuthFields } from "@/lib/auth";

export const Route = createFileRoute("/auth")({
  validateSearch: (search: Record<string, unknown>): { redirect?: ReturnType<typeof parseAuthRedirect>; video?: string } => {
    const redirect = parseAuthRedirect(search["redirect"]);
    const video = validVideoId(search["video"]);
    return { ...(redirect ? { redirect } : {}), ...(video ? { video } : {}) };
  },
  head: () => ({ meta: [
    { title: "Sign in or create an account — BrainPath" },
    { name: "description", content: "Sign in to BrainPath with email or Google to continue learning." },
    { property: "og:title", content: "Sign in to BrainPath" },
    { property: "og:description", content: "Access your BrainPath learning experience." },
    { property: "og:type", content: "website" }, { name: "twitter:card", content: "summary_large_image" },
  ] }),
  component: AuthPage,
});

function GoogleMark() {
  return <svg aria-hidden="true" className="size-[18px]" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24"><path fill="#4285F4" d="M23.49 12.27c0-.79-.07-1.54-.19-2.27H12v4.51h6.47c-.29 1.48-1.14 2.73-2.4 3.58v3h3.86c2.26-2.09 3.56-5.17 3.56-8.82z"/><path fill="#34A853" d="M12 24c3.24 0 5.95-1.08 7.93-2.91l-3.86-3c-1.08.72-2.45 1.16-4.07 1.16-3.13 0-5.78-2.11-6.73-4.96H1.29v3.09C3.26 21.3 7.31 24 12 24z"/><path fill="#FBBC05" d="M5.27 14.29c-.25-.72-.38-1.49-.38-2.29s.14-1.57.38-2.29V6.62H1.29C.47 8.24 0 10.06 0 12s.47 3.76 1.29 5.38l3.98-3.09z"/><path fill="#EA4335" d="M12 4.75c1.77 0 3.35.61 4.6 1.8l3.42-3.42C17.95 1.19 15.24 0 12 0 7.31 0 3.26 2.7 1.29 6.62l3.98 3.09c.95-2.85 3.6-4.96 6.73-4.96z"/></svg>;
}

function AuthPage() {
  const { t } = useApp();
  const { user, loading } = useAuth();
  const { redirect, video } = Route.useSearch();
  const navigate = useNavigate();
  const [mode, setMode] = useState<"signin" | "signup">("signin");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [submitting, setSubmitting] = useState<"email" | "google" | null>(null);
  const [notice, setNotice] = useState<{ type: "error" | "success"; text: string } | null>(null);
  const signingUp = mode === "signup";

  async function redirectAfterAuth() {
    if (video) await navigate({ to: "/", search: { video }, replace: true });
    else await navigate({ to: parseAuthRedirect(redirect) ?? "/", replace: true });
  }

  useEffect(() => {
    if (!loading && user) void redirectAfterAuth();
  }, [loading, user, redirect, video]);

  function switchMode(nextMode: "signin" | "signup") {
    setMode(nextMode);
    setNotice(null);
    setPassword("");
  }

  async function submitEmail(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setNotice(null);
    const validationError = validateAuthFields({ mode, name, email, password });
    if (validationError) {
      setNotice({ type: "error", text: t(validationError) });
      return;
    }
    setSubmitting("email");
    try {
      if (signingUp) {
        const { data, error } = await supabase.auth.signUp({
          email: email.trim(),
          password,
          options: {
            data: { display_name: name.trim() },
            emailRedirectTo: `${window.location.origin}/auth${video ? `?video=${encodeURIComponent(video)}` : ""}`,
          },
        });
        if (error) throw error;
        if (data.session) await redirectAfterAuth();
        else setNotice({ type: "success", text: t("checkEmailConfirm") });
      } else {
        const { error } = await supabase.auth.signInWithPassword({ email: email.trim(), password });
        if (error) throw error;
        await redirectAfterAuth();
      }
    } catch (error) {
      setNotice({ type: "error", text: t(authErrorTranslation(error)) });
    } finally {
      setSubmitting(null);
    }
  }

  async function continueWithGoogle() {
    setNotice(null);
    setSubmitting("google");
    try {
      const destination = parseAuthRedirect(redirect);
      const params = new URLSearchParams();
      if (destination) params.set("redirect", destination);
      if (video) params.set("video", video);
      const callback = `${window.location.origin}/auth${params.size ? `?${params}` : ""}`;
      const result = await lovable.auth.signInWithOAuth("google", { redirect_uri: callback });
      if (result.error) throw result.error;
      if (!result.redirected) {
        await redirectAfterAuth();
        setSubmitting(null);
      }
    } catch (error) {
      setNotice({ type: "error", text: t(authErrorTranslation(error)) });
      setSubmitting(null);
    }
  }

  if (loading || user) return <div className="page-container py-20"><LoadingState label={t("loading")} /></div>;

  return (
    <div className="page-container flex justify-center pb-16 pt-10 sm:pt-16">
      <section className="surface-card w-full max-w-md p-6 sm:p-8" aria-labelledby="auth-title">
        <div className="mb-6 grid grid-cols-2 rounded-lg bg-muted p-1">
          <Button type="button" variant="ghost" onClick={() => switchMode("signin")} aria-pressed={!signingUp} className={signingUp ? "text-muted-foreground" : "bg-card text-primary shadow-sm"}>{t("authSignIn")}</Button>
          <Button type="button" variant="ghost" onClick={() => switchMode("signup")} aria-pressed={signingUp} className={signingUp ? "text-muted-foreground" : "bg-card text-primary shadow-sm"}>{t("authSignUp")}</Button>
        </div>
        <h1 id="auth-title" className="text-2xl font-extrabold tracking-tight">{signingUp ? t("authCreateAccount") : t("authWelcomeBack")}</h1>
        <p className="mb-6 mt-2 text-sm leading-6 text-muted-foreground">{signingUp ? t("authSignUpSubtitle") : t("authSignInSubtitle")}</p>

        <Button type="button" variant="outline" onClick={continueWithGoogle} disabled={submitting !== null} className="h-12 w-full gap-2.5 rounded-lg border-[#747775] bg-[#FFFFFF] px-3 text-sm font-medium leading-5 text-[#1F1F1F] hover:bg-[#F2F2F2]">
          <GoogleMark />{submitting === "google" ? t("loading") : t("continueGoogle")}
        </Button>
        <div className="my-5 flex items-center gap-3 text-xs font-semibold text-muted-foreground"><span className="h-px flex-1 bg-border" />{t("orContinueWithEmail")}<span className="h-px flex-1 bg-border" /></div>

        <form onSubmit={submitEmail} className="space-y-4" noValidate>
          {signingUp && <div className="space-y-2"><Label htmlFor="auth-name">{t("fullName")}</Label><Input id="auth-name" value={name} onChange={(event) => setName(event.target.value)} autoComplete="name" maxLength={100} disabled={submitting !== null} className="h-11 bg-card" /></div>}
          <div className="space-y-2"><Label htmlFor="auth-email">{t("email")}</Label><Input id="auth-email" type="email" value={email} onChange={(event) => setEmail(event.target.value)} autoComplete="email" maxLength={255} disabled={submitting !== null} className="h-11 bg-card" /></div>
          <div className="space-y-2"><Label htmlFor="auth-password">{t("password")}</Label><Input id="auth-password" type="password" value={password} onChange={(event) => setPassword(event.target.value)} autoComplete={signingUp ? "new-password" : "current-password"} maxLength={128} disabled={submitting !== null} className="h-11 bg-card" /></div>
          {notice && <p role={notice.type === "error" ? "alert" : "status"} className={notice.type === "error" ? "rounded-lg bg-destructive-soft p-3 text-sm font-semibold text-destructive" : "rounded-lg bg-success-soft p-3 text-sm font-semibold text-success"}>{notice.text}</p>}
          <Button type="submit" disabled={submitting !== null} className="h-11 w-full rounded-lg font-bold">
            {submitting === "email" ? (signingUp ? t("creatingAccount") : t("signingIn")) : (signingUp ? t("authSignUp") : t("authSignIn"))}
          </Button>
        </form>
        <Button type="button" variant="link" onClick={() => switchMode(signingUp ? "signin" : "signup")} disabled={submitting !== null} className="mt-5 h-auto w-full whitespace-normal text-center text-sm">
          {signingUp ? t("alreadyHaveAccount") : t("newHere")}
        </Button>
      </section>
    </div>
  );
}
