import { useCurrentFrame } from "remotion";
import { mono } from "./theme";

/** A tilted, full-bleed ticker band that keeps sliding. Text repeats so it never runs out. */
export function Marquee({
  items,
  top,
  rotate,
  speed,
  bg,
  fg,
  enterFrom = 0,
  enterX = 0,
  fontSize = 64,
  font = mono,
  weight = 700,
}: {
  items: string[];
  top: number;
  rotate: number;
  /** px per frame; negative moves left. */
  speed: number;
  bg: string;
  fg: string;
  enterFrom?: number;
  /** Extra x offset that eases to 0 after `enterFrom` (slide-in). */
  enterX?: number;
  fontSize?: number;
  font?: string;
  weight?: number;
}) {
  const frame = useCurrentFrame();
  const t = Math.max(0, frame - enterFrom);
  const slide = enterX * Math.pow(1 - Math.min(1, t / 14), 3);
  const text = Array.from({ length: 6 }, () => items.join("  ✦  ")).join("  ✦  ");
  return (
    <div
      style={{
        position: "absolute",
        left: -600,
        width: 2280,
        top,
        transform: `rotate(${rotate}deg)`,
        background: bg,
        padding: `${fontSize * 0.32}px 0`,
        overflow: "hidden",
        opacity: frame >= enterFrom ? 1 : 0,
        boxShadow: "0 30px 60px -30px rgba(0,0,0,0.35)",
      }}
    >
      <div
        style={{
          whiteSpace: "nowrap",
          fontFamily: font,
          fontWeight: weight,
          fontSize,
          color: fg,
          textTransform: "uppercase",
          letterSpacing: "-0.01em",
          transform: `translateX(${-2400 + frame * speed + slide}px)`,
        }}
      >
        {text}
      </div>
    </div>
  );
}
