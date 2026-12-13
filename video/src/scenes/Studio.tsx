import { AbsoluteFill, Img, staticFile, useCurrentFrame } from "remotion";
import { STUDIO, STUDIO_PRODUCTS } from "../data";
import { FitText, fontSpec } from "../FitText";
import { C, H, W, ease, mono, sans, shake, tween } from "../theme";
import { Flash, PhoneScroll } from "./ProjectSegment";

export const STUDIO_LEN = 90;
const SPLIT_AT = 22;

export function Studio() {
  const frame = useCurrentFrame();
  const s = shake(frame, 8, 26, 8, "studio");
  const half = W / 2;

  return (
    <AbsoluteFill style={{ background: C.bg, overflow: "hidden" }}>
      {frame < SPLIT_AT + 10 && (
        <AbsoluteFill style={{ justifyContent: "center", padding: "0 40px", transform: `translate(${s.x}px, ${s.y}px)` }}>
          <div
            style={{
              fontFamily: mono,
              fontSize: 40,
              fontWeight: 500,
              color: C.accent,
              marginBottom: 30,
              opacity: tween(frame, [0, 4], [0, 1]),
            }}
          >
            SHIPPED AT
          </div>
          <div style={{ transform: `scale(${tween(frame, [2, 10], [1.8, 1])})`, transformOrigin: "0% 50%", opacity: frame >= 2 ? 1 : 0 }}>
            <FitText width={1000} font={fontSpec(sans, 900)} style={{ fontFamily: sans, fontWeight: 900, letterSpacing: "-0.05em", color: C.ink }}>
              {STUDIO.company.toUpperCase()}
            </FitText>
          </div>
          <div style={{ fontFamily: mono, fontSize: 34, color: C.muted, marginTop: 34, opacity: tween(frame, [8, 12], [0, 1]) }}>
            two products, end to end
          </div>
        </AbsoluteFill>
      )}

      {frame >= SPLIT_AT &&
        STUDIO_PRODUCTS.map((p, i) => {
          const enter = tween(frame, [SPLIT_AT, SPLIT_AT + 10], [i === 0 ? -H : H, 0]);
          return (
            <div
              key={p.product.name}
              style={{
                position: "absolute",
                top: 0,
                left: i * half,
                width: half,
                height: H,
                overflow: "hidden",
                background: C.bg,
                transform: `translateY(${enter}px)`,
                borderLeft: i === 1 ? `6px solid ${C.ink}` : undefined,
              }}
            >
              <PhoneScroll
                src={p.mobile.src}
                cssH={p.mobile.cssH}
                width={half}
                from={i === 0 ? 0 : 2600}
                to={i === 0 ? 2600 : 0}
                start={SPLIT_AT + 4}
                end={STUDIO_LEN}
              />
              <div
                style={{
                  position: "absolute",
                  left: 24,
                  right: 24,
                  top: 1240,
                  padding: "26px 28px",
                  borderRadius: 28,
                  background: C.ink,
                  color: C.bg,
                  boxShadow: "0 30px 60px -20px rgba(0,0,0,0.5)",
                  opacity: tween(frame, [SPLIT_AT + 10 + i * 4, SPLIT_AT + 16 + i * 4], [0, 1]),
                  transform: `translateY(${tween(frame, [SPLIT_AT + 10 + i * 4, SPLIT_AT + 18 + i * 4], [60, 0], ease.out)}px)`,
                }}
              >
                <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
                  {p.product.logo && (
                    <Img src={staticFile(p.product.logo.slice(1))} style={{ width: 56, height: 56, borderRadius: 14, background: C.bg }} />
                  )}
                  <div style={{ fontFamily: sans, fontWeight: 800, fontSize: 52, letterSpacing: "-0.03em" }}>{p.product.name}</div>
                </div>
                <div style={{ fontFamily: mono, fontSize: 25, color: C.accent, marginTop: 14 }}>{p.note}</div>
              </div>
            </div>
          );
        })}
      <Flash at={SPLIT_AT} len={3} color={C.accent} />
    </AbsoluteFill>
  );
}
