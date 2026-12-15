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
  primary: "bg-ink text-white hover:bg-graphite",
  secondary: "bg-white/70 text-ink ring-1 ring-ink/15 hover:bg-white",
  signal: "bg-signal text-ink hover:bg-[#ff6a26]",
  "ghost-light": "text-white ring-1 ring-white/30 hover:bg-white/10",
};

export function ButtonLink({ variant = "primary", className = "", track, ...props }: ButtonProps) {
  const classes = `inline-flex min-h-12 items-center justify-center gap-2 rounded-full px-6 text-base font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-signal ${variants[variant]} ${className}`;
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
    ink: "bg-ink text-white",
    white: "bg-white text-ink",
    signal: "bg-signal text-ink",
  };
  return (
    <section className={`${tones[tone]} px-4 py-16 sm:px-[5vw] sm:py-24 ${className}`} {...props}>
      <div className={`mx-auto w-full max-w-[1240px] ${inner}`}>{children}</div>
    </section>
  );
}

export function H2({ className = "", ...props }: ComponentProps<"h2">) {
  return <h2 className={`text-3xl font-medium leading-[1.05] tracking-tight sm:text-5xl ${className}`} {...props} />;
}

export function Arrow() {
  return (
    <svg aria-hidden width="16" height="16" viewBox="0 0 16 16" fill="none">
      <path d="M3 8h10m0 0L9 4m4 4-4 4" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}
