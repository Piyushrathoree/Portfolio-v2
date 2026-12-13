import { AbsoluteFill, Img, useCurrentFrame } from "remotion";
import { SHOWCASE, type Showcase } from "../data";
import { FitText, fontSpec } from "../FitText";
import { C, H, W, ease, mono, sans, serif, shake, tween } from "../theme";

/** Hard-cut punch: a white frame that fades out over a few frames. */
export function Flash({ at, len = 4, color = "#fff" }: { at: number; len?: number; color?: string }) {
  const frame = useCurrentFrame();
  const o = tween(frame, [at, at + len], [0.9, 0], (t) => t);
  if (frame < at || frame > at + len) return null;
  return <AbsoluteFill style={{ background: color, opacity: o }} />;
}

/** Full-bleed phone capture scrolling between two CSS-px offsets. */
export function PhoneScroll({
  src,
  cssH,
  from,
  to,
  start,
  end,
  width = W,
}: {
  src: string;
  cssH: number;
  from: number;
  to: number;
  start: number;
  end: number;
  width?: number;
}) {
  const frame = useCurrentFrame();
  const k = width / 390; // display px per CSS px
  const y = tween(frame, [start, end], [from, Math.min(to, cssH - H / k)], ease.inOut);
  return (
    <Img
      src={src}
      style={{ position: "absolute", left: 0, top: 0, width, height: cssH * k, transform: `translateY(${-y * k}px)` }}
    />
  );
}

const HEADER = 340;

const domain = (url?: string) => (url ? new URL(url).host.replace(/^www\./, "") : "");

export function ProjectSegment({
  show,
  index,
  duration,
  prevColor,
}: {
  show: Showcase;
  index: number;
  duration: number;
  /** Background the wipe sweeps over: the colour the previous segment ended on. */
  prevColor: string;
}) {
  const frame = useCurrentFrame();
  const { project, color, line, mobile, desktop, scroll } = show;
  const k = duration / 81;
  const tA = Math.round(20 * k); // phone rises
  const tB = Math.round(52 * k); // desktop card
  const num = String(index + 1).padStart(2, "0");
  const total = String(SHOWCASE.length).padStart(2, "0");
  const words = project.title.toUpperCase().split(" ");

  // --- phase 1: title on brand colour -------------------------------------------------
  const bars = 6;
  const slam = tween(frame, [3, 11], [2.4, 1]);
  const s = shake(frame, 10, 30, 9, `p${index}`);
  const outlineX = tween(frame, [0, tA + 10], [120, -80], (t) => t);

  // --- phase 2: phone capture slides over everything ---------------------------------
  const phoneY = tween(frame, [tA - 4, tA + 6], [H, 0]);
  const phoneR = tween(frame, [tA - 4, tA + 6], [80, 0]);

  // --- phase 3: desktop card flies in tilted ----------------------------------------------
  const d = frame - tB;
  const fly = tween(d, [0, 12], [0, 1]);
  const cardScale = 0.82 + (1 - fly) * 1.1;
  const rx = 20 * fly;
  const ry = -18 * fly;
  const rz = 9 * fly;
  const cardScroll = tween(d, [6, duration - tB], [0, Math.min(1500, desktop.cssH - 1800)], ease.inOut);
  const site = domain(project.siteLink);

  return (
    <AbsoluteFill style={{ background: C.bg, overflow: "hidden" }}>
      {/* phase 1 */}
      {frame < tA + 8 && (
        <AbsoluteFill style={{ background: prevColor }}>
          {Array.from({ length: bars }, (_, i) => {
            const x = tween(frame, [i - 3, i + 5], [i % 2 ? W : -W, 0], ease.snap);
            return (
              <div
                key={i}
                style={{
                  position: "absolute",
                  left: 0,
                  top: (H / bars) * i,
                  width: W,
                  height: H / bars + 1,
                  background: color,
                  transform: `translateX(${x}px)`,
                }}
              />
            );
          })}
          <div
            style={{
              position: "absolute",
              right: -40,
              bottom: 120,
              fontFamily: sans,
              fontWeight: 900,
              fontSize: 900,
              lineHeight: 0.8,
              letterSpacing: "-0.06em",
              color: "transparent",
              WebkitTextStroke: "4px rgba(255,255,255,0.45)",
              transform: `translateX(${outlineX}px)`,
              opacity: tween(frame, [4, 10], [0, 1]),
            }}
          >
            {num}
          </div>
          <div
            style={{
              position: "absolute",
              top: 250,
              left: 60,
              right: 60,
              display: "flex",
              justifyContent: "space-between",
              fontFamily: mono,
              fontSize: 32,
              fontWeight: 500,
              color: "rgba(255,255,255,0.9)",
              opacity: tween(frame, [5, 9], [0, 1]),
            }}
          >
            <span>
              PROJECT {num}/{total}
            </span>
            <span>{project.year}</span>
          </div>
          <div
            style={{
              position: "absolute",
              top: 420,
              left: 40,
              right: 40,
              transform: `translate(${s.x}px, ${s.y}px) scale(${slam})`,
              transformOrigin: "50% 30%",
              opacity: frame >= 3 ? 1 : 0,
              display: "flex",
              flexDirection: "column",
              gap: 12,
            }}
          >
            {words.map((w) => (
              <FitText
                key={w}
                width={1000}
                maxSize={520}
                font={fontSpec(sans, 900)}
                style={{ fontFamily: sans, fontWeight: 900, letterSpacing: "-0.05em", color: C.bg }}
              >
                {w}
              </FitText>
            ))}
            <div
              style={{
                fontFamily: serif,
                fontStyle: "italic",
                fontSize: 66,
                lineHeight: 1.1,
                color: C.bg,
                marginTop: 36,
                maxWidth: 960,
                opacity: tween(frame, [10, 16], [0, 1]),
              }}
            >
              {line}
            </div>
            <div
              style={{
                display: "inline-flex",
                alignSelf: "flex-start",
                alignItems: "center",
                gap: 14,
                marginTop: 36,
                padding: "14px 26px",
                borderRadius: 999,
                background: C.bg,
                fontFamily: mono,
                fontWeight: 500,
                fontSize: 30,
                color: C.ink,
                opacity: tween(frame, [12, 16], [0, 1]),
                transform: `scale(${tween(frame, [12, 18], [0.6, 1])})`,
              }}
            >
              <span style={{ width: 16, height: 16, borderRadius: 8, background: project.status === "Live" ? "#16a34a" : "#eab308" }} />
              {project.status} · {site}
            </div>
          </div>
        </AbsoluteFill>
      )}

      {/* phase 2 */}
      {frame >= tA - 4 && frame < tB + 4 && (
        <AbsoluteFill
          style={{
            transform: `translateY(${phoneY}px)`,
            borderRadius: `${phoneR}px ${phoneR}px 0 0`,
            overflow: "hidden",
            background: C.bg,
            boxShadow: "0 -40px 80px rgba(0,0,0,0.25)",
          }}
        >
          <div style={{ position: "absolute", top: HEADER, left: 0, width: W, height: H - HEADER, overflow: "hidden" }}>
            <PhoneScroll src={mobile.src} cssH={mobile.cssH} from={scroll[0]} to={scroll[1]} start={tA + 2} end={tB + 2} />
          </div>
          <div
            style={{
              position: "absolute",
              top: 0,
              left: 0,
              width: W,
              height: HEADER,
              background: color,
              padding: "0 60px 34px",
              display: "flex",
              alignItems: "flex-end",
              justifyContent: "space-between",
              color: C.bg,
              boxShadow: "0 20px 40px -20px rgba(0,0,0,0.35)",
            }}
          >
            <div style={{ fontFamily: sans, fontWeight: 900, fontSize: 76, letterSpacing: "-0.04em", lineHeight: 1 }}>
              {project.title}
            </div>
            <div style={{ fontFamily: mono, fontWeight: 700, fontSize: 34, opacity: 0.85 }}>
              {num}/{total}
            </div>
          </div>
        </AbsoluteFill>
      )}

      {/* phase 3 */}
      {frame >= tB && (
        <AbsoluteFill style={{ background: color, perspective: 2600 }}>
          {Array.from({ length: 7 }, (_, i) => (
            <div
              key={i}
              style={{
                position: "absolute",
                top: -120 + i * 300,
                left: 0,
                whiteSpace: "nowrap",
                fontFamily: sans,
                fontWeight: 900,
                fontSize: 300,
                letterSpacing: "-0.05em",
                color: "transparent",
                WebkitTextStroke: "3px rgba(255,255,255,0.22)",
                transform: `translateX(${(i % 2 ? -1 : 1) * d * 14 - (i % 2 ? 0 : 1600)}px)`,
              }}
            >
              {Array.from({ length: 4 }, () => project.title.toUpperCase()).join(" · ")}
            </div>
          ))}
          <div
            style={{
              position: "absolute",
              left: (W - 1440) / 2,
              top: (H - 1800) / 2 - 60,
              width: 1440,
              height: 1800,
              borderRadius: 28,
              overflow: "hidden",
              background: C.bg,
              boxShadow: "0 80px 160px -40px rgba(0,0,0,0.55)",
              transform: `rotateX(${rx}deg) rotateY(${ry}deg) rotateZ(${rz}deg) scale(${cardScale})`,
            }}
          >
            <Img
              src={desktop.src}
              style={{ width: 1440, height: desktop.cssH, transform: `translateY(${-cardScroll}px)` }}
            />
          </div>
          {project.tech.slice(0, 3).map((t, i) => {
            const p = tween(d, [8 + i * 3, 14 + i * 3], [0, 1]);
            return (
              <div
                key={t}
                style={{
                  position: "absolute",
                  left: 60 + (i % 2) * 120,
                  top: 1240 + i * 110,
                  padding: "16px 30px",
                  borderRadius: 999,
                  background: i === 1 ? C.ink : C.bg,
                  color: i === 1 ? C.bg : C.ink,
                  fontFamily: mono,
                  fontWeight: 700,
                  fontSize: 36,
                  opacity: p,
                  transform: `scale(${0.4 + p * 0.6}) rotate(${(1 - p) * -12 + (i - 1) * 3}deg)`,
                  boxShadow: "0 20px 40px -14px rgba(0,0,0,0.4)",
                }}
              >
                {t}
              </div>
            );
          })}
        </AbsoluteFill>
      )}

      <Flash at={tA - 1} len={3} />
      <Flash at={tB} len={4} />
    </AbsoluteFill>
  );
}
