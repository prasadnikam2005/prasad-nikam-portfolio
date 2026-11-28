"use client";

import { useEffect, useRef, useState } from "react";
import * as THREE from "three";

export function HeroScene() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [webglSupported, setWebglSupported] = useState(true);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    // Check WebGL availability
    try {
      const canvas = document.createElement("canvas");
      const gl = canvas.getContext("webgl") || canvas.getContext("experimental-webgl");
      if (!gl) {
        setWebglSupported(false);
        return;
      }
    } catch {
      setWebglSupported(false);
      return;
    }

    // SCENE SETUP
    const scene = new THREE.Scene();
    scene.fog = new THREE.FogExp2(0x080d18, 0.035);

    let width = container.clientWidth || window.innerWidth;
    let height = container.clientHeight || 600;

    const camera = new THREE.PerspectiveCamera(45, width / height, 0.1, 100);
    camera.position.set(0, 0, 8.5);

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: true,
        alpha: true,
        powerPreference: "high-performance",
      });
    } catch {
      setWebglSupported(false);
      return;
    }

    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setClearColor(0x000000, 0);
    container.appendChild(renderer.domElement);

    // ROOT 3D GROUP
    const mainGroup = new THREE.Group();
    // Offset on desktop so it creates an impressive backdrop around the portrait
    // On mobile, scale down and push deeper so it never collides with or obscures text
    if (width >= 1024) {
      mainGroup.position.set(2.4, 0.2, -0.5);
      mainGroup.scale.set(1, 1, 1);
    } else {
      mainGroup.position.set(0, 0.8, -3.8);
      mainGroup.scale.set(0.55, 0.55, 0.55);
    }
    scene.add(mainGroup);

    // 1. CENTRAL ABSTRACT GEOMETRIC STRUCTURE
    // Inner reflective faceted core
    const coreGeo = new THREE.IcosahedronGeometry(1.6, 1);
    const coreMat = new THREE.MeshPhysicalMaterial({
      color: 0x101827,
      emissive: 0x08253d,
      roughness: 0.3,
      metalness: 0.85,
      clearcoat: 0.8,
      clearcoatRoughness: 0.2,
      wireframe: false,
    });
    const coreMesh = new THREE.Mesh(coreGeo, coreMat);
    mainGroup.add(coreMesh);

    // Outer geometric wireframe cage
    const cageGeo = new THREE.IcosahedronGeometry(2.1, 1);
    const cageMat = new THREE.MeshBasicMaterial({
      color: 0x38bdf8,
      wireframe: true,
      transparent: true,
      opacity: 0.3,
    });
    const cageMesh = new THREE.Mesh(cageGeo, cageMat);
    mainGroup.add(cageMesh);

    // Floating orbital torus ring
    const ringGeo = new THREE.TorusGeometry(2.8, 0.02, 16, 100);
    const ringMat = new THREE.MeshBasicMaterial({
      color: 0x22d3ee,
      transparent: true,
      opacity: 0.45,
    });
    const ringMesh = new THREE.Mesh(ringGeo, ringMat);
    ringMesh.rotation.x = Math.PI / 3;
    ringMesh.rotation.y = Math.PI / 6;
    mainGroup.add(ringMesh);

    // Second counter-orbit ring
    const ring2Geo = new THREE.TorusGeometry(3.2, 0.015, 16, 100);
    const ring2Mat = new THREE.MeshBasicMaterial({
      color: 0x818cf8,
      transparent: true,
      opacity: 0.3,
    });
    const ring2Mesh = new THREE.Mesh(ring2Geo, ring2Mat);
    ring2Mesh.rotation.x = -Math.PI / 4;
    ring2Mesh.rotation.z = Math.PI / 5;
    mainGroup.add(ring2Mesh);

    // 2. FLOATING NEURAL NETWORK CONSTELLATION NODES & CONNECTIONS
    const nodeCount = 42;
    const nodeCoords: THREE.Vector3[] = [];
    const nodeGroup = new THREE.Group();
    mainGroup.add(nodeGroup);

    const nodeSphereGeo = new THREE.SphereGeometry(0.026, 12, 12);
    const nodeSphereMat = new THREE.MeshBasicMaterial({
      color: 0x38bdf8,
    });

    for (let i = 0; i < nodeCount; i++) {
      const u = Math.random();
      const v = Math.random();
      const theta = u * 2.0 * Math.PI;
      const phi = Math.acos(2.0 * v - 1.0);
      const r = 2.2 + Math.random() * 1.8;

      const sinPhi = Math.sin(phi);
      const x = r * sinPhi * Math.cos(theta);
      const y = r * sinPhi * Math.sin(theta);
      const z = r * Math.cos(phi);

      const pos = new THREE.Vector3(x, y, z);
      nodeCoords.push(pos);

      const sphere = new THREE.Mesh(nodeSphereGeo, nodeSphereMat);
      sphere.position.copy(pos);
      nodeGroup.add(sphere);
    }

    // Dynamic line segments connecting nearby nodes
    const maxDistance = 1.35;
    const linePositions: number[] = [];
    for (let i = 0; i < nodeCount; i++) {
      for (let j = i + 1; j < nodeCount; j++) {
        const d = nodeCoords[i].distanceTo(nodeCoords[j]);
        if (d < maxDistance) {
          linePositions.push(
            nodeCoords[i].x,
            nodeCoords[i].y,
            nodeCoords[i].z,
            nodeCoords[j].x,
            nodeCoords[j].y,
            nodeCoords[j].z
          );
        }
      }
    }

    const linesGeo = new THREE.BufferGeometry();
    linesGeo.setAttribute("position", new THREE.Float32BufferAttribute(linePositions, 3));
    const linesMat = new THREE.LineBasicMaterial({
      color: 0x22d3ee,
      transparent: true,
      opacity: 0.2,
    });
    const linesMesh = new THREE.LineSegments(linesGeo, linesMat);
    nodeGroup.add(linesMesh);

    // 3. BACKGROUND AMBIENT PARTICLES
    const particleCount = 280;
    const particlePositions = new Float32Array(particleCount * 3);
    for (let i = 0; i < particleCount * 3; i += 3) {
      particlePositions[i] = (Math.random() - 0.5) * 18;
      particlePositions[i + 1] = (Math.random() - 0.5) * 14;
      particlePositions[i + 2] = (Math.random() - 0.5) * 10;
    }
    const particleGeo = new THREE.BufferGeometry();
    particleGeo.setAttribute("position", new THREE.BufferAttribute(particlePositions, 3));
    const particleMat = new THREE.PointsMaterial({
      color: 0x38bdf8,
      size: 0.038,
      transparent: true,
      opacity: 0.55,
    });
    const particles = new THREE.Points(particleGeo, particleMat);
    scene.add(particles);

    // 4. LIGHTING
    const ambientLight = new THREE.AmbientLight(0xffffff, 0.45);
    scene.add(ambientLight);

    const lightCyan = new THREE.PointLight(0x22d3ee, 3.8, 18);
    lightCyan.position.set(4, 3, 4);
    scene.add(lightCyan);

    const lightBlue = new THREE.PointLight(0x38bdf8, 3.2, 18);
    lightBlue.position.set(-3, -2, 4);
    scene.add(lightBlue);

    const rimLight = new THREE.PointLight(0x818cf8, 2.5, 14);
    rimLight.position.set(1, 4, -3);
    scene.add(rimLight);

    // POINTER TRACKING & INTERACTION
    let targetRotationX = 0;
    let targetRotationY = 0;
    let targetCameraX = 0;
    let targetCameraY = 0;

    const handlePointerMove = (e: MouseEvent) => {
      const x = (e.clientX / window.innerWidth) * 2 - 1;
      const y = -(e.clientY / window.innerHeight) * 2 + 1;
      targetRotationY = x * 0.4;
      targetRotationX = -y * 0.3;
      targetCameraX = x * 0.4;
      targetCameraY = y * 0.25;
    };

    window.addEventListener("mousemove", handlePointerMove);

    // RESIZE OBSERVER
    const handleResize = () => {
      if (!container) return;
      width = container.clientWidth || window.innerWidth;
      height = container.clientHeight || 600;
      if (width === 0 || height === 0) return;
      camera.aspect = width / height;
      camera.updateProjectionMatrix();
      renderer.setSize(width, height);

      if (width >= 1024) {
        mainGroup.position.set(2.4, 0.2, -0.5);
        mainGroup.scale.set(1, 1, 1);
      } else {
        mainGroup.position.set(0, 0.8, -3.8);
        mainGroup.scale.set(0.55, 0.55, 0.55);
      }
    };

    const resizeObserver = new ResizeObserver(() => handleResize());
    resizeObserver.observe(container);

    // INTERSECTION OBSERVER FOR PAUSING WHEN OFFSCREEN
    let isVisible = true;
    const intersectionObserver = new IntersectionObserver(([entry]) => {
      isVisible = entry.isIntersecting;
    });
    intersectionObserver.observe(container);

    // ANIMATION LOOP
    let animationFrameId: number;
    const clock = new THREE.Clock();

    const animate = () => {
      animationFrameId = requestAnimationFrame(animate);

      if (!isVisible || document.hidden) return;

      const elapsed = clock.getElapsedTime();

      // Continuous subtle idle rotation
      coreMesh.rotation.y = elapsed * 0.22;
      coreMesh.rotation.x = elapsed * 0.14;

      cageMesh.rotation.y = -elapsed * 0.18;
      cageMesh.rotation.z = elapsed * 0.12;

      ringMesh.rotation.z = elapsed * 0.28;
      ring2Mesh.rotation.y = -elapsed * 0.22;

      nodeGroup.rotation.y = elapsed * 0.08;
      nodeGroup.rotation.x = Math.sin(elapsed * 0.25) * 0.05;

      particles.rotation.y = elapsed * 0.02;

      // Floating breathing bob
      mainGroup.position.y = (width >= 1024 ? 0.2 : 0) + Math.sin(elapsed * 0.9) * 0.14;

      // Smooth pointer lerping
      mainGroup.rotation.y += (targetRotationY - mainGroup.rotation.y) * 0.045;
      mainGroup.rotation.x += (targetRotationX - mainGroup.rotation.x) * 0.045;

      camera.position.x += (targetCameraX - camera.position.x) * 0.04;
      camera.position.y += (targetCameraY - camera.position.y) * 0.04;
      camera.lookAt(0, 0, 0);

      renderer.render(scene, camera);
    };

    animate();

    // CLEANUP
    return () => {
      window.removeEventListener("mousemove", handlePointerMove);
      resizeObserver.disconnect();
      intersectionObserver.disconnect();
      cancelAnimationFrame(animationFrameId);

      coreGeo.dispose();
      coreMat.dispose();
      cageGeo.dispose();
      cageMat.dispose();
      ringGeo.dispose();
      ringMat.dispose();
      ring2Geo.dispose();
      ring2Mat.dispose();
      nodeSphereGeo.dispose();
      nodeSphereMat.dispose();
      linesGeo.dispose();
      linesMat.dispose();
      particleGeo.dispose();
      particleMat.dispose();
      renderer.dispose();

      if (renderer.domElement && container.contains(renderer.domElement)) {
        container.removeChild(renderer.domElement);
      }
    };
  }, []);

  if (!webglSupported) {
    return (
      <div className="absolute inset-0 flex items-center justify-center opacity-40 pointer-events-none">
        <div className="h-96 w-96 rounded-full border border-cyan/20 animate-pulse" />
      </div>
    );
  }

  return (
    <div
      ref={containerRef}
      className="absolute inset-0 h-full w-full pointer-events-none select-none overflow-hidden"
      aria-label="Interactive 3D Neural Geometry Model"
    />
  );
}
