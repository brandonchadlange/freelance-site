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
  primary: "bg-signal text-white hover:bg-signal-dark",
  secondary: "bg-white text-ink ring-1 ring-ink/25 hover:bg-alu",
  signal: "bg-white text-ink hover:bg-alu-dark",
  "ghost-light": "text-white ring-1 ring-white/30 hover:bg-white/10",
};

export function ButtonLink({ variant = "primary", className = "", track, ...props }: ButtonProps) {
  const classes = `inline-flex min-h-13 items-center justify-center gap-2 rounded-xl px-4 py-2 text-center sm:px-6 text-[17px] font-medium transition-colors ${variants[variant]} ${className}`;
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
    ink: "on-dark bg-ink text-white",
    white: "bg-white text-ink",
    signal: "on-dark bg-signal text-white",
  };
  return (
    <section className={`${tones[tone]} px-4 py-14 sm:px-[5vw] sm:py-20 ${className}`} {...props}>
      <div className={`mx-auto w-full max-w-[1120px] ${inner}`}>{children}</div>
    </section>
  );
}

export function H1({ className = "", ...props }: ComponentProps<"h1">) {
  return (
    <h1 className={`text-[38px] font-medium leading-[1.06] tracking-[-0.035em] sm:text-[56px] ${className}`} {...props} />
  );
}

export function H2({ className = "", ...props }: ComponentProps<"h2">) {
  return <h2 className={`text-3xl font-medium leading-[1.1] tracking-[-0.025em] sm:text-[40px] ${className}`} {...props} />;
}

export function Arrow() {
  return (
    <svg aria-hidden width="16" height="16" viewBox="0 0 16 16" fill="none">
      <path d="M3 8h10m0 0L9 4m4 4-4 4" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}
