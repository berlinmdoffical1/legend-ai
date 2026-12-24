"use client";

import { useCallback, useEffect, useState } from "react";

/** Free users get this many messages per day. Premium is unlimited. */
export const DAILY_FREE_LIMIT = 20;

const PREMIUM_KEY = "legend-ai-premium";
const COUNT_KEY = "legend-ai-daily-count";
const PROMO_CODE = "LEGEND_AI";

function todayKey(): string {
  // Local date as YYYY-MM-DD, so the count resets at local midnight.
  return new Date().toLocaleDateString("en-CA");
}

function readUsedToday(): number {
  try {
    const raw = window.localStorage.getItem(COUNT_KEY);
    if (!raw) return 0;
    const parsed = JSON.parse(raw) as { date?: unknown; count?: unknown };
    if (parsed.date !== todayKey() || typeof parsed.count !== "number") return 0;
    return Math.max(0, Math.floor(parsed.count));
  } catch {
    return 0;
  }
}

/**
 * Premium state, kept in localStorage:
 * - `legend-ai-premium` = "1" once the promo code unlocks unlimited messages.
 * - `legend-ai-daily-count` = { date, count } for the free daily limit.
 */
export function usePremium() {
  const [premium, setPremium] = useState(false);
  const [usedToday, setUsedToday] = useState(0);
  const [promoOpen, setPromoOpen] = useState(false);
  const [limitMessage, setLimitMessage] = useState(false);

  useEffect(() => {
    try {
      setPremium(window.localStorage.getItem(PREMIUM_KEY) === "1");
    } catch {
      // Storage unavailable: stay on the free limit.
    }
    setUsedToday(readUsedToday());
  }, []);

  /** Call before sending. Returns false (and shows the limit message) when blocked. */
  const tryConsumeMessage = useCallback((): boolean => {
    if (premium) return true;
    const used = readUsedToday();
    if (used >= DAILY_FREE_LIMIT) {
      setUsedToday(used);
      setLimitMessage(true);
      setPromoOpen(true);
      return false;
    }
    const next = used + 1;
    try {
      window.localStorage.setItem(
        COUNT_KEY,
        JSON.stringify({ date: todayKey(), count: next }),
      );
    } catch {
      // Ignore storage errors; the in-memory count still applies.
    }
    setUsedToday(next);
    if (next >= DAILY_FREE_LIMIT) setLimitMessage(true);
    return true;
  }, [premium]);

  /** Returns true when the code is correct and premium is now unlocked. */
  const unlockPremium = useCallback((code: string): boolean => {
    if (code.trim().toUpperCase() !== PROMO_CODE) return false;
    try {
      window.localStorage.setItem(PREMIUM_KEY, "1");
    } catch {
      // Still unlock for this session.
    }
    setPremium(true);
    setLimitMessage(false);
    setPromoOpen(false);
    return true;
  }, []);

  return {
    premium,
    usedToday,
    remaining: Math.max(0, DAILY_FREE_LIMIT - usedToday),
    promoOpen,
    setPromoOpen,
    limitMessage,
    tryConsumeMessage,
    unlockPremium,
  };
}

export type PremiumState = ReturnType<typeof usePremium>;

/** Remaining-messages bar plus the promo-code dialog. */
export function PremiumUI({ state }: { state: PremiumState }) {
  const [code, setCode] = useState("");
  const [error, setError] = useState("");

  return (
    <>
      <div className="flex flex-wrap items-center justify-center gap-x-2 px-4 py-1 text-center text-xs opacity-80">
        {state.premium ? (
          <span>Premium — unlimited messages</span>
        ) : state.remaining > 0 ? (
          <span>
            {state.remaining} / {DAILY_FREE_LIMIT} free messages remaining today
          </span>
        ) : (
          <span>
            Daily limit khatam — {DAILY_FREE_LIMIT}/{DAILY_FREE_LIMIT} free messages
            used. Premium code se unlimited karein.
          </span>
        )}
      </div>
      {state.limitMessage && !state.premium && state.remaining > 0 ? (
        <div className="px-4 pb-1 text-center text-xs text-amber-500">
          Aaj ki free limit khatam honay wali hai — Premium se unlimited karein.
        </div>
      ) : null}
      {state.promoOpen ? (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4">
          <form
            className="w-full max-w-sm rounded-2xl bg-neutral-900 p-5 text-white shadow-xl"
            onSubmit={(e) => {
              e.preventDefault();
              if (!state.unlockPremium(code)) {
                setError("Galat code hai — dobara try karein.");
              } else {
                setCode("");
                setError("");
              }
            }}
          >
            <h2 className="text-lg font-semibold">Premium</h2>
            <p className="mt-1 text-sm opacity-80">
              Promo code likhein — Premium se unlimited messages milenge. Free limit:{" "}
              {DAILY_FREE_LIMIT} messages/day.
            </p>
            <label className="mt-4 block text-sm" htmlFor="premium-promo-code">
              Promo code
            </label>
            <input
              id="premium-promo-code"
              className="mt-1 w-full rounded-lg bg-neutral-800 px-3 py-2 text-white outline-none"
              value={code}
              onChange={(e) => setCode(e.target.value)}
              placeholder="Promo code"
              autoFocus
            />
            {error ? <p className="mt-2 text-sm text-red-400">{error}</p> : null}
            <div className="mt-4 flex justify-end gap-2">
              <button
                type="button"
                className="rounded-lg px-3 py-2 text-sm opacity-80"
                onClick={() => state.setPromoOpen(false)}
              >
                Band karein
              </button>
              <button
                type="submit"
                className="rounded-lg bg-amber-500 px-4 py-2 text-sm font-semibold text-black"
              >
                Premium unlock karein
              </button>
            </div>
          </form>
        </div>
      ) : null}
    </>
  );
}
