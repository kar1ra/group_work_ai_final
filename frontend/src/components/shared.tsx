import { LoaderCircle } from "lucide-react";
import { cn } from "@/lib/utils";

export function Logo({ compact = false }: { compact?: boolean }) {
  return (
    <span className="inline-flex items-center gap-3">
      <span aria-hidden="true" className="grid size-9 shrink-0 place-items-center rounded-lg bg-primary text-primary-foreground shadow-soft">
        <svg viewBox="0 0 24 24" className="size-[70%]" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
          <path d="M12 5a3 3 0 1 0-5.997.125 4 4 0 0 0-2.526 5.77 4 4 0 0 0 .556 6.588A4 4 0 1 0 12 18Z" />
          <path d="M12 5a3 3 0 1 1 5.997.125 4 4 0 0 1 2.526 5.77 4 4 0 0 1-.556 6.588A4 4 0 1 1 12 18Z" />
          <path d="M12 5v13" />
          <path d="M9 9.5a2.5 2.5 0 0 0-2.5 2.5M15 9.5a2.5 2.5 0 0 1 2.5 2.5M8.5 15.5a2 2 0 0 0 2-1.5M15.5 15.5a2 2 0 0 1-2-1.5" />
        </svg>
      </span>
      {!compact && <span className="text-xl font-extrabold leading-none text-primary-container">BrainPath</span>}
    </span>
  );
}

export function PageHeading({ eyebrow, title, description, className }: { eyebrow?: string; title: string; description: string; className?: string }) {
  return (
    <div className={cn("max-w-3xl", className)}>
      {eyebrow && <p className="mb-3 text-xs font-extrabold uppercase tracking-[0.18em] text-muted-foreground">{eyebrow}</p>}
      <h1 className="text-balance text-4xl font-extrabold leading-[1.15] sm:text-5xl">{title}</h1>
      <p className="mt-4 max-w-2xl text-base leading-7 text-muted-foreground">{description}</p>
    </div>
  );
}

export function LoadingState({ label }: { label: string }) {
  return (
    <div className="flex min-h-36 items-center justify-center gap-3 rounded-2xl bg-muted/60 px-5 text-sm font-semibold text-muted-foreground" role="status">
      <LoaderCircle className="size-5 animate-spin text-primary" />
      {label}
    </div>
  );
}

export function ErrorMessage({ children }: { children: string }) {
  return <p role="alert" className="rounded-xl bg-destructive-soft px-4 py-3 text-sm font-medium text-destructive">{children}</p>;
}
