import * as THREE from "three";

const vertexShader = `
  uniform vec2 uAtom;
  uniform float uUseAtom;
  varying vec3 vNormal;
  varying vec3 vFacet;
  varying vec3 vView;
  varying vec2 vUv;
  varying vec2 vSpot;
  void main() {
    vec4 world = modelViewMatrix * vec4(position, 1.0);
    vNormal = normalize(normalMatrix * normal);
    vFacet = normal;
    vView = -world.xyz;
    vUv = mix(uv, uAtom, uUseAtom);
    vSpot = position.xy;
    gl_Position = projectionMatrix * world;
  }`;

const sharedUniforms = () => ({ uAtom: { value: new THREE.Vector2() }, uUseAtom: { value: 0 } });

/** A glowing part of the logo. */
export function partMaterial(map: THREE.Texture, atom?: { x: number; y: number }) {
  const material = new THREE.ShaderMaterial({
    uniforms: {
      ...sharedUniforms(),
      uMap: { value: map },
      uPower: { value: 1 },
      uSweep: { value: -9 },
    },
    vertexShader,
    fragmentShader: `
      uniform sampler2D uMap;
      uniform float uPower;
      uniform float uSweep;
      varying vec3 vNormal;
      varying vec3 vView;
      varying vec2 vUv;
      varying vec2 vSpot;
      void main() {
        vec3 n = normalize(vNormal);
        vec3 v = normalize(vView);
        vec3 key = normalize(vec3(-0.45, 0.75, 0.6));
        float light = 0.86 + 0.42 * max(dot(n, key), 0.0);
        float gloss = pow(max(dot(reflect(-key, n), v), 0.0), 36.0);
        float rim = pow(1.0 - max(dot(n, v), 0.0), 3.0);
        // Unlit parts settle to cool slate, like a display that is off.
        vec3 off = vec3(0.09, 0.12, 0.2) * (light + rim);
        vec3 color = mix(off, texture2D(uMap, vUv).rgb * (light + rim * 0.6) * max(uPower, 1.0), min(uPower, 1.0));
        // Brighten only until the strongest channel is full, so teal stays teal.
        color /= max(1.0, max(color.r, max(color.g, color.b)));
        float band = exp(-pow((vSpot.x - uSweep) * 9.0, 2.0));
        color += (vec3(0.75, 0.95, 1.0) * band * 0.85 + gloss * 0.45) * min(uPower, 1.0);
        gl_FragColor = vec4(color, 1.0);
      }`,
  });
  if (atom) {
    material.uniforms.uUseAtom.value = 1;
    material.uniforms.uAtom.value.set(atom.x * 0.455 + 0.5, atom.y * 0.455 + 0.5);
  }
  return material;
}

/**
 * Edge-lit glass: nearly clear on its face, bright where the light escapes at the rim.
 * Colour is premultiplied so reflections add light without fogging what is behind.
 */
export function plateMaterial(map: THREE.Texture) {
  return new THREE.ShaderMaterial({
    uniforms: { ...sharedUniforms(), uMap: { value: map }, uPower: { value: 1 } },
    vertexShader,
    fragmentShader: `
      uniform sampler2D uMap;
      uniform float uPower;
      varying vec3 vNormal;
      varying vec3 vFacet;
      varying vec3 vView;
      varying vec2 vUv;
      varying vec2 vSpot;
      float strip(float at, float center, float width) {
        return smoothstep(width, width * 0.35, abs(at - center));
      }
      void main() {
        vec3 n = normalize(vNormal);
        vec3 v = normalize(vView);
        vec3 r = reflect(-v, n) + vec3(vSpot * 0.32, 0.0);
        float fresnel = 0.05 + 0.95 * pow(1.0 - abs(dot(n, v)), 3.0);
        float edge = smoothstep(0.04, 0.6, 1.0 - abs(vFacet.z));
        float across = r.x * 0.8 + r.y * 0.55;
        float boxes = strip(across, 0.62, 0.2) * 0.8 + strip(across, 0.98, 0.06) * 0.7 + strip(across, -0.72, 0.16) * 0.45;
        vec3 tint = texture2D(uMap, vUv).rgb;
        vec3 color = tint * 0.05 * (0.25 + uPower);
        color += mix(vec3(0.7, 0.86, 1.0), tint, 0.35) * boxes * (0.09 + fresnel * 0.55);
        color += tint * edge * (0.16 + 0.75 * uPower);
        color += vec3(0.8, 0.92, 1.0) * edge * boxes * 0.6;
        float alpha = 0.06 + edge * 0.35 + fresnel * 0.12;
        gl_FragColor = vec4(color, alpha);
      }`,
    transparent: true,
    depthWrite: false,
    blending: THREE.CustomBlending,
    blendSrc: THREE.OneFactor,
    blendDst: THREE.OneMinusSrcAlphaFactor,
  });
}

/** Light in the room: three soft sources sitting where the logo's own colours are. */
export function ambientMaterial() {
  return new THREE.ShaderMaterial({
    uniforms: {
      uSize: { value: new THREE.Vector2(1, 1) },
      uCenter: { value: new THREE.Vector2(0.5, 0.5) },
      uReach: { value: 0.3 },
      uLevels: { value: new THREE.Vector3(1, 1, 1) },
      uTime: { value: 0 },
    },
    vertexShader: `void main() { gl_Position = vec4(position.xy, 1.0, 1.0); }`,
    fragmentShader: `
      uniform vec2 uSize;
      uniform vec2 uCenter;
      uniform float uReach;
      uniform vec3 uLevels;
      uniform float uTime;
      float pool(vec2 p, vec2 at, float r) {
        float d = length(p - at) / r;
        return 0.6 * exp(-d * d * 1.6) + 0.4 / (1.0 + d * d * d * 3.0);
      }
      float hash(vec2 p) { return fract(sin(dot(p, vec2(12.9898, 78.233))) * 43758.5453); }
      void main() {
        vec2 p = gl_FragCoord.xy / uSize.y;
        vec2 c = vec2(uCenter.x * uSize.x / uSize.y, uCenter.y);
        vec2 q = p + 0.035 * vec2(sin(p.y * 5.0 + uTime * 0.21), sin(p.x * 4.0 - uTime * 0.17));
        float r = uReach;
        vec3 teal = vec3(0.0, 0.62, 0.56) * pool(q, c + r * vec2(-0.85, -0.25), r * 1.35) * uLevels.x;
        vec3 blue = vec3(0.02, 0.2, 0.95) * pool(q, c + r * vec2(0.05, -0.75), r * 1.6) * uLevels.y;
        vec3 violet = vec3(0.5, 0.08, 0.9) * pool(q, c + r * vec2(0.85, 0.3), r * 1.35) * uLevels.z;
        vec3 color = vec3(0.012, 0.018, 0.042) + (teal + blue + violet) * 0.36;
        // A faint return from the far side of the room keeps the empty half from going flat.
        vec2 far = vec2(uSize.x / uSize.y - c.x, 1.05 - c.y * 0.4);
        color += vec3(0.02, 0.06, 0.16) * pool(q, far, 0.75) * (0.35 + 0.4 * uLevels.y);
        color += (hash(gl_FragCoord.xy) - 0.5) / 160.0;
        gl_FragColor = vec4(color, 1.0);
      }`,
    depthTest: false,
    depthWrite: false,
  });
}
