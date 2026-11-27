import React, { useEffect, useRef } from 'react';
import * as THREE from 'three';

interface GazingBall3DProps {
  mouseOffset: { x: number; y: number };
}

/**
 * Real-time Three.js Retro-Futuristic Pop 3D Chrome Gazing Planet:
 * - Procedural sky-blue (#6EC1E4) + pop-orange (#FF6B2C) clouds + halftone equirectangular envMap
 * - High-gloss metallic Fresnel reflection on the central ringed planet sphere
 * - Orbiting liquid-silver 3D eight-pointed stars, pop rings, and tangerine satellite spheres
 * - Interactive mouse tilt & spin
 */
export const GazingBall3D: React.FC<GazingBall3DProps> = ({ mouseOffset }) => {
  const mountRef = useRef<HTMLDivElement | null>(null);
  const mouseRef = useRef(mouseOffset);
  mouseRef.current = mouseOffset;

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    } catch {
      return;
    }

    const size = 420;
    renderer.setSize(size, size);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.18;
    container.innerHTML = '';
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(36, 1, 0.1, 100);
    camera.position.set(0, 0.1, 6.2);

    // Build procedural Retro-Pop Sky + Orange Clouds + Halftone Env Texture for mirror reflection
    const envCanvas = document.createElement('canvas');
    envCanvas.width = 512;
    envCanvas.height = 256;
    const ctx = envCanvas.getContext('2d');
    if (ctx) {
      const grad = ctx.createLinearGradient(0, 0, 0, 256);
      grad.addColorStop(0, '#FFFFFF');
      grad.addColorStop(0.24, '#6EC1E4');
      grad.addColorStop(0.54, '#E8F4F8');
      grad.addColorStop(0.72, '#FF8C42');
      grad.addColorStop(0.88, '#FF6B2C');
      grad.addColorStop(1, '#16161A');
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, 512, 256);

      // Pop halftone band across equator
      ctx.fillStyle = 'rgba(22, 22, 26, 0.25)';
      for (let x = 0; x < 512; x += 14) {
        for (let y = 96; y < 176; y += 14) {
          ctx.beginPath();
          ctx.arc(x, y, 2.4, 0, Math.PI * 2);
          ctx.fill();
        }
      }

      // Stylized bright orange & white pop cloud blobs reflected in the chrome sphere
      const drawCloud = (cx: number, cy: number, r: number, color: string) => {
        ctx.fillStyle = color;
        ctx.beginPath();
        ctx.arc(cx, cy, r, 0, Math.PI * 2);
        ctx.arc(cx + r * 0.75, cy - r * 0.2, r * 0.78, 0, Math.PI * 2);
        ctx.arc(cx - r * 0.72, cy + r * 0.1, r * 0.66, 0, Math.PI * 2);
        ctx.fill();
      };
      drawCloud(110, 82, 34, '#FFFFFF');
      drawCloud(320, 68, 42, '#FFFFFF');
      drawCloud(210, 152, 38, '#FF6B2C');
      drawCloud(420, 140, 32, '#FF8C42');
      drawCloud(60, 175, 26, '#FF6B2C');
    }

    const envTexture = new THREE.CanvasTexture(envCanvas);
    envTexture.mapping = THREE.EquirectangularReflectionMapping;
    envTexture.colorSpace = THREE.SRGBColorSpace;
    scene.environment = envTexture;

    const rootGroup = new THREE.Group();
    scene.add(rootGroup);

    // Central Chrome Mirror Gazing Ball
    const sphereGeo = new THREE.SphereGeometry(1.42, 64, 64);
    const sphereMat = new THREE.MeshPhysicalMaterial({
      color: new THREE.Color('#E8F4F8'),
      metalness: 0.96,
      roughness: 0.05,
      clearcoat: 1.0,
      clearcoatRoughness: 0.04,
      envMap: envTexture,
      envMapIntensity: 1.6,
    });
    const gazingBall = new THREE.Mesh(sphereGeo, sphereMat);
    rootGroup.add(gazingBall);

    // Bold Pop Ink Silhouette Rim Ring (subtle comic outline feel)
    const rimGeo = new THREE.TorusGeometry(1.47, 0.032, 16, 80);
    const rimMat = new THREE.MeshBasicMaterial({ color: '#16161A' });
    const rimRing = new THREE.Mesh(rimGeo, rimMat);
    scene.add(rimRing);

    // Tilted Orbital Planetary Rings (Liquid Silver + Pop Orange)
    const orbitGroup = new THREE.Group();
    orbitGroup.rotation.set(0.45, 0.2, -0.35);
    rootGroup.add(orbitGroup);

    const mainRingGeo = new THREE.TorusGeometry(2.05, 0.045, 20, 96);
    const mainRingMat = new THREE.MeshStandardMaterial({
      color: '#FF6B2C',
      metalness: 0.3,
      roughness: 0.25,
    });
    const mainRing = new THREE.Mesh(mainRingGeo, mainRingMat);
    orbitGroup.add(mainRing);

    const silverRingGeo = new THREE.TorusGeometry(2.3, 0.025, 16, 96);
    const silverRingMat = new THREE.MeshStandardMaterial({
      color: '#D9E2EC',
      metalness: 0.9,
      roughness: 0.12,
      envMap: envTexture,
    });
    const silverRing = new THREE.Mesh(silverRingGeo, silverRingMat);
    silverRing.rotation.x = 0.52;
    orbitGroup.add(silverRing);

    // Helper: 3D Octagram (8-Pointed Star)
    const createOrbitStar = (scale: number, color: string) => {
      const star = new THREE.Group();
      const mat = new THREE.MeshStandardMaterial({
        color,
        metalness: color === '#FFFFFF' ? 0.92 : 0.35,
        roughness: 0.15,
        envMap: envTexture,
      });
      const spikeGeo = new THREE.OctahedronGeometry(0.26 * scale, 0);
      const s1 = new THREE.Mesh(spikeGeo, mat);
      s1.scale.set(0.32, 1.35, 0.32);
      const s2 = new THREE.Mesh(spikeGeo, mat);
      s2.scale.set(1.35, 0.32, 0.32);
      const s3 = new THREE.Mesh(spikeGeo, mat);
      s3.scale.set(0.32, 0.32, 1.35);
      const s4 = new THREE.Mesh(spikeGeo, mat);
      s4.scale.set(0.95, 0.25, 0.25);
      s4.rotation.z = Math.PI / 4;
      const s5 = new THREE.Mesh(spikeGeo, mat);
      s5.scale.set(0.95, 0.25, 0.25);
      s5.rotation.z = -Math.PI / 4;
      star.add(s1, s2, s3, s4, s5);
      return star;
    };

    const starA = createOrbitStar(1.15, '#FFFFFF');
    starA.position.set(2.05, 0.1, 0.2);
    orbitGroup.add(starA);

    const starB = createOrbitStar(0.85, '#FF6B2C');
    starB.position.set(-1.95, 0.45, -0.35);
    orbitGroup.add(starB);

    // Mini floating orange satellite orb
    const miniOrb = new THREE.Mesh(
      new THREE.SphereGeometry(0.22, 32, 32),
      new THREE.MeshStandardMaterial({
        color: '#FF8C42',
        metalness: 0.25,
        roughness: 0.22,
      })
    );
    miniOrb.position.set(0.35, -1.98, 0.55);
    orbitGroup.add(miniOrb);

    // Lights
    const ambient = new THREE.AmbientLight('#FFFFFF', 0.9);
    scene.add(ambient);

    const skyKey = new THREE.DirectionalLight('#6EC1E4', 2.4);
    skyKey.position.set(-4, 5, 4);
    scene.add(skyKey);

    const orangeRim = new THREE.PointLight('#FF6B2C', 7, 12);
    orangeRim.position.set(3.2, -2.5, 3.2);
    scene.add(orangeRim);

    let raf = 0;
    let t = 0;
    const animate = () => {
      t += 0.012;
      const mx = mouseRef.current.x;
      const my = mouseRef.current.y;

      gazingBall.rotation.y = t * 0.45 + mx * 0.8;
      gazingBall.rotation.x = my * 0.55;

      orbitGroup.rotation.z = -0.35 + t * 0.35;
      orbitGroup.rotation.y = 0.2 + mx * 0.5;
      orbitGroup.rotation.x = 0.45 + my * 0.35;

      starA.rotation.y = t * 1.4;
      starB.rotation.x = -t * 1.1;

      rootGroup.position.y = Math.sin(t * 1.5) * 0.09;

      renderer.render(scene, camera);
      raf = requestAnimationFrame(animate);
    };

    animate();

    return () => {
      cancelAnimationFrame(raf);
      sphereGeo.dispose();
      sphereMat.dispose();
      rimGeo.dispose();
      rimMat.dispose();
      mainRingGeo.dispose();
      mainRingMat.dispose();
      silverRingGeo.dispose();
      silverRingMat.dispose();
      envTexture.dispose();
      renderer.dispose();
    };
  }, []);

  return (
    <div
      ref={mountRef}
      style={{
        width: '420px',
        height: '420px',
        maxWidth: '100%',
        display: 'grid',
        placeItems: 'center',
      }}
      aria-label="可交互 3D 镜面凝视星球与轨道"
    />
  );
};
