import type { ModelOption } from "@/types";

/** Model modes offered in the header switcher (Gemini-app style). */
export const MODELS: ModelOption[] = [
  { id: "gemini-3.5-flash-lite", label: "Fast" },
  { id: "gemini-flash-lite-latest", label: "Normal" },
  { id: "gemini-flash-latest", label: "Smart" },
  { id: "gemini-3.1-flash-lite", label: "Fast 2" },
];

export const DEFAULT_MODEL = "gemini-3.5-flash-lite";

export const FALLBACK_MODEL = "gemini-3.1-flash-lite";

/** Human label for a model id, for error messages. */
export function modelLabel(id: string): string {
  return MODELS.find((m) => m.id === id)?.label ?? id;
}
