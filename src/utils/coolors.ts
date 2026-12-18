import { Theme } from "../types";

const DARK_THEME_COLORS = [
  "#ff5e7e", // coral vibrante
  "#4de1ff", // ciano claro
  "#ffd166", // âmbar
  "#c77dff", // lilás
  "#5ef2a4", // menta
];

const LIGHT_THEME_COLORS = [
  "#720f32", // Berry Wine
  "#114665", // Ocean Noir
  "#b5179e", // magenta escuro
  "#c94a1f", // laranja queimado
  "#1b6b52", // verde escuro
];

export function getRandomPaletteColor(theme: Theme): string {
  const palette = theme === "dark" ? DARK_THEME_COLORS : LIGHT_THEME_COLORS;
  return palette[Math.floor(Math.random() * palette.length)];
}