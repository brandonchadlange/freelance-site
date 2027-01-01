import Link from "next/link";
import type { ComponentProps } from "react";
import { TrackedLink } from "./tracked-link";
import type { AnalyticsEvent } from "@/lib/analytics";

type Variant = "primary" | "dark" | "light";
type ButtonProps = ComponentProps<typeof Link> & {
  variant?: Variant;
  /** Records a click event in analytics, e.g. { event: "booking_clicked", location: "hero" }. */
  track?: { event: AnalyticsEvent; location: string };
};

const variants: Record<Variant, string> = {
  primary: "bg-orange text-ink hover:bg-orange-dark",
  dark: "bg-ink text-white hover:bg-coal-soft",
  light: "bg-white text-ink hover:bg-cream",
};

/** Shared by links and form buttons. */
export function buttonClass(variant: Variant = "primary") {
  return `inline-flex min-h-15 cursor-pointer items-center justify-center gap-2 rounded-full px-4 py-3 text-center text-[17px] font-semibold transition-colors sm:px-7 sm:text-lg ${variants[variant]}`;
}

export const textLink = "underline decoration-1 underline-offset-[5px] hover:decoration-2";
export const accentLink = "border-b-2 border-orange pb-px font-semibold hover:border-ink";
export const field =
  "w-full rounded-2xl border border-ink/40 bg-white px-4 py-3.5 text-[17px] text-ink outline-none placeholder:text-muted focus:border-ink focus:ring-4 focus:ring-orange/30";

export function ButtonLink({ variant = "primary", className = "", track, ...props }: ButtonProps) {
  const classes = `${buttonClass(variant)} ${className}`;
  if (track) return <TrackedLink className={classes} event={track.event} location={track.location} {...props} />;
  return <Link className={classes} {...props} />;
}

/** A section on the white page with a centred content column. */
export function Section({ className = "", inner = "", children, ...props }: ComponentProps<"section"> & { inner?: string }) {
  return (
    <section className={`px-5 pt-19 sm:px-[4.4vw] sm:pt-27 ${className}`} {...props}>
      <div className={`mx-auto w-full max-w-[1312px] ${inner}`}>{children}</div>
    </section>
  );
}

/** A large rounded colour panel, set in slightly from the edges of the page. */
export function Panel({
  tone,
  className = "",
  children,
  ...props
}: ComponentProps<"section"> & { tone: "coal" | "orange" | "cream" }) {
  const tones = { coal: "on-dark bg-coal text-white", orange: "bg-orange-panel text-ink", cream: "bg-cream text-ink" };
  return (
    <section className="mt-19 px-2.5 sm:mt-28 sm:px-6" {...props}>
      <div className={`mx-auto max-w-[1392px] overflow-hidden rounded-[30px] px-5 sm:rounded-[40px] sm:px-10 ${tones[tone]} ${className}`}>
        {children}
      </div>
    </section>
  );
}

export function H1({ className = "", ...props }: ComponentProps<"h1">) {
  return (
    <h1 className={`text-[clamp(38px,11.6vw,45px)] leading-none font-semibold tracking-[-0.042em] sm:text-[60px] xl:text-[78px] ${className}`} {...props} />
  );
}

export function H2({ className = "", ...props }: ComponentProps<"h2">) {
  return <h2 className={`text-[clamp(34px,10.6vw,42px)] leading-none font-semibold tracking-[-0.042em] sm:text-[50px] xl:text-[64px] ${className}`} {...props} />;
}

export function H3({ className = "", ...props }: ComponentProps<"h3">) {
  return <h3 className={`text-[23px] leading-[1.2] font-semibold tracking-[-0.02em] ${className}`} {...props} />;
}

export function Arrow() {
  return (
    <svg aria-hidden width="16" height="16" viewBox="0 0 16 16" fill="none">
      <path d="M3 8h10m0 0L9 4m4 4-4 4" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

/** Orange list marker. */
export function Tick() {
  return (
    <svg aria-hidden width="22" height="22" viewBox="0 0 22 22" fill="none" className="mt-0.5 flex-none">
      <circle cx="11" cy="11" r="11" fill="var(--color-orange)" />
      <path d="m6.5 11.3 3 3 6-6.4" stroke="var(--color-ink)" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}
