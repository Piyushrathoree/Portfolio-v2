import { AbsoluteFill, useCurrentFrame } from "remotion";
import { STACK } from "../data";
import { FitText, fontSpec } from "../FitText";
import { Marquee } from "../Marquee";
import { C, sans, serif, shake, tween } from "../theme";

export const ROLE = 75;

export function Role() {
  const frame = useCurrentFrame();
  const s = shake(frame, 16, 22, 8, "role");
  const line = (i: number, from: number) => ({
    transform: `translateX(${tween(frame, [i * 4, i * 4 + 12], [from * 1300, 0])}px)`,
  });

  return (
    <AbsoluteFill style={{ background: C.bg, overflow: "hidden" }}>
      <div
        style={{
          position: "absolute",
          top: 300,
          left: 40,
          right: 40,
          display: "flex",
          flexDirection: "column",
          gap: 10,
          transform: `translate(${s.x}px, ${s.y}px)`,
        }}
      >
        <div style={line(0, -1)}>
          <FitText width={1000} font={fontSpec(sans, 900)} style={{ fontFamily: sans, fontWeight: 900, letterSpacing: "-0.05em", color: C.ink }}>
            FULL-STACK
          </FitText>
        </div>
        <div style={line(1, 1)}>
          <FitText width={1000} font={fontSpec(sans, 900)} style={{ fontFamily: sans, fontWeight: 900, letterSpacing: "-0.05em", color: C.ink }}>
            SOFTWARE
          </FitText>
        </div>
        <div style={line(2, -1)}>
          <FitText
            width={1000}
            font={fontSpec(serif, 400, true)}
            style={{ fontFamily: serif, fontStyle: "italic", color: C.accent, letterSpacing: "-0.03em", lineHeight: 0.95 }}
          >
            engineer.
          </FitText>
        </div>
      </div>
      <Marquee
        items={["Based in India", "Open to full-time", "Contract", "Freelance"]}
        top={1210}
        rotate={-7}
        speed={9}
        bg={C.accent}
        fg={C.bg}
        enterFrom={18}
        enterX={-1600}
      />
      <Marquee
        items={STACK}
        top={1420}
        rotate={5}
        speed={-11}
        bg={C.ink}
        fg={C.bg}
        enterFrom={24}
        enterX={1600}
      />
    </AbsoluteFill>
  );
}
