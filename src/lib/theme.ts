export type Theme = "dark" | "light";

export const DEFAULT_THEME: Theme = "dark";

export function toggleTheme(theme: Theme): Theme {
  return theme === "dark" ? "light" : "dark";
}