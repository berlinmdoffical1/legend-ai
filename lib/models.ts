import type { ModelOption } from "@/types";

/** Free model offered in the header pill. */
export const MODELS: ModelOption[] = [
  { id: "gemini-2.0-flash", label: "LEGEND AI" },
];

export const DEFAULT_MODEL = "gemini-2.0-flash";

export const FALLBACK_MODEL = "gemini-2.0-flash";

/** Human label for a model id, for error messages. */
export function modelLabel(id: string): string {
  return MODELS.find((m) => m.id === id)?.label ?? id;
}
