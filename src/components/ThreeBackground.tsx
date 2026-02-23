"use client";

import { useEffect, useRef } from "react";
import * as THREE from "three";

export default function ThreeBackground() {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!containerRef.current) return;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(
      75,
      window.innerWidth / window.innerHeight,
      0.1,
      1000
    );
    camera.position.z = 5;

    const renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true });
    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    containerRef.current.appendChild(renderer.domElement);

    // Floating particles
    const particlesCount = 1500;
    const positions = new Float32Array(particlesCount * 3);
    const colors = new Float32Array(particlesCount * 3);

    for (let i = 0; i < particlesCount; i++) {
      positions[i * 3] = (Math.random() - 0.5) * 20;
      positions[i * 3 + 1] = (Math.random() - 0.5) * 20;
      positions[i * 3 + 2] = (Math.random() - 0.5) * 20;

      // Blue to purple gradient colors
      const t = Math.random();
      colors[i * 3] = 0.3 + t * 0.4;     // R
      colors[i * 3 + 1] = 0.1 + t * 0.2; // G
      colors[i * 3 + 2] = 0.8 + t * 0.2; // B
    }

    const particlesGeometry = new THREE.BufferGeometry();
    particlesGeometry.setAttribute("position", new THREE.BufferAttribute(positions, 3));
    particlesGeometry.setAttribute("color", new THREE.BufferAttribute(colors, 3));

    const particlesMaterial = new THREE.PointsMaterial({
      size: 0.03,
      vertexColors: true,
      transparent: true,
      opacity: 0.8,
      blending: THREE.AdditiveBlending,
    });

    const particles = new THREE.Points(particlesGeometry, particlesMaterial);
    scene.add(particles);

    // Glowing orbs
    const orbGeometry = new THREE.SphereGeometry(0.15, 32, 32);
    const orbs: THREE.Mesh[] = [];

    const orbColors = [0x6366f1, 0x8b5cf6, 0xa855f7, 0x3b82f6, 0x7c3aed];

    for (let i = 0; i < 8; i++) {
      const orbMaterial = new THREE.MeshBasicMaterial({
        color: orbColors[i % orbColors.length],
        transparent: true,
        opacity: 0.4,
      });
      const orb = new THREE.Mesh(orbGeometry, orbMaterial);
      orb.position.set(
        (Math.random() - 0.5) * 12,
        (Math.random() - 0.5) * 12,
        (Math.random() - 0.5) * 6 - 2
      );
      orb.userData = {
        speed: 0.3 + Math.random() * 0.5,
        offset: Math.random() * Math.PI * 2,
        radius: 1 + Math.random() * 2,
      };
      scene.add(orb);
      orbs.push(orb);
    }

    // Wireframe torus knots
    const torusGeometry = new THREE.TorusKnotGeometry(1.5, 0.4, 100, 16);
    const torusMaterial = new THREE.MeshBasicMaterial({
      color: 0x6366f1,
      wireframe: true,
      transparent: true,
      opacity: 0.08,
    });
    const torus = new THREE.Mesh(torusGeometry, torusMaterial);
    torus.position.set(4, -2, -5);
    scene.add(torus);

    const torus2Geometry = new THREE.TorusKnotGeometry(1, 0.3, 80, 12);
    const torus2Material = new THREE.MeshBasicMaterial({
      color: 0xa855f7,
      wireframe: true,
      transparent: true,
      opacity: 0.06,
    });
    const torus2 = new THREE.Mesh(torus2Geometry, torus2Material);
    torus2.position.set(-5, 3, -6);
    scene.add(torus2);

    // Grid lines on the floor
    const gridHelper = new THREE.GridHelper(30, 30, 0x6366f1, 0x3b0764);
    gridHelper.position.y = -5;
    gridHelper.material.transparent = true;
    (gridHelper.material as THREE.Material).opacity = 0.15;
    scene.add(gridHelper);

    // Mouse interaction
    let mouseX = 0;
    let mouseY = 0;

    const handleMouseMove = (e: MouseEvent) => {
      mouseX = (e.clientX / window.innerWidth - 0.5) * 2;
      mouseY = (e.clientY / window.innerHeight - 0.5) * 2;
    };
    window.addEventListener("mousemove", handleMouseMove);

    // Resize handler
    const handleResize = () => {
      camera.aspect = window.innerWidth / window.innerHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(window.innerWidth, window.innerHeight);
    };
    window.addEventListener("resize", handleResize);

    // Animation
    const clock = new THREE.Clock();

    const animate = () => {
      const elapsed = clock.getElapsedTime();

      // Rotate particles
      particles.rotation.y = elapsed * 0.05;
      particles.rotation.x = elapsed * 0.02;

      // Animate orbs
      orbs.forEach((orb) => {
        const { speed, offset, radius } = orb.userData;
        orb.position.x += Math.sin(elapsed * speed + offset) * 0.005 * radius;
        orb.position.y += Math.cos(elapsed * speed + offset) * 0.005 * radius;
        const scale = 1 + Math.sin(elapsed * speed * 2) * 0.3;
        orb.scale.set(scale, scale, scale);
      });

      // Rotate torus knots
      torus.rotation.x = elapsed * 0.1;
      torus.rotation.y = elapsed * 0.15;
      torus2.rotation.x = -elapsed * 0.08;
      torus2.rotation.y = -elapsed * 0.12;

      // Camera follows mouse subtly
      camera.position.x += (mouseX * 0.5 - camera.position.x) * 0.02;
      camera.position.y += (-mouseY * 0.5 - camera.position.y) * 0.02;
      camera.lookAt(0, 0, 0);

      renderer.render(scene, camera);
      requestAnimationFrame(animate);
    };

    animate();

    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
      window.removeEventListener("resize", handleResize);
      containerRef.current?.removeChild(renderer.domElement);
      renderer.dispose();
      particlesGeometry.dispose();
      particlesMaterial.dispose();
      orbGeometry.dispose();
      torusGeometry.dispose();
      torusMaterial.dispose();
      torus2Geometry.dispose();
      torus2Material.dispose();
    };
  }, []);

  return (
    <div
      ref={containerRef}
      className="fixed inset-0 -z-10"
      style={{ background: "linear-gradient(135deg, #0a0015 0%, #0d0b2e 40%, #1a0a3e 70%, #050520 100%)" }}
    />
  );
}
