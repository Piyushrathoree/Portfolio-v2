import { AbsoluteFill, useCurrentFrame } from "remotion";
import type { Day } from "../data";
import { HANDLE } from "../data";
import { FitText, fontSpec } from "../FitText";
import { C, ease, mono, sans, tween } from "../theme";

export const GITHUB = 90;

const CELL = 118;
const GAP = 16;
const LEVEL = ["#ececec", "#fed7aa", "#fb923c", "#ea580c", "#9a3412"];

/** Weeks as rows (oldest first), seven day cells per row, padded so rows start on Sunday. */
function toRows(days: Day[]): (Day | null)[][] {
  const firstDow = days.length ? new Date(days[0].date + "T00:00:00Z").getUTCDay() : 0;
  const cells: (Day | null)[] = [...Array(firstDow).fill(null), ...days];
  const rows: (Day | null)[][] = [];
  for (let i = 0; i < cells.length; i += 7) rows.push(cells.slice(i, i + 7));
  return rows;
}

export function Github({ days, total }: { days: Day[]; total: number }) {
  const frame = useCurrentFrame();
  const rows = toRows(days);
  const n = rows.length;
  const rowH = CELL + GAP;
  // The runway is laid flat and travels toward the camera; the newest week arrives last.
  const travel = tween(frame, [0, GITHUB], [0, (n - 12) * rowH], ease.inOut);
  const lit = tween(frame, [0, GITHUB - 20], [0, n], (t) => t);
  const shown = Math.round(tween(frame, [6, 60], [0, total], ease.out));

  return (
    <AbsoluteFill style={{ background: C.bg, overflow: "hidden" }}>
      <AbsoluteFill style={{ perspective: 1100, perspectiveOrigin: "50% 20%" }}>
        <div
          style={{
            position: "absolute",
            left: (1080 - (7 * CELL + 6 * GAP)) / 2,
            bottom: -200,
            width: 7 * CELL + 6 * GAP,
            transformOrigin: "50% 100%",
            transform: `rotateX(58deg) translateY(${travel}px)`,
            display: "flex",
            flexDirection: "column",
            gap: GAP,
          }}
        >
          {[...rows].reverse().map((row, ri) => {
            const age = n - 1 - ri; // 0 = oldest
            const on = tween(lit, [age, age + 1.5], [0, 1], (t) => t);
            return (
              <div key={ri} style={{ display: "flex", gap: GAP }}>
                {Array.from({ length: 7 }, (_, di) => {
                  const day = row[di];
                  const lvl = day?.level ?? 0;
                  return (
                    <div
                      key={di}
                      style={{
                        width: CELL,
                        height: CELL,
                        borderRadius: 18,
                        background: day ? (on > 0.5 ? LEVEL[lvl] : LEVEL[0]) : "transparent",
                        transform: `scale(${day ? 0.6 + on * 0.4 : 1})`,
                        boxShadow: day && lvl >= 3 && on > 0.5 ? "0 0 40px rgba(234,88,12,0.55)" : undefined,
                      }}
                    />
                  );
                })}
              </div>
            );
          })}
        </div>
      </AbsoluteFill>
      {/* fade the far end of the runway into the sky */}
      <AbsoluteFill style={{ background: "linear-gradient(180deg, #fff 0%, #fff 40%, rgba(255,255,255,0) 62%)" }} />
      <div style={{ position: "absolute", top: 260, left: 40, right: 40 }}>
        <div style={{ fontFamily: mono, fontSize: 36, fontWeight: 500, color: C.muted, marginBottom: 20 }}>
          github.com/{HANDLE}
        </div>
        <div style={{ marginTop: 120, transform: `scale(${tween(frame, [0, 10], [1.4, 1])})`, transformOrigin: "0% 50%" }}>
          <FitText width={1000} maxSize={420} font={fontSpec(sans, 900)} style={{ fontFamily: sans, fontWeight: 900, letterSpacing: "-0.05em", color: C.ink, fontVariantNumeric: "tabular-nums" }}>
            {/* Measure the final number so the size never jumps while counting. */}
            <span style={{ position: "relative" }}>
              <span style={{ visibility: "hidden" }}>{total > 0 ? total.toLocaleString("en-US") : "SHIPPING"}</span>
              <span style={{ position: "absolute", left: 0, top: 0 }}>
                {total > 0 ? shown.toLocaleString("en-US") : "SHIPPING"}
              </span>
            </span>
          </FitText>
        </div>
        <div style={{ fontFamily: sans, fontWeight: 700, fontSize: 64, letterSpacing: "-0.03em", color: C.accent, marginTop: 18 }}>
          {total > 0 ? "contributions in the last year." : "every week, in the open."}
        </div>
      </div>
    </AbsoluteFill>
  );
}
