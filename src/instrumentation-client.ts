import posthog from "posthog-js";

// Analytics only runs when a PostHog key is configured.
// Cookieless mode: no cookies or local storage, so no consent banner is needed.
// (Enable "Cookieless server hash mode" in your PostHog project settings.)
const key = process.env.NEXT_PUBLIC_POSTHOG_KEY;

if (key) {
  try {
    posthog.init(key, {
      api_host: "/ingest",
      ui_host: process.env.NEXT_PUBLIC_POSTHOG_UI_HOST ?? "https://eu.posthog.com",
      defaults: "2026-08-30",
      cookieless_mode: "always",
      person_profiles: "identified_only",
      capture_exceptions: true,
    });
  } catch (err) {
    console.error("PostHog init failed", err);
  }
} else if (process.env.NODE_ENV === "development") {
  console.error(
    "NEXT_PUBLIC_POSTHOG_KEY variable required by PostHog is missing or un-configured, this causes events to be silently missed. This error stops appearing once NEXT_PUBLIC_POSTHOG_KEY is configured",
  );
}
