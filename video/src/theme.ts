import { loadFont as loadSans } from "@remotion/google-fonts/Geist";
import { loadFont as loadMono } from "@remotion/google-fonts/GeistMono";
import { loadFont as loadSerif } from "@remotion/google-fonts/InstrumentSerif";
import { Easing, interpolate, random } from "remotion";

export const sans = loadSans("normal", {
  weights: ["400", "500", "600", "700", "800", "900"],
  subsets: ["latin"],
}).fontFamily;

export const mono = loadMono("normal", {
  weights: ["400", "500", "700"],
  subsets: ["latin"],
}).fontFamily;

export const serif = loadSerif("italic", {
  weights: ["400"],
  subsets: ["latin"],
}).fontFamily;

/** The site's light tokens (app/globals.css [data-theme="light"]). */
export const C = {
  bg: "#ffffff",
  paper: "#f4f4f5",
  ink: "#0a0a0a",
  sub: "#404040",
  muted: "#737373",
  line: "#e5e5e5",
  accent: "#ea580c",
} as const;

export const W = 1080;
export const H = 1920;
/** 120 BPM at 30 fps: one beat every 15 frames. Cuts land on beats so a track can be dropped in. */
export const BEAT = 15;

export const ease = {
  out: Easing.out(Easing.exp),
  in: Easing.in(Easing.cubic),
  inOut: Easing.inOut(Easing.cubic),
  snap: Easing.bezier(0.85, 0, 0.15, 1),
};

/** Clamped interpolate with an easing, the workhorse for every move in the video. */
export function tween(
  frame: number,
  range: [number, number],
  out: [number, number],
  easing: (t: number) => number = ease.out,
) {
  return interpolate(frame, range, out, {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing,
  });
}

/** Decaying camera shake that starts at `at`. Deterministic (seeded). */
export function shake(frame: number, at: number, power = 24, len = 9, seed = "s") {
  const t = frame - at;
  if (t < 0 || t > len) return { x: 0, y: 0 };
  const k = (1 - t / len) ** 2 * power;
  return {
    x: (random(`${seed}-x-${t}`) - 0.5) * 2 * k,
    y: (random(`${seed}-y-${t}`) - 0.5) * 2 * k,
  };
}
