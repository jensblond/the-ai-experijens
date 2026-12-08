import { expect, test } from "vitest";
import { readSettings } from "./settings";

test("kept settings read back, and anything else falls back to the defaults", () => {
  expect(readSettings('{"speed":2,"music":0}')).toEqual({ speed: 2, music: 0 });
  expect(readSettings('{"speed":3,"music":-1}')).toEqual({ speed: 1, music: 2 });
  for (const kept of [null, "", "abc", "null", "[]", '{"speed":"fast"}'])
    expect(readSettings(kept)).toEqual({ speed: 1, music: 2 });
});
