import { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';
import { Box, Pause, Play } from 'lucide-react';
import { Language, PillarItem } from '../types';
import { UI_COPY } from '../data/content';

interface ThreeCoreStageProps {
  lang: Language;
  pillars: PillarItem[];
  activePillar: number;
  onSelectPillar: (index: number) => void;
}

const _pointer = new THREE.Vector2();
const _matrix = new THREE.Matrix4();
const _pos = new THREE.Vector3();
const _quat = new THREE.Quaternion();
const _scale = new THREE.Vector3();

const NODE_POSITIONS: [number, number, number][] = [
  [2.15, 0.55, 0.35],
  [-2.15, 0.55, -0.35],
  [0.45, -0.65, 2.1],
  [-0.45, -0.65, -2.1],
];

function detectSoftwareWebGL(): boolean {
  try {
    const gl = document.createElement('canvas').getContext('webgl2');
    if (!gl) return true;
    const ext = gl.getExtension('WEBGL_debug_renderer_info');
    const param = ext ? ext.UNMASKED_RENDERER_WEBGL : gl.RENDERER;
    const gpu = String(gl.getParameter(param));
    gl.getExtension('WEBGL_lose_context')?.loseContext();
    return /SwiftShader|llvmpipe|softpipe|Software|Basic Render/i.test(gpu);
  } catch {
    return true;
  }
}

export function ThreeCoreStage({
  lang,
  pillars,
  activePillar,
  onSelectPillar,
}: ThreeCoreStageProps) {
  const mountRef = useRef<HTMLDivElement | null>(null);
  const activePillarRef = useRef(activePillar);
  const onSelectRef = useRef(onSelectPillar);
  const autoRotateRef = useRef(true);
  const [autoRotate, setAutoRotate] = useState(true);
  const [webglError, setWebglError] = useState(false);

  useEffect(() => {
    activePillarRef.current = activePillar;
  }, [activePillar]);

  useEffect(() => {
    onSelectRef.current = onSelectPillar;
  }, [onSelectPillar]);

  useEffect(() => {
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) {
      autoRotateRef.current = false;
      setAutoRotate(false);
    }
  }, []);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    const isSoftwareGl = detectSoftwareWebGL();
    let renderer: THREE.WebGLRenderer;

    try {
      renderer = new THREE.WebGLRenderer({
        antialias: !isSoftwareGl,
        powerPreference: 'high-performance',
      });
    } catch {
      setWebglError(true);
      return;
    }

    const width = Math.max(container.clientWidth, 280);
    const height = Math.max(container.clientHeight, 280);

    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.1;
    renderer.setPixelRatio(isSoftwareGl ? 1 : Math.min(window.devicePixelRatio || 1, 2));
    renderer.setSize(width, height);
    renderer.shadowMap.enabled = false;
    container.appendChild(renderer.domElement);

    const primaryColor = new THREE.Color('#ff2d78');
    const pinkBrightColor = new THREE.Color('#ff6ba8');
    const cyanColor = new THREE.Color('#00ffcc');
    const bgColor = new THREE.Color('#0d0c15');

    const scene = new THREE.Scene();
    scene.background = bgColor;
    scene.fog = new THREE.FogExp2('#0d0c15', 0.045);

    const pmremGenerator = new THREE.PMREMGenerator(renderer);
    const envTex = pmremGenerator.fromScene(new RoomEnvironment(), 0.04).texture;
    scene.environment = envTex;
    pmremGenerator.dispose();

    const camera = new THREE.PerspectiveCamera(44, width / height, 0.1, 100);
    camera.position.set(0, 1.35, 6.2);
    camera.lookAt(0, 0, 0);

    // Balanced warm/cool studio lighting rig
    const hemiLight = new THREE.HemisphereLight('#b8adc8', '#13111e', 0.85);
    scene.add(hemiLight);

    const keyLight = new THREE.DirectionalLight('#ffe8f2', 1.6);
    keyLight.position.set(4, 5, 4);
    scene.add(keyLight);

    const pinkPoint = new THREE.PointLight(primaryColor, 3.2, 18);
    pinkPoint.position.set(3.4, 2.8, 3.8);
    scene.add(pinkPoint);

    const cyanPoint = new THREE.PointLight(cyanColor, 2.4, 18);
    cyanPoint.position.set(-3.4, -2.2, 3.0);
    scene.add(cyanPoint);

    // Master pivot rotated by drag and gentle orbit
    const pivot = new THREE.Group();
    scene.add(pivot);

    // Disposables tracker
    const geometries: THREE.BufferGeometry[] = [];
    const materials: THREE.Material[] = [];

    // 1. Composite Central Core Assembly
    const coreGroup = new THREE.Group();
    pivot.add(coreGroup);

    const outerCageGeo = new THREE.IcosahedronGeometry(1.16, 1);
    const outerCageMat = new THREE.MeshStandardMaterial({
      color: pinkBrightColor,
      emissive: primaryColor,
      emissiveIntensity: 0.48,
      wireframe: true,
      roughness: 0.35,
      metalness: 0.7,
    });
    geometries.push(outerCageGeo);
    materials.push(outerCageMat);
    const outerCage = new THREE.Mesh(outerCageGeo, outerCageMat);
    coreGroup.add(outerCage);

    const innerFacetGeo = new THREE.OctahedronGeometry(0.66, 0);
    const innerFacetMat = new THREE.MeshStandardMaterial({
      color: '#ff2d78',
      emissive: '#99003f',
      emissiveIntensity: 0.55,
      roughness: 0.22,
      metalness: 0.82,
    });
    geometries.push(innerFacetGeo);
    materials.push(innerFacetMat);
    const innerFacet = new THREE.Mesh(innerFacetGeo, innerFacetMat);
    coreGroup.add(innerFacet);

    const coreAccentRingGeo = new THREE.TorusGeometry(0.86, 0.02, 12, 64);
    const coreAccentRingMat = new THREE.MeshStandardMaterial({
      color: cyanColor,
      emissive: cyanColor,
      emissiveIntensity: 0.55,
      roughness: 0.3,
      metalness: 0.85,
    });
    geometries.push(coreAccentRingGeo);
    materials.push(coreAccentRingMat);
    const coreAccentRing = new THREE.Mesh(coreAccentRingGeo, coreAccentRingMat);
    coreAccentRing.rotation.x = Math.PI / 2;
    coreGroup.add(coreAccentRing);

    // 2. Orbital Rings
    const ringGeo1 = new THREE.TorusGeometry(2.15, 0.022, 14, 96);
    const ringMat1 = new THREE.MeshStandardMaterial({
      color: primaryColor,
      emissive: primaryColor,
      emissiveIntensity: 0.65,
      roughness: 0.25,
      metalness: 0.75,
    });
    geometries.push(ringGeo1);
    materials.push(ringMat1);
    const ring1 = new THREE.Mesh(ringGeo1, ringMat1);
    ring1.rotation.x = Math.PI / 2.4;
    pivot.add(ring1);

    const ringGeo2 = new THREE.TorusGeometry(2.48, 0.015, 12, 96);
    const ringMat2 = new THREE.MeshStandardMaterial({
      color: cyanColor,
      emissive: cyanColor,
      emissiveIntensity: 0.5,
      roughness: 0.35,
      metalness: 0.6,
    });
    geometries.push(ringGeo2);
    materials.push(ringMat2);
    const ring2 = new THREE.Mesh(ringGeo2, ringMat2);
    ring2.rotation.x = -Math.PI / 3.1;
    ring2.rotation.y = Math.PI / 5;
    pivot.add(ring2);

    // 3. Subtle Contact Horizon Ring below the core for depth grounding
    const baseRingGeo = new THREE.TorusGeometry(1.7, 0.014, 8, 72);
    const baseRingMat = new THREE.MeshBasicMaterial({
      color: '#645478',
      transparent: true,
      opacity: 0.45,
    });
    geometries.push(baseRingGeo);
    materials.push(baseRingMat);
    const baseRing = new THREE.Mesh(baseRingGeo, baseRingMat);
    baseRing.rotation.x = Math.PI / 2;
    baseRing.position.y = -1.65;
    scene.add(baseRing);

    // 4. Composite Orbiting Pillar Nodes (sphere + halo collar + strut)
    const nodeGroups: THREE.Group[] = [];
    const hitTargets: THREE.Mesh[] = [];
    const nodeCoreMats: THREE.MeshStandardMaterial[] = [];
    const nodeHaloMats: THREE.MeshStandardMaterial[] = [];

    const nodeSphereGeo = new THREE.SphereGeometry(0.24, 24, 24);
    const nodeHaloGeo = new THREE.TorusGeometry(0.35, 0.018, 10, 40);
    const proxyGeo = new THREE.SphereGeometry(0.42, 12, 12);
    const proxyMat = new THREE.MeshBasicMaterial({ visible: false });
    geometries.push(nodeSphereGeo, nodeHaloGeo, proxyGeo);
    materials.push(proxyMat);

    for (let i = 0; i < 4; i++) {
      const grp = new THREE.Group();
      const [nx, ny, nz] = NODE_POSITIONS[i];
      grp.position.set(nx, ny, nz);

      const coreMat = new THREE.MeshStandardMaterial({
        color: i === activePillarRef.current ? cyanColor : pinkBrightColor,
        emissive: i === activePillarRef.current ? cyanColor : primaryColor,
        emissiveIntensity: i === activePillarRef.current ? 0.95 : 0.4,
        roughness: 0.2,
        metalness: 0.65,
      });
      materials.push(coreMat);
      nodeCoreMats.push(coreMat);
      const coreMesh = new THREE.Mesh(nodeSphereGeo, coreMat);
      grp.add(coreMesh);

      const haloMat = new THREE.MeshStandardMaterial({
        color: i === activePillarRef.current ? cyanColor : pinkBrightColor,
        emissive: i === activePillarRef.current ? cyanColor : primaryColor,
        emissiveIntensity: i === activePillarRef.current ? 0.75 : 0.25,
        roughness: 0.45,
        metalness: 0.85,
      });
      materials.push(haloMat);
      nodeHaloMats.push(haloMat);
      const haloMesh = new THREE.Mesh(nodeHaloGeo, haloMat);
      haloMesh.rotation.x = Math.PI / 2.2;
      grp.add(haloMesh);

      const hitProxy = new THREE.Mesh(proxyGeo, proxyMat);
      hitProxy.userData.pillarIndex = i;
      hitProxy.layers.set(1);
      grp.add(hitProxy);
      hitTargets.push(hitProxy);

      pivot.add(grp);
      nodeGroups.push(grp);

      // Thin energy connector line from origin to node
      const lineGeo = new THREE.BufferGeometry().setFromPoints([
        new THREE.Vector3(0, 0, 0),
        new THREE.Vector3(nx, ny, nz),
      ]);
      const lineMat = new THREE.LineBasicMaterial({
        color: '#ff6ba8',
        transparent: true,
        opacity: 0.28,
      });
      geometries.push(lineGeo);
      materials.push(lineMat);
      const connector = new THREE.Line(lineGeo, lineMat);
      pivot.add(connector);
    }

    // 5. InstancedMesh Starfield (120 crisp particles)
    const starCount = 120;
    const starGeo = new THREE.OctahedronGeometry(0.032, 0);
    const starMat = new THREE.MeshBasicMaterial({
      color: pinkBrightColor,
      transparent: true,
      opacity: 0.65,
    });
    geometries.push(starGeo);
    materials.push(starMat);
    const stars = new THREE.InstancedMesh(starGeo, starMat, starCount);
    for (let i = 0; i < starCount; i++) {
      const r = 4.2 + Math.random() * 5.2;
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(2 * Math.random() - 1);
      _pos.set(
        r * Math.sin(phi) * Math.cos(theta),
        r * Math.sin(phi) * Math.sin(theta) * 0.72,
        r * Math.cos(phi)
      );
      const s = 0.6 + Math.random() * 1.1;
      _scale.set(s, s, s);
      _matrix.compose(_pos, _quat, _scale);
      stars.setMatrixAt(i, _matrix);
    }
    stars.instanceMatrix.needsUpdate = true;
    stars.computeBoundingSphere();
    scene.add(stars);

    if (!isSoftwareGl) {
      renderer.compile(scene, camera);
    }

    // Interaction: Drag to orbit + raycast node click + throttled hover
    const raycaster = new THREE.Raycaster();
    raycaster.layers.set(1);

    let isDragging = false;
    let pointerMoved = false;
    let prevX = 0;
    let prevY = 0;
    let hoveredIndex = -1;
    let lastHoverTime = 0;

    const canvas = renderer.domElement;

    const updatePointer = (e: PointerEvent) => {
      const rect = canvas.getBoundingClientRect();
      _pointer.x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
      _pointer.y = -((e.clientY - rect.top) / rect.height) * 2 + 1;
    };

    const onPointerDown = (e: PointerEvent) => {
      isDragging = true;
      pointerMoved = false;
      prevX = e.clientX;
      prevY = e.clientY;
      canvas.setPointerCapture(e.pointerId);
    };

    const onPointerMove = (e: PointerEvent) => {
      if (isDragging) {
        const dx = e.clientX - prevX;
        const dy = e.clientY - prevY;
        if (Math.abs(dx) > 3 || Math.abs(dy) > 3) {
          pointerMoved = true;
        }
        pivot.rotation.y += dx * 0.008;
        pivot.rotation.x = THREE.MathUtils.clamp(
          pivot.rotation.x + dy * 0.006,
          -0.8,
          0.8
        );
        prevX = e.clientX;
        prevY = e.clientY;
        return;
      }

      const now = performance.now();
      if (now - lastHoverTime < 60) return;
      lastHoverTime = now;
      updatePointer(e);
      raycaster.setFromCamera(_pointer, camera);
      const hits = raycaster.intersectObjects(hitTargets, false);
      if (hits.length > 0) {
        hoveredIndex = hits[0].object.userData.pillarIndex as number;
        canvas.style.cursor = 'pointer';
      } else {
        hoveredIndex = -1;
        canvas.style.cursor = 'grab';
      }
    };

    const onPointerUp = (e: PointerEvent) => {
      isDragging = false;
      if (!pointerMoved) {
        updatePointer(e);
        raycaster.setFromCamera(_pointer, camera);
        const hits = raycaster.intersectObjects(hitTargets, false);
        if (hits.length > 0) {
          const idx = hits[0].object.userData.pillarIndex;
          if (typeof idx === 'number') {
            onSelectRef.current(idx);
          }
        }
      }
    };

    const onPointerLeave = () => {
      isDragging = false;
      hoveredIndex = -1;
      canvas.style.cursor = 'grab';
    };

    canvas.addEventListener('pointerdown', onPointerDown);
    canvas.addEventListener('pointermove', onPointerMove);
    canvas.addEventListener('pointerup', onPointerUp);
    canvas.addEventListener('pointerleave', onPointerLeave);

    const ro = new ResizeObserver(() => {
      const w = Math.max(container.clientWidth, 260);
      const h = Math.max(container.clientHeight, 260);
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    });
    ro.observe(container);

    // Render loop with software-WebGL afterDraw pacing
    let frameId = 0;
    let disposed = false;
    let lastTime = performance.now();
    let elapsed = 0;

    function afterDraw(cb: () => void) {
      const gl = renderer.getContext() as WebGL2RenderingContext;
      const sync = gl.fenceSync ? gl.fenceSync(gl.SYNC_GPU_COMMANDS_COMPLETE, 0) : null;
      gl.flush();
      const poll = () => {
        if (disposed) return;
        const state = sync && gl.getSyncParameter ? gl.getSyncParameter(sync, gl.SYNC_STATUS) : gl.SIGNALED;
        if (state === gl.UNSIGNALED) {
          frameId = window.setTimeout(poll, 5);
        } else {
          if (sync && gl.deleteSync) gl.deleteSync(sync);
          frameId = window.setTimeout(cb, 80);
        }
      };
      frameId = window.setTimeout(poll, 5);
    }

    function tick() {
      if (disposed) return;
      const now = performance.now();
      const delta = Math.min((now - lastTime) / 1000, 0.1);
      lastTime = now;
      elapsed += delta;

      if (autoRotateRef.current && !isDragging) {
        pivot.rotation.y += delta * 0.28;
      }

      outerCage.rotation.y -= delta * 0.18;
      innerFacet.rotation.x += delta * 0.36;
      innerFacet.rotation.y += delta * 0.26;
      coreAccentRing.rotation.z += delta * 0.3;
      stars.rotation.y += delta * 0.02;

      const selectedIdx = activePillarRef.current;
      for (let i = 0; i < nodeGroups.length; i++) {
        const grp = nodeGroups[i];
        const isSel = i === selectedIdx;
        const isHov = i === hoveredIndex;
        const targetScale = isSel ? 1.38 : isHov ? 1.2 : 1.0;
        const nextScale = THREE.MathUtils.damp(grp.scale.x, targetScale, 8, delta);
        grp.scale.setScalar(nextScale);

        const baseY = NODE_POSITIONS[i][1];
        grp.position.y = baseY + Math.sin(elapsed * 1.4 + i * 1.55) * 0.09;
        grp.children[1].rotation.z += delta * (isSel ? 1.4 : 0.65);

        const targetColor = isSel ? cyanColor : pinkBrightColor;
        const targetEmissive = isSel ? cyanColor : primaryColor;
        nodeCoreMats[i].color.lerp(targetColor, Math.min(1, delta * 8));
        nodeCoreMats[i].emissive.lerp(targetEmissive, Math.min(1, delta * 8));
        nodeCoreMats[i].emissiveIntensity = THREE.MathUtils.damp(
          nodeCoreMats[i].emissiveIntensity,
          isSel ? 0.95 : isHov ? 0.72 : 0.38,
          8,
          delta
        );
        nodeHaloMats[i].color.lerp(targetColor, Math.min(1, delta * 8));
        nodeHaloMats[i].emissive.lerp(targetEmissive, Math.min(1, delta * 8));
      }

      renderer.render(scene, camera);
      if (isSoftwareGl) {
        afterDraw(tick);
      } else {
        frameId = requestAnimationFrame(tick);
      }
    }

    frameId = requestAnimationFrame(tick);

    return () => {
      disposed = true;
      cancelAnimationFrame(frameId);
      window.clearTimeout(frameId);
      ro.disconnect();
      canvas.removeEventListener('pointerdown', onPointerDown);
      canvas.removeEventListener('pointermove', onPointerMove);
      canvas.removeEventListener('pointerup', onPointerUp);
      canvas.removeEventListener('pointerleave', onPointerLeave);
      geometries.forEach((g) => g.dispose());
      materials.forEach((m) => m.dispose());
      envTex.dispose();
      renderer.dispose();
      if (canvas.parentElement === container) {
        container.removeChild(canvas);
      }
    };
  }, []);

  const handleToggleRotate = () => {
    const next = !autoRotate;
    setAutoRotate(next);
    autoRotateRef.current = next;
  };

  const active = pillars[activePillar] ?? pillars[0];

  return (
    <div className="neon-panel stage-aura p-5 sm:p-6 flex flex-col gap-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <div className="inline-flex items-center gap-1.5 text-xs font-bold glow-text-cyan mb-1">
            <Box className="w-4 h-4" aria-hidden="true" />
            <span>{UI_COPY.stage3d.kicker[lang]}</span>
          </div>
          <h2 className="text-lg font-bold text-[#f2eaf6]">
            {UI_COPY.stage3d.heading[lang]}
          </h2>
        </div>

        <button
          type="button"
          onClick={handleToggleRotate}
          className="btn-neon btn-neon-cyan text-xs !min-h-[38px] !px-3"
        >
          {autoRotate ? (
            <Pause className="w-3.5 h-3.5" aria-hidden="true" />
          ) : (
            <Play className="w-3.5 h-3.5" aria-hidden="true" />
          )}
          <span>
            {autoRotate
              ? UI_COPY.stage3d.pauseAuto[lang]
              : UI_COPY.stage3d.startAuto[lang]}
          </span>
        </button>
      </div>

      {/* Isolated WebGL canvas mount with solid translucent overlays (zero backdrop-blur) */}
      <div
        className="relative w-full h-[300px] sm:h-[340px] rounded-lg overflow-hidden bg-[#0d0c15]"
        style={{ border: 'var(--neon-border)' }}
        role="region"
        aria-label={UI_COPY.stage3d.heading[lang]}
      >
        <div
          ref={mountRef}
          className="w-full h-full cursor-grab active:cursor-grabbing touch-none"
        />

        {webglError && (
          <div className="absolute inset-0 flex flex-col items-center justify-center p-6 text-center bg-[#0d0c15]">
            <Box className="w-10 h-10 text-[#ff6ba8] mb-3" />
            <p className="text-sm text-[#b8adc8] max-w-xs">
              {lang === 'ar'
                ? 'استخدم الأزرار أدناه لاستكشاف محاور المرحلة الانتقالية الأربعة.'
                : 'Use the pillar buttons below to explore all four transition pillars.'}
            </p>
          </div>
        )}

        <div className="pointer-events-none absolute bottom-2.5 inset-x-2.5 flex flex-wrap items-center justify-between gap-2 text-[11px] text-[#b8adc8]">
          <span className="px-2.5 py-1 rounded bg-[#06060b]/90 border border-[#322742]">
            {UI_COPY.stage3d.dragHint[lang]}
          </span>
          <span className="px-2.5 py-1 rounded bg-[#06060b]/90 border border-[#322742]">
            {autoRotate
              ? UI_COPY.stage3d.autoMode[lang]
              : UI_COPY.stage3d.manualMode[lang]}
          </span>
        </div>
      </div>

      {/* Pillar Selection Buttons */}
      <div
        className="grid grid-cols-1 sm:grid-cols-2 gap-2.5"
        role="group"
        aria-label={UI_COPY.stage3d.heading[lang]}
      >
        {pillars.map((pillar, idx) => {
          const isActive = idx === activePillar;
          return (
            <button
              key={pillar.id}
              type="button"
              onClick={() => onSelectPillar(idx)}
              className={`flex items-center justify-between gap-2 min-h-[44px] px-3.5 py-2.5 rounded-md border text-sm font-semibold transition-all cursor-pointer ${
                isActive
                  ? 'bg-[#1d182d] border-[#ff2d78] text-[#ff6ba8] shadow-[0_0_16px_rgba(255,45,120,0.35)]'
                  : 'bg-[#0d0c15] border-[#322742] text-[#f2eaf6] hover:border-[#ff6ba8] hover:bg-[#1d182d]'
              }`}
            >
              <span className="truncate">{pillar.shortTitle[lang]}</span>
              <span className="font-mono-tabular text-[11px] opacity-80 shrink-0">
                {pillar.code}
              </span>
            </button>
          );
        })}
      </div>

      {/* Active Pillar Live Readout */}
      <div
        className="p-4 rounded-lg bg-[#0d0c15] flex flex-col gap-1.5"
        style={{ border: 'var(--cyan-border)' }}
        aria-live="polite"
      >
        <div className="text-xs font-bold text-[#00ffcc]">
          {active.tag[lang]}
        </div>
        <h3 className="text-base font-bold text-[#f2eaf6]">
          {active.title[lang]}
        </h3>
        <p className="text-sm text-[#b8adc8] leading-relaxed">
          {active.desc[lang]}
        </p>
      </div>
    </div>
  );
}
