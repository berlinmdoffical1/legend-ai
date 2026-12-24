"use client";

import { useEffect, useState } from "react";

const STORAGE_KEY = "legend-ai-version";

/**
 * Checks /version.json (public/version.json) against the version stored in
 * localStorage. If they differ, shows an update bar at the top of the page.
 * First visit just stores the current version and shows nothing.
 * Any failure is silent so chat is never broken.
 */
export function UpdateBanner() {
  const [latestVersion, setLatestVersion] = useState<string | null>(null);

  useEffect(() => {
    let cancelled = false;
    fetch("/version.json", { cache: "no-store" })
      .then((res) => (res.ok ? res.json() : null))
      .then((data: { version?: unknown } | null) => {
        if (cancelled || !data || typeof data.version !== "string") return;
        const stored = window.localStorage.getItem(STORAGE_KEY);
        if (!stored) {
          window.localStorage.setItem(STORAGE_KEY, data.version);
        } else if (stored !== data.version) {
          setLatestVersion(data.version);
        }
      })
      .catch(() => {
        // Ignore: no banner if the version check fails.
      });
    return () => {
      cancelled = true;
    };
  }, []);

  if (!latestVersion) return null;

  return (
    <div
      role="alert"
      className="flex flex-wrap items-center justify-center gap-x-3 gap-y-1 bg-amber-500 px-4 py-2 text-center text-sm font-medium text-black"
    >
      <span>Update available — pehle update karein</span>
      <button
        type="button"
        className="rounded bg-black px-3 py-0.5 text-white"
        onClick={() => {
          window.localStorage.setItem(STORAGE_KEY, latestVersion);
          window.location.reload();
        }}
      >
        Update karein
      </button>
    </div>
  );
}
