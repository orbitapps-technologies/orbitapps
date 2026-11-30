"use client";

import { useEffect, useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { labSatellites, WORLD, type LabSatellite } from "@/lib/space/layout";
import { rt, ui } from "@/lib/space/store";
import { damp, easeOutCubic, glowTexture } from "./materials";
import { Sun } from "./Sun";

/** One colour per capability, in the order they appear on the page. */
export const CORE_COLORS = ["#ffb547", "#3fd6c4", "#ff6f6f", "#9d8cff", "#7cc4ff", "#f7d774"];

/** A capability's orbit: a fine line with a bright comet that runs along it while it is the one in focus. */
function orbitMaterial(color: string, phase: number) {
  return new THREE.ShaderMaterial({
    uniforms: { uTime: { value: 0 }, uLit: { value: 0 }, uColor: { value: new THREE.Color(color) }, uPhase: { value: phase } },
    vertexShader: /* glsl */ `
      attribute float aT;
      varying float vT;
      void main() { vT = aT; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }
    `,
    fragmentShader: /* glsl */ `
      uniform float uTime;
      uniform float uLit;
      uniform vec3 uColor;
      uniform float uPhase;
      varying float vT;
      void main() {
        float head = fract(vT - uTime * 0.07 - uPhase);
        float comet = pow(head, 14.0) * 1.6 + pow(head, 3.0) * 0.25;
        float a = 0.09 + uLit * (0.28 + comet);
        vec3 col = mix(vec3(1.0, 0.86, 0.66), uColor, 0.35 + uLit * 0.65);
        gl_FragColor = vec4(col * a, a);
      }
    `,
    transparent: true,
    depthWrite: false,
    blending: THREE.AdditiveBlending,
  });
}

/** Light travelling from the Sun out to the capability in focus. */
function rayMaterial(color: string) {
  return new THREE.ShaderMaterial({
    uniforms: { uTime: { value: 0 }, uOpacity: { value: 0 }, uColor: { value: new THREE.Color(color) } },
    vertexShader: /* glsl */ `
      attribute float aT;
      varying float vT;
      void main() { vT = aT; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }
    `,
    fragmentShader: /* glsl */ `
      uniform float uTime;
      uniform float uOpacity;
      uniform vec3 uColor;
      varying float vT;
      void main() {
        float pulse = pow(fract(vT * 2.5 - uTime * 0.6), 8.0);
        float a = (0.12 + pulse * 0.9) * uOpacity * smoothstep(0.0, 0.15, vT);
        vec3 col = mix(vec3(1.0, 0.82, 0.55), uColor, vT);
        gl_FragColor = vec4(col * a, a);
      }
    `,
    transparent: true,
    depthWrite: false,
    blending: THREE.AdditiveBlending,
  });
}

function orbitGeometry(sat: LabSatellite) {
  const pts: number[] = [];
  const t: number[] = [];
  const k = new THREE.Vector3(Math.cos(sat.node), 0, Math.sin(sat.node));
  const v = new THREE.Vector3();
  const n = 256;
  for (let i = 0; i <= n; i++) {
    // start the line at the node so the comet arrives at it
    const a = sat.angle - (i / n) * Math.PI * 2;
    v.set(Math.cos(a) * sat.radius, 0, Math.sin(a) * sat.radius).applyAxisAngle(k, sat.incl);
    pts.push(v.x, v.y, v.z);
    t.push(1 - i / n);
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute("position", new THREE.Float32BufferAttribute(pts, 3));
  g.setAttribute("aT", new THREE.Float32BufferAttribute(t, 1));
  return g;
}

function Capability({ sat, index, reducedMotion }: { sat: LabSatellite; index: number; reducedMotion: boolean }) {
  const color = CORE_COLORS[index % CORE_COLORS.length];
  const node = useRef<THREE.Group>(null);
  const glow = useRef<THREE.Sprite>(null);
  const halo = useRef<THREE.Mesh>(null);
  const lit = useRef(0);
  const c = WORLD.station;
  const local = useMemo<[number, number, number]>(() => [sat.position[0] - c[0], sat.position[1] - c[1], sat.position[2] - c[2]], [sat, c]);
  const orbitGeo = useMemo(() => orbitGeometry(sat), [sat]);
  const orbitMat = useMemo(() => orbitMaterial(color, index * 0.23), [color, index]);
  const orbit = useMemo(() => new THREE.Line(orbitGeo, orbitMat), [orbitGeo, orbitMat]);
  const rayGeo = useMemo(() => {
    const p = new THREE.Vector3(...local);
    const pos: number[] = [];
    const t: number[] = [];
    for (let i = 0; i <= 48; i++) {
      const u = i / 48;
      const q = p.clone().multiplyScalar(0.12 + u * 0.82);
      pos.push(q.x, q.y, q.z);
      t.push(u);
    }
    const g = new THREE.BufferGeometry();
    g.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3));
    g.setAttribute("aT", new THREE.Float32BufferAttribute(t, 1));
    return g;
  }, [local]);
  const rayMat = useMemo(() => rayMaterial(color), [color]);
  const ray = useMemo(() => new THREE.Line(rayGeo, rayMat), [rayGeo, rayMat]);
  const body = useMemo(() => new THREE.MeshStandardMaterial({ color, emissive: color, emissiveIntensity: 0.35, roughness: 0.45, metalness: 0.1 }), [color]);
  const ringMat = useMemo(() => new THREE.MeshBasicMaterial({ color, transparent: true, opacity: 0, side: THREE.DoubleSide, depthWrite: false, blending: THREE.AdditiveBlending }), [color]);
  useEffect(() => () => [orbitGeo, orbitMat, rayGeo, rayMat, body, ringMat].forEach((x) => x.dispose()), [orbitGeo, orbitMat, rayGeo, rayMat, body, ringMat]);

  useFrame((s, delta) => {
    const dt = Math.min(delta, 1 / 20);
    const t = s.clock.elapsedTime * (reducedMotion ? 0.15 : 1);
    const active = ui.get().service;
    lit.current = damp(lit.current, active === index ? 1 : active < 0 ? 0.35 : 0, 3, dt);
    const u = lit.current;
    orbitMat.uniforms.uTime.value = t;
    orbitMat.uniforms.uLit.value = u;
    rayMat.uniforms.uTime.value = t;
    rayMat.uniforms.uOpacity.value = Math.max(0, u - 0.35) / 0.65;
    body.emissiveIntensity = 0.3 + u * 0.9;
    if (node.current) {
      node.current.scale.setScalar(0.75 + u * 0.45);
      node.current.rotation.y = t * 0.4 + index;
    }
    if (glow.current) (glow.current.material as THREE.SpriteMaterial).opacity = 0.15 + u * 0.55;
    if (halo.current) {
      const p = (t * 0.5 + index * 0.3) % 1;
      halo.current.scale.setScalar(1 + p * 2.2);
      ringMat.opacity = u * (1 - p) * 0.5;
      halo.current.lookAt(s.camera.position);
    }
  });

  return (
    <group>
      <primitive object={orbit} frustumCulled={false} />
      <primitive object={ray} frustumCulled={false} />
      <group position={local}>
        <group ref={node}>
          <mesh material={body}>
            <sphereGeometry args={[0.55, 32, 32]} />
          </mesh>
        </group>
        <mesh ref={halo} material={ringMat}>
          <ringGeometry args={[0.72, 0.78, 64]} />
        </mesh>
        <sprite ref={glow} scale={4.2}>
          <spriteMaterial map={glowTexture()} color={color} transparent opacity={0.2} depthWrite={false} blending={THREE.AdditiveBlending} />
        </sprite>
      </group>
    </group>
  );
}

/** "The core": the OrbitApps Sun with one orbit per capability. The one in focus lights up and draws light from the Sun. */
export function Lab({ count = 4, reducedMotion = false, segments = 64 }: { count?: number; reducedMotion?: boolean; segments?: number }) {
  const root = useRef<THREE.Group>(null);
  const sats = useMemo(() => labSatellites(count), [count]);

  useFrame(() => {
    const arrive = easeOutCubic(rt.arrive.build);
    if (root.current) {
      // the system opens up as the section arrives, then turns slowly while you read
      root.current.scale.setScalar(0.55 + arrive * 0.45);
      root.current.rotation.y = (1 - arrive) * 0.6;
    }
  });

  return (
    <group position={WORLD.station}>
      <group ref={root}>
        <group scale={1.9}>
          <Sun reducedMotion={reducedMotion} segments={segments} dim={0.8} />
        </group>
        <pointLight color="#ffc47a" intensity={60} distance={40} decay={1.6} />
        {sats.map((sat, i) => (
          <Capability key={i} sat={sat} index={i} reducedMotion={reducedMotion} />
        ))}
      </group>
    </group>
  );
}
