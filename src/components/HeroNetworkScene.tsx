import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import * as THREE from "three";

export function HeroNetworkScene() {
  const hostRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const host = hostRef.current;
    if (!host) return;

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({ alpha: true, antialias: false, powerPreference: "low-power" });
    } catch {
      return;
    }

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(38, 1, 0.1, 50);
    camera.position.set(0, 0, 9.5);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.35));
    renderer.setClearColor(0x000000, 0);
    renderer.domElement.setAttribute("aria-hidden", "true");
    host.appendChild(renderer.domElement);

    const network = new THREE.Group();
    scene.add(network);

    const positions: THREE.Vector3[] = [];
    const colors: number[] = [];
    const linePositions: number[] = [];
    const palette = [new THREE.Color("#21c9ff"), new THREE.Color("#187be8"), new THREE.Color("#d8f7ff")];
    const rings = 3;
    const nodesPerRing = 9;

    for (let ring = 0; ring < rings; ring += 1) {
      const phase = ring * 0.23;
      for (let node = 0; node < nodesPerRing; node += 1) {
        const angle = (node / nodesPerRing) * Math.PI * 2 + phase;
        const radius = 1.65 + ring * 0.42;
        positions.push(new THREE.Vector3(
          Math.cos(angle) * radius,
          Math.sin(angle) * (0.8 + ring * 0.08) + (ring - 1) * 0.24,
          Math.sin(angle) * (0.88 + ring * 0.1),
        ));
        const color = palette[(node + ring) % palette.length];
        colors.push(color.r, color.g, color.b);

        const next = (node + 1) % nodesPerRing;
        linePositions.push(...positions[ring * nodesPerRing + node].toArray(), ...new THREE.Vector3(
          Math.cos((next / nodesPerRing) * Math.PI * 2 + phase) * radius,
          Math.sin((next / nodesPerRing) * Math.PI * 2 + phase) * (0.8 + ring * 0.08) + (ring - 1) * 0.24,
          Math.sin((next / nodesPerRing) * Math.PI * 2 + phase) * (0.88 + ring * 0.1),
        ).toArray());

        if (ring < rings - 1 && node % 2 === 0) {
          const outerAngle = (node / nodesPerRing) * Math.PI * 2 + (ring + 1) * 0.23;
          const outerRadius = 1.65 + (ring + 1) * 0.42;
          linePositions.push(...positions[ring * nodesPerRing + node].toArray(),
            Math.cos(outerAngle) * outerRadius,
            Math.sin(outerAngle) * (0.8 + (ring + 1) * 0.08) + (ring) * 0.24,
            Math.sin(outerAngle) * (0.88 + (ring + 1) * 0.1));
        }
      }
    }

    const nodeGeometry = new THREE.BufferGeometry();
    nodeGeometry.setFromPoints(positions);
    nodeGeometry.setAttribute("color", new THREE.Float32BufferAttribute(colors, 3));
    network.add(new THREE.Points(nodeGeometry, new THREE.PointsMaterial({
      size: 0.075,
      vertexColors: true,
      transparent: true,
      opacity: 0.95,
      sizeAttenuation: true,
      depthWrite: false,
    })));

    const linesGeometry = new THREE.BufferGeometry();
    linesGeometry.setAttribute("position", new THREE.Float32BufferAttribute(linePositions, 3));
    network.add(new THREE.LineSegments(linesGeometry, new THREE.LineBasicMaterial({
      color: "#168bff",
      transparent: true,
      opacity: 0.34,
      depthWrite: false,
    })));

    const hub = new THREE.Mesh(
      new THREE.SphereGeometry(0.16, 16, 12),
      new THREE.MeshBasicMaterial({ color: "#42d9ff" }),
    );
    network.add(hub);

    const resize = () => {
      const width = Math.max(host.clientWidth, 1);
      const height = Math.max(host.clientHeight, 1);
      renderer.setSize(width, height, false);
      camera.aspect = width / height;
      camera.updateProjectionMatrix();
      renderer.render(scene, camera);
    };

    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    const motion = gsap.to(network.rotation, {
      y: Math.PI * 2,
      x: 0.12,
      duration: 80,
      ease: "none",
      repeat: -1,
      onUpdate: () => renderer.render(scene, camera),
    });
    if (media.matches) motion.pause();

    const onMotionPreferenceChange = (event: MediaQueryListEvent) => {
      if (event.matches) {
        motion.pause();
        network.rotation.set(0, 0, 0);
        renderer.render(scene, camera);
      } else {
        motion.resume();
      }
    };
    media.addEventListener("change", onMotionPreferenceChange);

    const visibility = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting && !media.matches) motion.resume();
      else motion.pause();
    }, { threshold: 0.01 });
    visibility.observe(host);
    const resizeObserver = new ResizeObserver(resize);
    resizeObserver.observe(host);
    resize();

    return () => {
      visibility.disconnect();
      resizeObserver.disconnect();
      media.removeEventListener("change", onMotionPreferenceChange);
      motion.kill();
      nodeGeometry.dispose();
      linesGeometry.dispose();
      (network.children[0] as THREE.Points<THREE.BufferGeometry, THREE.PointsMaterial>).material.dispose();
      (network.children[1] as THREE.LineSegments<THREE.BufferGeometry, THREE.LineBasicMaterial>).material.dispose();
      hub.geometry.dispose();
      hub.material.dispose();
      renderer.dispose();
      renderer.domElement.remove();
    };
  }, []);

  return <div ref={hostRef} className="hero-network-scene" aria-hidden="true" />;
}
