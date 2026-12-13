import { useLayoutEffect, useRef, useState, type CSSProperties, type ReactNode } from "react";
import { continueRender, delayRender } from "remotion";

/**
 * Sets font-size so the text spans exactly `width` px. Measures once at 100px after the
 * font has loaded (offsetWidth ignores ancestor transforms), holding the frame until then.
 */
export function FitText({
  children,
  width,
  font,
  maxSize = 1200,
  style,
}: {
  children: ReactNode;
  width: number;
  /** CSS font shorthand used to wait for the face, e.g. `900 100px "Geist"`. */
  font: string;
  maxSize?: number;
  style?: CSSProperties;
}) {
  const ref = useRef<HTMLSpanElement>(null);
  const [size, setSize] = useState<number | null>(null);
  const [handle] = useState(() => delayRender(`fit-text ${font}`));

  useLayoutEffect(() => {
    Promise.all([document.fonts.load(font), document.fonts.ready]).then(() => {
      const w = ref.current?.offsetWidth ?? 0;
      setSize(w > 0 ? Math.min(maxSize, (100 * width) / w) : 100);
      continueRender(handle);
    });
    // Measure once per mount; inputs are static per instance.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <div
      style={{
        lineHeight: 0.84,
        whiteSpace: "nowrap",
        ...style,
        fontSize: size ?? 100,
        visibility: size === null ? "hidden" : "visible",
      }}
    >
      <span ref={ref} style={{ display: "inline-block" }}>
        {children}
      </span>
    </div>
  );
}

export const fontSpec = (family: string, weight: number | string, italic = false) =>
  `${italic ? "italic " : ""}${weight} 100px "${family}"`;
