"use client";

import { useFrame, useLoader, useThree } from "@react-three/fiber";
import { useEffect, useMemo, useRef } from "react";
import * as THREE from "three";
import { atoms, bonds, buildParts, head } from "./geometry";
import { ambientMaterial, partMaterial, plateMaterial } from "./materials";
import { type Pose, type PoseName, poseNames, poses } from "./poses";

const { damp } = THREE.MathUtils;
const RIPPLES = 4;

const isPose = (value: string | undefined): value is PoseName =>
  poseNames.includes(value as PoseName);

/** The visible element whose middle is closest to the middle of the screen. */
function closestToCenter(elements: HTMLElement[]) {
  const middle = window.innerHeight / 2;
  let best: { element: HTMLElement; rect: DOMRect } | null = null;
  let bestDistance = Infinity;
  for (const element of elements) {
    const rect = element.getBoundingClientRect();
    if (rect.height === 0) continue;
    const gap = Math.max(rect.top - middle, middle - rect.bottom, 0);
    const distance = gap + Math.abs(rect.top + rect.height / 2 - middle) / 1e4;
    if (distance < bestDistance) {
      best = { element, rect };
      bestDistance = distance;
    }
  }
  return best;
}

function Rod({ from, material }: { from: (typeof bonds)[number]; material: THREE.Material }) {
  const [x1, y1, x2, y2] = from;
  return (
    <mesh
      material={material}
      position={[(x1 + x2) / 2, (y1 + y2) / 2, 0]}
      rotation={[0, 0, Math.atan2(y2 - y1, x2 - x1) - Math.PI / 2]}
    >
      <cylinderGeometry args={[0.031, 0.031, Math.hypot(x2 - x1, y2 - y1), 14]} />
    </mesh>
  );
}

export function Device({ reduced }: { reduced: boolean }) {
  const { size, viewport, camera } = useThree();
  const map = useLoader(THREE.TextureLoader, "/brand/mark-colors.png");
  const parts = useMemo(buildParts, []);

  const materials = useMemo(() => {
    const rod = (x: number, y: number) => partMaterial(map, { x, y });
    return {
      pulse: [partMaterial(map)],
      molecule: [...atoms.map((a) => partMaterial(map, a)), rod(-0.5, 0.39)],
      person: [partMaterial(map), partMaterial(map, head)],
      drop: [partMaterial(map)],
      plates: [0, 1, 2, 3].map(() => plateMaterial(map)),
      ambient: ambientMaterial(),
    };
  }, [map]);

  const rig = useRef<THREE.Group>(null);
  const plates = useRef<THREE.Group>(null);
  const ripples = useRef<THREE.Group>(null);
  const stages = useRef<HTMLElement[]>([]);
  const scenes = useRef<HTMLElement[]>([]);
  const pointer = useRef({ x: 0, y: 0 });
  const pose = useRef<Pose>({ ...poses.hero });
  const state = useRef({ placed: false, x: 0, y: 0, unit: 1, tiltX: 0, tiltY: 0, kick: 0, scroll: 0 });

  useEffect(() => {
    stages.current = Array.from(document.querySelectorAll<HTMLElement>("[data-stage]"));
    scenes.current = Array.from(document.querySelectorAll<HTMLElement>("[data-pose]"));
    state.current.scroll = window.scrollY;

    const separate = () => {
      if (!reduced) state.current.kick = 0.55;
    };
    const onMove = (event: PointerEvent) => {
      pointer.current = {
        x: event.clientX / window.innerWidth - 0.5,
        y: event.clientY / window.innerHeight - 0.5,
      };
    };
    const onDown = (event: PointerEvent) => {
      if ((event.target as Element).closest?.("[data-stage]")) separate();
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    window.addEventListener("pointerdown", onDown);
    window.addEventListener("device:confirm", separate);
    return () => {
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerdown", onDown);
      window.removeEventListener("device:confirm", separate);
    };
  }, [reduced]);

  useFrame(({ clock, gl }, rawDelta) => {
    if (!rig.current || !plates.current || !ripples.current) return;
    const s = state.current;
    const p = pose.current;
    const delta = Math.min(rawDelta, 1 / 30);
    const time = reduced ? 0 : clock.elapsedTime;

    // --- Pose for the section on screen
    const scene = closestToCenter(scenes.current)?.element.dataset.pose;
    const target = poses[isPose(scene) ? scene : "hero"];
    (Object.keys(p) as (keyof Pose)[]).forEach((key) => {
      p[key] = reduced ? target[key] : damp(p[key], target[key], 3.6, delta);
    });

    // Scrolling pulls the plates apart a little, as if they had inertia.
    const speed = Math.abs(window.scrollY - s.scroll) / size.height;
    s.scroll = window.scrollY;
    s.kick = reduced ? 0 : Math.min(0.55, damp(s.kick, 0, 3, delta) + Math.min(speed, 0.2) * 0.12);
    const gap = p.gap + s.kick * 0.4;

    // --- Fit it to the space the layout reserved
    const stage = closestToCenter(stages.current);
    if (!stage) return;
    const { rect } = stage;
    const perPixel = viewport.getCurrentViewport(camera, [0, 0, 0]).height / size.height;
    const depth = p.gap * 3;
    const width = 2.05 * Math.cos(p.yaw) + depth * Math.abs(Math.sin(p.yaw)) + 0.35;
    const height = 2.45 + depth * Math.abs(Math.sin(p.pitch)) * 0.8;
    const targetUnit = Math.min(rect.width / width, rect.height / height) * perPixel;
    const targetX = (rect.left + rect.width / 2 - size.width / 2) * perPixel;
    const targetY = (size.height / 2 - rect.top - rect.height / 2) * perPixel;
    if (!s.placed || reduced) {
      s.placed = true;
      s.x = targetX;
      s.y = targetY;
      s.unit = targetUnit;
    } else {
      s.x = damp(s.x, targetX, 4.2, delta);
      s.y = damp(s.y, targetY, 9, delta);
      s.unit = damp(s.unit, targetUnit, 4.2, delta);
    }
    s.tiltX = reduced ? 0 : damp(s.tiltX, pointer.current.y * 0.3, 4, delta);
    s.tiltY = reduced ? 0 : damp(s.tiltY, pointer.current.x * 0.5, 4, delta);

    rig.current.position.set(s.x, s.y + Math.sin(time * 0.7) * 0.02 * s.unit, 0);
    rig.current.scale.setScalar(s.unit);
    rig.current.rotation.set(
      p.pitch + s.tiltX + Math.sin(time * 0.43) * 0.05 * p.sway,
      p.yaw + s.tiltY + Math.sin(time * 0.31) * 0.17 * p.sway,
      0,
    );

    // --- Plates, front to back: pulse, molecule, person, drop
    const powers = [p.pulse, p.molecule, p.person, p.drop];
    plates.current.children.forEach((plate, i) => {
      const lift = Math.max(0, powers[i] - 1) / 0.3;
      plate.position.set(0, lift * 0.1, (1.5 - i) * gap + lift * 0.06);
      materials.plates[i].uniforms.uPower.value = powers[i];
    });
    const heartbeat = 1 + 0.12 * Math.max(0, Math.sin(time * 4.4)) ** 8;
    [materials.pulse, materials.molecule, materials.person, materials.drop].forEach((group, i) => {
      group.forEach((material) => {
        material.uniforms.uPower.value = powers[i] * (i === 0 ? heartbeat : 1);
      });
    });
    materials.pulse[0].uniforms.uSweep.value = reduced ? -9 : -1.1 + ((time * 0.75) % 2.6);

    ripples.current.visible = p.ripple > 0.02;
    ripples.current.position.z = -0.5 * gap;
    ripples.current.children.forEach((child, i) => {
      const progress = reduced ? (i + 1) / (RIPPLES + 1) : (time * 0.2 + i / RIPPLES) % 1;
      child.scale.setScalar(1.05 + progress * 0.75);
      ((child as THREE.LineLoop).material as THREE.LineBasicMaterial).opacity =
        p.ripple * (1 - progress) ** 1.5 * 0.8;
    });

    // --- Room light follows the device
    const light = materials.ambient.uniforms;
    light.uSize.value.set(gl.domElement.width, gl.domElement.height);
    light.uCenter.value.set(s.x / perPixel / size.width + 0.5, s.y / perPixel / size.height + 0.5);
    light.uReach.value = (s.unit / perPixel / size.height) * 1.25;
    light.uLevels.value.set(p.teal, p.blue, p.violet);
    light.uTime.value = time;
  });

  return (
    <>
      <mesh material={materials.ambient} frustumCulled={false} renderOrder={-10}>
        <planeGeometry args={[2, 2]} />
      </mesh>

      <group ref={rig}>
        <group ref={ripples}>
          {Array.from({ length: RIPPLES }, (_, i) => (
            <lineLoop key={i} geometry={parts.ripple}>
              <lineBasicMaterial color="#b06bff" transparent depthWrite={false} blending={THREE.AdditiveBlending} />
            </lineLoop>
          ))}
        </group>

        <group ref={plates}>
          <group>
            <mesh geometry={parts.plate} material={materials.plates[0]} renderOrder={4} />
            <mesh geometry={parts.pulse} material={materials.pulse[0]} />
          </group>
          <group>
            <mesh geometry={parts.plate} material={materials.plates[1]} renderOrder={3} />
            {/* Flattened so the assembled stack still closes */}
            <group position={[0, 0, 0.075]} scale={[1, 1, 0.42]}>
              {atoms.map((atom, i) => (
                <mesh key={atom.x} material={materials.molecule[i]} position={[atom.x, atom.y, 0]}>
                  <sphereGeometry args={[atom.r, 40, 28]} />
                </mesh>
              ))}
              {bonds.map((bond) => (
                <Rod key={bond.join()} from={bond} material={materials.molecule[3]} />
              ))}
            </group>
          </group>
          <group>
            <mesh geometry={parts.plate} material={materials.plates[2]} renderOrder={2} />
            <mesh geometry={parts.person} material={materials.person[0]} />
            <mesh material={materials.person[1]} position={[head.x, head.y, 0.075]} scale={[1, 1, 0.42]}>
              <sphereGeometry args={[head.r, 36, 24]} />
            </mesh>
          </group>
          <group>
            <mesh geometry={parts.plate} material={materials.plates[3]} renderOrder={1} />
            <mesh geometry={parts.drop} material={materials.drop[0]} />
          </group>
        </group>
      </group>
    </>
  );
}
