import { cn } from "@/lib/utils";

/** Mirsad mark: three nested arcs around a core — an observatory sweep. */
export function LogoMark({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 32 32" className={cn("h-9 w-9", className)} role="img" aria-hidden>
      <defs>
        <linearGradient id="mirsad-mark" x1="0" y1="0" x2="32" y2="32" gradientUnits="userSpaceOnUse">
          <stop stopColor="hsl(var(--primary))" />
          <stop offset="1" stopColor="hsl(var(--primary) / 0.72)" />
        </linearGradient>
      </defs>
      <rect width="32" height="32" rx="9.5" fill="url(#mirsad-mark)" />
      <path
        d="M8.6 21.8a8.2 8.2 0 0 1 0-11.6"
        stroke="white"
        strokeWidth="2.2"
        strokeLinecap="round"
        opacity="0.55"
      />
      <path
        d="M13.2 19.6a4.9 4.9 0 0 1 0-7.2"
        stroke="white"
        strokeWidth="2.2"
        strokeLinecap="round"
        opacity="0.82"
      />
      <circle cx="21" cy="16" r="2.9" fill="white" />
    </svg>
  );
}

export function Logo({
  name,
  caption,
  className,
}: {
  name: string;
  caption: string;
  className?: string;
}) {
  return (
    <div className={cn("flex items-center gap-2.5", className)}>
      <LogoMark />
      <div className="leading-tight">
        <p className="font-display text-lg font-extrabold tracking-tight text-foreground">{name}</p>
        <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-muted-foreground">
          {caption}
        </p>
      </div>
    </div>
  );
}
