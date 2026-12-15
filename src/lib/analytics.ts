"use client";

import posthog from "posthog-js";

/** The funnel events the site tracks. Keep names stable: the weekly review reads them. */
export type AnalyticsEvent =
  | "audit_started"
  | "audit_submitted"
  | "audit_completed"
  | "audit_failed"
  | "lead_submitted"
  | "booking_clicked"
  | "cta_clicked";

export function track(event: AnalyticsEvent, properties?: Record<string, unknown>) {
  if (!posthog.__loaded) return;
  posthog.capture(event, properties);
}
