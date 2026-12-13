import { AbsoluteFill, useCurrentFrame } from "remotion";
import { FitText, fontSpec } from "../FitText";
import { C, ease, serif, sans, shake, tween } from "../theme";

const PER = 8;
const WORDS = [
  { t: "I", bg: C.accent, fg: C.bg },
  { t: "BUILD", bg: C.ink, fg: C.bg },
  { t: "PRODUCTS", bg: C.bg, fg: C.ink },
  { t: "END", bg: C.accent, fg: C.ink },
  { t: "TO", bg: C.ink, fg: C.accent },
  { t: "END.", bg: C.bg, fg: C.accent },
];
const POSTER_AT = PER * WORDS.length;
export const MANIFESTO = 90;

const LINES = [
  { t: "I BUILD", color: C.ink, from: -1 },
  { t: "PRODUCTS", color: C.accent, from: 1 },
  { t: "END TO END.", color: C.ink, from: -1 },
];

export function Manifesto() {
  const frame = useCurrentFrame();

  if (frame < POSTER_AT) {
    const i = Math.floor(frame / PER);
    const w = WORDS[i];
    const local = frame - i * PER;
    const pop = tween(local, [0, 6], [1.35, 1]);
    const s = shake(local, 0, 30, 6, `m${i}`);
    return (
      <AbsoluteFill style={{ background: w.bg }}>
        {/* Every word stays laid out (so each measures once); only the current one is visible. */}
        {WORDS.map((x, j) => (
          <AbsoluteFill
            key={j}
            style={{
              justifyContent: "center",
              alignItems: "center",
              opacity: j === i ? 1 : 0,
              transform: j === i ? `translate(${s.x}px, ${s.y}px) scale(${pop})` : undefined,
            }}
          >
            <FitText
              width={1000}
              maxSize={1050}
              font={fontSpec(sans, 900)}
              style={{ fontFamily: sans, fontWeight: 900, letterSpacing: "-0.05em", color: x.fg, lineHeight: 0.8 }}
            >
              {x.t}
            </FitText>
          </AbsoluteFill>
        ))}
      </AbsoluteFill>
    );
  }

  const t = frame - POSTER_AT;
  const drift = tween(t, [0, MANIFESTO - POSTER_AT], [1, 1.06], (x) => x);
  return (
    <AbsoluteFill style={{ background: C.bg, justifyContent: "center", padding: "0 40px" }}>
      <div style={{ transform: `scale(${drift})`, display: "flex", flexDirection: "column", gap: 18 }}>
        {LINES.map((l, i) => {
          const x = tween(t, [i * 3, i * 3 + 12], [l.from * 1300, 0]);
          return (
            <div key={l.t} style={{ transform: `translateX(${x}px)` }}>
              <FitText
                width={1000}
                font={fontSpec(sans, 900)}
                style={{ fontFamily: sans, fontWeight: 900, letterSpacing: "-0.05em", color: l.color }}
              >
                {l.t}
              </FitText>
            </div>
          );
        })}
        <div
          style={{
            fontFamily: serif,
            fontStyle: "italic",
            fontSize: 84,
            color: C.sub,
            marginTop: 30,
            opacity: tween(t, [12, 22], [0, 1], ease.inOut),
            transform: `translateY(${tween(t, [12, 24], [40, 0])}px)`,
          }}
        >
          from first commit to production.
        </div>
      </div>
    </AbsoluteFill>
  );
}
