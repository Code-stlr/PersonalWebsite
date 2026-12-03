import { useEffect, useRef } from 'react';
import * as THREE from 'three';
import { DRACOLoader } from 'three/addons/loaders/DRACOLoader.js';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';
import { MeshSurfaceSampler } from 'three/addons/math/MeshSurfaceSampler.js';

const POINT_COUNT = 45_000;
const ASSET_ROOT = import.meta.env.BASE_URL;
const COIN_FILES = ['bitcoin', 'ethereum', 'solana'];
const COIN_HOLD = 3.8;
const COIN_FLIP = 0.9;
const COIN_CYCLE = COIN_HOLD + COIN_FLIP;

function styleCoin(model: THREE.Object3D) {
  const materials = new Set<THREE.MeshStandardMaterial>();
  model.traverse((object) => {
    if (!(object instanceof THREE.Mesh)) return;
    for (const material of [object.material].flat()) {
      if (material instanceof THREE.MeshStandardMaterial) materials.add(material);
    }
  });
  for (const material of materials) {
    material.metalness = 0.38;
    material.roughness = Math.max(0.57, material.roughness);
    material.emissive.set(0x567326);
    material.emissiveIntensity = 0.12;
    material.onBeforeCompile = (shader) => {
      shader.fragmentShader = shader.fragmentShader.replace('#include <map_fragment>', `
        #include <map_fragment>
        float coinTone = dot(diffuseColor.rgb, vec3(0.2126, 0.7152, 0.0722));
        diffuseColor.rgb = mix(vec3(0.014, 0.018, 0.014), vec3(0.29, 0.43, 0.06),
          smoothstep(0.14, 0.70, coinTone));
      `);
    };
  }
}

function disposeCoin(model: THREE.Object3D) {
  const materials = new Set<THREE.Material>();
  const textures = new Set<THREE.Texture>();
  model.traverse((object) => {
    if (!(object instanceof THREE.Mesh)) return;
    object.geometry.dispose();
    for (const material of [object.material].flat()) materials.add(material);
  });
  for (const material of materials) {
    for (const value of Object.values(material)) {
      if (value instanceof THREE.Texture) textures.add(value);
    }
    material.dispose();
  }
  for (const texture of textures) {
    texture.dispose();
    if (typeof ImageBitmap !== 'undefined' && texture.image instanceof ImageBitmap) texture.image.close();
  }
}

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
    vec3 displaced = posePosition(position) + drift * (vec3(1.3, 0.28, 0.1) + normal * 0.55);
    vec4 mvPosition = modelViewMatrix * vec4(displaced, 1.0);

    vRandom = aRandom;
    vAlpha = mask * (1.0 - smoothstep(0.05, 0.25, drift)) * 0.72;
    gl_Position = projectionMatrix * mvPosition;
    gl_PointSize = clamp((1.55 + aRandom * 1.2) / -mvPosition.z, 1.0, 2.6);
  }
`;

const fragmentShader = /* glsl */ `
  varying float vRandom;
  varying float vAlpha;

  void main() {
    vec3 color = vRandom > 0.90 ? vec3(0.83, 1.0, 0.2) : vec3(0.06);
    gl_FragColor = vec4(color, vAlpha);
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
  coinSwitchLabel: string;
}

// Anatomy study 2.0 Basemesh Human Male Body by zeroran (Sketchfab), CC BY 4.0.
// Source, license, and modifications: public/bust-attribution.txt.
export default function HeroTorsoCanvas({ theme, reducedMotion, ariaLabel, coinSwitchLabel }: HeroTorsoCanvasProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const coinButtonRef = useRef<HTMLButtonElement>(null);
  const advanceCoinRef = useRef<(() => void) | null>(null);
  const updateAppearanceRef = useRef<((theme: 'light' | 'dark', reducedMotion: boolean) => void) | null>(null);

  useEffect(() => {
    const container = containerRef.current;
    const coinButton = coinButtonRef.current;
    if (!container || !coinButton) return;

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({ antialias: true });
    } catch {
      return;
    }
    renderer.domElement.style.display = 'block';
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(32, 1, 0.1, 20);
    const group = new THREE.Group();
    group.rotation.y = -0.82;
    scene.add(group);
    const coinDisplay = new THREE.Group();
    scene.add(coinDisplay);
    const coins: THREE.Object3D[] = [];
    let coinTime = 0;
    let coinY = 0;
    let shownCoin = -1;

    const ambient = new THREE.AmbientLight(0xffffff, 0.45);
    const key = new THREE.DirectionalLight(0xffffff, 2.7);
    key.position.set(-3, 5, 4);
    const rim = new THREE.DirectionalLight(0xd4ff33, 2.2);
    rim.position.set(2.8, 4.5, -3);
    scene.add(ambient, key, rim);

    const charcoal = new THREE.MeshStandardMaterial({
      color: 0x0a0a0a, roughness: 0.9, metalness: 0.1,
    });
    const headTurn = { value: new THREE.Vector2() };
    charcoal.onBeforeCompile = (shader) => {
      shader.uniforms.uHeadTurn = headTurn;
      shader.vertexShader = headPoseShader + shader.vertexShader
        .replace('#include <beginnormal_vertex>', '#include <beginnormal_vertex>\nobjectNormal = applyHeadTurn(objectNormal, position.y);')
        .replace('#include <begin_vertex>', '#include <begin_vertex>\ntransformed = posePosition(position);');
    };
    const particles = new THREE.ShaderMaterial({
      uniforms: { uTime: { value: 0 }, uHeadTurn: headTurn },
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
    const pointer = new THREE.Vector2();

    const onPointerMove = (event: PointerEvent) => {
      if (event.pointerType !== 'mouse' || reduced || !visible) return;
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

    const render = () => renderer.render(scene, camera);
    const poseCoin = () => {
      if (!coins.length) return;
      const cycle = Math.floor(coinTime / COIN_CYCLE);
      const phase = coinTime - cycle * COIN_CYCLE;
      const flip = THREE.MathUtils.smoothstep(phase, COIN_HOLD, COIN_CYCLE);
      const next = flip >= 0.5 ? 1 : 0;
      const index = (cycle + next) % coins.length;
      if (index !== shownCoin) {
        if (shownCoin >= 0) coins[shownCoin].visible = false;
        coins[index].visible = true;
        shownCoin = index;
      }
      coinDisplay.rotation.y = Math.PI * (flip - next) - 0.10;
      coinDisplay.position.y = coinY + (reduced ? 0 : Math.sin(elapsed * 1.7) * 0.008);
    };
    advanceCoinRef.current = () => {
      if (coins.length < 2) return;
      const cycle = Math.floor(coinTime / COIN_CYCLE);
      if (reduced) {
        coinTime = ((shownCoin + 1) % coins.length) * COIN_CYCLE;
        poseCoin();
        render();
      } else {
        coinTime = Math.max(coinTime, cycle * COIN_CYCLE + COIN_HOLD);
      }
    };
    const tick = (now: number) => {
      raf = 0;
      const delta = previousFrame ? Math.min((now - previousFrame) / 1000, 0.05) : 1 / 60;
      elapsed += delta;
      previousFrame = now;
      particles.uniforms.uTime.value = elapsed;
      headTurn.value.x = THREE.MathUtils.damp(headTurn.value.x, pointer.x * 0.35, 6, delta);
      headTurn.value.y = THREE.MathUtils.damp(headTurn.value.y, pointer.y * 0.13, 6, delta);
      if (coins.length > 1) coinTime = (coinTime + delta) % (COIN_CYCLE * coins.length);
      poseCoin();
      render();
      schedule();
    };
    const schedule = () => {
      if ((ready || coins.length) && visible && !reduced && !raf) raf = requestAnimationFrame(tick);
    };
    const stop = () => {
      cancelAnimationFrame(raf);
      raf = 0;
      previousFrame = 0;
    };

    const resize = () => {
      const { clientWidth: width, clientHeight: height } = container;
      if (!width || !height) return;
      const mobile = width < 768;
      camera.aspect = width / height;
      const verticalSpan = mobile ? Math.max(1.22, 0.54 / camera.aspect) : 0.86;
      const distance = verticalSpan / (2 * Math.tan(THREE.MathUtils.degToRad(camera.fov / 2)));
      const targetX = mobile ? 0.025 : -verticalSpan * camera.aspect * 0.235;
      const targetY = mobile ? 1.87 : 1.47;
      camera.position.set(targetX, targetY, distance);
      camera.lookAt(targetX, targetY, 0);
      camera.updateProjectionMatrix();
      const coinZ = 0.16;
      const coinSpan = verticalSpan * (1 - coinZ / distance);
      const coinScale = mobile ? 0.104 : 0.087;
      const hitSize = Math.max(44, coinScale / coinSpan * height);
      const edge = (hitSize / 2 + 10) / width;
      const coinScreenX = THREE.MathUtils.clamp(
        0.5 + (0.183 - targetX) / (coinSpan * camera.aspect),
        edge,
        1 - edge,
      );
      coinY = mobile ? 1.55 : 1.522;
      const coinScreenY = 0.5 - (coinY - targetY) / coinSpan;
      coinDisplay.position.set(targetX + (coinScreenX - 0.5) * coinSpan * camera.aspect, coinY, coinZ);
      coinDisplay.scale.setScalar(coinScale);
      coinButton.style.left = `${coinScreenX * 100}%`;
      coinButton.style.top = `${coinScreenY * 100}%`;
      coinButton.style.width = coinButton.style.height = `${hitSize}px`;
      poseCoin();
      renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
      renderer.setSize(width, height);
      render();
    };

    updateAppearanceRef.current = (nextTheme, nextReduced) => {
      scene.background = new THREE.Color(nextTheme === 'light' ? '#ffffff' : '#07080c');
      ambient.intensity = nextTheme === 'light' ? 0.45 : 0.9;
      reduced = nextReduced;
      if (reduced) {
        stop();
        releasePointer();
        headTurn.value.set(0, 0);
        particles.uniforms.uTime.value = 0;
        coinTime = Math.max(shownCoin, 0) * COIN_CYCLE;
        poseCoin();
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
    const bustLoad = loader.loadAsync(`${ASSET_ROOT}bust.glb`).then(({ scene: model }) => {
      try {
        if (disposed) return;
        // Bake both layers into the same upright space for head and neck motion.
        const cloud = new THREE.Points(sampleSurface(model), particles);
        cloud.frustumCulled = false;
        group.add(cloud);
        model.traverse((object) => {
          if (!(object instanceof THREE.Mesh)) return;
          const geometry = object.geometry.clone().applyMatrix4(object.matrixWorld);
          group.add(new THREE.Mesh(geometry, charcoal));
        });
        ready = true;
        render();
        schedule();
      } finally {
        model.traverse((object) => {
          if (!(object instanceof THREE.Mesh)) return;
          object.geometry.dispose();
          for (const material of [object.material].flat()) material.dispose();
        });
      }
    }).catch((error: unknown) => {
      if (!disposed) console.warn('Could not load the hero bust.', error);
    });

    const coinLoads = COIN_FILES.map(async (file) => {
      const { scene: model } = await loader.loadAsync(`${ASSET_ROOT}coins/${file}.glb`);
      if (disposed) {
        disposeCoin(model);
        return null;
      }
      styleCoin(model);
      const bounds = new THREE.Box3().setFromObject(model);
      const center = bounds.getCenter(new THREE.Vector3());
      const size = bounds.getSize(new THREE.Vector3());
      model.position.sub(center);
      const coin = new THREE.Group();
      coin.add(model);
      coin.scale.setScalar(1 / Math.max(size.x, size.y));
      coin.visible = false;
      return coin;
    });
    void Promise.allSettled(coinLoads).then((results) => {
      for (const result of results) {
        if (result.status !== 'fulfilled' || !result.value) continue;
        if (disposed) {
          disposeCoin(result.value);
        } else {
          coins.push(result.value);
          coinDisplay.add(result.value);
        }
      }
      if (disposed || !coins.length) return;
      coinButton.hidden = coins.length < 2;
      poseCoin();
      render();
      schedule();
    });
    void Promise.allSettled([bustLoad, ...coinLoads]).then(() => draco.dispose());

    return () => {
      disposed = true;
      updateAppearanceRef.current = null;
      advanceCoinRef.current = null;
      coinButton.hidden = true;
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
      disposeCoin(coinDisplay);
      renderer.dispose();
      renderer.domElement.remove();
    };
  }, []);

  useEffect(() => {
    updateAppearanceRef.current?.(theme, reducedMotion);
  }, [theme, reducedMotion]);

  return (
    <div className="relative h-full w-full">
      <div ref={containerRef} className="h-full w-full" role="img" aria-label={ariaLabel} />
      <button
        ref={coinButtonRef}
        type="button"
        hidden
        className="pointer-events-auto absolute z-10 -translate-x-1/2 -translate-y-1/2 touch-manipulation cursor-pointer rounded-full"
        aria-label={coinSwitchLabel}
        title={coinSwitchLabel}
        onClick={() => advanceCoinRef.current?.()}
      />
    </div>
  );
}
