import { cn } from "@/lib/utils";
import { initialsOf } from "@/lib/format";

const palettes = [
  "bg-primary-soft text-primary",
  "bg-accent/15 text-accent",
  "bg-info/12 text-info",
  "bg-destructive/12 text-destructive",
  "bg-success/12 text-success",
];

const sizes = {
  sm: "h-8 w-8 text-[11px]",
  md: "h-10 w-10 text-xs",
  lg: "h-16 w-16 text-lg",
  xl: "h-20 w-20 text-xl",
};

export function Avatar({
  name,
  size = "md",
  className,
}: {
  name: string;
  size?: keyof typeof sizes;
  className?: string;
}) {
  const hash = Array.from(name).reduce((acc, char) => acc + char.charCodeAt(0), 0);
  return (
    <span
      aria-hidden
      className={cn(
        "inline-flex shrink-0 items-center justify-center rounded-full font-bold ring-1 ring-inset ring-black/5",
        palettes[hash % palettes.length],
        sizes[size],
        className,
      )}
    >
      {initialsOf(name)}
    </span>
  );
}
