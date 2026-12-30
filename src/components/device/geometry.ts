import * as THREE from "three";
import { arcOutline, baseOutline, figureOutline, pulseOutline } from "./logo-outlines";

const PLATE_DEPTH = 0.045;
const PART_DEPTH = 0.05;

function toPoints(flat: readonly number[]) {
  const points: THREE.Vector2[] = [];
  for (let i = 0; i < flat.length; i += 2) points.push(new THREE.Vector2(flat[i], flat[i + 1]));
  return points;
}

/** Colours come from the logo itself: every vertex looks up its own spot on the mark. */
function mapToLogo(geometry: THREE.BufferGeometry) {
  const position = geometry.getAttribute("position");
  const uv = new Float32Array(position.count * 2);
  for (let i = 0; i < position.count; i += 1) {
    uv[i * 2] = position.getX(i) * 0.455 + 0.5;
    uv[i * 2 + 1] = position.getY(i) * 0.455 + 0.5;
  }
  geometry.setAttribute("uv", new THREE.BufferAttribute(uv, 2));
  return geometry;
}

function part(outlines: (readonly number[])[]) {
  return mapToLogo(
    new THREE.ExtrudeGeometry(
      outlines.map((outline) => new THREE.Shape(toPoints(outline))),
      { depth: PART_DEPTH, bevelEnabled: true, bevelSize: 0.008, bevelOffset: -0.006, bevelThickness: 0.012, bevelSegments: 3 },
    ).translate(0, 0, PLATE_DEPTH),
  );
}

// The drop's full silhouette, closed where the logo leaves room for the molecule.
const plateCurve = new THREE.CatmullRomCurve3(
  [
    [0.11, 1.12], [0.27, 0.93], [0.5, 0.66], [0.79, 0.3], [0.95, -0.12], [0.93, -0.5], [0.72, -0.85],
    [0.37, -1.06], [-0.02, -1.12], [-0.42, -1.04], [-0.76, -0.78], [-0.94, -0.42], [-0.94, -0.02],
    [-0.8, 0.32], [-0.52, 0.63], [-0.2, 0.89], [-0.01, 1.08],
  ].map(([x, y]) => new THREE.Vector3(x, y, 0)),
  true,
  "centripetal",
);

export function buildParts() {
  const outline = plateCurve.getSpacedPoints(180).slice(0, -1);
  const plate = mapToLogo(
    new THREE.ExtrudeGeometry(new THREE.Shape(outline.map((p) => new THREE.Vector2(p.x, p.y))), {
      depth: PLATE_DEPTH,
      bevelEnabled: true,
      bevelSize: 0.03,
      bevelThickness: 0.022,
      bevelSegments: 4,
    }),
  );
  return {
    plate,
    ripple: new THREE.BufferGeometry().setFromPoints(outline),
    pulse: part([pulseOutline]),
    person: part([figureOutline]),
    drop: part([arcOutline, baseOutline]),
  };
}

/** Molecule and head are true spheres and rods, placed from the logo's own coordinates. */
export const atoms = [
  { x: -0.18, y: 0.692, r: 0.13 },
  { x: -0.689, y: 0.366, r: 0.126 },
  { x: -0.85, y: -0.07, r: 0.134 },
] as const;

export const bonds = [
  [-0.85, -0.07, -0.689, 0.366],
  [-0.689, 0.366, -0.396, 0.414],
  [-0.396, 0.414, -0.18, 0.692],
  [-0.396, 0.414, -0.297, 0.23],
] as const;

export const head = { x: 0.044, y: 0.23, r: 0.108 } as const;
