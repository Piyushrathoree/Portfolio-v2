import { AbsoluteFill, Series, useCurrentFrame, useVideoConfig } from "remotion";
import { SHOWCASE, SITE, type PromoProps } from "./data";
import { Github, GITHUB } from "./scenes/Github";
import { Hook, HOOK } from "./scenes/Hook";
import { Manifesto, MANIFESTO } from "./scenes/Manifesto";
import { Outro, OUTRO } from "./scenes/Outro";
import { ProjectSegment } from "./scenes/ProjectSegment";
import { Role, ROLE } from "./scenes/Role";
import { Studio, STUDIO_LEN } from "./scenes/Studio";
import { Wall, WALL } from "./scenes/Wall";
import { mono } from "./theme";

/** The lead project gets a longer segment; the rest move faster. */
const projectLen = (i: number) => (i === 0 ? 105 : 81);

export const PROMO_DURATION =
  HOOK + MANIFESTO + ROLE + SHOWCASE.reduce((n, _, i) => n + projectLen(i), 0) + STUDIO_LEN + WALL + GITHUB + OUTRO;

/** Brand mark + running timecode. `difference` blending keeps it legible on any background. */
function Chrome() {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const sec = Math.floor(frame / fps);
  const tc = `00:${String(sec).padStart(2, "0")}:${String(frame % fps).padStart(2, "0")}`;
  return (
    <AbsoluteFill style={{ pointerEvents: "none", mixBlendMode: "difference" }}>
      <div
        style={{
          position: "absolute",
          top: 140,
          left: 60,
          right: 60,
          display: "flex",
          justifyContent: "space-between",
          fontFamily: mono,
          fontWeight: 500,
          fontSize: 28,
          color: "#fff",
          letterSpacing: "0.02em",
        }}
      >
        <span>● {SITE.toUpperCase()}</span>
        <span>{tc}</span>
      </div>
    </AbsoluteFill>
  );
}

export function Promo({ days, total }: PromoProps) {
  return (
    <AbsoluteFill style={{ background: "#fff" }}>
      <Series>
        <Series.Sequence durationInFrames={HOOK}>
          <Hook />
        </Series.Sequence>
        <Series.Sequence durationInFrames={MANIFESTO}>
          <Manifesto />
        </Series.Sequence>
        <Series.Sequence durationInFrames={ROLE}>
          <Role />
        </Series.Sequence>
        {SHOWCASE.map((show, i) => (
          <Series.Sequence key={show.project.slug} durationInFrames={projectLen(i)}>
            <ProjectSegment show={show} index={i} duration={projectLen(i)} prevColor={i === 0 ? "#fff" : SHOWCASE[i - 1].color} />
          </Series.Sequence>
        ))}
        <Series.Sequence durationInFrames={STUDIO_LEN}>
          <Studio />
        </Series.Sequence>
        <Series.Sequence durationInFrames={WALL}>
          <Wall />
        </Series.Sequence>
        <Series.Sequence durationInFrames={GITHUB}>
          <Github days={days} total={total} />
        </Series.Sequence>
        <Series.Sequence durationInFrames={OUTRO}>
          <Outro />
        </Series.Sequence>
      </Series>
      <Chrome />
    </AbsoluteFill>
  );
}
