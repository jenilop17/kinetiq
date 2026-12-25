import { Component, useEffect, useMemo, useRef, type ReactNode } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import * as THREE from 'three';
import { chromeFragment, chromeVertex, glowFragment, glowVertex } from '../three/shaders';
import { prefersReducedMotion } from '../lib/scroll';

/* ────────────────────────────────────────────────────────────
   Scene targets — one continuous chrome object, four moments.
   ──────────────────────────────────────────────────────────── */

type SceneTarget = {
  x: number;
  y: number;
  scale: number;
  stage: number; // 0 ATTENTION → 1 DESIRE → 2 CONVERSION
  amp: number;
  freq: number;
  rings: number;
  shards: number;
  glow: number;
  spin: number;
  px: number;
  py: number;
};

const TAU = Math.PI * 2;

function clamp(v: number, min: number, max: number) {
  return Math.min(max, Math.max(min, v));
}

function damp(current: number, target: number, lambda: number, dt: number) {
  return current + (target - current) * (1 - Math.exp(-lambda * dt));
}

function mulberry32(seed: number) {
  let a = seed;
  return () => {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

const HERO_T = {
  desktop: { x: 1.92, y: 0.02, scale: 1.56, stage: 0.1, amp: 0.2, freq: 0.95, rings: 0.97, shards: 1, glow: 0.95, spin: 0.17, px: 0.14, py: 0.09 },
  mobile: { x: 0.98, y: 1.58, scale: 0.8, stage: 0.1, amp: 0.2, freq: 0.95, rings: 0.9, shards: 1, glow: 0.85, spin: 0.17, px: 0, py: 0 },
} satisfies Record<string, Omit<SceneTarget, 'stage'> & { stage: number }>;

const CTA_T = {
  desktop: { x: 0.05, y: -1.32, scale: 2.02, stage: 0.2, amp: 0.25, freq: 0.95, rings: 1.16, shards: 1.24, glow: 1.05, spin: 0.14, px: 0.1, py: 0.06 },
  mobile: { x: 0, y: -1.18, scale: 1.28, stage: 0.2, amp: 0.24, freq: 0.95, rings: 1.1, shards: 1.15, glow: 0.95, spin: 0.14, px: 0, py: 0 },
} satisfies Record<string, Omit<SceneTarget, 'stage'> & { stage: number }>;

const ENGINE_T = {
  desktop: { x: 1.86, y: -0.02, scale: 1.62, spin: 0.18, px: 0.13, py: 0.08 },
  mobile: { x: 0, y: 1.4, scale: 0.92, spin: 0.2, px: 0, py: 0 },
} satisfies Record<string, { x: number; y: number; scale: number; spin: number; px: number; py: number }>;

const SHARDS: { geo: 'octa' | 'tetra' | 'ico' | 'torus'; r: number; a: number; y: number; s: number; sp: number }[] = [
  { geo: 'octa', r: 2.02, a: 0.35, y: 0.92, s: 0.6, sp: 0.32 },
  { geo: 'tetra', r: 2.32, a: 2.3, y: -0.82, s: 0.68, sp: -0.26 },
  { geo: 'ico', r: 2.2, a: 4.3, y: 0.36, s: 0.5, sp: 0.36 },
  { geo: 'octa', r: 2.72, a: 5.4, y: -0.42, s: 0.36, sp: -0.21 },
  { geo: 'torus', r: 1.92, a: 3.3, y: -1.1, s: 0.46, sp: 0.3 },
  { geo: 'tetra', r: 2.52, a: 1.25, y: 1.32, s: 0.4, sp: 0.23 },
  { geo: 'ico', r: 2.82, a: 0.82, y: -1.26, s: 0.3, sp: -0.3 },
  { geo: 'octa', r: 2.1, a: 1.72, y: -0.12, s: 0.24, sp: 0.42 },
];

const PARTICLE_COLORS = ['#ffffff', '#c9b8ff', '#ff8fd0', '#7fe9ff', '#d7ff3f'];

function SceneRig() {
  const { size } = useThree();
  const mobile = size.width < 900;
  const reduced = useMemo(() => prefersReducedMotion(), []);

  const groupRef = useRef<THREE.Group>(null);
  const blobRef = useRef<THREE.Mesh>(null);
  const ringARef = useRef<THREE.Mesh>(null);
  const ringBRef = useRef<THREE.Mesh>(null);
  const shardRefs = useRef<(THREE.Mesh | null)[]>([]);
  const particlesRef = useRef<THREE.Points>(null);
  const glowRef = useRef<THREE.Mesh>(null);

  const timeRef = useRef(0);
  const spinRef = useRef(0);
  const scaleRef = useRef(1);
  const stageRef = useRef(0.1);
  const ampRef = useRef(0.2);
  const freqRef = useRef(0.95);
  const ringsRef = useRef(0.9);
  const shardsRef = useRef(1);
  const glowAmtRef = useRef(0.9);
  const pointerRef = useRef({ x: 0, y: 0 });
  const initedRef = useRef(false);

  /* ── Pointer tracking (window level, since the canvas is pointer-events: none) ── */
  useEffect(() => {
    const onMove = (e: PointerEvent) => {
      if (e.pointerType === 'touch') return;
      pointerRef.current.x = (e.clientX / window.innerWidth) * 2 - 1;
      pointerRef.current.y = -((e.clientY / window.innerHeight) * 2 - 1);
    };
    const onLeave = () => {
      pointerRef.current.x = 0;
      pointerRef.current.y = 0;
    };
    window.addEventListener('pointermove', onMove, { passive: true });
    document.documentElement.addEventListener('pointerleave', onLeave);
    return () => {
      window.removeEventListener('pointermove', onMove);
      document.documentElement.removeEventListener('pointerleave', onLeave);
    };
  }, []);

  /* ── Geometries ── */
  const geometries = useMemo(() => {
    const detail = mobile ? 18 : 30;
    return {
      blob: new THREE.IcosahedronGeometry(1, detail),
      ring: new THREE.TorusGeometry(1, 0.017, 10, 220),
      octa: new THREE.OctahedronGeometry(0.26, 0),
      tetra: new THREE.TetrahedronGeometry(0.28, 0),
      ico: new THREE.IcosahedronGeometry(0.24, 0),
      torus: new THREE.TorusGeometry(0.2, 0.055, 12, 44),
      glow: new THREE.PlaneGeometry(13, 13),
    };
    // Rebuilt only when crossing the mobile/desktop breakpoint.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [mobile]);

  /* ── Materials ── */
  const materials = useMemo(() => {
    const blob = new THREE.ShaderMaterial({
      vertexShader: chromeVertex,
      fragmentShader: chromeFragment,
      uniforms: {
        uTime: { value: 0 },
        uAmp: { value: 0.2 },
        uFreq: { value: 0.95 },
        uStage: { value: 0.1 },
        uFlash: { value: 0 },
        uAlpha: { value: 1 },
      },
    });
    const orbiter = new THREE.ShaderMaterial({
      vertexShader: chromeVertex,
      fragmentShader: chromeFragment,
      uniforms: {
        uTime: { value: 0 },
        uAmp: { value: 0.032 },
        uFreq: { value: 1.3 },
        uStage: { value: 0.1 },
        uFlash: { value: 0 },
        uAlpha: { value: 1 },
      },
    });
    const glow = new THREE.ShaderMaterial({
      vertexShader: glowVertex,
      fragmentShader: glowFragment,
      uniforms: {
        uColorA: { value: new THREE.Color('#5227ff') },
        uColorB: { value: new THREE.Color('#ff3d9a') },
        uIntensity: { value: 0.9 },
      },
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
    });
    return { blob, orbiter, glow };
  }, []);

  useEffect(() => {
    return () => {
      Object.values(geometries).forEach((g) => g.dispose());
      Object.values(materials).forEach((m) => m.dispose());
    };
  }, [geometries, materials]);

  /* ── Particle cloud around the core ── */
  const particleData = useMemo(() => {
    const count = mobile ? 240 : 680;
    const rnd = mulberry32(1337);
    const positions = new Float32Array(count * 3);
    const colors = new Float32Array(count * 3);
    const theta = new Float32Array(count);
    const radius = new Float32Array(count);
    const baseY = new Float32Array(count);
    const speed = new Float32Array(count);
    const wobble = new Float32Array(count);

    for (let i = 0; i < count; i++) {
      theta[i] = rnd() * TAU;
      radius[i] = 1.32 + Math.pow(rnd(), 0.72) * 1.6;
      baseY[i] = (rnd() - 0.5) * 2.5 * (0.55 + radius[i] * 0.14);
      speed[i] = (rnd() > 0.5 ? 1 : -1) * (0.14 + rnd() * 0.42);
      wobble[i] = rnd() * TAU;

      const c = new THREE.Color(PARTICLE_COLORS[Math.floor(rnd() * PARTICLE_COLORS.length)]);
      const brightness = 0.45 + rnd() * 0.65;
      colors[i * 3] = c.r * brightness;
      colors[i * 3 + 1] = c.g * brightness;
      colors[i * 3 + 2] = c.b * brightness;

      positions[i * 3] = Math.cos(theta[i]) * radius[i];
      positions[i * 3 + 1] = baseY[i];
      positions[i * 3 + 2] = Math.sin(theta[i]) * radius[i] * 0.75 - 0.15;
    }

    return { count, positions, colors, theta, radius, baseY, speed, wobble };
  }, [mobile]);

  const particleGeometry = useMemo(() => {
    const g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.BufferAttribute(particleData.positions, 3));
    g.setAttribute('color', new THREE.BufferAttribute(particleData.colors, 3));
    return g;
  }, [particleData]);

  const particleMaterial = useMemo(
    () =>
      new THREE.PointsMaterial({
        size: mobile ? 0.036 : 0.03,
        vertexColors: true,
        transparent: true,
        opacity: 0.85,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
        sizeAttenuation: true,
      }),
    [mobile],
  );

  useEffect(() => {
    return () => {
      particleGeometry.dispose();
      particleMaterial.dispose();
    };
  }, [particleGeometry, particleMaterial]);

  const glowA = useMemo(() => [new THREE.Color('#4e2bff'), new THREE.Color('#ff4b1f'), new THREE.Color('#8fe600')], []);
  const glowB = useMemo(() => [new THREE.Color('#ff2e93'), new THREE.Color('#ffb13b'), new THREE.Color('#d7ff3f')], []);

  /* ── Per-frame choreography ── */
  useFrame((state, rawDelta) => {
    const group = groupRef.current;
    if (!group) return;

    const dt = Math.min(rawDelta, 0.05);
    const tScale = reduced ? 0.3 : 1;
    timeRef.current += dt * tScale;
    const t = timeRef.current;
    const vh = window.innerHeight;

    /* Pick the scene target from where the visitor is on the page. */
    let target: SceneTarget;
    let spinSpeed: number;

    const ctaEl = document.getElementById('contact');
    const engineEl = document.getElementById('engine');
    const ctaTop = ctaEl ? ctaEl.getBoundingClientRect().top : Infinity;
    const ctaBottom = ctaEl ? ctaEl.getBoundingClientRect().bottom : -Infinity;
    const engRect = engineEl ? engineEl.getBoundingClientRect() : null;

    if (ctaTop < vh * 1.2 && ctaBottom > 0) {
      const p = clamp(-ctaTop / Math.max(1, (ctaEl?.offsetHeight ?? vh) - vh), 0, 1);
      const b = mobile ? CTA_T.mobile : CTA_T.desktop;
      target = { ...b, y: b.y + p * 0.28, stage: b.stage, rings: b.rings + p * 0.08 };
      spinSpeed = b.spin;
    } else if (engRect && engRect.top < vh * 1.15 && engRect.bottom > 0) {
      const p = clamp(-engRect.top / Math.max(1, engRect.height - vh), 0, 1);
      const s = p * 2;
      const wave = Math.sin(s * Math.PI);
      const b = mobile ? ENGINE_T.mobile : ENGINE_T.desktop;
      target = {
        x: b.x,
        y: b.y - wave * 0.06,
        scale: b.scale + wave * 0.04,
        stage: s,
        amp: 0.215 + 0.08 * wave,
        freq: 0.95 + 0.09 * s,
        rings: 1.0 + 0.13 * wave,
        shards: 1.0 + 0.14 * wave,
        glow: 0.95 + 0.13 * wave,
        spin: b.spin,
        px: b.px,
        py: b.py,
      };
      spinSpeed = b.spin + p * 0.24;
    } else {
      const base = mobile ? HERO_T.mobile : HERO_T.desktop;
      const scrollP = clamp(window.scrollY / Math.max(1, vh), 0, 1.4);
      target = {
        ...base,
        x: base.x + scrollP * 0.22,
        y: base.y + scrollP * 0.18,
        scale: base.scale * (1 - scrollP * 0.06),
        glow: base.glow - scrollP * 0.1,
      };
      spinSpeed = base.spin + scrollP * 0.12;
    }

    const mx = reduced ? 0 : pointerRef.current.x;
    const my = reduced ? 0 : pointerRef.current.y;
    const tx = target.x + mx * target.px;
    const ty = target.y + my * target.py;

    if (!initedRef.current) {
      // Start slightly smaller and off-axis so the core eases into place on first paint.
      initedRef.current = true;
      group.position.set(tx + 0.55, ty - 0.15, 0);
      scaleRef.current = target.scale * 0.62;
      stageRef.current = target.stage;
      ampRef.current = target.amp;
      freqRef.current = target.freq;
      ringsRef.current = target.rings;
      shardsRef.current = target.shards;
      glowAmtRef.current = target.glow;
    }

    const ease = 4.2;
    group.position.x = damp(group.position.x, tx, ease, dt);
    group.position.y = damp(group.position.y, ty, ease, dt);
    group.position.z = 0;
    scaleRef.current = damp(scaleRef.current, target.scale, 3.6, dt);
    group.scale.setScalar(scaleRef.current);

    stageRef.current = damp(stageRef.current, target.stage, 3.3, dt);
    ampRef.current = damp(ampRef.current, target.amp, 3.6, dt);
    freqRef.current = damp(freqRef.current, target.freq, 3.6, dt);
    ringsRef.current = damp(ringsRef.current, target.rings, 3.6, dt);
    shardsRef.current = damp(shardsRef.current, target.shards, 3.6, dt);
    glowAmtRef.current = damp(glowAmtRef.current, target.glow, 3.6, dt);

    const stage = stageRef.current;
    spinRef.current += dt * spinSpeed * tScale;

    /* Camera drift */
    state.camera.position.x = damp(state.camera.position.x, mx * 0.3, 2.4, dt);
    state.camera.position.y = damp(state.camera.position.y, my * 0.16, 2.4, dt);
    state.camera.position.z = 7;
    state.camera.lookAt(0, 0, 0);

    /* Uniforms */
    const glowPulse = 0.5 + 0.5 * Math.sin(t * 0.8);
    const flash = 0.03 + 0.16 * Math.pow(glowPulse, 4);

    const bu = materials.blob.uniforms;
    bu.uTime.value = t;
    bu.uAmp.value = ampRef.current;
    bu.uFreq.value = freqRef.current;
    bu.uStage.value = stage;
    bu.uFlash.value = flash;

    const ou = materials.orbiter.uniforms;
    ou.uTime.value = t;
    ou.uStage.value = stage;
    ou.uFlash.value = flash;

    /* Glow colours by stage */
    const glowUniforms = materials.glow.uniforms;
    const gA = stage < 1 ? glowA[0].clone().lerp(glowA[1], stage) : glowA[1].clone().lerp(glowA[2], stage - 1);
    const gB = stage < 1 ? glowB[0].clone().lerp(glowB[1], stage) : glowB[1].clone().lerp(glowB[2], stage - 1);
    (glowUniforms.uColorA.value as THREE.Color).copy(gA);
    (glowUniforms.uColorB.value as THREE.Color).copy(gB);
    glowUniforms.uIntensity.value = 0.34 * glowAmtRef.current;
    if (glowRef.current) {
      glowRef.current.position.z = -2.35;
      const s = 1 + 0.04 * Math.sin(t * 0.6);
      glowRef.current.scale.set(s, s, 1);
    }

    /* Blob */
    if (blobRef.current) {
      blobRef.current.rotation.set(
        Math.sin(t * 0.11) * 0.22 + my * 0.12,
        spinRef.current + mx * 0.3,
        Math.sin(t * 0.09) * 0.14,
      );
    }

    /* Rings */
    const rScale = ringsRef.current;
    if (ringARef.current) {
      ringARef.current.scale.setScalar(1.7 * rScale);
      ringARef.current.rotation.set(1.14 + Math.sin(t * 0.2) * 0.1, 0.22 + t * 0.16 * tScale, 0.38);
    }
    if (ringBRef.current) {
      ringBRef.current.scale.setScalar(2.08 * rScale);
      ringBRef.current.rotation.set(-1.02 + Math.cos(t * 0.17) * 0.1, -0.36 - t * 0.12 * tScale, 0.95);
    }

    /* Floating shards */
    const spread = shardsRef.current;
    for (let i = 0; i < SHARDS.length; i++) {
      const mesh = shardRefs.current[i];
      if (!mesh) continue;
      const c = SHARDS[i];
      const angle = c.a + t * c.sp * (0.8 + stage * 0.12);
      const rr = c.r * spread * (1 + 0.035 * Math.sin(t * 0.6 + i * 1.7));
      mesh.position.set(
        Math.cos(angle) * rr,
        c.y * spread + Math.sin(t * 0.8 + i * 1.3) * 0.1,
        Math.sin(angle) * rr * 0.8,
      );
      const pulse = c.s * (0.82 + 0.22 * Math.sin(t * 0.9 + i * 1.9));
      mesh.scale.setScalar(pulse);
      mesh.rotation.set(t * 0.32 * (i % 2 === 0 ? 1 : -1) + i * 0.6, t * 0.4 + i * 0.7, t * 0.2 + i);
    }

    /* Particle swirl */
    const pts = particlesRef.current;
    if (pts) {
      const posAttr = pts.geometry.getAttribute('position') as THREE.BufferAttribute;
      const arr = posAttr.array as Float32Array;
      const swirl = 1 + (0.26 + 0.3 * Math.sin(stage * Math.PI)) * tScale;
      const { count, theta, radius, baseY, speed, wobble } = particleData;
      for (let i = 0; i < count; i++) {
        const a = theta[i] + t * speed[i] * swirl * 0.55;
        const r = radius[i] * (1 + 0.07 * Math.sin(t * 0.7 + wobble[i]) + 0.05 * Math.sin(stage * 2.2));
        arr[i * 3] = Math.cos(a) * r;
        arr[i * 3 + 1] = baseY[i] * (1 + 0.08 * Math.sin(t * 0.5 + i)) + 0.12 * Math.sin(a * 2 + t * 0.4);
        arr[i * 3 + 2] = Math.sin(a) * r * 0.76 - 0.15;
      }
      posAttr.needsUpdate = true;
    }
  });

  return (
    <group ref={groupRef}>
      {/* Volumetric halo behind the core */}
      <mesh ref={glowRef} geometry={geometries.glow} material={materials.glow} position={[0, 0, -2.35]} renderOrder={-10} />

      {/* Particle cloud */}
      <points ref={particlesRef} geometry={particleGeometry} material={particleMaterial} renderOrder={-5} />

      {/* Liquid chrome core */}
      <mesh ref={blobRef} geometry={geometries.blob} material={materials.blob} />

      {/* Orbital rings */}
      <mesh ref={ringARef} geometry={geometries.ring} material={materials.orbiter} scale={1.7} />
      <mesh ref={ringBRef} geometry={geometries.ring} material={materials.orbiter} scale={2.08} />

      {/* Floating chrome shards */}
      {SHARDS.map((s, i) => (
        <mesh
          key={i}
          ref={(el) => {
            shardRefs.current[i] = el;
          }}
          geometry={geometries[s.geo]}
          material={materials.orbiter}
        />
      ))}
    </group>
  );
}

class SceneErrorBoundary extends Component<{ children: ReactNode }, { failed: boolean }> {
  state = { failed: false };

  static getDerivedStateFromError() {
    return { failed: true };
  }

  render() {
    if (this.state.failed) return <div className="scene-fallback" />;
    return this.props.children;
  }
}

export function SceneCanvas({ active }: { active: boolean }) {
  return (
    <div className="scene" aria-hidden="true">
      <SceneErrorBoundary>
        <Canvas
          frameloop={active ? 'always' : 'never'}
          dpr={[1, 1.65]}
          flat
          gl={{ alpha: true, antialias: true, powerPreference: 'high-performance' }}
          camera={{ position: [0, 0, 7], fov: 42, near: 0.1, far: 60 }}
        >
          <SceneRig />
        </Canvas>
      </SceneErrorBoundary>
    </div>
  );
}
