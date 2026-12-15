"use client";

import Link from "next/link";
import type { ComponentProps } from "react";
import { track, type AnalyticsEvent } from "@/lib/analytics";

/** A link that records a click event (e.g. booking or CTA clicks) before navigating. */
export function TrackedLink({
  event,
  location,
  onClick,
  ...props
}: ComponentProps<typeof Link> & { event: AnalyticsEvent; location: string }) {
  return (
    <Link
      {...props}
      onClick={(e) => {
        track(event, { location, href: String(props.href) });
        onClick?.(e);
      }}
    />
  );
}
