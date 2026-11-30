"use client";

import { useEffect, useMemo, useRef } from "react";
import { useFrame, useThree } from "@react-three/fiber";
import * as THREE from "three";
import { WORLD } from "@/lib/space/layout";
import { NOISE, seeded } from "./materials";

/** The OrbitApps Suns: hero core and the products system. The sky glows warm toward whichever is nearest. */
const SUNS = [new THREE.Vector3(...WORLD.core), new THREE.Vector3(...WORLD.apps.center)];
const RISE = new THREE.Vector3(WORLD.sun.x, WORLD.sun.yRisen, WORLD.sun.z);

/** Warm, dark sky: a soft glow toward the Sun and faint dust — no galaxies, no nebulae. */
export function Nebula({ octaves = 4 }: { octaves?: number }) {
  const ref = useRef<THREE.Mesh>(null);
  const material = useMemo(
    () =>
      new THREE.ShaderMaterial({
        defines: { OCTAVES: octaves },
        uniforms: { uSunDir: { value: new THREE.Vector3(0, 0, -1) }, uGlow: { value: 1 } },
        vertexShader: /* glsl */ `
          varying vec3 vDir;
          void main() {
            vDir = normalize(position);
            gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
          }
        `,
        fragmentShader: /* glsl */ `
          uniform vec3 uSunDir;
          uniform float uGlow;
          varying vec3 vDir;
          ${NOISE}
          void main() {
            vec3 d = normalize(vDir);
            float toSun = max(dot(d, uSunDir), 0.0);
            vec3 col = mix(vec3(0.012, 0.024, 0.066), vec3(0.024, 0.044, 0.112), smoothstep(-0.6, 0.8, d.y));
            col += vec3(0.050, 0.030, 0.012) * pow(toSun, 8.0) * uGlow;
            col += vec3(0.010, 0.008, 0.010) * pow(toSun, 2.0) * uGlow;
            float dust = smoothstep(0.15, 0.85, fbm(d * 3.0));
            col += vec3(0.010, 0.016, 0.034) * dust;
            col += (hash12(gl_FragCoord.xy) - 0.5) / 255.0;
            gl_FragColor = vec4(max(col, 0.0), 1.0);
          }
        `,
        side: THREE.BackSide,
        depthWrite: false,
        depthTest: false,
      }),
    [octaves],
  );
  useEffect(() => () => material.dispose(), [material]);
  const tmp = useMemo(() => new THREE.Vector3(), []);
  useFrame(({ camera }) => {
    ref.current?.position.copy(camera.position);
    let best = RISE;
    let bd = 140;
    for (const s of SUNS) {
      const dd = s.distanceTo(camera.position);
      if (dd < bd) {
        bd = dd;
        best = s;
      }
    }
    const u = material.uniforms;
    tmp.copy(best).sub(camera.position).normalize();
    (u.uSunDir.value as THREE.Vector3).lerp(tmp, 0.06).normalize();
  });
  return (
    <mesh ref={ref} material={material} renderOrder={-100} frustumCulled={false}>
      <sphereGeometry args={[900, 48, 32]} />
    </mesh>
  );
}

/** A faint astrolabe on the products system's plane: concentric guide circles and radial spokes. */
export function OrbitGrid() {
  const center = WORLD.apps.center;
  const r = useMemo(() => {
    const pos: number[] = [];
    const fade: number[] = [];
    const R0 = 8;
    const R1 = 90;
    for (let rad = R0; rad <= R1; rad += 7) {
      for (let k = 0; k < 192; k++)
        for (const j of [k, k + 1]) {
          const a = (j / 192) * Math.PI * 2;
          pos.push(Math.cos(a) * rad, 0, Math.sin(a) * rad);
          fade.push(rad / R1);
        }
    }
    for (let k = 0; k < 48; k++) {
      const a = (k / 48) * Math.PI * 2;
      const inner = k % 4 === 0 ? R0 : R0 + 14;
      pos.push(Math.cos(a) * inner, 0, Math.sin(a) * inner, Math.cos(a) * R1, 0, Math.sin(a) * R1);
      fade.push(inner / R1, 1);
    }
    const geo = new THREE.BufferGeometry();
    geo.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3));
    geo.setAttribute("aFade", new THREE.Float32BufferAttribute(fade, 1));
    const mat = new THREE.ShaderMaterial({
      uniforms: { uOpacity: { value: 0 } },
      vertexShader: /* glsl */ `
        attribute float aFade;
        varying float vF;
        void main() { vF = aFade; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }
      `,
      fragmentShader: /* glsl */ `
        uniform float uOpacity;
        varying float vF;
        void main() {
          float a = 0.08 * (1.0 - vF * 0.85) * uOpacity;
          gl_FragColor = vec4(vec3(1.0, 0.78, 0.5) * a, a);
        }
      `,
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
      fog: false,
    });
    return { geo, mat };
  }, []);
  useEffect(() => () => {
    r.geo.dispose();
    r.mat.dispose();
  }, [r]);
  // Edge-on the grid reads as stray lines, so it fades in with height above the plane and out with distance.
  const c = useMemo(() => new THREE.Vector3(...center), [center]);
  useFrame(({ camera }) => {
    const h = Math.abs(camera.position.y - c.y);
    const d = camera.position.distanceTo(c);
    r.mat.uniforms.uOpacity.value = THREE.MathUtils.smoothstep(h, 2, 10) * (1 - THREE.MathUtils.smoothstep(d, 55, 95));
  });
  return <lineSegments position={center} geometry={r.geo} material={r.mat} frustumCulled={false} />;
}

/** Approximate camera path (z → y), so no star sits right in front of the lens. */
const PATH: [number, number][] = [
  [20, 0],
  [-72, -4],
  [-150, -14],
  [-205, -30],
  [-300, -29],
];
function pathY(z: number) {
  for (let i = 0; i < PATH.length - 1; i++) {
    const [z0, y0] = PATH[i];
    const [z1, y1] = PATH[i + 1];
    if (z <= z0 && z >= z1) return y0 + ((z - z0) / (z1 - z0)) * (y1 - y0);
  }
  return z > 0 ? 0 : -29;
}
function starTint(r: () => number): [number, number, number] {
  const t = r();
  return t < 0.6 ? [1, 0.98, 0.95] : t < 0.85 ? [0.82, 0.88, 1] : [1, 0.88, 0.72];
}

const NEAR_VERT = /* glsl */ `
  uniform float uTime;
  uniform float uPixelRatio;
  uniform float uTwinkle;
  attribute float aSize;
  attribute float aPhase;
  attribute vec3 aColor;
  varying vec3 vColor;
  varying float vAlpha;
  void main() {
    vec4 mv = modelViewMatrix * vec4(position, 1.0);
    float dist = -mv.z;
    float s = aSize * 140.0 / max(dist, 0.001);
    float tw = 0.7 + 0.3 * sin(uTime * (0.5 + fract(aPhase * 7.13) * 1.6) + aPhase * 6.2831);
    float twinkle = mix(1.0, tw, uTwinkle * step(0.55, fract(aPhase * 3.7)));
    vAlpha = twinkle * clamp(s, 0.25, 1.0) * smoothstep(2.0, 14.0, dist) * (1.0 - smoothstep(300.0, 460.0, dist));
    vColor = aColor;
    gl_PointSize = clamp(s, 1.0, 3.4) * uPixelRatio;
    gl_Position = projectionMatrix * mv;
  }
`;
const FAR_VERT = /* glsl */ `
  uniform float uTime;
  uniform float uPixelRatio;
  uniform float uTwinkle;
  attribute float aSize;
  attribute float aPhase;
  attribute vec3 aColor;
  varying vec3 vColor;
  varying float vAlpha;
  void main() {
    vec4 mv = modelViewMatrix * vec4(position, 1.0);
    float tw = 0.75 + 0.25 * sin(uTime * (0.3 + fract(aPhase * 5.1)) + aPhase * 6.2831);
    vAlpha = mix(1.0, tw, uTwinkle * step(0.5, fract(aPhase * 2.3)));
    vColor = aColor;
    gl_PointSize = aSize * uPixelRatio;
    gl_Position = projectionMatrix * mv;
  }
`;
const STAR_FRAG = /* glsl */ `
  varying vec3 vColor;
  varying float vAlpha;
  void main() {
    float d = length(gl_PointCoord - 0.5);
    float a = pow(smoothstep(0.5, 0.0, d), 1.7) * vAlpha;
    if (a < 0.004) discard;
    gl_FragColor = vec4(vColor * a, a);
  }
`;
const starMaterial = (vert: string, reduced: boolean) =>
  new THREE.ShaderMaterial({
    uniforms: { uTime: { value: 0 }, uPixelRatio: { value: 1 }, uTwinkle: { value: reduced ? 0 : 1 } },
    vertexShader: vert,
    fragmentShader: STAR_FRAG,
    transparent: true,
    depthWrite: false,
    blending: THREE.AdditiveBlending,
  });

/** A field of near stars you fly through, plus a far shell that follows the camera. */
export function Stars({ count = 5000, farCount = 2000, reducedMotion = false }: { count?: number; farCount?: number; reducedMotion?: boolean }) {
  const gl = useThree((s) => s.gl);
  const far = useRef<THREE.Points>(null);

  const near = useMemo(() => {
    const r = seeded(1337);
    const pos: number[] = [];
    const size: number[] = [];
    const phase: number[] = [];
    const color: number[] = [];
    let guard = 0;
    while (size.length < count && guard++ < count * 4) {
      const x = (r() - 0.5) * 320;
      const y = (r() - 0.5) * 220 - 12;
      const z = 70 - r() * 540;
      if (Math.hypot(x, y - pathY(z)) < 9) continue;
      pos.push(x, y, z);
      size.push(0.5 + r() ** 3 * 2.2);
      phase.push(r());
      const [cr, cg, cb] = starTint(r);
      const b = 0.45 + r() ** 2 * 1.1;
      color.push(cr * b, cg * b, cb * b);
    }
    const geo = new THREE.BufferGeometry();
    geo.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3));
    geo.setAttribute("aSize", new THREE.Float32BufferAttribute(size, 1));
    geo.setAttribute("aPhase", new THREE.Float32BufferAttribute(phase, 1));
    geo.setAttribute("aColor", new THREE.Float32BufferAttribute(color, 3));
    return { geo, mat: starMaterial(NEAR_VERT, reducedMotion) };
  }, [count, reducedMotion]);

  const shell = useMemo(() => {
    const r = seeded(7331);
    const pos = new Float32Array(farCount * 3);
    const size = new Float32Array(farCount);
    const phase = new Float32Array(farCount);
    const color = new Float32Array(farCount * 3);
    const v = new THREE.Vector3();
    for (let i = 0; i < farCount; i++) {
      v.set(r() * 2 - 1, r() * 2 - 1, r() * 2 - 1);
      if (v.lengthSq() > 1 || v.lengthSq() < 0.01) {
        i--;
        continue;
      }
      v.normalize().multiplyScalar(800);
      pos.set([v.x, v.y, v.z], i * 3);
      size[i] = 0.8 + r() ** 4 * 1.6;
      phase[i] = r();
      const [cr, cg, cb] = starTint(r);
      const b = 0.2 + r() ** 2.5 * 0.85;
      color.set([cr * b, cg * b, cb * b], i * 3);
    }
    const geo = new THREE.BufferGeometry();
    geo.setAttribute("position", new THREE.BufferAttribute(pos, 3));
    geo.setAttribute("aSize", new THREE.BufferAttribute(size, 1));
    geo.setAttribute("aPhase", new THREE.BufferAttribute(phase, 1));
    geo.setAttribute("aColor", new THREE.BufferAttribute(color, 3));
    return { geo, mat: starMaterial(FAR_VERT, reducedMotion) };
  }, [farCount, reducedMotion]);

  useEffect(() => () => {
    near.geo.dispose();
    near.mat.dispose();
  }, [near]);
  useEffect(() => () => {
    shell.geo.dispose();
    shell.mat.dispose();
  }, [shell]);

  useFrame(({ clock, camera }) => {
    const t = clock.elapsedTime;
    const pr = gl.getPixelRatio();
    near.mat.uniforms.uTime.value = t;
    near.mat.uniforms.uPixelRatio.value = pr;
    shell.mat.uniforms.uTime.value = t;
    shell.mat.uniforms.uPixelRatio.value = pr;
    far.current?.position.copy(camera.position);
  });

  return (
    <>
      <points geometry={near.geo} material={near.mat} frustumCulled={false} />
      <points ref={far} geometry={shell.geo} material={shell.mat} frustumCulled={false} renderOrder={-50} />
    </>
  );
}

