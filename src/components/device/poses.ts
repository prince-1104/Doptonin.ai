/**
 * The device is the logo, taken apart. Four glass plates carry one part each:
 * the pulse (sense), the molecule (understand), the person (protect) and the drop that holds them.
 * Each section names a pose with `data-pose`.
 */
export const poseNames = [
  "hero",
  "problem",
  "sense",
  "understand",
  "protect",
  "product",
  "steady",
  "team",
  "investors",
  "assembled",
] as const;

export type PoseName = (typeof poseNames)[number];

export type Pose = {
  /** Space between plates */
  gap: number;
  yaw: number;
  pitch: number;
  /** How far it drifts when idle */
  sway: number;
  /** Brightness of each part. Above 1 the plate also slides forward. */
  pulse: number;
  molecule: number;
  person: number;
  drop: number;
  /** Ambient light thrown on the page */
  teal: number;
  blue: number;
  violet: number;
  ripple: number;
};

const lit = { pulse: 1, molecule: 1, person: 1, drop: 1, teal: 0.8, blue: 0.8, violet: 0.8, ripple: 0 };

export const poses: Record<PoseName, Pose> = {
  hero: { ...lit, gap: 0.46, yaw: -0.74, pitch: 0.26, sway: 1 },
  problem: { gap: 0.11, yaw: 0.52, pitch: 0.1, sway: 0.5, pulse: 0.13, molecule: 0.1, person: 0.1, drop: 0.16, teal: 0.05, blue: 0.16, violet: 0.12, ripple: 0 },
  sense: { gap: 0.5, yaw: -0.62, pitch: 0.24, sway: 0.7, pulse: 1.3, molecule: 0.14, person: 0.14, drop: 0.3, teal: 1.25, blue: 0.25, violet: 0.05, ripple: 0 },
  understand: { gap: 0.5, yaw: -0.5, pitch: 0.2, sway: 0.7, pulse: 0.2, molecule: 1.3, person: 0.14, drop: 0.3, teal: 0.15, blue: 1.35, violet: 0.25, ripple: 0 },
  protect: { gap: 0.4, yaw: -0.36, pitch: 0.14, sway: 0.7, pulse: 0.25, molecule: 0.25, person: 1.3, drop: 0.7, teal: 0.1, blue: 0.4, violet: 1.3, ripple: 1 },
  product: { ...lit, gap: 0.66, yaw: -0.92, pitch: 0.2, sway: 0.8 },
  steady: { ...lit, gap: 0.2, yaw: 0.5, pitch: 0.16, sway: 0.9, teal: 0.45, blue: 0.7, violet: 0.5 },
  team: { ...lit, gap: 0.42, yaw: 0.66, pitch: 0.2, sway: 0.8, pulse: 0.4, molecule: 1.25, person: 0.5, teal: 0.5, blue: 0.9, violet: 0.5 },
  investors: { ...lit, gap: 0.24, yaw: -0.4, pitch: 0.12, sway: 0.8, teal: 0.6, blue: 0.7, violet: 0.7 },
  assembled: { ...lit, gap: 0.11, yaw: 0, pitch: 0, sway: 0.45, pulse: 1.05, teal: 1, blue: 1, violet: 1 },
};
