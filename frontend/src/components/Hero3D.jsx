import { useEffect, useRef } from "react";
import * as THREE from "three";

export default function Hero3D({ onSpeedChange }) {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const container = canvas.parentElement;
    const getSize = () => ({
      w: container.clientWidth || window.innerWidth,
      h: container.clientHeight || window.innerHeight,
    });

    let renderer;
    try {
      renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true });
    } catch {
      return; // WebGL non supporté: le hero reste noir, sans erreur
    }

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    // ---------- Scène + caméra ----------
    const scene = new THREE.Scene();
    scene.fog = new THREE.FogExp2(0x0a0a0a, 0.045);

    const { w, h } = getSize();
    const camera = new THREE.PerspectiveCamera(42, w / h, 0.1, 120);
    camera.position.set(4.4, 1.85, 6.2);
    camera.lookAt(0, 0.6, 0);

    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setSize(w, h, false);

    // ---------- Lumières ----------
    scene.add(new THREE.AmbientLight(0x9a9a9a, 0.7));

    const keyLight = new THREE.DirectionalLight(0xffffff, 2.2);
    keyLight.position.set(5, 8, 6);
    scene.add(keyLight);

    const redRim = new THREE.PointLight(0xe50914, 7, 20);
    redRim.position.set(-4, 2.5, -2);
    scene.add(redRim);

    const silverRim = new THREE.DirectionalLight(0xffffff, 1.35);
    silverRim.position.set(-6, 4, 4);
    scene.add(silverRim);

    // ---------- Route ----------
    const roadGroup = new THREE.Group();
    const road = new THREE.Mesh(
      new THREE.PlaneGeometry(14, 160),
      new THREE.MeshStandardMaterial({ color: 0x0a0a0a, roughness: 0.35, metalness: 0.65 })
    );
    road.rotation.x = -Math.PI / 2;
    roadGroup.add(road);

    const railGeo = new THREE.BoxGeometry(0.06, 0.04, 160);
    const railMat = new THREE.MeshBasicMaterial({ color: 0xe50914 });
    const leftRail = new THREE.Mesh(railGeo, railMat);
    leftRail.position.set(-3.8, 0.02, 0);
    const rightRail = new THREE.Mesh(railGeo, railMat);
    rightRail.position.set(3.8, 0.02, 0);
    roadGroup.add(leftRail, rightRail);

    const dashes = [];
    const dashGeo = new THREE.PlaneGeometry(0.12, 2.2);
    const dashMat = new THREE.MeshBasicMaterial({
      color: 0xff3333,
      transparent: true,
      opacity: 0.72,
    });
    for (let i = -12; i < 12; i++) {
      const d = new THREE.Mesh(dashGeo, dashMat);
      d.rotation.x = -Math.PI / 2;
      d.position.set(0, 0.015, i * 6);
      roadGroup.add(d);
      dashes.push(d);
    }
    scene.add(roadGroup);

    // ---------- Voiture ----------
    const car = new THREE.Group();
    const bodyMat = new THREE.MeshStandardMaterial({ color: 0x171717, metalness: 0.88, roughness: 0.22 });
    const glassMat = new THREE.MeshStandardMaterial({ color: 0x0a0a0a, metalness: 0.95, roughness: 0.08 });
    const alloyMat = new THREE.MeshStandardMaterial({ color: 0xd4d4d8, metalness: 0.9, roughness: 0.2 });

    const chassis = new THREE.Mesh(new THREE.BoxGeometry(1.95, 0.48, 4.4), bodyMat);
    chassis.position.set(0, 0.48, 0);
    car.add(chassis);

    const cabin = new THREE.Mesh(new THREE.BoxGeometry(1.56, 0.42, 2.25), glassMat);
    cabin.position.set(0, 0.88, -0.15);
    car.add(cabin);

    const headlightGeo = new THREE.BoxGeometry(0.45, 0.06, 0.08);
    const headlightMat = new THREE.MeshBasicMaterial({ color: 0xffffff });
    const hlLeft = new THREE.Mesh(headlightGeo, headlightMat);
    hlLeft.position.set(-0.68, 0.54, 2.2);
    const hlRight = new THREE.Mesh(headlightGeo, headlightMat);
    hlRight.position.set(0.68, 0.54, 2.2);
    car.add(hlLeft, hlRight);

    const tailbar = new THREE.Mesh(
      new THREE.BoxGeometry(1.82, 0.05, 0.06),
      new THREE.MeshBasicMaterial({ color: 0xe50914 })
    );
    tailbar.position.set(0, 0.62, -2.2);
    car.add(tailbar);

    const wheels = [];
    const wheelGeo = new THREE.CylinderGeometry(0.36, 0.36, 0.26, 24);
    wheelGeo.rotateZ(Math.PI / 2);
    [
      [-0.98, 0.36, 1.38],
      [0.98, 0.36, 1.38],
      [-0.98, 0.36, -1.38],
      [0.98, 0.36, -1.38],
    ].forEach(([x, y, z]) => {
      const wheel = new THREE.Mesh(wheelGeo, alloyMat);
      wheel.position.set(x, y, z);
      car.add(wheel);
      wheels.push(wheel);
    });

    car.position.set(1.1, 0, 0.4);
    scene.add(car);

    // ---------- Interaction ----------
    let mouseX = 0;
    let scrollProgress = 0;
    let lastKmh = -1;

    const onMouseMove = (e) => {
      mouseX = (e.clientX / window.innerWidth - 0.5) * 0.6;
    };

    const onScroll = () => {
      const heroEl = document.getElementById("hero-stage");
      if (!heroEl) return;
      scrollProgress = Math.min(Math.max(window.scrollY / heroEl.offsetHeight, 0), 1);

      const kmh = Math.round(scrollProgress * 285);
      if (kmh !== lastKmh) {
        lastKmh = kmh;
        onSpeedChange?.(kmh);
      }
    };

    const onResize = () => {
      const { w, h } = getSize();
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h, false);
    };

    window.addEventListener("mousemove", onMouseMove);
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onResize);

    // ---------- Boucle d'animation ----------
    let frameId;
    const animate = () => {
      frameId = requestAnimationFrame(animate);

      const roadSpeed = 0.08 + scrollProgress * 0.42;
      dashes.forEach((d) => {
        d.position.z -= roadSpeed;
        if (d.position.z < -72) d.position.z += 144;
      });

      wheels.forEach((wheel) => {
        wheel.rotation.x += 0.06 + scrollProgress * 0.28;
      });

      const targetCarZ = 0.4 + scrollProgress * 18;
      car.position.z += (targetCarZ - car.position.z) * 0.1;

      const targetCamX = 4.4 - scrollProgress * 2.8 + mouseX;
      const targetCamY = 1.85 + scrollProgress * 0.9;
      const targetCamZ = 6.2 + scrollProgress * 5.5;
      camera.position.x += (targetCamX - camera.position.x) * 0.08;
      camera.position.y += (targetCamY - camera.position.y) * 0.08;
      camera.position.z += (targetCamZ - camera.position.z) * 0.08;
      camera.lookAt(car.position.x * 0.6, 0.6, car.position.z);

      renderer.render(scene, camera);
    };

    if (reducedMotion) {
      renderer.render(scene, camera); // une seule image, sans animation
    } else {
      animate();
    }

    // ---------- Nettoyage (quand le composant disparaît) ----------
    return () => {
      cancelAnimationFrame(frameId);
      window.removeEventListener("mousemove", onMouseMove);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onResize);
      scene.traverse((obj) => {
        if (obj.geometry) obj.geometry.dispose();
        if (obj.material) obj.material.dispose();
      });
      renderer.dispose();
    };
  }, [onSpeedChange]);

  return <canvas ref={canvasRef} className="w-full h-full block" />;
}