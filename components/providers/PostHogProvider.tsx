"use client";

import { useEffect } from "react";
import posthog from "posthog-js";

/**
 * Stack-fidelity analytics wiring: the reference site ships PostHog with a
 * session recorder. We only initialise when a deployment provides its own key,
 * so the clone stays clean by default.
 */
export function PostHogProvider({ children }: { children: React.ReactNode }) {
  useEffect(() => {
    const key = process.env.NEXT_PUBLIC_POSTHOG_KEY;
    if (!key || posthog.__loaded) return;
    posthog.init(key, {
      api_host: process.env.NEXT_PUBLIC_POSTHOG_HOST ?? "https://us.i.posthog.com",
      capture_pageview: true,
      person_profiles: "identified_only",
      session_recording: { maskAllInputs: true },
    });
  }, []);

  return children;
}
