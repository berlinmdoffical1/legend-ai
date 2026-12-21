import type { ModelOption } from "@/types";

/** Free model offered in the header pill. */
export const MODELS: ModelOption[] = [
  { id: "kilo-auto/free", label: "LEGEND AI" },
];

export const DEFAULT_MODEL = "kilo-auto/free";

export const FALLBACK_MODEL = "kilo-auto/free";

/** Human label for a model id, for error messages. */
export function modelLabel(id: string): string {
  return MODELS.find((m) => m.id === id)?.label ?? id;
}
