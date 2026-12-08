const KEY = "the-ai-experijens-settings";

/** Each setting's choices, in the order left and right step through them, and what each choice sets. */
export const OPTIONS = {
  speed: { label: "Text speed", names: ["slow", "normal", "fast"], values: [1800, 1200, 600] },
  music: { label: "Music", names: ["off", "low", "high"], values: [0, 0.4, 1] },
};
export type Setting = keyof typeof OPTIONS;
const DEFAULTS: Record<Setting, number> = { speed: 1, music: 2 };

/** A kept settings text read back, each setting a valid choice or its default. */
export function readSettings(kept: string | null) {
  const settings = { ...DEFAULTS };
  try {
    const parsed: unknown = JSON.parse(kept ?? "{}");
    for (const key of Object.keys(DEFAULTS) as Setting[]) {
      const choice = (parsed as Record<string, unknown>)?.[key];
      if (
        Number.isInteger(choice) &&
        (choice as number) >= 0 &&
        (choice as number) < OPTIONS[key].names.length
      )
        settings[key] = choice as number;
    }
  } catch {
    // not JSON: the defaults
  }
  return settings;
}

/** This browser's settings, the defaults where none are kept or storage is blocked. */
export const settings = (() => {
  try {
    return readSettings(localStorage.getItem(KEY));
  } catch {
    return { ...DEFAULTS };
  }
})();

/** What a setting's current choice sets: the reply delay in ms, or the music's volume. */
export const valueOf = (key: Setting) => OPTIONS[key].values[settings[key]];

/** Steps `key` by `step` within its choices and keeps the result. */
export function change(key: Setting, step: number) {
  settings[key] = Math.min(Math.max(settings[key] + step, 0), OPTIONS[key].names.length - 1);
  try {
    localStorage.setItem(KEY, JSON.stringify(settings));
  } catch {
    // storage blocked: the settings last until the page reloads
  }
}
