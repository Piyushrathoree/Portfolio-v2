// Pull straight from the site's data so the video never drifts from the portfolio.
import { EXPERIENCE } from "../../data/experience";
import { PROJECTS, type Project } from "../../data/projects";

import assetsnipDesktop from "../assets/captures/assetsnip-desktop.png";
import assetsnipMobile from "../assets/captures/assetsnip-mobile.png";
import orinDesktop from "../assets/captures/orin-desktop.png";
import orinMobile from "../assets/captures/orin-mobile.png";
import raahDesktop from "../assets/captures/raah-desktop.png";
import raahMobile from "../assets/captures/raah-mobile.png";
import verdictDesktop from "../assets/captures/verdict-desktop.png";
import verdictMobile from "../assets/captures/verdict-mobile.png";
import vexioDesktop from "../assets/captures/vexio-desktop.png";
import vexioMobile from "../assets/captures/vexio-mobile.png";
import welthDesktop from "../assets/captures/welth-desktop.png";
import welthMobile from "../assets/captures/welth-mobile.png";
import zenithDesktop from "../assets/captures/zenith-desktop.png";
import zenithMobile from "../assets/captures/zenith-mobile.png";

export const HANDLE = "Piyushrathoree";
export const SITE = "piyush.social";

/**
 * Captures come from video/scripts/capture.cjs (headless Chromium, light mode):
 * phone = 390px wide @3x, desktop = 1440px wide @1x. Heights are in CSS px.
 */
export type Capture = { src: string; cssH: number };

export type Showcase = {
  project: Project;
  color: string;
  line: string;
  /** Phone scroll range in CSS px, chosen to stay on real content. */
  scroll: [number, number];
  mobile: Capture;
  desktop: Capture;
};

const bySlug = (slug: string) => {
  const p = PROJECTS.find((x) => x.slug === slug);
  if (!p) throw new Error(`Unknown project ${slug}`);
  return p;
};

/** Order is chosen so neighbouring brand colours contrast. */
export const SHOWCASE: Showcase[] = [
  {
    project: bySlug("verdict-reviews"),
    scroll: [0, 1800],
    color: "#db2777",
    line: "Scores every pull request. Points at the files that need you.",
    mobile: { src: verdictMobile, cssH: 4500 },
    desktop: { src: verdictDesktop, cssH: 4010 },
  },
  {
    project: bySlug("orin"),
    scroll: [1040, 2500],
    color: "#0e9f7e",
    line: "Prompt in. Running app out. All inside the browser tab.",
    mobile: { src: orinMobile, cssH: 4500 },
    desktop: { src: orinDesktop, cssH: 6000 },
  },
  {
    project: bySlug("vexio"),
    scroll: [0, 1500],
    color: "#e4572e",
    line: "A live whiteboard with shared cursors, strokes and presence.",
    mobile: { src: vexioMobile, cssH: 3940 },
    desktop: { src: vexioDesktop, cssH: 3616 },
  },
  {
    project: bySlug("welth"),
    scroll: [1290, 2700],
    color: "#2563eb",
    line: "Expenses, budgets and savings goals in one place.",
    mobile: { src: welthMobile, cssH: 4500 },
    desktop: { src: welthDesktop, cssH: 5287 },
  },
  {
    project: bySlug("zenith"),
    scroll: [0, 1500],
    color: "#f97316",
    line: "A calm daily planner that protects your attention.",
    mobile: { src: zenithMobile, cssH: 4500 },
    desktop: { src: zenithDesktop, cssH: 6000 },
  },
];

export const STUDIO = EXPERIENCE[0];
const [assetsnip, raah] = STUDIO.products;
export const STUDIO_PRODUCTS = [
  {
    product: assetsnip,
    note: "built solo",
    mobile: { src: assetsnipMobile, cssH: 4500 },
    desktop: { src: assetsnipDesktop, cssH: 6000 },
  },
  {
    product: raah,
    note: "backend rebuilt",
    mobile: { src: raahMobile, cssH: 4500 },
    desktop: { src: raahDesktop, cssH: 6000 },
  },
];

export const STACK = [
  "TypeScript",
  "Next.js",
  "Node.js",
  "PostgreSQL",
  "Bun",
  "Cloudflare Workers",
  "Redis",
  "WebRTC",
];

export type Day = { date: string; count: number; level: number };

export type PromoProps = {
  days: Day[];
  total: number;
};
