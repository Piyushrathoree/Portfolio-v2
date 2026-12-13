import { AbsoluteFill, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { FitText, fontSpec } from "../FitText";
import { C, ease, mono, sans, shake, tween } from "../theme";

export const HOOK = 75;

function Letter({ ch, delay, from }: { ch: string; delay: number; from: 1 | -1 }) {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const p = spring({ frame: frame - delay, fps, config: { damping: 11, stiffness: 220, mass: 0.6 } });
  return (
    <span
      style={{
        display: "inline-block",
        opacity: frame >= delay ? 1 : 0,
        transform: `translateY(${(1 - p) * from * 1.2}em) scaleY(${1 + (1 - p) * 0.6})`,
      }}
    >
      {ch}
    </span>
  );
}

const TICKER = "@Piyushrathoree ✦ full-stack software engineer ✦ India";

export function Hook() {
  const frame = useCurrentFrame();
  const s = [shake(frame, 12, 28, 10, "h1"), shake(frame, 26, 34, 10, "h2")].reduce(
    (a, b) => ({ x: a.x + b.x, y: a.y + b.y }),
    { x: 0, y: 0 },
  );
  const invert = frame >= 36 && frame < 40;
  const fg = invert ? C.bg : C.ink;
  const zoom = tween(frame, [0, 60], [1.04, 1], ease.inOut);
  const typed = Math.round(tween(frame, [20, 40], [0, TICKER.length], (t) => t));
  // Orange disc grows from the centre and floods the frame; Manifesto opens on orange.
  const r = tween(frame, [54, HOOK], [0, 1250], ease.in);

  return (
    <AbsoluteFill style={{ background: invert ? C.ink : C.bg }}>
      <AbsoluteFill
        style={{
          justifyContent: "center",
          padding: "0 40px",
          transform: `translate(${s.x}px, ${s.y}px) scale(${zoom})`,
        }}
      >
        <FitText
          width={1000}
          font={fontSpec(sans, 900)}
          style={{ fontFamily: sans, fontWeight: 900, letterSpacing: "-0.05em", color: fg }}
        >
          {"PIYUSH".split("").map((ch, i) => (
            <Letter key={i} ch={ch} delay={i * 2} from={-1} />
          ))}
        </FitText>
        <div
          style={{
            fontFamily: mono,
            fontSize: 29,
            color: invert ? C.bg : C.sub,
            margin: "34px 6px",
            height: 40,
            whiteSpace: "nowrap",
          }}
        >
          {TICKER.slice(0, typed)}
          <span style={{ color: C.accent, opacity: frame % 10 < 5 ? 1 : 0 }}>▍</span>
        </div>
        <FitText
          width={1000}
          font={fontSpec(sans, 900)}
          style={{ fontFamily: sans, fontWeight: 900, letterSpacing: "-0.05em", color: invert ? C.accent : C.ink }}
        >
          {"RATHORE".split("").map((ch, i) => (
            <Letter key={i} ch={ch} delay={16 + i * 2} from={1} />
          ))}
        </FitText>
      </AbsoluteFill>
      <div
        style={{
          position: "absolute",
          left: 540 - r,
          top: 960 - r,
          width: r * 2,
          height: r * 2,
          borderRadius: "50%",
          background: C.accent,
        }}
      />
    </AbsoluteFill>
  );
}
