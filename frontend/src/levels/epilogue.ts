import type { Language } from "../i18n/translate.ts";

export type FinalText = Readonly<Record<Language, string>>;
export type FinalSpeaker = "system" | "mara" | "breaker" | "voss" | "architect";
export type FinalScene = {
  id: string;
  code: string;
  title: FinalText;
  lines: readonly { speaker: FinalSpeaker; text: FinalText }[];
  terminal?: readonly string[];
  gallery?: readonly number[];
};
export const FINAL_SPEAKER: Record<FinalSpeaker, string> = {
  system: "SYSTEM", mara: "MARA VALE", breaker: "BREAKER", voss: "AREN VOSS", architect: "THE ARCHITECT",
};

// The final sequence is part of the last two cases, which are not released yet.
export const FINAL_SCENES: readonly FinalScene[] = [];

export const FINAL_AFTER: readonly FinalScene[] = [];
