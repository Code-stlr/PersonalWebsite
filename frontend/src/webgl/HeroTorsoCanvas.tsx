import { useEffect, useRef, type RefObject } from 'react';
import * as THREE from 'three';
import { DRACOLoader } from 'three/addons/loaders/DRACOLoader.js';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';
import { MeshSurfaceSampler } from 'three/addons/math/MeshSurfaceSampler.js';

const POINT_COUNT = 45_000;
const ASSET_ROOT = import.meta.env.BASE_URL;

const headPoseShader = /* glsl */ `
  uniform vec2 uHeadTurn;
  const vec3 headPivot = vec3(0.0, 1.48, 0.0);

  vec3 applyHeadTurn(vec3 value, float height) {
    vec2 angle = uHeadTurn * smoothstep(1.40, 1.61, height);
    vec2 s = sin(angle);
    vec2 c = cos(angle);
    value.yz = mat2(c.y, s.y, -s.y, c.y) * value.yz;
    value.xz = mat2(c.x, -s.x, s.x, c.x) * value.xz;
    return value;
  }

  vec3 posePosition(vec3 point) {
    return headPivot + applyHeadTurn(point - headPivot, point.y);
  }
`;

const vertexShader = /* glsl */ `
  ${headPoseShader}
  uniform float uTime;
  uniform float uBurst;
  attribute vec3 aNormal;
  attribute float aRandom;
  varying float vRandom;
  varying float vAlpha;

  void main() {
    float mask = smoothstep(-0.05, 0.25, position.x);
    float tail = pow(aRandom, 2.0);
    float wave = sin(uTime * 0.75 + position.y * 13.0 + aRandom * 14.0);
    float drift = mask * tail * (0.18 + 0.055 * wave);
    vec3 normal = applyHeadTurn(aNormal, position.y);
    vec3 wind = vec3(1.3, 0.28, 0.1);
    vec3 displaced = posePosition(position) + drift * (wind + normal * 0.55);
    float release = smoothstep(aRandom * 0.34, 0.66 + aRandom * 0.34, uBurst);
    // Start with a local breakup before the particles reach across the viewport.
    vec3 spread = (position - vec3(0.0, 1.47, 0.0)) * 0.95 + aNormal * 0.23;
    displaced += release * spread * (0.45 + aRandom);
    displaced += release * release * wind * (0.10 + tail * 0.48);
    displaced.y += release * (wave * 0.045 + (aRandom - 0.4) * 0.14);
    vec4 mvPosition = modelViewMatrix * vec4(displaced, 1.0);
    vec4 clipPosition = projectionMatrix * mvPosition;
    vec2 seed = fract(vec2(
      aRandom * 61.73 + position.x * 7.13,
      aRandom * 103.31 + position.y * 22.83
    ));
    vec2 destination = (seed * 2.0 - 1.0) * vec2(1.08, 1.16);
    destination += 0.024 * vec2(sin(uTime * 0.42 + seed.y * 19.0), wave);
    float travel = smoothstep(0.24 + tail * 0.18, 0.90 + tail * 0.10, uBurst);
    clipPosition.xy = mix(clipPosition.xy, destination * clipPosition.w, travel);

    vRandom = aRandom;
    float trailAlpha = mask * (1.0 - smoothstep(0.05, 0.25, drift)) * 0.72;
    vAlpha = mix(trailAlpha, 0.20 + tail * 0.40, uBurst);
    gl_Position = clipPosition;
    float pointSize = clamp((1.55 + aRandom * 1.2) / -mvPosition.z, 1.0, 2.6);
    gl_PointSize = pointSize * (1.0 + uBurst * 0.06);
  }
`;

const fragmentShader = /* glsl */ `
  uniform vec3 uSpark;
  uniform vec3 uDust;
  uniform float uBurst;
  varying float vRandom;
  varying float vAlpha;

  void main() {
    vec3 color = vRandom > 0.88 ? uSpark : mix(uDust, uSpark, 0.29 * uBurst);
    gl_FragColor = vec4(color, vAlpha);
    #include <colorspace_fragment>
  }
`;

function sampleSurface(model: THREE.Object3D) {
  const surfaces: { sampler: MeshSurfaceSampler; mesh: THREE.Mesh; endArea: number }[] = [];
  const triangle = new THREE.Triangle();
  let totalArea = 0;

  model.traverse((object) => {
    if (!(object instanceof THREE.Mesh)) return;
    object.updateWorldMatrix(true, false);
    const geometry = object.geometry as THREE.BufferGeometry;
    const vertices = geometry.getAttribute('position');
    const indices = geometry.index;
    let area = 0;
    for (let i = 0; i < (indices?.count ?? vertices.count); i += 3) {
      triangle.a.fromBufferAttribute(vertices, indices ? indices.getX(i) : i).applyMatrix4(object.matrixWorld);
      triangle.b.fromBufferAttribute(vertices, indices ? indices.getX(i + 1) : i + 1).applyMatrix4(object.matrixWorld);
      triangle.c.fromBufferAttribute(vertices, indices ? indices.getX(i + 2) : i + 2).applyMatrix4(object.matrixWorld);
      area += triangle.getArea();
    }
    if (area <= 0) return;
    totalArea += area;
    surfaces.push({ sampler: new MeshSurfaceSampler(object).build(), mesh: object, endArea: totalArea });
  });
  if (!surfaces.length) throw new Error('Bust has no sampleable surface');

  const positions = new Float32Array(POINT_COUNT * 3);
  const normals = new Float32Array(POINT_COUNT * 3);
  const random = new Float32Array(POINT_COUNT);
  const tempPos = new THREE.Vector3();
  const tempNorm = new THREE.Vector3();

  for (let i = 0; i < POINT_COUNT; i++) {
    const area = Math.random() * totalArea;
    const surface = surfaces.find(({ endArea }) => area < endArea)!;
    surface.sampler.sample(tempPos, tempNorm);
    // The Sketchfab node rotates the source geometry from Z-up to Y-up.
    tempPos.applyMatrix4(surface.mesh.matrixWorld).toArray(positions, i * 3);
    tempNorm.transformDirection(surface.mesh.matrixWorld).toArray(normals, i * 3);
    random[i] = Math.random();
  }

  const geometry = new THREE.BufferGeometry();
  geometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));
  geometry.setAttribute('aNormal', new THREE.BufferAttribute(normals, 3));
  geometry.setAttribute('aRandom', new THREE.BufferAttribute(random, 1));
  return geometry;
}

interface HeroTorsoCanvasProps {
  theme: 'light' | 'dark';
  reducedMotion: boolean;
  ariaLabel: string;
  scrollProgress?: RefObject<number>;
  variant?: 'hero' | 'notFound';
}

// Anatomy study 2.0 Basemesh Human Male Body by zeroran (Sketchfab), CC BY 4.0.
// Source, license, and modifications: public/bust-attribution.txt.
export default function HeroTorsoCanvas({ theme, reducedMotion, ariaLabel, scrollProgress, variant = 'hero' }: HeroTorsoCanvasProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const updateAppearanceRef = useRef<((theme: 'light' | 'dark', reducedMotion: boolean) => void) | null>(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;
    const isHero = variant === 'hero';

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    } catch {
      container.dataset.modelSettled = '';
      return;
    }
    renderer.domElement.style.display = 'block';
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(32, 1, 0.1, 20);
    const group = new THREE.Group();
    const solid = new THREE.Group();
    group.rotation.y = isHero ? -0.82 : -0.28;
    group.add(solid);
    scene.add(group);

    const palette = getComputedStyle(document.documentElement);
    const stone = new THREE.Color(palette.getPropertyValue('--stone').trim());
    const obsidian = new THREE.Color(palette.getPropertyValue('--obsidian').trim());
    const cobalt = new THREE.Color(palette.getPropertyValue('--cobalt').trim());

    const ambient = new THREE.AmbientLight(stone, 0.45);
    const key = new THREE.DirectionalLight(stone, 2.7);
    key.position.set(-3, 5, 4);
    const rim = new THREE.DirectionalLight(cobalt, 2.2);
    rim.position.set(2.8, 4.5, -3);
    scene.add(ambient, key, rim);

    const charcoal = new THREE.MeshStandardMaterial({
      color: obsidian, roughness: 0.9, metalness: 0.1, alphaHash: true,
    });
    const headTurn = { value: new THREE.Vector2() };
    charcoal.onBeforeCompile = (shader) => {
      shader.uniforms.uHeadTurn = headTurn;
      shader.vertexShader = headPoseShader + shader.vertexShader
        .replace('#include <beginnormal_vertex>', '#include <beginnormal_vertex>\nobjectNormal = applyHeadTurn(objectNormal, position.y);')
        .replace('#include <begin_vertex>', '#include <begin_vertex>\ntransformed = posePosition(position);');
    };
    const burst = { value: 0 };
    const particles = new THREE.ShaderMaterial({
      uniforms: {
        uTime: { value: 0 },
        uBurst: burst,
        uHeadTurn: headTurn,
        uSpark: { value: cobalt.clone() },
        uDust: { value: obsidian.clone() },
      },
      vertexShader,
      fragmentShader,
      transparent: true,
      depthWrite: false,
    });

    let disposed = false;
    let ready = false;
    let reduced = true;
    let visible = true;
    let raf = 0;
    let elapsed = 0;
    let previousFrame = 0;
    let animatedProgress = 0;
    const pointer = new THREE.Vector2();

    const onPointerMove = (event: PointerEvent) => {
      if (!isHero || event.pointerType !== 'mouse' || reduced || !visible) return;
      pointer.set(
        THREE.MathUtils.clamp(event.clientX / window.innerWidth * 2 - 1, -1, 1),
        THREE.MathUtils.clamp(event.clientY / window.innerHeight * 2 - 1, -1, 1),
      );
    };
    const releasePointer = () => {
      pointer.set(0, 0);
    };
    const onPointerOut = (event: PointerEvent) => {
      if (event.relatedTarget === null) releasePointer();
    };

    const render = () => {
      burst.value = THREE.MathUtils.smoothstep(animatedProgress, 0.04, 0.95);
      charcoal.opacity = 1 - THREE.MathUtils.smoothstep(animatedProgress, 0.08, 0.57);
      const solidVisible = charcoal.opacity > 0;
      if (solid.visible !== solidVisible) {
        solid.visible = solidVisible;
        container.dataset.foreground = String(!solidVisible);
      }
      renderer.render(scene, camera);
    };
    const tick = (now: number) => {
      raf = 0;
      const delta = previousFrame ? Math.min((now - previousFrame) / 1000, 0.05) : 1 / 60;
      elapsed += delta;
      previousFrame = now;
      animatedProgress = THREE.MathUtils.damp(animatedProgress, scrollProgress?.current ?? 0, 12, delta);
      particles.uniforms.uTime.value = elapsed;
      headTurn.value.x = THREE.MathUtils.damp(headTurn.value.x, pointer.x * 0.35, 6, delta);
      headTurn.value.y = THREE.MathUtils.damp(headTurn.value.y, pointer.y * 0.13, 6, delta);
      render();
      schedule();
    };
    const schedule = () => {
      if (ready && visible && !reduced && !raf) raf = requestAnimationFrame(tick);
    };
    const stop = () => {
      cancelAnimationFrame(raf);
      raf = 0;
      previousFrame = 0;
    };

    const resize = () => {
      const { clientWidth: width, clientHeight: height } = container;
      if (!width || !height) return;
      const stacked = width < 1024;
      camera.aspect = width / height;
      const heroSpan = stacked ? Math.max(1.22, 0.54 / camera.aspect) : 0.86;
      const verticalSpan = isHero ? heroSpan : Math.max(0.82, 0.65 / camera.aspect);
      const distance = verticalSpan / (2 * Math.tan(THREE.MathUtils.degToRad(camera.fov / 2)));
      const targetX = isHero ? (stacked ? 0.025 : -verticalSpan * camera.aspect * 0.235) : 0;
      const stackedLift = THREE.MathUtils.clamp((height - 800) / 1500, 0, 0.13);
      const targetY = isHero && stacked ? 1.87 - stackedLift : 1.47;
      camera.position.set(targetX, targetY, distance);
      camera.lookAt(targetX, targetY, 0);
      camera.updateProjectionMatrix();
      renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
      renderer.setSize(width, height);
      render();
    };

    updateAppearanceRef.current = (nextTheme, nextReduced) => {
      const dark = nextTheme === 'dark';
      ambient.intensity = dark ? 0.9 : 0.45;
      rim.color.copy(cobalt).lerp(stone, dark ? 0.4 : 0.18);
      particles.uniforms.uSpark.value.copy(rim.color);
      particles.uniforms.uDust.value.copy(obsidian).lerp(cobalt, dark ? 0.16 : 0);
      reduced = nextReduced;
      if (reduced) {
        stop();
        releasePointer();
        animatedProgress = 0;
        headTurn.value.set(0, 0);
        particles.uniforms.uTime.value = 0;
      }
      render();
      schedule();
    };

    const resizeObserver = new ResizeObserver(resize);
    resizeObserver.observe(container);
    const visibilityObserver = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      if (visible) schedule();
      else {
        releasePointer();
        stop();
      }
    });
    visibilityObserver.observe(container);
    window.addEventListener('pointermove', onPointerMove, { passive: true });
    window.addEventListener('pointerout', onPointerOut);
    window.addEventListener('blur', releasePointer);
    resize();

    const draco = new DRACOLoader().setDecoderPath(`${ASSET_ROOT}draco/`).setWorkerLimit(1);
    const loader = new GLTFLoader().setDRACOLoader(draco);
    const asset = isHero ? 'bust.glb' : 'belvedere-torso.glb';
    const bustLoad = loader.loadAsync(ASSET_ROOT + asset).then(({ scene: model }) => {
      try {
        if (disposed) return;
        if (!isHero) {
          const bounds = new THREE.Box3().setFromObject(model, true);
          const scale = 0.70 / bounds.getSize(new THREE.Vector3()).y;
          model.scale.setScalar(scale);
          model.position.copy(bounds.getCenter(new THREE.Vector3())).multiplyScalar(-scale);
          model.position.y += 1.47;
        }
        // Bake both layers into the same upright space for head and neck motion.
        const cloud = new THREE.Points(sampleSurface(model), particles);
        cloud.frustumCulled = false;
        group.add(cloud);
        model.traverse((object) => {
          if (!(object instanceof THREE.Mesh)) return;
          const geometry = object.geometry.clone().applyMatrix4(object.matrixWorld);
          solid.add(new THREE.Mesh(geometry, charcoal));
        });
        ready = true;
        render();
        container.dataset.modelSettled = '';
        schedule();
      } finally {
        model.traverse((object) => {
          if (!(object instanceof THREE.Mesh)) return;
          object.geometry.dispose();
          for (const material of [object.material].flat()) material.dispose();
        });
      }
    }).catch((error: unknown) => {
      if (!disposed) {
        container.dataset.modelSettled = '';
        console.warn(`Could not load ${asset}.`, error);
      }
    });

    void bustLoad.finally(() => draco.dispose());

    return () => {
      disposed = true;
      updateAppearanceRef.current = null;
      stop();
      resizeObserver.disconnect();
      visibilityObserver.disconnect();
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('pointerout', onPointerOut);
      window.removeEventListener('blur', releasePointer);
      group.traverse((object) => {
        if (object instanceof THREE.Mesh || object instanceof THREE.Points) object.geometry.dispose();
      });
      charcoal.dispose();
      particles.dispose();
      renderer.dispose();
      renderer.domElement.remove();
    };
  }, [scrollProgress, variant]);

  useEffect(() => {
    updateAppearanceRef.current?.(theme, reducedMotion);
  }, [theme, reducedMotion]);

  return (
    <div
      ref={containerRef}
      className="absolute inset-0 z-0 data-[foreground=true]:z-20"
      role="img"
      aria-label={ariaLabel}
    />
  );
}
