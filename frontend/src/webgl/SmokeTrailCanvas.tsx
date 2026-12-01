import { useEffect, useRef } from 'react';
import * as THREE from 'three';
import type { Theme } from '../context/AppContext';

interface SmokeTrailCanvasProps {
  theme: Theme;
  reducedMotion: boolean;
}

const QUAD_VERT = /* glsl */ `
attribute vec2 aPos;
varying vec2 vUv;
void main() {
  vUv = aPos * 0.5 + 0.5;
  gl_Position = vec4(aPos, 0.0, 1.0);
}
`;

const SIM_FRAG = /* glsl */ `
precision highp float;
varying vec2 vUv;

uniform sampler2D uPrev;
uniform vec2 uRes;
uniform vec2 uMouse;
uniform vec2 uMousePrev;
uniform float uTime;
uniform float uActive;
uniform float uScrollFade;

float hash(vec2 p) {
  return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453123);
}

float noise(vec2 p) {
  vec2 i = floor(p);
  vec2 f = fract(p);
  vec2 u = f * f * (3.0 - 2.0 * f);
  return mix(
    mix(hash(i), hash(i + vec2(1.0, 0.0)), u.x),
    mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), u.x),
    u.y
  );
}

float segDist(vec2 p, vec2 a, vec2 b) {
  vec2 pa = p - a;
  vec2 ba = b - a;
  float h = clamp(dot(pa, ba) / max(dot(ba, ba), 1e-6), 0.0, 1.0);
  return length(pa - ba * h);
}

void main() {
  vec2 aspect = vec2(uRes.x / max(uRes.y, 1.0), 1.0);
  // Subtle curl-like advection so the ink trail curls like wispy smoke
  float n1 = noise(vUv * 7.5 + vec2(uTime * 0.25, -uTime * 0.18));
  float n2 = noise(vUv * 7.5 + vec2(-uTime * 0.2, uTime * 0.22) + 4.2);
  vec2 drift = (vec2(n1, n2) - 0.5) * 0.0042;
  vec2 sampleUv = clamp(vUv - drift - vec2(0.0, 0.0005), 0.0, 1.0);

  float prev = texture2D(uPrev, sampleUv).r;
  float decay = mix(0.942, 0.85, uScrollFade);
  float density = prev * decay;

  if (uActive > 0.5) {
    float d = segDist(vUv * aspect, uMousePrev * aspect, uMouse * aspect);
    float splat = smoothstep(0.055, 0.0, d) * 0.42;
    density = max(density, splat);
  }

  gl_FragColor = vec4(clamp(density, 0.0, 1.0), 0.0, 0.0, 1.0);
}
`;

const DISPLAY_FRAG = /* glsl */ `
precision highp float;
varying vec2 vUv;

uniform sampler2D uDensity;
uniform vec2 uTexel;
uniform float uTheme; // 0 = light, 1 = dark

void main() {
  float d = texture2D(uDensity, vUv).r;
  if (d < 0.008) discard;

  float dx = texture2D(uDensity, vUv + vec2(uTexel.x, 0.0)).r - texture2D(uDensity, vUv - vec2(uTexel.x, 0.0)).r;
  float dy = texture2D(uDensity, vUv + vec2(0.0, uTexel.y)).r - texture2D(uDensity, vUv - vec2(0.0, uTexel.y)).r;
  float edge = clamp(length(vec2(dx, dy)) * 6.0, 0.0, 1.0);

  // Light mode -> smoky charcoal ink; Dark mode -> smoky obsidian-cobalt mist
  vec3 lightSmoke = mix(vec3(0.08, 0.09, 0.13), vec3(0.15, 0.27, 0.72), edge * 0.35);
  vec3 darkSmoke = mix(vec3(0.16, 0.20, 0.32), vec3(0.49, 0.61, 1.0), edge * 0.65);
  vec3 col = mix(lightSmoke, darkSmoke, uTheme);

  float alpha = d * mix(0.20, 0.28, uTheme);
  gl_FragColor = vec4(col, alpha);
}
`;

/**
 * Low-resolution (0.4x) 2-pass WebGL FBO ping-pong smoky ink cursor trail.
 * Disabled on touch/coarse pointers and when prefers-reduced-motion is active.
 */
export default function SmokeTrailCanvas({ theme, reducedMotion }: SmokeTrailCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const themeRef = useRef(theme);
  themeRef.current = theme;

  useEffect(() => {
    if (reducedMotion) return;
    if (!window.matchMedia('(hover: hover) and (pointer: fine)').matches) return;

    const canvas = canvasRef.current;
    if (!canvas) return;

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        canvas,
        antialias: false,
        alpha: true,
        powerPreference: 'low-power',
      });
    } catch {
      return;
    }

    renderer.setPixelRatio(1);
    renderer.setClearColor(0x000000, 0);

    const makeRt = (w: number, h: number) =>
      new THREE.WebGLRenderTarget(w, h, {
        minFilter: THREE.LinearFilter,
        magFilter: THREE.LinearFilter,
        format: THREE.RGBAFormat,
        type: THREE.UnsignedByteType,
        depthBuffer: false,
        stencilBuffer: false,
      });

    const scale = 0.4;
    let simW = Math.max(64, Math.floor(window.innerWidth * scale));
    let simH = Math.max(64, Math.floor(window.innerHeight * scale));
    let rtA = makeRt(simW, simH);
    let rtB = makeRt(simW, simH);

    const quadGeo = new THREE.BufferGeometry();
    quadGeo.setAttribute(
      'aPos',
      new THREE.BufferAttribute(new Float32Array([-1, -1, 3, -1, -1, 3]), 2),
    );
    const cam = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1);

    const simUniforms = {
      uPrev: { value: rtA.texture },
      uRes: { value: new THREE.Vector2(simW, simH) },
      uMouse: { value: new THREE.Vector2(0.5, 0.5) },
      uMousePrev: { value: new THREE.Vector2(0.5, 0.5) },
      uTime: { value: 0 },
      uActive: { value: 0 },
      uScrollFade: { value: 0 },
    };
    const simMat = new THREE.ShaderMaterial({
      vertexShader: QUAD_VERT,
      fragmentShader: SIM_FRAG,
      uniforms: simUniforms,
      depthTest: false,
      depthWrite: false,
    });
    const simScene = new THREE.Scene();
    simScene.add(new THREE.Mesh(quadGeo, simMat));

    const dispUniforms = {
      uDensity: { value: rtB.texture },
      uTexel: { value: new THREE.Vector2(1 / simW, 1 / simH) },
      uTheme: { value: themeRef.current === 'dark' ? 1 : 0 },
    };
    const dispMat = new THREE.ShaderMaterial({
      vertexShader: QUAD_VERT,
      fragmentShader: DISPLAY_FRAG,
      uniforms: dispUniforms,
      transparent: true,
      depthTest: false,
      depthWrite: false,
    });
    const dispScene = new THREE.Scene();
    dispScene.add(new THREE.Mesh(quadGeo, dispMat));

    const resize = () => {
      const w = window.innerWidth;
      const h = window.innerHeight;
      renderer.setSize(w, h, false);
      simW = Math.max(64, Math.floor(w * scale));
      simH = Math.max(64, Math.floor(h * scale));
      rtA.setSize(simW, simH);
      rtB.setSize(simW, simH);
      simUniforms.uRes.value.set(simW, simH);
      dispUniforms.uTexel.value.set(1 / simW, 1 / simH);
    };
    resize();
    window.addEventListener('resize', resize);

    let activeUntil = 0;
    let mx = 0.5;
    let my = 0.5;
    let seeded = false;
    let scrollPulse = 0;

    const onPointerMove = (e: PointerEvent) => {
      const nx = e.clientX / Math.max(1, window.innerWidth);
      const ny = 1 - e.clientY / Math.max(1, window.innerHeight);
      if (!seeded) {
        simUniforms.uMousePrev.value.set(nx, ny);
        seeded = true;
      }
      mx = nx;
      my = ny;
      activeUntil = performance.now() + 90;
    };
    const onScroll = () => {
      scrollPulse = 1;
    };
    window.addEventListener('pointermove', onPointerMove, { passive: true });
    window.addEventListener('scroll', onScroll, { passive: true });

    let raf = 0;
    let last = performance.now();

    const tick = (now: number) => {
      const dt = Math.min(0.05, Math.max(0.001, (now - last) / 1000));
      last = now;

      if (!document.hidden) {
        simUniforms.uTime.value += dt;
        simUniforms.uActive.value = now < activeUntil ? 1 : 0;
        simUniforms.uMouse.value.set(mx, my);
        simUniforms.uScrollFade.value = scrollPulse;
        scrollPulse *= 0.85;

        simUniforms.uPrev.value = rtA.texture;
        renderer.setRenderTarget(rtB);
        renderer.render(simScene, cam);

        dispUniforms.uDensity.value = rtB.texture;
        dispUniforms.uTheme.value += ((themeRef.current === 'dark' ? 1 : 0) - dispUniforms.uTheme.value) * Math.min(1, dt * 8);
        renderer.setRenderTarget(null);
        renderer.render(dispScene, cam);

        simUniforms.uMousePrev.value.set(mx, my);
        const tmp = rtA;
        rtA = rtB;
        rtB = tmp;
      }

      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('resize', resize);
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('scroll', onScroll);
      rtA.dispose();
      rtB.dispose();
      quadGeo.dispose();
      simMat.dispose();
      dispMat.dispose();
      renderer.dispose();
    };
  }, [reducedMotion]);

  if (reducedMotion) return null;

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="fixed inset-0 z-30 pointer-events-none hidden md:block"
    />
  );
}
