import type { ModelOption } from "@/types";

/**
 * Model modes offered in the header switcher (Gemini-app style).
 * Friendly labels on top; ids are exact model ids shown in the
 * Google AI Studio model picker for this project, limited to models
 * with free-tier quota on the Rate Limit page (text-out / other).
 * Picture AI / Video AI are intentionally not listed: every image
 * model (Nano Banana family) and video model shows 0/0 free quota
 * for this project, so adding them would only fail.
 */
export const MODELS: ModelOption[] = [
  { id: "gemini-3.5-flash-lite", label: "Fastest" },
  { id: "gemini-3.1-flash-lite", label: "Fast" },
  { id: "gemini-flash-lite-latest", label: "Normal" },
  { id: "gemini-flash-latest", label: "Smart" },
  { id: "gemini-4-hydrogen", label: "Coding" },
  { id: "gemini-3.8-flash", label: "Deep" },
  { id: "gemini-3.6-flash", label: "Turbo" },
  { id: "gemini-3-flash-preview", label: "Classic" },
  { id: "gemini-helium", label: "Balanced" },
  { id: "gemma-4-26b-a4b-it", label: "Gemma Fast" },
  { id: "gemma-4-31b-it", label: "Gemma Smart" },
  { id: "gemini-robotics-er-2-preview", label: "Robotics" },
];

export const DEFAULT_MODEL = "gemini-3.5-flash-lite";

export const FALLBACK_MODEL = "gemini-3.1-flash-lite";

/** Human label for a model id, for error messages. */
export function modelLabel(id: string): string {
  return MODELS.find((m) => m.id === id)?.label ?? id;
}
