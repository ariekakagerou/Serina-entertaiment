'use client';

import React, { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { useTheme } from 'next-themes';
import { Rotate3d } from 'lucide-react';

export default function ToriiEmblem3D() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { resolvedTheme } = useTheme();
  const [webglFailed, setWebglFailed] = useState(false);
  const [isDragging, setIsDragging] = useState(false);
  const themeRef = useRef(resolvedTheme);

  useEffect(() => {
    themeRef.current = resolvedTheme;
  }, [resolvedTheme]);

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
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.15;
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(36, width / height, 0.1, 100);
    camera.position.set(0, 0.15, 7.6);

    // Studio Lighting
    const ambientLight = new THREE.AmbientLight(0xffffff, 0.75);
    scene.add(ambientLight);

    const keyLight = new THREE.DirectionalLight(0xfff1e0, 2.4);
    keyLight.position.set(4, 5, 5);
    scene.add(keyLight);

    const rimCrimson = new THREE.PointLight(0xd9386a, 6.5, 16);
    rimCrimson.position.set(-3.5, -1.5, 3);
    scene.add(rimCrimson);

    const rimGold = new THREE.PointLight(0xd4b07d, 4.5, 14);
    rimGold.position.set(3.5, 2.5, -2.5);
    scene.add(rimGold);

    // Emblem Group
    const emblemGroup = new THREE.Group();
    scene.add(emblemGroup);

    const disposables: Array<{ dispose: () => void }> = [];
    const track = <T extends { dispose: () => void }>(item: T): T => {
      disposables.push(item);
      return item;
    };

    // Materials
    const wineMetalMat = track(
      new THREE.MeshStandardMaterial({
        color: new THREE.Color('#8f2148'),
        metalness: 0.72,
        roughness: 0.24,
      })
    );

    const darkObsidianMat = track(
      new THREE.MeshStandardMaterial({
        color: new THREE.Color('#2a121b'),
        metalness: 0.85,
        roughness: 0.28,
      })
    );

    const champagneMat = track(
      new THREE.MeshStandardMaterial({
        color: new THREE.Color('#d2b284'),
        metalness: 0.9,
        roughness: 0.18,
      })
    );

    // 1. Torii Left & Right Pillars (Hashira)
    const pillarGeo = track(new THREE.CylinderGeometry(0.11, 0.145, 2.95, 24));
    const leftPillar = new THREE.Mesh(pillarGeo, darkObsidianMat);
    leftPillar.position.set(-1.12, -0.15, 0);
    leftPillar.rotation.z = -0.04;
    emblemGroup.add(leftPillar);

    const rightPillar = new THREE.Mesh(pillarGeo, darkObsidianMat);
    rightPillar.position.set(1.12, -0.15, 0);
    rightPillar.rotation.z = 0.04;
    emblemGroup.add(rightPillar);

    // Pillar Base Pedestals (Kamebara)
    const baseGeo = track(new THREE.CylinderGeometry(0.18, 0.21, 0.22, 24));
    const leftBase = new THREE.Mesh(baseGeo, champagneMat);
    leftBase.position.set(-1.18, -1.62, 0);
    emblemGroup.add(leftBase);

    const rightBase = new THREE.Mesh(baseGeo, champagneMat);
    rightBase.position.set(1.18, -1.62, 0);
    emblemGroup.add(rightBase);

    // 2. Curved Top Lintel (Kasagi)
    const kasagiCurve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(-1.88, 1.56, 0),
      new THREE.Vector3(-0.95, 1.33, 0),
      new THREE.Vector3(0, 1.28, 0),
      new THREE.Vector3(0.95, 1.33, 0),
      new THREE.Vector3(1.88, 1.56, 0),
    ]);
    const kasagiGeo = track(new THREE.TubeGeometry(kasagiCurve, 48, 0.11, 16, false));
    const kasagi = new THREE.Mesh(kasagiGeo, wineMetalMat);
    emblemGroup.add(kasagi);

    // Secondary Crossbeam (Nuki)
    const nukiGeo = track(new THREE.BoxGeometry(2.85, 0.13, 0.14));
    const nuki = new THREE.Mesh(nukiGeo, champagneMat);
    nuki.position.set(0, 0.85, -0.02);
    emblemGroup.add(nuki);

    // Central Vertical Strut (Gakuzuka)
    const strutGeo = track(new THREE.CylinderGeometry(0.05, 0.05, 3.25, 16));
    const centerStrut = new THREE.Mesh(strutGeo, champagneMat);
    centerStrut.position.set(0, 0.05, -0.14);
    emblemGroup.add(centerStrut);

    // 3. Intertwined Flowing "S" Ribbon (Serina Signature)
    const sCurve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(0.75, 1.05, 0.22),
      new THREE.Vector3(0.18, 1.18, 0.34),
      new THREE.Vector3(-0.68, 0.82, 0.28),
      new THREE.Vector3(-0.62, 0.18, 0.22),
      new THREE.Vector3(0.05, -0.05, 0.28),
      new THREE.Vector3(0.74, -0.35, 0.24),
      new THREE.Vector3(0.68, -1.06, 0.18),
      new THREE.Vector3(-0.08, -1.42, 0.26),
      new THREE.Vector3(-0.92, -1.24, 0.2),
    ]);
    const sGeo = track(new THREE.TubeGeometry(sCurve, 96, 0.135, 24, false));
    const sMesh = new THREE.Mesh(sGeo, wineMetalMat);
    emblemGroup.add(sMesh);

    // 4. Precision Champagne Orbit Halo
    const haloGeo = track(new THREE.TorusGeometry(2.15, 0.015, 16, 120));
    const haloMat = track(
      new THREE.MeshStandardMaterial({
        color: new THREE.Color('#c8a97e'),
        metalness: 0.95,
        roughness: 0.12,
        transparent: true,
        opacity: 0.75,
      })
    );
    const halo = new THREE.Mesh(haloGeo, haloMat);
    halo.rotation.x = Math.PI * 0.38;
    halo.rotation.y = Math.PI * 0.15;
    emblemGroup.add(halo);

    // 5. Floating Luxury Dust Particles
    const particleCount = 110;
    const positions = new Float32Array(particleCount * 3);
    for (let i = 0; i < particleCount; i++) {
      const r = 2.1 + Math.random() * 2.2;
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(2 * Math.random() - 1);
      positions[i * 3] = r * Math.sin(phi) * Math.cos(theta);
      positions[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta);
      positions[i * 3 + 2] = r * Math.cos(phi);
    }
    const particleGeo = track(new THREE.BufferGeometry());
    particleGeo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    const particleMat = track(
      new THREE.PointsMaterial({
        color: new THREE.Color('#d2b284'),
        size: 0.045,
        transparent: true,
        opacity: 0.75,
      })
    );
    const particles = new THREE.Points(particleGeo, particleMat);
    scene.add(particles);

    // Interactive Pointer Rotation + Parallax
    let pointerDown = false;
    let lastX = 0;
    let lastY = 0;
    let targetRotY = -0.22;
    let targetRotX = 0.08;
    let currentRotY = -0.22;
    let currentRotX = 0.08;
    let hoverX = 0;
    let hoverY = 0;

    const canvas = renderer.domElement;
    canvas.style.touchAction = 'none';

    const onPointerDown = (e: PointerEvent) => {
      pointerDown = true;
      lastX = e.clientX;
      lastY = e.clientY;
      setIsDragging(true);
      canvas.setPointerCapture(e.pointerId);
    };

    const onPointerMove = (e: PointerEvent) => {
      const rect = canvas.getBoundingClientRect();
      hoverX = ((e.clientX - rect.left) / rect.width - 0.5) * 0.45;
      hoverY = ((e.clientY - rect.top) / rect.height - 0.5) * 0.25;

      if (!pointerDown) return;
      const dx = e.clientX - lastX;
      const dy = e.clientY - lastY;
      lastX = e.clientX;
      lastY = e.clientY;
      targetRotY += dx * 0.01;
      targetRotX = Math.max(-0.85, Math.min(0.85, targetRotX + dy * 0.008));
    };

    const onPointerUp = (e: PointerEvent) => {
      pointerDown = false;
      setIsDragging(false);
      if (canvas.hasPointerCapture(e.pointerId)) {
        canvas.releasePointerCapture(e.pointerId);
      }
    };

    canvas.addEventListener('pointerdown', onPointerDown);
    canvas.addEventListener('pointermove', onPointerMove);
    canvas.addEventListener('pointerup', onPointerUp);
    canvas.addEventListener('pointerleave', () => {
      hoverX = 0;
      hoverY = 0;
    });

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
      const elapsed = clock.getElapsedTime();

      if (!pointerDown && !prefersReducedMotion) {
        targetRotY += 0.0025;
      }

      currentRotY += (targetRotY + hoverX - currentRotY) * 0.07;
      currentRotX += (targetRotX + hoverY - currentRotX) * 0.07;

      emblemGroup.rotation.y = currentRotY;
      emblemGroup.rotation.x = currentRotX;
      emblemGroup.position.y = prefersReducedMotion ? 0 : Math.sin(elapsed * 1.1) * 0.08;

      halo.rotation.z = elapsed * 0.12;
      particles.rotation.y = -elapsed * 0.04;

      // Adapt material contrast slightly between light/dark themes
      const isDark = themeRef.current !== 'light';
      darkObsidianMat.color.set(isDark ? '#2d141e' : '#3d1726');
      ambientLight.intensity = isDark ? 0.75 : 1.15;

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

  if (webglFailed) {
    return (
      <div className="relative w-full h-full min-h-[260px] sm:min-h-[360px] rounded-xl border border-border bg-card/60 flex flex-col items-center justify-center p-6 sm:p-8 text-center">
        <p className="font-heading text-2xl font-bold">SERINA</p>
        <p className="font-jp text-xs text-muted-foreground mt-1 tracking-widest">
          セリナ・エンターテインメント
        </p>
      </div>
    );
  }

  return (
    <div className="relative w-full h-full min-h-[260px] sm:min-h-[420px]">
      <div
        ref={containerRef}
        className={`w-full h-full ${isDragging ? 'cursor-grabbing' : 'cursor-grab'}`}
        aria-label="Interactive 3D Serina Torii-S Emblem"
      />
      <div className="pointer-events-none absolute bottom-2 sm:bottom-3 left-1/2 -translate-x-1/2 flex items-center gap-1.5 sm:gap-2 rounded-full border border-border/80 bg-background/80 backdrop-blur-md px-2.5 sm:px-3.5 py-1 sm:py-1.5 text-[9px] sm:text-[10px] font-mono uppercase tracking-[0.16em] sm:tracking-[0.2em] text-muted-foreground whitespace-nowrap">
        <Rotate3d className="w-3 h-3 sm:w-3.5 sm:h-3.5 text-champagne shrink-0" />
        <span className="hidden sm:inline">Drag to Rotate 3D Emblem</span>
        <span className="sm:hidden">Drag 3D</span>
      </div>
    </div>
  );
}
