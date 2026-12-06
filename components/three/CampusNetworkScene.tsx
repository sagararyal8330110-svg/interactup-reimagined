'use client';

/**
 * @file components/three/CampusNetworkScene.tsx
 * @description Interactive Three.js WebGL 3D visualization of InteractUp's Pan-India campus
 * chapters and international youth summit bridges. Supports mouse-drag rotation, hover/click
 * 3D raycasting, smooth camera focus transitions when selecting a hub, and full WebGL resource cleanup.
 */

import React, { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import {
  ArrowUpRight,
  Building2,
  Globe2,
  MapPin,
  Pause,
  Play,
  RotateCcw,
  Sparkles,
  Users,
} from 'lucide-react';
import { CAMPUS_NETWORK_HUBS, NetworkHubNode } from '@/data/interactupData';

// ============================================================================
// CONSTANTS & COORDINATE HELPERS
// ============================================================================

const GLOBE_RADIUS = 2.15;

/**
 * Converts geographic latitude & longitude (in degrees) into 3D Cartesian coordinates
 * on a sphere of the specified radius.
 */
function latLngToVector3(lat: number, lng: number, radius: number): THREE.Vector3 {
  const phi = (90 - lat) * (Math.PI / 180);
  const theta = (lng + 180) * (Math.PI / 180);

  const x = -(radius * Math.sin(phi) * Math.cos(theta));
  const z = radius * Math.sin(phi) * Math.sin(theta);
  const y = radius * Math.cos(phi);

  return new THREE.Vector3(x, y, z);
}

/**
 * Computes target Y and X rotation angles for the globe group so that a given
 * lat/lng node faces directly toward the camera.
 */
function getTargetRotationForHub(hub: NetworkHubNode): { rotX: number; rotY: number } {
  const phi = (90 - hub.lat) * (Math.PI / 180);
  const theta = (hub.lng + 180) * (Math.PI / 180);

  // Align the node's longitude to +Z (camera direction) and tilt latitude gently
  const rotY = -theta + Math.PI / 2;
  const rotX = (Math.PI / 2 - phi) * 0.65;
  return { rotX, rotY };
}

// ============================================================================
// COMPONENT IMPLEMENTATION
// ============================================================================

interface CampusNetworkSceneProps {
  /** Optional callback to pre-fill or scroll to the Summits & Initiatives Hub */
  onExploreHub?: (hub: NetworkHubNode) => void;
}

export default function CampusNetworkScene({ onExploreHub }: CampusNetworkSceneProps) {
  const mountRef = useRef<HTMLDivElement | null>(null);

  const [selectedHub, setSelectedHub] = useState<NetworkHubNode>(CAMPUS_NETWORK_HUBS[0]);
  const [hoveredHubCity, setHoveredHubCity] = useState<string | null>(null);
  const [isAutoRotating, setIsAutoRotating] = useState<boolean>(true);
  const [webglError, setWebglError] = useState<boolean>(false);

  // Refs shared between React UI controls and the Three.js animation loop
  const selectedHubRef = useRef<NetworkHubNode>(CAMPUS_NETWORK_HUBS[0]);
  const autoRotateRef = useRef<boolean>(true);
  const targetRotationRef = useRef<{ rotX: number; rotY: number } | null>(
    getTargetRotationForHub(CAMPUS_NETWORK_HUBS[0])
  );

  // Keep refs synchronized with React state
  useEffect(() => {
    selectedHubRef.current = selectedHub;
    targetRotationRef.current = getTargetRotationForHub(selectedHub);
  }, [selectedHub]);

  useEffect(() => {
    autoRotateRef.current = isAutoRotating;
  }, [isAutoRotating]);

  // ==========================================================================
  // THREE.JS SCENE LIFECYCLE
  // ==========================================================================
  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    let renderer: THREE.WebGLRenderer | null = null;
    let animationFrameId = 0;

    // Track disposable resources for clean unmount
    const geometries: THREE.BufferGeometry[] = [];
    const materials: THREE.Material[] = [];

    try {
      const width = container.clientWidth || 640;
      const height = container.clientHeight || 480;

      // 1. Scene & Camera
      const scene = new THREE.Scene();
      const camera = new THREE.PerspectiveCamera(42, width / height, 0.1, 100);
      camera.position.set(0, 0.35, 6.2);
      camera.lookAt(0, 0, 0);

      // 2. Renderer
      renderer = new THREE.WebGLRenderer({
        antialias: true,
        alpha: true,
        powerPreference: 'high-performance',
      });
      renderer.setSize(width, height);
      renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
      container.innerHTML = '';
      container.appendChild(renderer.domElement);

      // 3. Ambient & Rim Lighting
      const ambientLight = new THREE.AmbientLight(0xffffff, 1.1);
      scene.add(ambientLight);

      const amberPointLight = new THREE.PointLight(0xf59e0b, 2.2, 20);
      amberPointLight.position.set(5, 4, 5);
      scene.add(amberPointLight);

      const emeraldPointLight = new THREE.PointLight(0x10b981, 1.6, 20);
      emeraldPointLight.position.set(-5, -3, 4);
      scene.add(emeraldPointLight);

      // 4. Main Globe Group (rotates via drag or hub focus)
      const globeGroup = new THREE.Group();
      const initialRot = getTargetRotationForHub(CAMPUS_NETWORK_HUBS[0]);
      globeGroup.rotation.set(initialRot.rotX, initialRot.rotY, 0);
      scene.add(globeGroup);

      // Inner dark obsidian core sphere
      const coreGeo = new THREE.SphereGeometry(GLOBE_RADIUS * 0.985, 48, 48);
      const coreMat = new THREE.MeshStandardMaterial({
        color: 0x0c0c10,
        roughness: 0.85,
        metalness: 0.2,
      });
      geometries.push(coreGeo);
      materials.push(coreMat);
      globeGroup.add(new THREE.Mesh(coreGeo, coreMat));

      // Geodesic wireframe lattice
      const wireGeo = new THREE.IcosahedronGeometry(GLOBE_RADIUS, 3);
      const wireMat = new THREE.MeshBasicMaterial({
        color: 0x27272a,
        wireframe: true,
        transparent: true,
        opacity: 0.55,
      });
      geometries.push(wireGeo);
      materials.push(wireMat);
      globeGroup.add(new THREE.Mesh(wireGeo, wireMat));

      // Outer subtle atmospheric halo ring
      const haloGeo = new THREE.RingGeometry(GLOBE_RADIUS * 1.12, GLOBE_RADIUS * 1.135, 64);
      const haloMat = new THREE.MeshBasicMaterial({
        color: 0xf59e0b,
        side: THREE.DoubleSide,
        transparent: true,
        opacity: 0.16,
      });
      geometries.push(haloGeo);
      materials.push(haloMat);
      const haloMesh = new THREE.Mesh(haloGeo, haloMat);
      haloMesh.rotation.x = Math.PI / 2.4;
      scene.add(haloMesh);

      // Ambient starfield particles around the globe
      const starCount = 180;
      const starPositions = new Float32Array(starCount * 3);
      for (let i = 0; i < starCount; i++) {
        const r = 4.2 + Math.random() * 3.5;
        const theta = Math.random() * Math.PI * 2;
        const phi = Math.acos(2 * Math.random() - 1);
        starPositions[i * 3] = r * Math.sin(phi) * Math.cos(theta);
        starPositions[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta);
        starPositions[i * 3 + 2] = r * Math.cos(phi);
      }
      const starsGeo = new THREE.BufferGeometry();
      starsGeo.setAttribute('position', new THREE.BufferAttribute(starPositions, 3));
      const starsMat = new THREE.PointsMaterial({
        color: 0xa1a1aa,
        size: 0.03,
        transparent: true,
        opacity: 0.5,
      });
      geometries.push(starsGeo);
      materials.push(starsMat);
      scene.add(new THREE.Points(starsGeo, starsMat));

      // 5. Place Interactive Hub Beacons & Pulse Rings
      const nodeMeshes: THREE.Mesh[] = [];
      const pulseRings: { mesh: THREE.Mesh; offset: number; hubId: string }[] = [];
      const hubPositions = new Map<string, THREE.Vector3>();

      const beaconGeo = new THREE.SphereGeometry(0.068, 20, 20);
      const ringGeo = new THREE.RingGeometry(0.085, 0.135, 32);
      geometries.push(beaconGeo, ringGeo);

      CAMPUS_NETWORK_HUBS.forEach((hub, index) => {
        const pos = latLngToVector3(hub.lat, hub.lng, GLOBE_RADIUS + 0.02);
        hubPositions.set(hub.id, pos);

        const baseColor = hub.isInternational ? 0x10b981 : 0xf59e0b;

        const beaconMat = new THREE.MeshBasicMaterial({ color: baseColor });
        materials.push(beaconMat);

        const beaconMesh = new THREE.Mesh(beaconGeo, beaconMat);
        beaconMesh.position.copy(pos);
        beaconMesh.userData = { hub };
        globeGroup.add(beaconMesh);
        nodeMeshes.push(beaconMesh);

        // Pulsing surface ring oriented outward from globe center
        const ringMat = new THREE.MeshBasicMaterial({
          color: baseColor,
          side: THREE.DoubleSide,
          transparent: true,
          opacity: 0.75,
        });
        materials.push(ringMat);

        const ringMesh = new THREE.Mesh(ringGeo, ringMat);
        ringMesh.position.copy(pos.clone().multiplyScalar(1.005));
        ringMesh.lookAt(pos.clone().multiplyScalar(2));
        globeGroup.add(ringMesh);
        pulseRings.push({ mesh: ringMesh, offset: index * 0.8, hubId: hub.id });
      });

      // 6. Build Luminous Bezier Arcs & Traveling Light Pulses
      const arcRoutes: [string, string, boolean][] = [
        ['delhi-hq', 'bengaluru-hub', false],
        ['delhi-hq', 'mumbai-hub', false],
        ['delhi-hq', 'pune-hub', false],
        ['delhi-hq', 'hyderabad-hub', false],
        ['delhi-hq', 'jaipur-fellowship', false],
        ['bengaluru-hub', 'mumbai-hub', false],
        ['mumbai-hub', 'pune-hub', false],
        ['bengaluru-hub', 'hyderabad-hub', false],
        ['delhi-hq', 'cairo-bridge', true],
        ['delhi-hq', 'riyadh-bridge', true],
        ['cairo-bridge', 'riyadh-bridge', true],
      ];

      const animatedPulses: {
        mesh: THREE.Mesh;
        curve: THREE.QuadraticBezierCurve3;
        speed: number;
        progress: number;
      }[] = [];

      const pulseDotGeo = new THREE.SphereGeometry(0.028, 10, 10);
      geometries.push(pulseDotGeo);

      arcRoutes.forEach(([fromId, toId, isIntl], idx) => {
        const start = hubPositions.get(fromId);
        const end = hubPositions.get(toId);
        if (!start || !end) return;

        const distance = start.distanceTo(end);
        const midPoint = start
          .clone()
          .add(end)
          .multiplyScalar(0.5)
          .normalize()
          .multiplyScalar(GLOBE_RADIUS + distance * 0.34);

        const curve = new THREE.QuadraticBezierCurve3(start, midPoint, end);
        const points = curve.getPoints(44);
        const lineGeo = new THREE.BufferGeometry().setFromPoints(points);
        const lineMat = new THREE.LineBasicMaterial({
          color: isIntl ? 0x10b981 : 0xf59e0b,
          transparent: true,
          opacity: isIntl ? 0.45 : 0.35,
        });
        geometries.push(lineGeo);
        materials.push(lineMat);

        const line = new THREE.Line(lineGeo, lineMat);
        globeGroup.add(line);

        // Animated data pulse traveling along the arc
        const dotMat = new THREE.MeshBasicMaterial({
          color: isIntl ? 0x6ee7b7 : 0xfde68a,
        });
        materials.push(dotMat);
        const dotMesh = new THREE.Mesh(pulseDotGeo, dotMat);
        globeGroup.add(dotMesh);

        animatedPulses.push({
          mesh: dotMesh,
          curve,
          speed: 0.22 + (idx % 3) * 0.06,
          progress: (idx * 0.19) % 1,
        });
      });

      // 7. Pointer Drag & Raycast Interaction Handlers
      const raycaster = new THREE.Raycaster();
      const pointer = new THREE.Vector2(-99, -99);

      let isDragging = false;
      let dragMoved = false;
      let prevPointerX = 0;
      let prevPointerY = 0;

      const updatePointerNDC = (clientX: number, clientY: number) => {
        const rect = renderer!.domElement.getBoundingClientRect();
        pointer.x = ((clientX - rect.left) / rect.width) * 2 - 1;
        pointer.y = -((clientY - rect.top) / rect.height) * 2 + 1;
      };

      const handlePointerDown = (e: PointerEvent) => {
        isDragging = true;
        dragMoved = false;
        prevPointerX = e.clientX;
        prevPointerY = e.clientY;
        // Cancel automatic focus lerp so user has full manual control
        targetRotationRef.current = null;
      };

      const handlePointerMove = (e: PointerEvent) => {
        updatePointerNDC(e.clientX, e.clientY);

        if (isDragging) {
          const deltaX = e.clientX - prevPointerX;
          const deltaY = e.clientY - prevPointerY;
          if (Math.abs(deltaX) > 2 || Math.abs(deltaY) > 2) {
            dragMoved = true;
          }
          globeGroup.rotation.y += deltaX * 0.0065;
          globeGroup.rotation.x = Math.max(
            -1.1,
            Math.min(1.1, globeGroup.rotation.x + deltaY * 0.0065)
          );
          prevPointerX = e.clientX;
          prevPointerY = e.clientY;
        }
      };

      const handlePointerUp = (e: PointerEvent) => {
        if (!isDragging) return;
        isDragging = false;

        // If user clicked without dragging, check raycaster hit on hub beacons
        if (!dragMoved) {
          updatePointerNDC(e.clientX, e.clientY);
          raycaster.setFromCamera(pointer, camera);
          const hits = raycaster.intersectObjects(nodeMeshes, false);
          if (hits.length > 0) {
            const clickedHub = hits[0].object.userData.hub as NetworkHubNode;
            if (clickedHub) {
              setSelectedHub(clickedHub);
            }
          }
        }
      };

      const handlePointerLeave = () => {
        isDragging = false;
        pointer.set(-99, -99);
        setHoveredHubCity(null);
      };

      const domElem = renderer.domElement;
      domElem.addEventListener('pointerdown', handlePointerDown);
      domElem.addEventListener('pointermove', handlePointerMove);
      domElem.addEventListener('pointerup', handlePointerUp);
      domElem.addEventListener('pointerleave', handlePointerLeave);

      // 8. Responsive ResizeObserver
      const resizeObserver = new ResizeObserver((entries) => {
        for (const entry of entries) {
          const { width: newW, height: newH } = entry.contentRect;
          if (newW > 0 && newH > 0 && renderer) {
            camera.aspect = newW / newH;
            camera.updateProjectionMatrix();
            renderer.setSize(newW, newH);
          }
        }
      });
      resizeObserver.observe(container);

      // 9. Animation Loop
      const clock = new THREE.Clock();

      const animate = () => {
        animationFrameId = requestAnimationFrame(animate);
        const elapsed = clock.getElapsedTime();
        const delta = Math.min(clock.getDelta(), 0.05);

        // Smooth camera rotation toward selected hub OR gentle ambient spin
        if (!isDragging) {
          if (targetRotationRef.current) {
            const { rotX, rotY } = targetRotationRef.current;
            globeGroup.rotation.x += (rotX - globeGroup.rotation.x) * 0.06;
            globeGroup.rotation.y += (rotY - globeGroup.rotation.y) * 0.06;

            if (
              Math.abs(rotX - globeGroup.rotation.x) < 0.005 &&
              Math.abs(rotY - globeGroup.rotation.y) < 0.005
            ) {
              targetRotationRef.current = null;
            }
          } else if (autoRotateRef.current) {
            globeGroup.rotation.y += 0.0022;
          }
        }

        // Update pulse rings and active beacon highlight
        nodeMeshes.forEach((mesh) => {
          const hub = mesh.userData.hub as NetworkHubNode;
          const isSelected = hub.id === selectedHubRef.current.id;
          const targetScale = isSelected ? 1.55 : 1.0;
          mesh.scale.lerp(new THREE.Vector3(targetScale, targetScale, targetScale), 0.14);
        });

        pulseRings.forEach(({ mesh, offset, hubId }) => {
          const isSelected = hubId === selectedHubRef.current.id;
          const wave = ((elapsed * (isSelected ? 1.4 : 0.85) + offset) % 1);
          const scale = 1 + wave * (isSelected ? 1.6 : 1.0);
          mesh.scale.set(scale, scale, 1);
          const mat = mesh.material as THREE.MeshBasicMaterial;
          mat.opacity = (1 - wave) * (isSelected ? 0.9 : 0.45);
        });

        // Update traveling light pulses along arcs
        animatedPulses.forEach((pulse) => {
          pulse.progress = (pulse.progress + delta * pulse.speed) % 1;
          const pt = pulse.curve.getPoint(pulse.progress);
          pulse.mesh.position.copy(pt);
        });

        // Hover raycasting cursor & tooltip state
        if (!isDragging && pointer.x > -2) {
          raycaster.setFromCamera(pointer, camera);
          const intersects = raycaster.intersectObjects(nodeMeshes, false);
          if (intersects.length > 0) {
            const hovered = intersects[0].object.userData.hub as NetworkHubNode;
            domElem.style.cursor = 'pointer';
            setHoveredHubCity((prev) => (prev === hovered.city ? prev : hovered.city));
          } else {
            domElem.style.cursor = 'grab';
            setHoveredHubCity((prev) => (prev === null ? prev : null));
          }
        } else if (isDragging) {
          domElem.style.cursor = 'grabbing';
        }

        renderer!.render(scene, camera);
      };

      animate();

      // Cleanup on unmount
      return () => {
        cancelAnimationFrame(animationFrameId);
        resizeObserver.disconnect();
        domElem.removeEventListener('pointerdown', handlePointerDown);
        domElem.removeEventListener('pointermove', handlePointerMove);
        domElem.removeEventListener('pointerup', handlePointerUp);
        domElem.removeEventListener('pointerleave', handlePointerLeave);
        geometries.forEach((g) => g.dispose());
        materials.forEach((m) => m.dispose());
        if (renderer) {
          renderer.dispose();
        }
      };
    } catch (err) {
      console.error('Three.js WebGL initialization failed:', err);
      setWebglError(true);
    }
  }, []);

  const handleResetView = () => {
    setIsAutoRotating(true);
    targetRotationRef.current = getTargetRotationForHub(selectedHub);
  };

  return (
    <section
      id="campus-network"
      className="relative border-b border-white/10 bg-[#0B0B0F] py-20 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="mb-12 flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-emerald-400/25 bg-emerald-400/10 px-3.5 py-1 text-xs font-semibold tracking-wider text-emerald-300 uppercase">
              <Globe2 className="h-3.5 w-3.5" />
              <span>Interactive 3D Campus & Global Bridge</span>
            </div>
            <h2 className="text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
              45+ Campuses. One Living Youth Network.
            </h2>
            <p className="mt-3 text-base leading-relaxed text-zinc-400">
              Drag to orbit the network or click any glowing beacon to inspect InteractUp’s regional
              chapters across India and cross-border youth summit delegations in Egypt and Saudi Arabia.
            </p>
          </div>

          {/* Legend Pills */}
          <div className="flex flex-wrap items-center gap-3 text-xs font-medium text-zinc-300">
            <span className="inline-flex items-center gap-2 rounded-lg border border-white/10 bg-zinc-900/90 px-3 py-2">
              <span className="h-2.5 w-2.5 rounded-full bg-amber-400 shadow-[0_0_10px_#f59e0b]" />
              Indian Campus Hubs (6 Core Regions)
            </span>
            <span className="inline-flex items-center gap-2 rounded-lg border border-white/10 bg-zinc-900/90 px-3 py-2">
              <span className="h-2.5 w-2.5 rounded-full bg-emerald-400 shadow-[0_0_10px_#10b981]" />
              International Summit Bridges
            </span>
          </div>
        </div>

        {/* Main 12-Column Interactive Grid */}
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          {/* LEFT 7 COLUMNS: Three.js 3D Interactive Stage */}
          <div className="relative overflow-hidden rounded-3xl border border-white/10 bg-gradient-to-b from-zinc-900/80 to-zinc-950 lg:col-span-7">
            {/* Top Floating Stage Controls */}
            <div className="pointer-events-none absolute top-4 right-4 left-4 z-10 flex items-center justify-between gap-2">
              <div className="pointer-events-auto inline-flex items-center gap-2 rounded-xl border border-white/10 bg-zinc-950/85 px-3 py-1.5 text-xs text-zinc-300 backdrop-blur-md">
                <MapPin className="h-3.5 w-3.5 text-amber-400" />
                <span>
                  {hoveredHubCity ? (
                    <>
                      Click to inspect <strong className="text-white">{hoveredHubCity}</strong>
                    </>
                  ) : (
                    'Drag globe to orbit • Click beacon to inspect'
                  )}
                </span>
              </div>

              <div className="pointer-events-auto flex items-center gap-1.5">
                <button
                  type="button"
                  onClick={() => setIsAutoRotating((prev) => !prev)}
                  title={isAutoRotating ? 'Pause auto-rotation' : 'Resume auto-rotation'}
                  className="inline-flex items-center gap-1.5 rounded-xl border border-white/10 bg-zinc-950/85 px-3 py-1.5 text-xs font-medium text-zinc-200 backdrop-blur-md transition-colors hover:border-white/25 hover:text-white"
                >
                  {isAutoRotating ? (
                    <>
                      <Pause className="h-3.5 w-3.5 text-amber-400" />
                      <span className="hidden sm:inline">Pause</span>
                    </>
                  ) : (
                    <>
                      <Play className="h-3.5 w-3.5 text-emerald-400" />
                      <span className="hidden sm:inline">Orbit</span>
                    </>
                  )}
                </button>

                <button
                  type="button"
                  onClick={handleResetView}
                  title="Center selected hub"
                  className="inline-flex items-center gap-1.5 rounded-xl border border-white/10 bg-zinc-950/85 px-3 py-1.5 text-xs font-medium text-zinc-200 backdrop-blur-md transition-colors hover:border-white/25 hover:text-white"
                >
                  <RotateCcw className="h-3.5 w-3.5 text-zinc-400" />
                  <span className="hidden sm:inline">Center</span>
                </button>
              </div>
            </div>

            {/* 3D WebGL Canvas Container */}
            {!webglError ? (
              <div
                ref={mountRef}
                aria-label="Interactive 3D Campus and Global Youth Network Globe"
                className="h-[400px] w-full sm:h-[480px]"
              />
            ) : (
              <div className="flex h-[400px] flex-col items-center justify-center p-8 text-center sm:h-[480px]">
                <Globe2 className="mb-3 h-10 w-10 text-amber-400" />
                <p className="text-sm font-semibold text-white">
                  3D WebGL Preview Unavailable in Current Browser
                </p>
                <p className="mt-1 max-w-sm text-xs text-zinc-400">
                  Select any campus chapter or international hub on the right to inspect live
                  network telemetry.
                </p>
              </div>
            )}

            {/* Bottom Quick-Select Hub Pills */}
            <div className="border-t border-white/10 bg-zinc-950/90 p-3.5">
              <div className="flex flex-wrap items-center gap-1.5">
                {CAMPUS_NETWORK_HUBS.map((hub) => {
                  const isSelected = hub.id === selectedHub.id;
                  return (
                    <button
                      key={hub.id}
                      type="button"
                      onClick={() => setSelectedHub(hub)}
                      className={`inline-flex items-center gap-1.5 rounded-lg px-2.5 py-1.5 text-xs font-medium transition-all ${
                        isSelected
                          ? hub.isInternational
                            ? 'bg-emerald-400 text-zinc-950 font-semibold'
                            : 'bg-amber-400 text-zinc-950 font-semibold'
                          : 'border border-white/10 bg-zinc-900 text-zinc-300 hover:border-white/25 hover:text-white'
                      }`}
                    >
                      <span
                        className={`h-1.5 w-1.5 rounded-full ${
                          isSelected
                            ? 'bg-zinc-950'
                            : hub.isInternational
                            ? 'bg-emerald-400'
                            : 'bg-amber-400'
                        }`}
                      />
                      <span>{hub.city}</span>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          {/* RIGHT 5 COLUMNS: Selected Hub Telemetry Card */}
          <div className="flex flex-col justify-between rounded-3xl border border-white/10 bg-zinc-900/75 p-6 sm:p-8 lg:col-span-5">
            <div>
              {/* Region & Type Tag */}
              <div className="flex items-center justify-between gap-2">
                <span
                  className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-semibold ${
                    selectedHub.isInternational
                      ? 'border border-emerald-400/30 bg-emerald-400/10 text-emerald-300'
                      : 'border border-amber-400/30 bg-amber-400/10 text-amber-300'
                  }`}
                >
                  <Sparkles className="h-3 w-3" />
                  {selectedHub.region}
                </span>

                <span className="font-mono text-xs text-zinc-500">
                  {selectedHub.lat.toFixed(1)}°N, {selectedHub.lng.toFixed(1)}°E
                </span>
              </div>

              {/* Hub Title & Role */}
              <h3 className="mt-5 text-2xl font-extrabold text-white sm:text-3xl">
                {selectedHub.city}
              </h3>
              <p className="mt-1 text-sm font-medium text-zinc-300">{selectedHub.role}</p>

              {/* Two Key Hub Metrics */}
              <div className="mt-6 grid grid-cols-2 gap-3">
                <div className="rounded-2xl border border-white/10 bg-zinc-950/80 p-4">
                  <div className="flex items-center gap-1.5 text-xs text-zinc-400">
                    <Users className="h-3.5 w-3.5 text-amber-400" />
                    <span>Active Reach</span>
                  </div>
                  <div className="mt-1.5 text-lg font-bold text-white">
                    {selectedHub.membersCount}
                  </div>
                </div>

                <div className="rounded-2xl border border-white/10 bg-zinc-950/80 p-4">
                  <div className="flex items-center gap-1.5 text-xs text-zinc-400">
                    <Building2 className="h-3.5 w-3.5 text-emerald-400" />
                    <span>Network Scope</span>
                  </div>
                  <div className="mt-1.5 text-lg font-bold text-white">
                    {selectedHub.chaptersCount}
                  </div>
                </div>
              </div>

              {/* Flagship Program & Highlight Box */}
              <div className="mt-5 space-y-3 rounded-2xl border border-white/10 bg-zinc-950/60 p-4">
                <div>
                  <div className="text-[11px] font-bold tracking-wider text-zinc-400 uppercase">
                    Flagship Program
                  </div>
                  <div className="mt-1 text-sm font-semibold text-white">
                    {selectedHub.flagshipProgram}
                  </div>
                </div>

                <div className="border-t border-white/10 pt-3">
                  <div className="text-[11px] font-bold tracking-wider text-zinc-400 uppercase">
                    Verified Milestone
                  </div>
                  <div className="mt-1 text-xs leading-relaxed text-emerald-300">
                    {selectedHub.highlightMetric}
                  </div>
                </div>
              </div>
            </div>

            {/* Bottom Action Button */}
            <div className="mt-6 pt-2">
              <button
                type="button"
                onClick={() => {
                  if (onExploreHub) {
                    onExploreHub(selectedHub);
                  } else {
                    const el = document.getElementById('summits-hub');
                    if (el) el.scrollIntoView({ behavior: 'smooth' });
                  }
                }}
                className="group flex w-full items-center justify-center gap-2 rounded-xl bg-white px-5 py-3.5 text-sm font-semibold text-zinc-950 transition-all hover:bg-amber-300"
              >
                <span>Join {selectedHub.city} Chapter Initiatives</span>
                <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}