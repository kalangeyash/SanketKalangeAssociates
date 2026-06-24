"use client";

import { useEffect, useRef } from "react";
import * as THREE from "three";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { prefersReducedMotion } from "@/lib/utils";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

/**
 * Abstract architectural volume — a contemporary Indian bungalow
 * deconstructed into pure wireframe: ground mass, cantilevered upper
 * section, courtyard cutout, floating roof plane and slender columns.
 */
export default function HeroCanvas() {
  const mountRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const mount = mountRef.current;
    if (!mount) return;
    const reduced = prefersReducedMotion();

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(
      60,
      mount.clientWidth / Math.max(1, mount.clientHeight),
      0.1,
      100,
    );
    camera.position.set(0, 0, 5);

    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setSize(mount.clientWidth, mount.clientHeight);
    mount.appendChild(renderer.domElement);

    scene.add(new THREE.AmbientLight(0xc4a882, 0.15));
    const dir = new THREE.DirectionalLight(0xffffff, 0.4);
    dir.position.set(2, 3, 2);
    scene.add(dir);

    const material = new THREE.LineBasicMaterial({
      color: 0xc4a882,
      transparent: true,
      opacity: 0.35,
    });
    const disposables: Array<{ dispose: () => void }> = [material];
    const group = new THREE.Group();

    const addBox = (
      w: number,
      h: number,
      d: number,
      x: number,
      y: number,
      z: number,
      rotY = 0,
    ) => {
      const box = new THREE.BoxGeometry(w, h, d);
      const edges = new THREE.EdgesGeometry(box);
      const lines = new THREE.LineSegments(edges, material);
      lines.position.set(x, y, z);
      lines.rotation.y = rotY;
      group.add(lines);
      disposables.push(box, edges);
    };

    addBox(3.2, 1.0, 2.2, 0, -0.7, 0); // ground mass
    addBox(2.4, 0.9, 1.6, -0.8, 0.25, 0.2); // cantilevered upper section
    addBox(0.9, 1.9, 0.9, 1.0, -0.25, -0.4); // stair tower
    addBox(1.0, 1.0, 1.0, 0.55, -0.7, 0.5); // courtyard cutout
    addBox(4.2, 0.06, 2.8, 0, 0.82, 0); // floating roof plane
    addBox(1.4, 0.05, 1.4, 0.55, -0.18, 0.5, Math.PI / 16); // court slab
    (
      [
        [-1.95, -0.9],
        [1.95, 1.2],
        [-1.1, 1.3],
        [1.5, -1.3],
      ] as const
    ).forEach(([px, pz]) => addBox(0.05, 1.6, 0.05, px, 0, pz)); // columns

    // drafting grid under the volume
    const gridPts: number[] = [];
    for (let i = -5; i <= 5; i++) {
      gridPts.push(-4, -1.25, i * 0.8, 4, -1.25, i * 0.8);
      gridPts.push(i * 0.8, -1.25, -4, i * 0.8, -1.25, 4);
    }
    const gridGeo = new THREE.BufferGeometry();
    gridGeo.setAttribute("position", new THREE.Float32BufferAttribute(gridPts, 3));
    const gridMat = new THREE.LineBasicMaterial({
      color: 0xc4a882,
      transparent: true,
      opacity: 0.06,
    });
    group.add(new THREE.LineSegments(gridGeo, gridMat));
    disposables.push(gridGeo, gridMat);

    group.rotation.x = 0.18;
    group.rotation.y = 0.6;
    scene.add(group);

    const mouse = { x: 0, y: 0 };
    let paused = false;
    let frame = 0;

    const animate = () => {
      frame = requestAnimationFrame(animate);
      if (paused) return;
      if (!reduced) {
        group.rotation.y += 0.00018;
        camera.position.x += (mouse.x * 0.4 - camera.position.x) * 0.05;
        camera.position.y += (mouse.y * 0.2 - camera.position.y) * 0.05;
        camera.lookAt(0, 0, 0);
      }
      renderer.render(scene, camera);
    };
    animate();

    const onMouse = (e: MouseEvent) => {
      mouse.x = (e.clientX / window.innerWidth) * 2 - 1;
      mouse.y = -((e.clientY / window.innerHeight) * 2 - 1);
    };
    const onVisibility = () => {
      paused = document.hidden;
    };
    const onResize = () => {
      camera.aspect = mount.clientWidth / Math.max(1, mount.clientHeight);
      camera.updateProjectionMatrix();
      renderer.setSize(mount.clientWidth, mount.clientHeight);
    };
    window.addEventListener("mousemove", onMouse, { passive: true });
    document.addEventListener("visibilitychange", onVisibility);
    window.addEventListener("resize", onResize);

    // Scroll: the volume recedes and dissolves through the hero
    const st = ScrollTrigger.create({
      trigger: mount.parentElement ?? mount,
      start: "top top",
      end: "bottom top",
      scrub: true,
      onUpdate: (self) => {
        group.position.z = self.progress * 3;
        material.opacity = 0.35 * (1 - self.progress);
      },
    });

    return () => {
      cancelAnimationFrame(frame);
      st.kill();
      window.removeEventListener("mousemove", onMouse);
      document.removeEventListener("visibilitychange", onVisibility);
      window.removeEventListener("resize", onResize);
      disposables.forEach((d) => d.dispose());
      renderer.dispose();
      if (renderer.domElement.parentElement === mount) {
        mount.removeChild(renderer.domElement);
      }
    };
  }, []);

  return <div ref={mountRef} className="absolute inset-0" aria-hidden="true" />;
}
