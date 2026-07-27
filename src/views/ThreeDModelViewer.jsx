import React, { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { useApp } from '../context/AppContext';
import { EXHIBITS_DATA } from '../data/museumData';
import { 
  Box, RotateCw, ZoomIn, Layers, Sparkles, Volume2, 
  ArrowLeft, RefreshCw, Sun, CheckCircle2, Shield
} from 'lucide-react';

export const ThreeDModelViewer = () => {
  const { currentExhibit, setCurrentExhibit, playAudioGuide, audioState, stopAudioGuide } = useApp();
  const mountRef = useRef(null);

  const [isExploded, setIsExploded] = useState(false);
  const [restorationProgress, setRestorationProgress] = useState(0); // 0 (Weathered) to 100 (Restored)
  const [autoRotate, setAutoRotate] = useState(true);

  // References for Three.js objects
  const sceneRef = useRef(null);
  const rendererRef = useRef(null);
  const meshGroupRef = useRef(null);
  const partsRef = useRef([]);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    // 1. Setup Scene, Camera, Renderer
    const width = container.clientWidth;
    const height = container.clientHeight;

    const scene = new THREE.Scene();
    sceneRef.current = scene;
    scene.background = new THREE.Color(0x07090e);

    const camera = new THREE.PerspectiveCamera(45, width / height, 0.1, 1000);
    camera.position.set(0, 0, 8);

    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.shadowMap.enabled = true;
    rendererRef.current = renderer;

    container.innerHTML = '';
    container.appendChild(renderer.domElement);

    // 2. Lighting System
    const ambientLight = new THREE.AmbientLight(0xffffff, 1.2);
    scene.add(ambientLight);

    const goldSpotLight = new THREE.SpotLight(0xf59e0b, 3);
    goldSpotLight.position.set(5, 8, 5);
    scene.add(goldSpotLight);

    const cyanPointLight = new THREE.PointLight(0x06b6d4, 2, 20);
    cyanPointLight.position.set(-5, -3, 5);
    scene.add(cyanPointLight);

    // 3. Build Procedural 3D Mesh based on exhibit meshType
    const meshGroup = new THREE.Group();
    meshGroupRef.current = meshGroup;
    partsRef.current = [];

    const type = currentExhibit.meshType;

    if (type === 'tutankhamun_mask') {
      // Base Sarcophagus Mask Head
      const headGeo = new THREE.CylinderGeometry(1.2, 0.9, 2.2, 32);
      const goldMat = new THREE.MeshStandardMaterial({ 
        color: 0xf59e0b, 
        metalness: 0.9, 
        roughness: 0.2 
      });
      const headMesh = new THREE.Mesh(headGeo, goldMat);
      meshGroup.add(headMesh);

      // Crown Vulture & Cobra Top Emblem
      const crownGeo = new THREE.ConeGeometry(0.5, 0.8, 16);
      const blueMat = new THREE.MeshStandardMaterial({ color: 0x1e3a8a, metalness: 0.5 });
      const crownMesh = new THREE.Mesh(crownGeo, blueMat);
      crownMesh.position.set(0, 1.5, 0.3);
      meshGroup.add(crownMesh);
      partsRef.current.push({ mesh: crownMesh, targetOffset: new THREE.Vector3(0, 1.2, 0.5) });

      // Collar Ring Assemblies
      const collarGeo = new THREE.TorusGeometry(1.4, 0.15, 16, 32);
      const cyanMat = new THREE.MeshStandardMaterial({ color: 0x06b6d4, metalness: 0.7 });
      const collarMesh = new THREE.Mesh(collarGeo, cyanMat);
      collarMesh.rotation.x = Math.PI / 2;
      collarMesh.position.set(0, -0.8, 0);
      meshGroup.add(collarMesh);
      partsRef.current.push({ mesh: collarMesh, targetOffset: new THREE.Vector3(0, -1.5, 0) });

    } else if (type === 'rosetta_stone') {
      // Rosetta Slab
      const slabGeo = new THREE.BoxGeometry(2.2, 3.2, 0.4);
      const stoneMat = new THREE.MeshStandardMaterial({ 
        color: 0x334155, 
        roughness: 0.9,
        metalness: 0.1 
      });
      const slabMesh = new THREE.Mesh(slabGeo, stoneMat);
      meshGroup.add(slabMesh);

      // Hieroglyphic Plate Overlay
      const plateGeo = new THREE.PlaneGeometry(1.8, 2.8);
      const textMat = new THREE.MeshBasicMaterial({ color: 0xfbbf24, wireframe: true });
      const plateMesh = new THREE.Mesh(plateGeo, textMat);
      plateMesh.position.set(0, 0, 0.21);
      meshGroup.add(plateMesh);
      partsRef.current.push({ mesh: plateMesh, targetOffset: new THREE.Vector3(0, 0, 0.8) });

    } else if (type === 'winged_victory') {
      // Body Marble Core
      const bodyGeo = new THREE.CylinderGeometry(0.6, 0.9, 3, 16);
      const marbleMat = new THREE.MeshStandardMaterial({ color: 0xf8fafc, roughness: 0.3 });
      const bodyMesh = new THREE.Mesh(bodyGeo, marbleMat);
      meshGroup.add(bodyMesh);

      // Left Wing
      const wingGeo = new THREE.BoxGeometry(2, 1.2, 0.2);
      const wingLeft = new THREE.Mesh(wingGeo, marbleMat);
      wingLeft.position.set(-1.4, 0.8, -0.3);
      wingLeft.rotation.z = Math.PI / 6;
      meshGroup.add(wingLeft);
      partsRef.current.push({ mesh: wingLeft, targetOffset: new THREE.Vector3(-1.8, 1, -0.5) });

      // Right Wing
      const wingRight = new THREE.Mesh(wingGeo, marbleMat);
      wingRight.position.set(1.4, 0.8, -0.3);
      wingRight.rotation.z = -Math.PI / 6;
      meshGroup.add(wingRight);
      partsRef.current.push({ mesh: wingRight, targetOffset: new THREE.Vector3(1.8, 1, -0.5) });

    } else if (type === 'trex_skeleton') {
      // T-Rex Skull
      const skullGeo = new THREE.BoxGeometry(1.8, 1.2, 1.4);
      const boneMat = new THREE.MeshStandardMaterial({ color: 0xd1d5db, roughness: 0.7 });
      const skullMesh = new THREE.Mesh(skullGeo, boneMat);
      meshGroup.add(skullMesh);

      // Jaw & Teeth
      const jawGeo = new THREE.BoxGeometry(1.6, 0.5, 1.2);
      const jawMesh = new THREE.Mesh(jawGeo, boneMat);
      jawMesh.position.set(0, -0.8, 0.2);
      meshGroup.add(jawMesh);
      partsRef.current.push({ mesh: jawMesh, targetOffset: new THREE.Vector3(0, -1.2, 0.4) });

      // Spine & Ribs
      const spineGeo = new THREE.CylinderGeometry(0.3, 0.3, 2.5, 8);
      const spineMesh = new THREE.Mesh(spineGeo, boneMat);
      spineMesh.rotation.z = Math.PI / 2;
      spineMesh.position.set(-1.8, 0, 0);
      meshGroup.add(spineMesh);
      partsRef.current.push({ mesh: spineMesh, targetOffset: new THREE.Vector3(-1.5, 0, 0) });

    } else {
      // Astrolabe Brass Rings
      const ring1 = new THREE.Mesh(new THREE.TorusGeometry(1.6, 0.12, 16, 32), new THREE.MeshStandardMaterial({ color: 0xd97706, metalness: 0.9 }));
      const ring2 = new THREE.Mesh(new THREE.TorusGeometry(1.2, 0.1, 16, 32), new THREE.MeshStandardMaterial({ color: 0xf59e0b, metalness: 0.9 }));
      const ring3 = new THREE.Mesh(new THREE.TorusGeometry(0.8, 0.08, 16, 32), new THREE.MeshStandardMaterial({ color: 0xfbbf24, metalness: 0.9 }));
      
      meshGroup.add(ring1);
      meshGroup.add(ring2);
      meshGroup.add(ring3);

      partsRef.current.push({ mesh: ring2, targetOffset: new THREE.Vector3(0, 0, 0.8) });
      partsRef.current.push({ mesh: ring3, targetOffset: new THREE.Vector3(0, 0, 1.6) });
    }

    scene.add(meshGroup);

    // 4. Mouse Interactive Rotation Setup
    let isDragging = false;
    let previousMousePosition = { x: 0, y: 0 };

    const onMouseDown = (e) => {
      isDragging = true;
      previousMousePosition = { x: e.clientX, y: e.clientY };
    };

    const onMouseMove = (e) => {
      if (!isDragging || !meshGroupRef.current) return;
      const deltaX = e.clientX - previousMousePosition.x;
      const deltaY = e.clientY - previousMousePosition.y;

      meshGroupRef.current.rotation.y += deltaX * 0.01;
      meshGroupRef.current.rotation.x += deltaY * 0.01;

      previousMousePosition = { x: e.clientX, y: e.clientY };
    };

    const onMouseUp = () => { isDragging = false; };

    container.addEventListener('mousedown', onMouseDown);
    window.addEventListener('mousemove', onMouseMove);
    window.addEventListener('mouseup', onMouseUp);

    // 5. Animation Loop
    let animationFrameId;
    const animate = () => {
      animationFrameId = requestAnimationFrame(animate);

      if (autoRotate && meshGroupRef.current && !isDragging) {
        meshGroupRef.current.rotation.y += 0.005;
      }

      // Smooth interpolation for Explode parts
      partsRef.current.forEach(item => {
        if (isExploded) {
          item.mesh.position.lerp(item.targetOffset, 0.1);
        } else {
          item.mesh.position.lerp(new THREE.Vector3(0, 0, 0), 0.1);
        }
      });

      // Restoration progress color adjustment
      meshGroup.traverse(child => {
        if (child.isMesh && child.material) {
          if (restorationProgress > 50) {
            child.material.emissive = new THREE.Color(0xf59e0b);
            child.material.emissiveIntensity = (restorationProgress - 50) / 250;
          } else {
            child.material.emissiveIntensity = 0;
          }
        }
      });

      renderer.render(scene, camera);
    };

    animate();

    // Clean up
    return () => {
      cancelAnimationFrame(animationFrameId);
      container.removeEventListener('mousedown', onMouseDown);
      window.removeEventListener('mousemove', onMouseMove);
      window.removeEventListener('mouseup', onMouseUp);
      renderer.dispose();
    };
  }, [currentExhibit, isExploded, restorationProgress, autoRotate]);

  return (
    <div className="space-y-6 pb-12">
      
      {/* Header Bar */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-white flex items-center gap-2">
            <Box className="w-7 h-7 text-amber-400" /> Interactive 3D WebGL Artifact & AR Reconstruction
          </h1>
          <p className="text-xs text-slate-400">Rotate, zoom, explode sub-assemblies, and slide the AR timeline to view historical restoration.</p>
        </div>

        {/* Exhibit Quick Picker */}
        <div className="flex items-center gap-2">
          <select
            value={currentExhibit.id}
            onChange={(e) => {
              const selected = EXHIBITS_DATA.find(ex => ex.id === e.target.value);
              if (selected) setCurrentExhibit(selected);
            }}
            className="bg-white/5 border border-white/10 rounded-full px-3 py-1.5 text-xs text-slate-200 font-semibold outline-none cursor-pointer"
          >
            {EXHIBITS_DATA.map(ex => (
              <option key={ex.id} value={ex.id} className="bg-slate-900 text-white">
                {ex.name}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Main 3D Canvas Canvas Window */}
      <div className="relative rounded-3xl overflow-hidden glass-panel border border-amber-500/30 h-[550px] bg-slate-950 flex flex-col justify-between p-4 shadow-2xl">
        
        {/* Three.js Container */}
        <div ref={mountRef} className="absolute inset-0 z-0 cursor-grab active:cursor-grabbing" />

        {/* HUD Top Strip */}
        <div className="relative z-10 flex items-center justify-between bg-slate-950/70 backdrop-blur-md p-3 rounded-2xl border border-white/10">
          <div>
            <span className="badge-gold text-[10px] font-mono">{currentExhibit.era}</span>
            <h3 className="font-bold text-white text-sm">{currentExhibit.name}</h3>
          </div>

          <div className="flex items-center gap-2">
            <button 
              onClick={() => setAutoRotate(!autoRotate)}
              className={`btn-glass text-xs py-1 px-3 ${autoRotate ? 'active' : ''}`}
            >
              <RotateCw className="w-3.5 h-3.5" />
              <span>Auto Rotate</span>
            </button>

            <button 
              onClick={() => setIsExploded(!isExploded)}
              className={`btn-cyan text-xs py-1 px-3 ${isExploded ? 'ring-2 ring-cyan-400' : ''}`}
            >
              <Layers className="w-3.5 h-3.5" />
              <span>{isExploded ? 'Assemble Parts' : 'Explode Parts'}</span>
            </button>
          </div>
        </div>

        {/* Center Drag Instruction Cue */}
        <div className="relative z-10 text-center pointer-events-none opacity-40 hover:opacity-100 transition-opacity">
          <p className="text-[11px] text-slate-300 font-mono">Drag to Rotate 360° | Scroll to Zoom</p>
        </div>

        {/* HUD Bottom Controls: AR Restoration Timeline Slider */}
        <div className="relative z-10 bg-slate-950/85 backdrop-blur-md p-4 rounded-2xl border border-white/10 space-y-3">
          <div className="flex items-center justify-between text-xs">
            <span className="font-bold text-amber-400 flex items-center gap-1.5">
              <Sparkles className="w-4 h-4 text-amber-400" /> AR Historical Restoration Slider
            </span>
            <span className="text-slate-300 font-mono font-bold">{restorationProgress}% Restored</span>
          </div>

          <input 
            type="range"
            min="0"
            max="100"
            value={restorationProgress}
            onChange={(e) => setRestorationProgress(Number(e.target.value))}
            className="w-full accent-amber-400 cursor-pointer h-2 bg-slate-800 rounded-lg"
          />

          <div className="flex justify-between text-[11px] text-slate-400">
            <span>Current State ({currentExhibit.reconstruction.damagedDescription.slice(0, 35)}...)</span>
            <span className="text-amber-300">Pristine Ancient Hologram</span>
          </div>
        </div>

      </div>

      {/* Reconstruction Description Card */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="glass-panel p-6 border-white/10 space-y-3">
          <h4 className="font-bold text-white text-base flex items-center gap-2">
            <Box className="w-5 h-5 text-cyan-400" /> Exploded Assembly Details
          </h4>
          <p className="text-xs text-slate-300 leading-relaxed">
            The exploded view decomposes the artifact into individual material layers and inner structural joints. Toggling this mode exposes internal gears, hidden inscriptions, and casting seams preserved beneath the surface.
          </p>
        </div>

        <div className="glass-panel p-6 border-white/10 space-y-3">
          <h4 className="font-bold text-white text-base flex items-center gap-2">
            <Sparkles className="w-5 h-5 text-amber-400" /> AR Restoration Insights
          </h4>
          <p className="text-xs text-slate-300 leading-relaxed">
            {currentExhibit.reconstruction.reconstructedDescription}
          </p>
        </div>
      </div>

    </div>
  );
};
