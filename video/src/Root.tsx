import { Composition } from "remotion";
import { HANDLE, type Day, type PromoProps } from "./data";
import { Promo, PROMO_DURATION } from "./Promo";

/** Same public, token-free source the site uses (lib/github.ts). */
async function fetchContributions(): Promise<Pick<PromoProps, "days" | "total">> {
  try {
    const res = await fetch(`https://github-contributions-api.jogruber.de/v4/${HANDLE}?y=last`);
    const data = (await res.json()) as {
      total?: { lastYear?: number };
      contributions?: Day[];
    };
    const days = data.contributions ?? [];
    const total = data.total?.lastYear ?? days.reduce((n, d) => n + d.count, 0);
    return { days, total };
  } catch {
    return { days: [], total: 0 }; // Github scene falls back to a text-only version
  }
}

export function Root() {
  return (
    <Composition
      id="Promo"
      component={Promo}
      width={1080}
      height={1920}
      fps={30}
      durationInFrames={PROMO_DURATION}
      defaultProps={{ days: [], total: 0 } satisfies PromoProps}
      calculateMetadata={async ({ props }) => ({
        props: { ...props, ...(await fetchContributions()) },
      })}
    />
  );
}
