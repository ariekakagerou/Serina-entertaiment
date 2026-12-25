'use client';

import React, { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { GLOBAL_HUBS } from '@/constants';
import { Globe, MapPin, Rotate3d } from 'lucide-react';

function latLngToVec3(lat: number, lng: number, radius: number): THREE.Vector3 {
  const phi = (90 - lat) * (Math.PI / 180);
  const theta = (lng + 180) * (Math.PI / 180);
  const x = -(radius * Math.sin(phi) * Math.cos(theta));
  const z = radius * Math.sin(phi) * Math.sin(theta);
  const y = radius * Math.cos(phi);
  return new THREE.Vector3(x, y, z);
}

export default function GlobalNetworkGlobe3D() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [selectedHubId, setSelectedHubId] = useState<string>('tokyo');
  const [webglFailed, setWebglFailed] = useState(false);
  const targetRotRef = useRef<{ x: number; y: number }>({ x: 0.42, y: -2.38 });
  const isManualRef = useRef(false);

  const focusHub = (hubId: string) => {
    setSelectedHubId(hubId);
    const hub = GLOBAL_HUBS.find((h) => h.id === hubId);
    if (!hub) return;
    const pos = latLngToVec3(hub.lat, hub.lng, 1);
    const rotY = Math.atan2(-pos.x, pos.z);
    const rotX = Math.asin(Math.max(-0.9, Math.min(0.9, pos.y))) * 0.85;
    targetRotRef.current = { x: rotX, y: rotY };
    isManualRef.current = true;
    setTimeout(() => {
      isManualRef.current = false;
    }, 2400);
  };

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: true,
        alpha: true,
        powerPreference: 'high-performance',
      });
    } catch {
      Promise.resolve().then(() => setWebglFailed(true));
      return;
    }

    const width = container.clientWidth || 420;
    const height = container.clientHeight || 420;
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(38, width / height, 0.1, 100);
    camera.position.set(0, 0, 5.4);

    const globeGroup = new THREE.Group();
    scene.add(globeGroup);

    const disposables: Array<{ dispose: () => void }> = [];
    const track = <T extends { dispose: () => void }>(item: T): T => {
      disposables.push(item);
      return item;
    };

    const R = 1.65;

    // 1. Dark Core Sphere
    const coreGeo = track(new THREE.SphereGeometry(R - 0.02, 48, 48));
    const coreMat = track(
      new THREE.MeshBasicMaterial({
        color: new THREE.Color('#141013'),
        transparent: true,
        opacity: 0.9,
      })
    );
    globeGroup.add(new THREE.Mesh(coreGeo, coreMat));

    // 2. Wireframe Latitude/Longitude Grid
    const wireGeo = track(new THREE.SphereGeometry(R, 24, 18));
    const wireMat = track(
      new THREE.MeshBasicMaterial({
        color: new THREE.Color('#4d3540'),
        wireframe: true,
        transparent: true,
        opacity: 0.25,
      })
    );
    globeGroup.add(new THREE.Mesh(wireGeo, wireMat));

    // 3. Dotted Luxury Shell (Fibonacci Sphere)
    const dotCount = 1100;
    const dotPositions = new Float32Array(dotCount * 3);
    const goldenAngle = Math.PI * (3 - Math.sqrt(5));
    for (let i = 0; i < dotCount; i++) {
      const y = 1 - (i / (dotCount - 1)) * 2;
      const radiusAtY = Math.sqrt(1 - y * y);
      const theta = goldenAngle * i;
      dotPositions[i * 3] = Math.cos(theta) * radiusAtY * (R + 0.01);
      dotPositions[i * 3 + 1] = y * (R + 0.01);
      dotPositions[i * 3 + 2] = Math.sin(theta) * radiusAtY * (R + 0.01);
    }
    const dotGeo = track(new THREE.BufferGeometry());
    dotGeo.setAttribute('position', new THREE.BufferAttribute(dotPositions, 3));
    const dotMat = track(
      new THREE.PointsMaterial({
        color: new THREE.Color('#c8a97e'),
        size: 0.028,
        transparent: true,
        opacity: 0.65,
      })
    );
    globeGroup.add(new THREE.Points(dotGeo, dotMat));

    // 4. City Beacons (Tokyo, Paris, Milan)
    const hubVectors: Record<string, THREE.Vector3> = {};
    const pulseMeshes: THREE.Mesh[] = [];

    GLOBAL_HUBS.forEach((hub) => {
      const pos = latLngToVec3(hub.lat, hub.lng, R + 0.03);
      hubVectors[hub.id] = pos;

      const pinGeo = track(new THREE.SphereGeometry(hub.id === 'tokyo' ? 0.065 : 0.05, 16, 16));
      const pinMat = track(
        new THREE.MeshBasicMaterial({
          color: new THREE.Color(hub.id === 'tokyo' ? '#e14d7b' : '#e5c697'),
        })
      );
      const pin = new THREE.Mesh(pinGeo, pinMat);
      pin.position.copy(pos);
      globeGroup.add(pin);

      const ringGeo = track(new THREE.RingGeometry(0.08, 0.125, 24));
      const ringMat = track(
        new THREE.MeshBasicMaterial({
          color: new THREE.Color(hub.id === 'tokyo' ? '#e14d7b' : '#c8a97e'),
          side: THREE.DoubleSide,
          transparent: true,
          opacity: 0.8,
        })
      );
      const ring = new THREE.Mesh(ringGeo, ringMat);
      ring.position.copy(pos);
      ring.lookAt(pos.clone().multiplyScalar(2));
      globeGroup.add(ring);
      pulseMeshes.push(ring);
    });

    // 5. Great-Circle Connection Arcs
    const arcPairs: Array<[string, string]> = [
      ['tokyo', 'paris'],
      ['tokyo', 'milan'],
      ['paris', 'milan'],
    ];

    const travelingDots: Array<{ mesh: THREE.Mesh; curve: THREE.QuadraticBezierCurve3; offset: number }> = [];

    arcPairs.forEach(([a, b], idx) => {
      const start = hubVectors[a];
      const end = hubVectors[b];
      if (!start || !end) return;

      const mid = start.clone().add(end).multiplyScalar(0.5);
      const elevation = start.distanceTo(end) > 2 ? 2.55 : 1.95;
      mid.normalize().multiplyScalar(elevation);

      const curve = new THREE.QuadraticBezierCurve3(start, mid, end);
      const arcGeo = track(new THREE.TubeGeometry(curve, 56, 0.012, 8, false));
      const arcMat = track(
        new THREE.MeshBasicMaterial({
          color: new THREE.Color('#c8a97e'),
          transparent: true,
          opacity: 0.85,
        })
      );
      globeGroup.add(new THREE.Mesh(arcGeo, arcMat));

      const travelerGeo = track(new THREE.SphereGeometry(0.036, 12, 12));
      const travelerMat = track(
        new THREE.MeshBasicMaterial({
          color: new THREE.Color('#ffffff'),
        })
      );
      const traveler = new THREE.Mesh(travelerGeo, travelerMat);
      globeGroup.add(traveler);
      travelingDots.push({ mesh: traveler, curve, offset: idx * 0.33 });
    });

    // Pointer Interaction
    let pointerDown = false;
    let lastX = 0;
    let lastY = 0;
    let currentRotX = targetRotRef.current.x;
    let currentRotY = targetRotRef.current.y;

    const canvas = renderer.domElement;
    canvas.style.touchAction = 'none';

    const onPointerDown = (e: PointerEvent) => {
      pointerDown = true;
      isManualRef.current = true;
      lastX = e.clientX;
      lastY = e.clientY;
      canvas.setPointerCapture(e.pointerId);
    };

    const onPointerMove = (e: PointerEvent) => {
      if (!pointerDown) return;
      const dx = e.clientX - lastX;
      const dy = e.clientY - lastY;
      lastX = e.clientX;
      lastY = e.clientY;
      targetRotRef.current.y += dx * 0.008;
      targetRotRef.current.x = Math.max(-1.1, Math.min(1.1, targetRotRef.current.x + dy * 0.008));
    };

    const onPointerUp = (e: PointerEvent) => {
      pointerDown = false;
      setTimeout(() => {
        isManualRef.current = false;
      }, 1500);
      if (canvas.hasPointerCapture(e.pointerId)) {
        canvas.releasePointerCapture(e.pointerId);
      }
    };

    canvas.addEventListener('pointerdown', onPointerDown);
    canvas.addEventListener('pointermove', onPointerMove);
    canvas.addEventListener('pointerup', onPointerUp);

    const resizeObserver = new ResizeObserver(() => {
      if (!container) return;
      const w = container.clientWidth || 420;
      const h = container.clientHeight || 420;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    });
    resizeObserver.observe(container);

    let animId = 0;
    const clock = new THREE.Clock();

    const animate = () => {
      animId = requestAnimationFrame(animate);
      const t = clock.getElapsedTime();

      if (!pointerDown && !isManualRef.current && !prefersReducedMotion) {
        targetRotRef.current.y += 0.0022;
      }

      currentRotX += (targetRotRef.current.x - currentRotX) * 0.06;
      currentRotY += (targetRotRef.current.y - currentRotY) * 0.06;

      globeGroup.rotation.x = currentRotX;
      globeGroup.rotation.y = currentRotY;

      pulseMeshes.forEach((ring, idx) => {
        const s = 1 + 0.35 * Math.sin(t * 2.5 + idx);
        ring.scale.set(s, s, 1);
      });

      travelingDots.forEach((item) => {
        const u = (t * 0.28 + item.offset) % 1;
        item.mesh.position.copy(item.curve.getPoint(u));
      });

      renderer.render(scene, camera);
    };

    animate();

    return () => {
      cancelAnimationFrame(animId);
      resizeObserver.disconnect();
      canvas.removeEventListener('pointerdown', onPointerDown);
      canvas.removeEventListener('pointermove', onPointerMove);
      canvas.removeEventListener('pointerup', onPointerUp);
      disposables.forEach((d) => d.dispose());
      renderer.dispose();
      if (canvas.parentNode === container) {
        container.removeChild(canvas);
      }
    };
  }, []);

  const activeHub = GLOBAL_HUBS.find((h) => h.id === selectedHubId) ?? GLOBAL_HUBS[0];

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-8 items-center rounded-xl border border-border bg-card p-4 sm:p-8 lg:p-10 shadow-lg">
      {/* Left: Interactive 3D Globe */}
      <div className="lg:col-span-6 relative h-[290px] sm:h-[380px] lg:h-[420px] rounded-2xl bg-[#0b0a0b] border border-border/60 overflow-hidden">
        {webglFailed ? (
          <div className="w-full h-full flex flex-col items-center justify-center text-center p-6 text-white/80">
            <Globe className="w-12 h-12 text-champagne mb-3" />
            <p className="font-heading text-xl font-bold">Tokyo · Paris · Milan</p>
            <p className="text-xs text-white/60 mt-1">International Representation Network</p>
          </div>
        ) : (
          <div
            ref={containerRef}
            className="w-full h-full cursor-grab active:cursor-grabbing"
            aria-label="Interactive 3D Tokyo Paris Milan Global Network Globe"
          />
        )}
        <div className="pointer-events-none absolute bottom-3 left-1/2 -translate-x-1/2 flex items-center gap-2 rounded-full bg-black/70 backdrop-blur-md border border-white/15 px-3 py-1 text-[10px] font-mono uppercase tracking-widest text-white/75">
          <Rotate3d className="w-3.5 h-3.5 text-champagne" />
          <span>Drag Globe · Click Hub</span>
        </div>
      </div>

      {/* Right: City Switcher & Details */}
      <div className="lg:col-span-6 space-y-6">
        <div>
          <span className="text-[11px] font-semibold uppercase tracking-[0.25em] text-champagne block mb-2">
            Global Representation Bridge · 世界展開
          </span>
          <h3 className="text-3xl sm:text-4xl font-heading font-bold">
            Tokyo · Paris · Milan
          </h3>
          <p className="text-sm text-muted-foreground mt-3 leading-relaxed">
            Seamless bilateral representation connecting our Ginza Tokyo headquarters with European fashion capitals for international runway seasons, campaigns, and cinema productions.
          </p>
        </div>

        {/* City Selector Buttons */}
        <div className="grid grid-cols-3 gap-2 sm:gap-3">
          {GLOBAL_HUBS.map((hub) => {
            const active = hub.id === selectedHubId;
            return (
              <button
                key={hub.id}
                type="button"
                onClick={() => focusHub(hub.id)}
                className={`p-2.5 sm:p-3 rounded-xl border text-left transition-all cursor-pointer ${
                  active
                    ? 'border-primary bg-primary/10 text-foreground shadow-sm'
                    : 'border-border bg-background/60 text-muted-foreground hover:border-champagne/60 hover:text-foreground'
                }`}
              >
                <p className="font-heading font-bold text-sm sm:text-base">{hub.city}</p>
                <p className="font-jp text-[10px] sm:text-[11px] text-champagne mt-0.5 truncate">{hub.jp}</p>
              </button>
            );
          })}
        </div>

        {/* Selected Hub Detail Card */}
        <div className="rounded-2xl border border-border bg-background/75 p-5 space-y-2.5">
          <div className="flex items-center justify-between gap-2">
            <span className="text-xs font-semibold uppercase tracking-widest text-primary">
              {activeHub.role}
            </span>
            <span className="font-mono text-[11px] text-muted-foreground">
              {activeHub.lat.toFixed(2)}°N, {activeHub.lng.toFixed(2)}°E
            </span>
          </div>
          <p className="text-sm font-medium flex items-center gap-2">
            <MapPin className="w-4 h-4 text-champagne shrink-0" />
            {activeHub.address}
          </p>
          <p className="text-xs text-muted-foreground leading-relaxed">{activeHub.highlight}</p>
        </div>
      </div>
    </div>
  );
}
