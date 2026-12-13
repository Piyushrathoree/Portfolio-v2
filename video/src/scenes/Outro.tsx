import { AbsoluteFill, useCurrentFrame } from "remotion";
import { HANDLE, SITE } from "../data";
import { FitText, fontSpec } from "../FitText";
import { C, ease, mono, sans, serif, shake, tween } from "../theme";
import { Flash } from "./ProjectSegment";

export const OUTRO = 120;
const CUT = 36;

const LINKS = [`github.com/${HANDLE}`, "x.com/__Piyushrathore", "linkedin.com/in/piyushrathore--"];

export function Outro() {
  const frame = useCurrentFrame();

  if (frame < CUT) {
    const lines = [
      { t: "LET'S", c: C.ink, at: 0 },
      { t: "BUILD", c: C.ink, at: 6 },
      { t: "SOMETHING.", c: C.accent, at: 12 },
    ];
    const s = shake(frame, 14, 26, 8, "o1");
    return (
      <AbsoluteFill style={{ background: C.bg, justifyContent: "center", padding: "0 40px", transform: `translate(${s.x}px, ${s.y}px)` }}>
        {lines.map((l) => (
          <div
            key={l.t}
            style={{
              opacity: frame >= l.at ? 1 : 0,
              transform: `scale(${tween(frame, [l.at, l.at + 6], [1.6, 1])})`,
              transformOrigin: "0% 50%",
              marginBottom: 16,
            }}
          >
            <FitText width={1000} font={fontSpec(sans, 900)} style={{ fontFamily: sans, fontWeight: 900, letterSpacing: "-0.05em", color: l.c }}>
              {l.t}
            </FitText>
          </div>
        ))}
      </AbsoluteFill>
    );
  }

  const t = frame - CUT;
  const underline = tween(t, [8, 22], [0, 1], ease.inOut);
  return (
    <AbsoluteFill style={{ background: C.bg, padding: "0 40px", justifyContent: "center" }}>
      <div style={{ marginTop: -180 }}>
        <div style={{ fontFamily: serif, fontStyle: "italic", fontSize: 88, color: C.sub, marginBottom: 24, opacity: tween(t, [0, 6], [0, 1]) }}>
          find me at
        </div>
        <div style={{ transform: `scale(${tween(t, [0, 8], [1.5, 1])})`, transformOrigin: "0% 50%" }}>
          <FitText width={1000} font={fontSpec(sans, 900)} style={{ fontFamily: sans, fontWeight: 900, letterSpacing: "-0.05em", color: C.accent }}>
            {SITE}
          </FitText>
        </div>
        <div style={{ height: 10, background: C.accent, marginTop: 22, transformOrigin: "left", transform: `scaleX(${underline})` }} />
        <div
          style={{
            fontFamily: sans,
            fontWeight: 600,
            fontSize: 52,
            lineHeight: 1.25,
            letterSpacing: "-0.02em",
            color: C.ink,
            marginTop: 64,
            opacity: tween(t, [14, 22], [0, 1]),
            transform: `translateY(${tween(t, [14, 24], [40, 0])}px)`,
          }}
        >
          Open to full-time, contract,
          <br />
          and freelance work.
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: 14, marginTop: 56 }}>
          {LINKS.map((l, i) => (
            <div
              key={l}
              style={{
                fontFamily: mono,
                fontSize: 34,
                color: C.sub,
                opacity: tween(t, [24 + i * 4, 30 + i * 4], [0, 1]),
                transform: `translateX(${tween(t, [24 + i * 4, 32 + i * 4], [-80, 0])}px)`,
              }}
            >
              <span style={{ color: C.accent }}>→ </span>
              {l}
            </div>
          ))}
        </div>
      </div>
      <Flash at={CUT} len={4} color={C.accent} />
    </AbsoluteFill>
  );
}
