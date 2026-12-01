import { useEffect, useRef } from 'react';
import * as THREE from 'three';
import type { Theme } from '../context/AppContext';
import { COINS, type CoinSymbol } from '../i18n';
import { buildSculptureGeometry } from './torsoGeometry';

interface HeroTorsoCanvasProps {
  theme: Theme;
  reducedMotion: boolean;
  scrollProgressRef: React.MutableRefObject<number>;
  flipTriggerRef?: React.MutableRefObject<(() => void) | null>;
  ariaLabel: string;
}

const VERT_SHADER = /* glsl */ `
attribute vec3 aPosBtc;
attribute vec3 aPosEth;
attribute vec3 aPosSol;
attribute vec3 aScatter;
attribute vec4 aMeta; // role (0=torso, 0.25=hand, 1=dust, 2=coin), edge/relief, seed, size

uniform float uTime;
uniform float uPixelRatio;
uniform float uSizeScale;
uniform float uScroll;
uniform float uCoinIdx;
uniform float uNextCoinIdx;
uniform float uFlip;
uniform vec2 uPointer;

varying float vRole;
varying float vEdge;
varying float vSeed;
varying float vAlpha;

vec3 pickCoin(float idx) {
  if (idx < 0.5) return aPosBtc;
  if (idx < 1.5) return aPosEth;
  return aPosSol;
}

mat2 rot2(float a) {
  float c = cos(a), s = sin(a);
  return mat2(c, -s, s, c);
}

void main() {
  vRole = aMeta.x;
  vEdge = aMeta.y;
  vSeed = aMeta.z;

  vec3 pos = position;
  float waistFade = vRole < 0.1 ? smoothstep(-0.94, -0.52, position.y) : 1.0;

  if (vRole < 1.5) {
    // Torso, hand & edge dust subtle breathing + ambient drift
    float breath = sin(uTime * 0.9 + aMeta.z * 6.2831) * 0.006;
    pos.y += breath;
    if (vRole > 0.5) {
      pos.x += sin(uTime * 0.7 + aMeta.z * 12.0) * 0.032;
      pos.y += cos(uTime * 0.6 + aMeta.z * 9.0) * 0.032;
    }
  } else {
    // Coin flipping above upturned palm in the exact same sculptural material
    float morph = smoothstep(0.38, 0.62, uFlip);
    vec3 localCoin = mix(pickCoin(uCoinIdx), pickCoin(uNextCoinIdx), morph);

    float arc = sin(uFlip * 3.14159265);
    float spinX = uFlip * 6.2831853;
    float idleHover = sin(uTime * 1.8) * 0.02;
    float idleYaw = sin(uTime * 0.85) * 0.09;

    // Per-coin relief computed dynamically from morphed z-depth
    vEdge = smoothstep(0.011, 0.031, abs(localCoin.z));

    localCoin.yz = rot2(spinX) * localCoin.yz;
    localCoin.xz = rot2(idleYaw) * localCoin.xz;

    float apexBurst = pow(arc, 3.0);
    pos += localCoin + aScatter * (apexBurst * 0.34);
    pos.y += arc * 0.52 + idleHover;
  }

  // Scroll-driven Anthracite-inspired dispersion as user scrolls deeper
  float disperse = smoothstep(0.05, 0.95, uScroll);
  pos += aScatter * (disperse * 1.65);
  pos.y -= disperse * 0.45;

  // Subtle pointer parallax
  pos.xz = rot2(uPointer.x * 0.12) * pos.xz;
  pos.yz = rot2(-uPointer.y * 0.06) * pos.yz;

  vec4 mvPosition = modelViewMatrix * vec4(pos, 1.0);
  gl_Position = projectionMatrix * mvPosition;

  float roleScale = vRole > 1.5
    ? 1.95
    : (vRole > 0.5 ? 1.55 : (vRole > 0.1 ? 1.62 : 2.08));
  float baseSize = aMeta.w * roleScale;
  gl_PointSize = clamp(baseSize * uPixelRatio * uSizeScale * (3.1 / max(0.5, -mvPosition.z)), 1.15, 4.4);

  float coinMaskAlpha = vRole > 1.5 ? (0.34 + vEdge * 0.64) : 0.96;
  float roleAlpha = vRole > 0.5 && vRole < 1.5 ? 0.62 : coinMaskAlpha;
  vAlpha = (1.0 - disperse * 0.88) * roleAlpha * waistFade;
}
`;

const FRAG_SHADER = /* glsl */ `
uniform float uTheme; // 0.0 = light, 1.0 = dark
uniform vec3 uAccentLight;
uniform vec3 uAccentDark;

varying float vRole;
varying float vEdge;
varying float vSeed;
varying float vAlpha;

void main() {
  vec2 uv = gl_PointCoord - 0.5;
  float d = length(uv);
  if (d > 0.5) discard;

  // Tighter disc falloff for crisp sculptural particle grain
  float soft = smoothstep(0.5, 0.24, d);

  // Unified sculptural palette across torso, hand, and coin
  vec3 lightBody = vec3(0.055, 0.065, 0.095);
  vec3 darkBody = vec3(0.78, 0.82, 0.92);
  vec3 body = mix(lightBody, darkBody, uTheme);
  vec3 accent = mix(uAccentLight, uAccentDark, uTheme);

  float rimTint = vRole > 1.5
    ? smoothstep(0.68, 1.0, vEdge) * 0.22
    : smoothstep(0.72, 1.0, vEdge) * (vRole > 0.5 ? 0.72 : 0.30);
  if (vSeed > 0.95 && vRole < 1.5) rimTint = max(rimTint, 0.65);

  vec3 col = mix(body, accent, rimTint);
  gl_FragColor = vec4(col, soft * vAlpha);
}
`;

export default function HeroTorsoCanvas({
  theme,
  reducedMotion,
  scrollProgressRef,
  flipTriggerRef,
  ariaLabel,
}: HeroTorsoCanvasProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const stateRef = useRef({ theme, reducedMotion });
  stateRef.current = { theme, reducedMotion };
  const renderNowRef = useRef<(() => void) | null>(null);
  const localFlipRef = useRef<(() => void) | null>(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const isMobileInit = window.innerWidth < 768;
    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: false,
        alpha: true,
        powerPreference: 'high-performance',
      });
    } catch {
      return;
    }

    const dpr = Math.min(window.devicePixelRatio || 1, isMobileInit ? 1.5 : 2.0);
    renderer.setPixelRatio(dpr);
    renderer.setClearColor(0x000000, 0);
    renderer.domElement.className = 'w-full h-full block';
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(32, 1, 0.1, 25);

    const { geometry } = buildSculptureGeometry(isMobileInit);

    const uniforms = {
      uTime: { value: 0 },
      uPixelRatio: { value: dpr },
      uSizeScale: { value: 1.0 },
      uScroll: { value: scrollProgressRef.current },
      uCoinIdx: { value: 0 },
      uNextCoinIdx: { value: 1 },
      uFlip: { value: 0 },
      uPointer: { value: new THREE.Vector2(0, 0) },
      uTheme: { value: stateRef.current.theme === 'dark' ? 1.0 : 0.0 },
      uAccentLight: { value: new THREE.Color('#2645B8') },
      uAccentDark: { value: new THREE.Color('#7C9BFF') },
    };

    const material = new THREE.ShaderMaterial({
      vertexShader: VERT_SHADER,
      fragmentShader: FRAG_SHADER,
      uniforms,
      transparent: true,
      depthWrite: false,
      blending: THREE.NormalBlending,
    });

    const points = new THREE.Points(geometry, material);
    scene.add(points);

    const resize = () => {
      const w = container.clientWidth;
      const h = container.clientHeight;
      if (!w || !h) return;

      renderer.setSize(w, h, false);
      const aspect = w / h;
      camera.aspect = aspect;

      if (w < 768) {
        // Mobile: frame torso + palm + coin comfortably in lower half without right-edge clipping
        camera.fov = 34;
        const halfTan = Math.tan(THREE.MathUtils.degToRad(camera.fov * 0.5));
        const halfWidthNeeded = 1.38;
        const halfHeightNeeded = halfWidthNeeded / Math.max(0.36, aspect);
        const camZ = Math.max(5.9, halfHeightNeeded / halfTan);
        camera.position.set(0.28, 1.02, camZ);
        points.position.set(-0.08, -0.52, 0);
        uniforms.uSizeScale.value = camZ / 5.25;
      } else {
        // Desktop: full-bleed background stage with sculpture positioned toward the right
        camera.fov = 32;
        const camZ = 5.25;
        camera.position.set(0, 0.14, camZ);
        const rightShift = Math.min(0.68, Math.max(0.32, aspect * 0.355));
        points.position.set(rightShift, -0.02, 0);
        uniforms.uSizeScale.value = 1.0;
      }

      camera.updateProjectionMatrix();
    };
    resize();

    const ro = new ResizeObserver(resize);
    ro.observe(container);

    let visible = true;
    const io = new IntersectionObserver(
      ([entry]) => {
        visible = entry.isIntersecting;
        if (visible && !raf && !stateRef.current.reducedMotion) {
          lastTime = performance.now();
          raf = requestAnimationFrame(tick);
        }
      },
      { threshold: 0.01 },
    );
    io.observe(container);

    let targetPx = 0;
    let targetPy = 0;
    const onPointerMove = (e: PointerEvent) => {
      const rect = container.getBoundingClientRect();
      targetPx = ((e.clientX - rect.left) / Math.max(1, rect.width) - 0.5) * 2;
      targetPy = ((e.clientY - rect.top) / Math.max(1, rect.height) - 0.5) * 2;
    };
    window.addEventListener('pointermove', onPointerMove, { passive: true });

    let flipActive = false;
    let flipProgress = 0;
    let lastFlipTrigger = performance.now();
    let displayedCoinIdx = 0;
    let targetCoinIdx = 0;
    let lastTime = performance.now();
    let raf = 0;

    const syncCoinAttribute = (idx: number) => {
      const sym: CoinSymbol = COINS[idx % COINS.length];
      container.dataset.activeCoin = sym;
    };
    syncCoinAttribute(0);

    const triggerNextFlip = () => {
      const now = performance.now();
      lastFlipTrigger = now;
      if (stateRef.current.reducedMotion) {
        displayedCoinIdx = (displayedCoinIdx + 1) % COINS.length;
        targetCoinIdx = displayedCoinIdx;
        uniforms.uCoinIdx.value = displayedCoinIdx;
        uniforms.uNextCoinIdx.value = displayedCoinIdx;
        uniforms.uFlip.value = 0;
        syncCoinAttribute(displayedCoinIdx);
        renderNowRef.current?.();
        return;
      }
      if (flipActive) {
        return;
      }
      flipActive = true;
      flipProgress = 0;
      targetCoinIdx = (displayedCoinIdx + 1) % COINS.length;
      uniforms.uCoinIdx.value = displayedCoinIdx;
      uniforms.uNextCoinIdx.value = targetCoinIdx;
    };

    localFlipRef.current = triggerNextFlip;
    if (flipTriggerRef) {
      flipTriggerRef.current = triggerNextFlip;
    }

    const tick = (now: number) => {
      raf = 0;
      const dt = Math.min(0.05, Math.max(0, (now - lastTime) / 1000));
      lastTime = now;

      const s = stateRef.current;
      const targetScroll = scrollProgressRef.current;
      uniforms.uTheme.value += ((s.theme === 'dark' ? 1 : 0) - uniforms.uTheme.value) * Math.min(1, dt * 8);
      uniforms.uScroll.value += (targetScroll - uniforms.uScroll.value) * Math.min(1, dt * 10);

      if (!s.reducedMotion) {
        uniforms.uTime.value += dt;
        uniforms.uPointer.value.x += (targetPx - uniforms.uPointer.value.x) * Math.min(1, dt * 5);
        uniforms.uPointer.value.y += (targetPy - uniforms.uPointer.value.y) * Math.min(1, dt * 5);

        if (!flipActive && now - lastFlipTrigger > 3800 && targetScroll < 0.45) {
          triggerNextFlip();
        }

        if (flipActive) {
          flipProgress += dt / 1.15;
          if (flipProgress >= 1) {
            flipActive = false;
            flipProgress = 0;
            lastFlipTrigger = now;
            displayedCoinIdx = targetCoinIdx;
            uniforms.uFlip.value = 0;
            uniforms.uCoinIdx.value = displayedCoinIdx;
            syncCoinAttribute(displayedCoinIdx);
          } else {
            uniforms.uFlip.value = flipProgress;
          }
        }
      } else {
        uniforms.uFlip.value = 0;
        uniforms.uCoinIdx.value = displayedCoinIdx;
        uniforms.uNextCoinIdx.value = displayedCoinIdx;
      }

      renderer.render(scene, camera);

      if (visible && !document.hidden && !s.reducedMotion) {
        raf = requestAnimationFrame(tick);
      }
    };

    const onVisibility = () => {
      if (!document.hidden && visible && !raf && !stateRef.current.reducedMotion) {
        lastTime = performance.now();
        raf = requestAnimationFrame(tick);
      }
    };
    document.addEventListener('visibilitychange', onVisibility);
    renderNowRef.current = () => {
      if (!raf) raf = requestAnimationFrame(tick);
    };

    raf = requestAnimationFrame(tick);

    return () => {
      localFlipRef.current = null;
      if (flipTriggerRef) flipTriggerRef.current = null;
      renderNowRef.current = null;
      cancelAnimationFrame(raf);
      ro.disconnect();
      io.disconnect();
      window.removeEventListener('pointermove', onPointerMove);
      document.removeEventListener('visibilitychange', onVisibility);
      geometry.dispose();
      material.dispose();
      renderer.dispose();
      if (renderer.domElement.parentElement === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, [flipTriggerRef, scrollProgressRef]);

  // Re-render one still frame when reducedMotion is active and theme updates
  useEffect(() => {
    if (!reducedMotion) return;
    renderNowRef.current?.();
  }, [theme, reducedMotion]);

  return (
    <div
      ref={containerRef}
      role="img"
      aria-label={ariaLabel}
      tabIndex={0}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          localFlipRef.current?.();
        }
      }}
      onClick={() => localFlipRef.current?.()}
      className="relative w-full h-full cursor-pointer select-none focus-visible:outline-offset-[-4px]"
    />
  );
}
