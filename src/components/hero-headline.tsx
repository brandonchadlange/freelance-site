"use client";

import { useEffect, useState } from "react";
import posthog from "posthog-js";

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
      <h1 className="text-[44px] font-medium leading-[1.02] tracking-[-0.03em] sm:text-7xl">{copy.title}</h1>
      <p className="mt-4 text-2xl font-medium leading-tight tracking-tight text-muted sm:text-3xl">{copy.second}</p>
    </>
  );
}
