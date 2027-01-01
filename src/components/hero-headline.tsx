"use client";

import { useEffect, useState } from "react";
import posthog from "posthog-js";
import { H1 } from "./ui";

type Copy = { title: string; second: string };

/**
 * Hero headline with an A/B test on the PostHog feature flag "hero-headline".
 * Renders the control copy until flags load, then swaps to the assigned variant.
 */
export function HeroHeadline({ control, variants }: { control: Copy; variants: Record<string, Copy> }) {
  const [copy, setCopy] = useState(control);

  useEffect(() => {
    if (!posthog.__loaded) return;
    return posthog.onFeatureFlags(() => {
      const variant = posthog.getFeatureFlag("hero-headline");
      if (typeof variant === "string" && variants[variant]) setCopy(variants[variant]);
    });
  }, [variants]);

  return (
    <>
      <H1>{copy.title}</H1>
      <p className="mt-4 text-balance text-2xl font-semibold leading-tight tracking-tight sm:text-3xl">{copy.second}</p>
    </>
  );
}
