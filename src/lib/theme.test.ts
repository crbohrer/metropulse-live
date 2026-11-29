import { describe, it as test } from "node:test";
import { strict as assert } from "node:assert";
import { DEFAULT_THEME, toggleTheme } from "./theme";

describe("dashboard theme", () => {
  test("starts in dark mode", () => {
    assert.equal(DEFAULT_THEME, "dark");
  });

  test("switches from dark to light and back", () => {
    assert.equal(toggleTheme("dark"), "light");
    assert.equal(toggleTheme("light"), "dark");
  });
});