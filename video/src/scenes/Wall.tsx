import { AbsoluteFill, Img, staticFile, useCurrentFrame } from "remotion";
import { SHOWCASE, STUDIO_PRODUCTS } from "../data";
import { FitText, fontSpec } from "../FitText";
import { C, ease, sans, shake, tween } from "../theme";

export const WALL = 60;

const TILES = [
  ...SHOWCASE.map((s) => staticFile(s.project.image.slice(1))),
  ...STUDIO_PRODUCTS.map((p) => p.desktop.src),
];
const TW = 820;
const TH = Math.round((TW * 9) / 16);
const GAP = 36;

export function Wall() {
  const frame = useCurrentFrame();
  const zoom = tween(frame, [0, WALL], [1.9, 1.15], ease.out);
  const s = shake(frame, 14, 30, 9, "wall");
  const slam = tween(frame, [8, 15], [2.6, 1]);

  return (
    <AbsoluteFill style={{ background: C.paper, overflow: "hidden" }}>
      <AbsoluteFill style={{ transform: `scale(${zoom}) rotate(-14deg)`, alignItems: "center", justifyContent: "center" }}>
        <div style={{ display: "flex", gap: GAP }}>
          {[0, 1, 2, 3].map((col) => {
            const dir = col % 2 ? 1 : -1;
            return (
              <div
                key={col}
                style={{
                  display: "flex",
                  flexDirection: "column",
                  gap: GAP,
                  transform: `translateY(${dir * frame * 9 + (col % 2 ? -900 : 0)}px)`,
                }}
              >
                {Array.from({ length: 7 }, (_, r) => (
                  <div
                    key={r}
                    style={{
                      width: TW,
                      height: TH,
                      borderRadius: 22,
                      overflow: "hidden",
                      background: C.bg,
                      boxShadow: "0 30px 60px -24px rgba(0,0,0,0.3)",
                      flexShrink: 0,
                    }}
                  >
                    <Img
                      src={TILES[(col * 3 + r) % TILES.length]}
                      style={{ width: "100%", height: "100%", objectFit: "cover", objectPosition: "top" }}
                    />
                  </div>
                ))}
              </div>
            );
          })}
        </div>
      </AbsoluteFill>
      <AbsoluteFill
        style={{
          justifyContent: "center",
          alignItems: "center",
          opacity: frame >= 8 ? 1 : 0,
          transform: `translate(${s.x}px, ${s.y}px) scale(${slam})`,
        }}
      >
        <div style={{ background: C.ink, padding: "50px 50px 40px", transform: "rotate(-4deg)", boxShadow: "0 50px 100px -30px rgba(0,0,0,0.6)" }}>
          <FitText width={880} font={fontSpec(sans, 900)} style={{ fontFamily: sans, fontWeight: 900, letterSpacing: "-0.05em", color: C.bg }}>
            ALWAYS
          </FitText>
          <FitText width={880} font={fontSpec(sans, 900)} style={{ fontFamily: sans, fontWeight: 900, letterSpacing: "-0.05em", color: C.accent, marginTop: 14 }}>
            SHIPPING.
          </FitText>
        </div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
}
