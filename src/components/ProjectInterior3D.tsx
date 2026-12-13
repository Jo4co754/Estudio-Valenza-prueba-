import { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';
import type { ProjectItem } from '../utils/validation';
import { buildProjectInteriorScene, type CameraPreset } from '../three/interiorBuilder';

interface ProjectInterior3DProps {
  project: ProjectItem;
}

const _targetPos = new THREE.Vector3();
const _targetLook = new THREE.Vector3();

function detectSoftwareGl(): boolean {
  try {
    const probe = document.createElement('canvas');
    const gl = probe.getContext('webgl2') || probe.getContext('webgl');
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

export default function ProjectInterior3D({ project }: ProjectInterior3DProps) {
  const mountRef = useRef<HTMLDivElement | null>(null);
  const [presets, setPresets] = useState<CameraPreset[]>([]);
  const [activePresetId, setActivePresetId] = useState<string>('overview');
  const [webglError, setWebglError] = useState<string | null>(null);
  const [controlsCollapsed, setControlsCollapsed] = useState(false);
  const selectPresetRef = useRef<(presetId: string) => void>(() => {});

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    const isSoftwareGl = detectSoftwareGl();
    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: !isSoftwareGl,
        powerPreference: 'high-performance',
      });
    } catch {
      setWebglError('Tu navegador no admite aceleración WebGL en este momento.');
      return;
    }

    const width = Math.max(container.clientWidth, 320);
    const height = Math.max(container.clientHeight, 320);

    renderer.setSize(width, height);
    renderer.setPixelRatio(isSoftwareGl ? 1 : Math.min(window.devicePixelRatio, 2));
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.08;
    renderer.shadowMap.enabled = !isSoftwareGl;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    renderer.domElement.style.display = 'block';
    renderer.domElement.style.width = '100%';
    renderer.domElement.style.height = '100%';
    renderer.domElement.setAttribute('aria-label', `Vista interior 3D interactiva de ${project.title}`);

    container.innerHTML = '';
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    scene.background = new THREE.Color(0xe8edf3);
    scene.fog = new THREE.Fog(0xe8edf3, 12, 28);

    const pmremGenerator = new THREE.PMREMGenerator(renderer);
    const roomEnv = new RoomEnvironment();
    const envTarget = pmremGenerator.fromScene(roomEnv, 0.04);
    scene.environment = envTarget.texture;
    roomEnv.dispose();
    pmremGenerator.dispose();

    const hemiLight = new THREE.HemisphereLight(0xdbeafe, 0x475569, 0.45);
    scene.add(hemiLight);

    const keyLight = new THREE.DirectionalLight(0xfff1de, 1.1);
    keyLight.position.set(6, 9, 5);
    keyLight.castShadow = !isSoftwareGl;
    keyLight.shadow.mapSize.set(1024, 1024);
    keyLight.shadow.camera.left = -7;
    keyLight.shadow.camera.right = 7;
    keyLight.shadow.camera.top = 7;
    keyLight.shadow.camera.bottom = -7;
    keyLight.shadow.camera.near = 1;
    keyLight.shadow.camera.far = 24;
    keyLight.shadow.bias = -0.0005;
    keyLight.shadow.normalBias = 0.02;
    scene.add(keyLight);

    const rimLight = new THREE.DirectionalLight(0xbfdbfe, 0.35);
    rimLight.position.set(-5, 4, -6);
    scene.add(rimLight);

    const maxAnisotropy = renderer.capabilities.getMaxAnisotropy();
    const built = buildProjectInteriorScene(project.id, maxAnisotropy, isSoftwareGl);
    scene.add(built.group);
    setPresets(built.presets);
    setActivePresetId(built.presets[0]?.id ?? 'overview');

    const camera = new THREE.PerspectiveCamera(44, width / height, 0.1, 60);
    const initialPreset = built.presets[0];
    camera.position.set(...initialPreset.position);

    const controls = new OrbitControls(camera, renderer.domElement);
    controls.target.set(...initialPreset.target);
    controls.enableDamping = !isSoftwareGl;
    controls.dampingFactor = 0.08;
    controls.minDistance = 2.2;
    controls.maxDistance = 12;
    controls.maxPolarAngle = Math.PI / 2 - 0.04;
    controls.update();

    if (!isSoftwareGl) {
      renderer.compile(scene, camera);
    }

    let frameId = 0;
    let renderBusy = false;
    let renderDirty = false;
    let isDisposed = false;
    let transitionActive = false;
    let lastTimestamp = performance.now();

    function afterDraw(cb: () => void) {
      const gl = renderer.getContext() as WebGL2RenderingContext;
      if (typeof gl.fenceSync !== 'function') {
        frameId = window.setTimeout(cb, 80);
        return;
      }
      const sync = gl.fenceSync(gl.SYNC_GPU_COMMANDS_COMPLETE, 0);
      gl.flush();
      const poll = () => {
        if (isDisposed) {
          if (sync) gl.deleteSync(sync);
          return;
        }
        const state = sync && gl.getSyncParameter(sync, gl.SYNC_STATUS);
        if (state === gl.UNSIGNALED) {
          frameId = window.setTimeout(poll, 5);
        } else {
          if (sync) gl.deleteSync(sync);
          frameId = window.setTimeout(cb, 80);
        }
      };
      frameId = window.setTimeout(poll, 5);
    }

    function requestRender() {
      if (isDisposed) return;
      if (renderBusy) {
        renderDirty = true;
        return;
      }
      renderBusy = true;
      frameId = requestAnimationFrame((now) => {
        if (isDisposed) return;
        renderDirty = false;
        const delta = Math.min((now - lastTimestamp) / 1000, 0.1);
        lastTimestamp = now;

        if (transitionActive) {
          const factor = isSoftwareGl ? 1 : 1 - Math.exp(-6.5 * delta);
          camera.position.lerp(_targetPos, factor);
          controls.target.lerp(_targetLook, factor);
          if (
            camera.position.distanceTo(_targetPos) < 0.02 &&
            controls.target.distanceTo(_targetLook) < 0.02
          ) {
            camera.position.copy(_targetPos);
            controls.target.copy(_targetLook);
            transitionActive = false;
          } else {
            renderDirty = true;
          }
        }

        controls.update();
        renderer.render(scene, camera);

        const done = () => {
          renderBusy = false;
          if (renderDirty && !isDisposed) {
            requestRender();
          }
        };
        if (isSoftwareGl) {
          afterDraw(done);
        } else {
          done();
        }
      });
    }

    selectPresetRef.current = (presetId: string) => {
      const preset = built.presets.find((item) => item.id === presetId);
      if (!preset) return;
      setActivePresetId(presetId);
      _targetPos.set(...preset.position);
      _targetLook.set(...preset.target);
      transitionActive = true;
      lastTimestamp = performance.now();
      requestRender();
    };

    const handleControlStart = () => {
      transitionActive = false;
    };
    const handleControlChange = () => {
      requestRender();
    };
    controls.addEventListener('start', handleControlStart);
    controls.addEventListener('change', handleControlChange);

    const handleContextLost = (event: Event) => {
      event.preventDefault();
      setWebglError('Se interrumpió la vista 3D. Puedes cerrar y volver a abrir el visor.');
    };
    const handleContextRestored = () => {
      setWebglError(null);
      requestRender();
    };
    renderer.domElement.addEventListener('webglcontextlost', handleContextLost);
    renderer.domElement.addEventListener('webglcontextrestored', handleContextRestored);

    const resizeObserver = new ResizeObserver((entries) => {
      const entry = entries[0];
      if (!entry || isDisposed) return;
      const w = Math.max(entry.contentRect.width, 280);
      const h = Math.max(entry.contentRect.height, 280);
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
      requestRender();
    });
    resizeObserver.observe(container);

    requestRender();

    return () => {
      isDisposed = true;
      cancelAnimationFrame(frameId);
      clearTimeout(frameId);
      resizeObserver.disconnect();
      controls.removeEventListener('start', handleControlStart);
      controls.removeEventListener('change', handleControlChange);
      controls.dispose();
      renderer.domElement.removeEventListener('webglcontextlost', handleContextLost);
      renderer.domElement.removeEventListener('webglcontextrestored', handleContextRestored);
      built.dispose();
      envTarget.dispose();
      renderer.dispose();
    };
  }, [project.id, project.title]);

  if (webglError) {
    return (
      <div className="flex h-full min-h-[360px] flex-col items-center justify-center gap-3 bg-slate-100 p-6 text-center">
        <img
          src={project.image}
          alt={project.imageAlt}
          className="h-44 w-auto rounded-md border border-slate-200 object-cover"
        />
        <p className="text-sm font-medium text-slate-700">{webglError}</p>
      </div>
    );
  }

  return (
    <div className="relative h-full min-h-[360px] w-full bg-[#e8edf3]" data-testid="interior-3d-viewport">
      <div ref={mountRef} className="h-full w-full" />

      <div className="pointer-events-none absolute top-3 left-3 z-10 rounded-md border border-slate-200 bg-white/95 px-3 py-1.5 text-xs font-medium text-slate-700 shadow-sm">
        Interior 3D · Arrastra para rotar, rueda para acercar
      </div>

      <div className="pointer-events-auto absolute bottom-3 left-1/2 z-10 w-max max-w-[calc(100%-24px)] -translate-x-1/2">
        <div className="flex flex-col items-center gap-1.5">
          <button
            type="button"
            onClick={() => setControlsCollapsed((prev) => !prev)}
            className="rounded-md border border-slate-300 bg-white/95 px-3 py-1 text-[11px] font-medium text-slate-700 shadow-sm hover:bg-slate-50"
          >
            {controlsCollapsed ? 'Mostrar vistas' : 'Ocultar vistas'}
          </button>

          {!controlsCollapsed && presets.length > 0 && (
            <div
              role="group"
              aria-label="Vistas de cámara 3D"
              className="flex flex-nowrap items-center justify-center gap-1 overflow-x-auto rounded-lg border border-slate-200 bg-white/95 p-1 shadow-sm"
            >
              {presets.map((preset) => {
                const isActive = preset.id === activePresetId;
                return (
                  <button
                    key={preset.id}
                    type="button"
                    onClick={() => selectPresetRef.current(preset.id)}
                    className={`min-h-9 rounded-md px-3 py-1.5 text-xs font-medium whitespace-nowrap shrink-0 transition-colors ${
                      isActive
                        ? 'bg-blue-800 text-white'
                        : 'text-slate-700 hover:bg-slate-100'
                    }`}
                  >
                    {preset.label}
                  </button>
                );
              })}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
