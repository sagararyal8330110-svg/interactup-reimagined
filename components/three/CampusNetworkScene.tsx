'use client';

import React, { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { Globe2, MapPin, Radio, Users } from 'lucide-react';

interface ChapterNode {
  id: string;
  name: string;
  region: string;
  members: string;
  focus: string;
  tier: 'National Hub' | 'Campus Chapter' | 'Global Bridge';
  position: [number, number, number];
}

const CHAPTER_NODES: ChapterNode[] = [
  {
    id: 'delhi-ncr',
    name: 'Delhi NCR Flagship Hub',
    region: 'North India • 14 Colleges',
    members: '1,650+ Builders',
    focus: 'JAM 2.0 Speaking Clash & Policy Debates',
    tier: 'National Hub',
    position: [-0.2, 0.85, 1.55],
  },
  {
    id: 'mumbai-west',
    name: 'Mumbai & Pune B-School Cluster',
    region: 'West India • 11 Institutions',
    members: '1,240+ Builders',
    focus: 'Mind Nutrients Casing & Venture Pitching',
    tier: 'Campus Chapter',
    position: [-0.85, 0.15, 1.52],
  },
  {
    id: 'bengaluru-south',
    name: 'Bengaluru & Chennai Tech Wing',
    region: 'South India • 12 Campuses',
    members: '1,380+ Builders',
    focus: 'Startup Launchpad & Co-Founder Sprints',
    tier: 'Campus Chapter',
    position: [-0.25, -0.65, 1.6],
  },
  {
    id: 'kolkata-east',
    name: 'Kolkata & East Youth Forum',
    region: 'East India • 8 Campuses',
    members: '780+ Builders',
    focus: 'Parliamentary Debates & Wellness Circles',
    tier: 'Campus Chapter',
    position: [0.65, 0.25, 1.62],
  },
  {
    id: 'cairo-bridge',
    name: 'Cairo International Youth Bridge',
    region: 'MENA Delegation • Egypt',
    members: '320+ Global Fellows',
    focus: 'Cross-Border Youth Diplomacy & Immersion',
    tier: 'Global Bridge',
    position: [-1.45, 0.55, 0.82],
  },
  {
    id: 'riyadh-bridge',
    name: 'Riyadh Innovation Exchange',
    region: 'GCC Delegation • Saudi Arabia',
    members: '290+ Global Fellows',
    focus: 'Global Leadership & Future Founders Summit',
    tier: 'Global Bridge',
    position: [-1.15, -0.35, 1.32],
  },
];

export default function CampusNetworkScene() {
  const mountRef = useRef<HTMLDivElement | null>(null);
  const [selectedNode, setSelectedNode] = useState<ChapterNode>(CHAPTER_NODES[0]);
  const [autoRotate, setAutoRotate] = useState(true);
  const autoRotateRef = useRef(true);

  useEffect(() => {
    autoRotateRef.current = autoRotate;
  }, [autoRotate]);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    const width = container.clientWidth || 640;
    const height = container.clientHeight || 420;

    const scene = new THREE.Scene();
    scene.background = new THREE.Color('#171e19');

    const camera = new THREE.PerspectiveCamera(44, width / height, 0.1, 100);
    camera.position.set(0, 0.2, 4.6);

    const renderer = new THREE.WebGLRenderer({ antialias: true });
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    container.appendChild(renderer.domElement);

    const networkGroup = new THREE.Group();
    scene.add(networkGroup);

    // Core Wireframe Geodesic Sphere in Sage (#b7c6c2)
    const coreGeo = new THREE.IcosahedronGeometry(1.62, 2);
    const coreWire = new THREE.WireframeGeometry(coreGeo);
    const coreMat = new THREE.LineBasicMaterial({
      color: new THREE.Color('#b7c6c2'),
      transparent: true,
      opacity: 0.28,
    });
    const wireframeSphere = new THREE.LineSegments(coreWire, coreMat);
    networkGroup.add(wireframeSphere);

    // Inner solid charcoal core
    const innerGeo = new THREE.SphereGeometry(1.56, 24, 24);
    const innerMat = new THREE.MeshBasicMaterial({ color: new THREE.Color('#171e19') });
    networkGroup.add(new THREE.Mesh(innerGeo, innerMat));

    // Chapter Node Meshes
    const nodeMeshes: THREE.Mesh[] = [];
    const nodeVectors: THREE.Vector3[] = [];

    CHAPTER_NODES.forEach((chapter) => {
      const vec = new THREE.Vector3(...chapter.position).normalize().multiplyScalar(1.75);
      nodeVectors.push(vec);

      const radius = chapter.tier === 'National Hub' ? 0.13 : 0.1;
      const geo = new THREE.SphereGeometry(radius, 16, 16);
      const color =
        chapter.tier === 'National Hub'
          ? '#ffe17c'
          : chapter.tier === 'Global Bridge'
          ? '#ffffff'
          : '#b7c6c2';

      const mat = new THREE.MeshBasicMaterial({ color: new THREE.Color(color) });
      const mesh = new THREE.Mesh(geo, mat);
      mesh.position.copy(vec);
      mesh.userData = { chapter };

      // High-contrast black ring collar around each node
      const ringGeo = new THREE.RingGeometry(radius + 0.02, radius + 0.055, 24);
      const ringMat = new THREE.MeshBasicMaterial({
        color: new THREE.Color('#ffe17c'),
        side: THREE.DoubleSide,
      });
      const ring = new THREE.Mesh(ringGeo, ringMat);
      ring.lookAt(vec.clone().multiplyScalar(2));
      mesh.add(ring);

      networkGroup.add(mesh);
      nodeMeshes.push(mesh);
    });

    // Arcs connecting hubs to chapters and international bridges
    for (let i = 0; i < nodeVectors.length; i++) {
      for (let j = i + 1; j < nodeVectors.length; j++) {
        if (i === 0 || j === 0 || Math.abs(i - j) === 1) {
          const start = nodeVectors[i];
          const end = nodeVectors[j];
          const mid = start
            .clone()
            .add(end)
            .multiplyScalar(0.5)
            .normalize()
            .multiplyScalar(2.12);

          const curve = new THREE.QuadraticBezierCurve3(start, mid, end);
          const points = curve.getPoints(28);
          const arcGeo = new THREE.BufferGeometry().setFromPoints(points);
          const arcMat = new THREE.LineBasicMaterial({
            color: new THREE.Color(i === 0 || j === 0 ? '#ffe17c' : '#b7c6c2'),
            transparent: true,
            opacity: i === 0 || j === 0 ? 0.85 : 0.45,
          });
          networkGroup.add(new THREE.Line(arcGeo, arcMat));
        }
      }
    }

    // Raycaster for clicking nodes
    const raycaster = new THREE.Raycaster();
    const pointer = new THREE.Vector2();

    const handleClick = (event: MouseEvent) => {
      const rect = renderer.domElement.getBoundingClientRect();
      pointer.x = ((event.clientX - rect.left) / rect.width) * 2 - 1;
      pointer.y = -((event.clientY - rect.top) / rect.height) * 2 + 1;

      raycaster.setFromCamera(pointer, camera);
      const hits = raycaster.intersectObjects(nodeMeshes, false);
      if (hits.length > 0 && hits[0].object.userData?.chapter) {
        setSelectedNode(hits[0].object.userData.chapter);
      }
    };

    renderer.domElement.addEventListener('click', handleClick);

    let animId = 0;
    const animate = () => {
      animId = requestAnimationFrame(animate);
      if (autoRotateRef.current) {
        networkGroup.rotation.y += 0.0045;
      }
      renderer.render(scene, camera);
    };
    animate();

    const handleResize = () => {
      if (!container) return;
      const w = container.clientWidth || 640;
      const h = container.clientHeight || 420;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };
    window.addEventListener('resize', handleResize);

    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener('resize', handleResize);
      renderer.domElement.removeEventListener('click', handleClick);
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
      renderer.dispose();
    };
  }, []);

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
      {/* Left 7 cols: WebGL 3D Canvas */}
      <div className="lg:col-span-7 bg-[#171e19] border-2 border-black rounded-2xl shadow-nb-8 overflow-hidden flex flex-col">
        <div className="bg-black text-white px-4 py-3 border-b-2 border-black flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="w-3 h-3 rounded-full bg-[#ff5f57] inline-block" />
            <span className="w-3 h-3 rounded-full bg-[#febc2e] inline-block" />
            <span className="w-3 h-3 rounded-full bg-[#28c840] inline-block" />
            <span className="ml-2 text-xs font-bold tracking-wider uppercase text-[#b7c6c2]">
              3D CHAPTER & GLOBAL BRIDGE TELEMETRY
            </span>
          </div>
          <button
            type="button"
            onClick={() => setAutoRotate((prev) => !prev)}
            className="px-3 py-1 text-xs font-bold bg-[#ffe17c] text-black border-2 border-black rounded-lg hover:bg-white transition-colors"
          >
            {autoRotate ? 'Pause Orbit' : 'Resume Orbit'}
          </button>
        </div>

        <div
          ref={mountRef}
          className="w-full h-[380px] sm:h-[420px] cursor-pointer relative"
          title="Click any glowing chapter node to inspect"
        />

        <div className="bg-[#171e19] border-t-2 border-black px-4 py-3 flex flex-wrap items-center justify-between gap-3 text-xs text-white">
          <div className="flex items-center gap-4">
            <span className="flex items-center gap-1.5 font-bold">
              <span className="w-3 h-3 bg-[#ffe17c] border border-black inline-block" /> National Hub
            </span>
            <span className="flex items-center gap-1.5 font-bold">
              <span className="w-3 h-3 bg-[#b7c6c2] border border-black inline-block" /> Campus Chapter
            </span>
            <span className="flex items-center gap-1.5 font-bold">
              <span className="w-3 h-3 bg-white border border-black inline-block" /> Cairo / Riyadh Bridge
            </span>
          </div>
          <span className="text-[#b7c6c2] font-bold">Click any 3D node or select on right →</span>
        </div>
      </div>

      {/* Right 5 cols: Interactive Chapter Selector & Telemetry HUD */}
      <div className="lg:col-span-5 flex flex-col justify-between gap-5">
        <div className="bg-[#ffe17c] border-2 border-black rounded-2xl p-6 shadow-nb-8">
          <div className="flex items-center justify-between gap-2 mb-3">
            <span className="px-3 py-1 bg-white border-2 border-black rounded-full text-xs font-extrabold uppercase">
              {selectedNode.tier}
            </span>
            <span className="flex items-center gap-1 text-xs font-extrabold uppercase text-black">
              <Radio className="w-4 h-4" /> LIVE NODE
            </span>
          </div>

          <h3 className="font-cabinet text-3xl font-extrabold tracking-tight text-black mb-1">
            {selectedNode.name}
          </h3>
          <p className="text-sm font-bold text-black/80 flex items-center gap-1.5 mb-5">
            <MapPin className="w-4 h-4 shrink-0" /> {selectedNode.region}
          </p>

          <div className="grid grid-cols-2 gap-3 mb-4">
            <div className="bg-white border-2 border-black rounded-xl p-3 shadow-nb-4">
              <div className="text-xs font-bold uppercase text-black/70 flex items-center gap-1">
                <Users className="w-3.5 h-3.5" /> Active Cohort
              </div>
              <div className="font-cabinet text-xl font-extrabold text-black mt-1">
                {selectedNode.members}
              </div>
            </div>
            <div className="bg-[#b7c6c2] border-2 border-black rounded-xl p-3 shadow-nb-4">
              <div className="text-xs font-bold uppercase text-black/70 flex items-center gap-1">
                <Globe2 className="w-3.5 h-3.5" /> Network Reach
              </div>
              <div className="font-cabinet text-xl font-extrabold text-black mt-1">
                45+ Campuses
              </div>
            </div>
          </div>

          <div className="bg-white border-2 border-black rounded-xl p-3.5">
            <span className="text-xs font-extrabold uppercase tracking-wider text-black/60 block mb-1">
              PRIMARY CHAPTER TRACK
            </span>
            <p className="text-sm font-bold text-black">{selectedNode.focus}</p>
          </div>
        </div>

        {/* Quick Node Switcher Pills */}
        <div className="bg-white border-2 border-black rounded-2xl p-4 shadow-nb-4">
          <div className="text-xs font-extrabold uppercase tracking-wider text-black mb-3">
            INSPECT CHAPTERS & GLOBAL BRIDGES
          </div>
          <div className="grid grid-cols-2 gap-2">
            {CHAPTER_NODES.map((node) => {
              const active = node.id === selectedNode.id;
              return (
                <button
                  key={node.id}
                  type="button"
                  onClick={() => setSelectedNode(node)}
                  className={`text-left px-3 py-2 text-xs font-bold border-2 border-black rounded-xl transition-all ${
                    active
                      ? 'bg-black text-[#ffe17c] shadow-none translate-x-[2px] translate-y-[2px]'
                      : 'bg-[#b7c6c2] text-black hover:bg-[#ffe17c] shadow-nb-4'
                  }`}
                >
                  {node.name.split(' ')[0]} {node.name.split(' ')[1]}
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}