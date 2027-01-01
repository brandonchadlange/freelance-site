import Link from "next/link";
import type { ComponentProps } from "react";
import { TrackedLink } from "./tracked-link";
import type { AnalyticsEvent } from "@/lib/analytics";

type Variant = "primary" | "secondary" | "signal" | "ghost-light";
type ButtonProps = ComponentProps<typeof Link> & {
  variant?: Variant;
  /** Records a click event in analytics, e.g. { event: "booking_clicked", location: "hero" }. */
  track?: { event: AnalyticsEvent; location: string };
};

const variants: Record<Variant, string> = {
  primary: "bg-biro text-white hover:bg-biro-dark",
  secondary: "bg-white text-ink hover:bg-alu-dark",
  signal: "bg-signal text-ink hover:bg-signal-dark",
  "ghost-light": "text-white ring-2 ring-inset ring-white/50 hover:bg-white/10",
};

export function ButtonLink({ variant = "primary", className = "", track, ...props }: ButtonProps) {
  const classes = `inline-flex min-h-13 items-center justify-center gap-2.5 rounded-xl px-6 py-2 text-center text-[17px] font-semibold sm:whitespace-nowrap transition-colors ${variants[variant]} ${className}`;
  if (track) return <TrackedLink className={classes} event={track.event} location={track.location} {...props} />;
  return <Link className={classes} {...props} />;
}

/** Full-width colour band with a centred content column. */
export function Band({
  tone = "alu",
  className = "",
  inner = "",
  children,
  ...props
}: ComponentProps<"section"> & { tone?: "alu" | "ink" | "white" | "signal"; inner?: string }) {
  const tones = {
    alu: "bg-alu text-ink",
    ink: "on-dark bg-biro text-white",
    white: "bg-white text-ink",
    signal: "bg-signal text-ink",
  };
  return (
    <section className={`${tones[tone]} px-4 py-16 sm:px-[5vw] sm:py-24 ${className}`} {...props}>
      <div className={`mx-auto w-full max-w-[1240px] ${inner}`}>{children}</div>
    </section>
  );
}

export function H1({ className = "", ...props }: ComponentProps<"h1">) {
  return (
    <h1
      className={`text-[44px] font-extrabold leading-[1] tracking-[-0.035em] sm:text-6xl lg:text-7xl ${className}`}
      {...props}
    />
  );
}

export function H2({ className = "", ...props }: ComponentProps<"h2">) {
  return <h2 className={`text-[34px] font-extrabold leading-[1.05] tracking-[-0.03em] sm:text-5xl ${className}`} {...props} />;
}

export function Arrow() {
  return (
    <svg aria-hidden width="16" height="16" viewBox="0 0 16 16" fill="none">
      <path d="M3 8h10m0 0L9 4m4 4-4 4" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

/** A ticked planner box, used as the site's bullet. */
export function Tick({ className = "bg-signal text-ink" }: { className?: string }) {
  return (
    <span aria-hidden className={`inline-flex h-6 w-6 flex-none items-center justify-center rounded-md ${className}`}>
      <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
        <path d="m2.5 7.5 3 3 6-7" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    </span>
  );
}

/** One yellow planner cell per hour saved. */
export function HourCells({ hours }: { hours: number }) {
  return (
    <span aria-hidden className="flex flex-wrap gap-1">
      {Array.from({ length: Math.min(Math.max(Math.round(hours), 1), 20) }, (_, i) => (
        <span key={i} className="h-5 w-5 rounded-[5px] bg-signal" />
      ))}
    </span>
  );
}
