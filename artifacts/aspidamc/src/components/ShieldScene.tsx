import { useEffect, useRef, useState } from "react";
import * as THREE from "three";
import { EffectComposer } from "three/examples/jsm/postprocessing/EffectComposer.js";
import { RenderPass } from "three/examples/jsm/postprocessing/RenderPass.js";
import { UnrealBloomPass } from "three/examples/jsm/postprocessing/UnrealBloomPass.js";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

function CssShieldFallback() {
  return (
    <div className="absolute inset-0 z-0 overflow-hidden" style={{ background: "#0D0B08" }}>
      <div className="absolute inset-0" style={{
        background: "radial-gradient(ellipse 60% 60% at 50% 50%, rgba(201,162,39,0.08) 0%, rgba(13,11,8,0) 70%)"
      }} />

      <div className="absolute inset-0 flex items-center justify-center">
        <div className="relative" style={{ width: 420, height: 420 }}>
          <div className="absolute inset-0 rounded-full animate-pulse" style={{
            background: "radial-gradient(ellipse at 60% 35%, rgba(255,107,26,0.25) 0%, rgba(42,123,173,0.12) 60%, transparent 80%)",
            filter: "blur(40px)"
          }} />

          <svg viewBox="0 0 420 420" className="absolute inset-0 w-full h-full shield-spin" xmlns="http://www.w3.org/2000/svg">
            <defs>
              <radialGradient id="bronzeGrad" cx="40%" cy="35%" r="65%">
                <stop offset="0%" stopColor="#F0C75E" stopOpacity="0.95" />
                <stop offset="35%" stopColor="#C9A227" stopOpacity="0.9" />
                <stop offset="70%" stopColor="#B87333" stopOpacity="0.85" />
                <stop offset="100%" stopColor="#7A4E1A" stopOpacity="0.8" />
              </radialGradient>
              <radialGradient id="bossGrad" cx="35%" cy="30%" r="65%">
                <stop offset="0%" stopColor="#F0C75E" />
                <stop offset="50%" stopColor="#C9A227" />
                <stop offset="100%" stopColor="#8B6010" />
              </radialGradient>
              <filter id="glow">
                <feGaussianBlur stdDeviation="3" result="coloredBlur" />
                <feMerge>
                  <feMergeNode in="coloredBlur" />
                  <feMergeNode in="SourceGraphic" />
                </feMerge>
              </filter>
              <filter id="strongGlow">
                <feGaussianBlur stdDeviation="6" result="coloredBlur" />
                <feMerge>
                  <feMergeNode in="coloredBlur" />
                  <feMergeNode in="SourceGraphic" />
                </feMerge>
              </filter>
            </defs>

            <circle cx="210" cy="210" r="195" fill="url(#bronzeGrad)" filter="url(#glow)" />
            <circle cx="210" cy="210" r="195" fill="none" stroke="#F0C75E" strokeWidth="6" strokeOpacity="0.7" filter="url(#glow)" />

            {[168, 126, 84, 42].map((r, i) => (
              <circle key={i} cx="210" cy="210" r={r} fill="none" stroke="#C9A227" strokeWidth="2.5" strokeOpacity={0.5 + i * 0.1} filter="url(#glow)" />
            ))}

            <circle cx="210" cy="210" r="32" fill="url(#bossGrad)" filter="url(#strongGlow)" />
            <circle cx="210" cy="210" r="32" fill="none" stroke="#F0C75E" strokeWidth="2" strokeOpacity="0.8" />

            <line x1="210" y1="15" x2="210" y2="405" stroke="#C9A227" strokeWidth="1.5" strokeOpacity="0.25" />
            <line x1="15" y1="210" x2="405" y2="210" stroke="#C9A227" strokeWidth="1.5" strokeOpacity="0.25" />
            <line x1="67" y1="67" x2="353" y2="353" stroke="#C9A227" strokeWidth="1.5" strokeOpacity="0.18" />
            <line x1="353" y1="67" x2="67" y2="353" stroke="#C9A227" strokeWidth="1.5" strokeOpacity="0.18" />
          </svg>
        </div>
      </div>

      <div className="absolute inset-0 pointer-events-none embers-container">
        {Array.from({ length: 30 }).map((_, i) => (
          <div key={i} className="ember" style={{
            left: `${10 + Math.random() * 80}%`,
            animationDelay: `${Math.random() * 4}s`,
            animationDuration: `${3 + Math.random() * 4}s`,
            opacity: 0.4 + Math.random() * 0.5,
            width: `${2 + Math.random() * 3}px`,
            height: `${2 + Math.random() * 3}px`,
          }} />
        ))}
      </div>

      <style>{`
        @keyframes shieldSpin {
          from { transform: rotateY(0deg) translateY(0px); }
          50% { transform: rotateY(180deg) translateY(-8px); }
          to { transform: rotateY(360deg) translateY(0px); }
        }
        .shield-spin {
          animation: shieldSpin 12s linear infinite;
          transform-style: preserve-3d;
        }
        @keyframes emberRise {
          0% { transform: translateY(0px); opacity: 0; }
          10% { opacity: 1; }
          90% { opacity: 0.6; }
          100% { transform: translateY(-60vh); opacity: 0; }
        }
        .ember {
          position: absolute;
          bottom: 20%;
          border-radius: 50%;
          background: radial-gradient(circle, #F0C75E, #C9A227);
          animation: emberRise linear infinite;
          box-shadow: 0 0 6px 2px rgba(201,162,39,0.6);
        }
      `}</style>
    </div>
  );
}

export function ShieldScene() {
  const mountRef = useRef<HTMLDivElement>(null);
  const [webglFailed, setWebglFailed] = useState(false);

  useEffect(() => {
    if (!mountRef.current) return;

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    } catch {
      setWebglFailed(true);
      return;
    }

    if (!renderer.getContext()) {
      renderer.dispose();
      setWebglFailed(true);
      return;
    }

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(
      45,
      window.innerWidth / window.innerHeight,
      0.1,
      100
    );
    camera.position.set(0, 0, 6);

    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    mountRef.current.appendChild(renderer.domElement);

    const renderScene = new RenderPass(scene, camera);
    const bloomPass = new UnrealBloomPass(
      new THREE.Vector2(window.innerWidth, window.innerHeight),
      0.8,
      0.4,
      0.2
    );

    const composer = new EffectComposer(renderer);
    composer.addPass(renderScene);
    composer.addPass(bloomPass);

    const shieldGroup = new THREE.Group();
    scene.add(shieldGroup);

    const material = new THREE.MeshStandardMaterial({
      color: 0xb87333,
      metalness: 0.9,
      roughness: 0.35,
      envMapIntensity: 1.5,
    });

    const mainDisc = new THREE.Mesh(
      new THREE.CylinderGeometry(2.2, 2.2, 0.08, 64),
      material
    );
    mainDisc.rotation.x = Math.PI / 2;
    shieldGroup.add(mainDisc);

    const rim = new THREE.Mesh(
      new THREE.TorusGeometry(2.2, 0.12, 16, 64),
      material
    );
    shieldGroup.add(rim);

    const boss = new THREE.Mesh(
      new THREE.SphereGeometry(0.35, 32, 32, 0, Math.PI * 2, 0, Math.PI / 2),
      material
    );
    boss.rotation.x = Math.PI / 2;
    shieldGroup.add(boss);

    [0.8, 1.2, 1.6, 2.0].forEach((radius) => {
      const rib = new THREE.Mesh(
        new THREE.TorusGeometry(radius, 0.03, 16, 64),
        material
      );
      shieldGroup.add(rib);
    });

    const particleCount = 300;
    const particlesGeo = new THREE.BufferGeometry();
    const particlePositions = new Float32Array(particleCount * 3);

    for (let i = 0; i < particleCount * 3; i += 3) {
      const r = 4 * Math.sqrt(Math.random());
      const theta = Math.random() * 2 * Math.PI;
      particlePositions[i] = r * Math.cos(theta);
      particlePositions[i + 1] = (Math.random() - 0.5) * 8;
      particlePositions[i + 2] = r * Math.sin(theta);
    }
    particlesGeo.setAttribute(
      "position",
      new THREE.BufferAttribute(particlePositions, 3)
    );

    const particlesMat = new THREE.PointsMaterial({
      color: 0xf0c75e,
      size: 0.04,
      transparent: true,
      opacity: 0.7,
      sizeAttenuation: true,
    });

    const particles = new THREE.Points(particlesGeo, particlesMat);
    scene.add(particles);

    scene.add(new THREE.AmbientLight(0x1a0800, 0.4));

    const forgeLight = new THREE.PointLight(0xff6b1a, 80);
    forgeLight.position.set(3, 2, 4);
    scene.add(forgeLight);

    const aegeanLight = new THREE.PointLight(0x2a7bad, 30);
    aegeanLight.position.set(-4, 1, 2);
    scene.add(aegeanLight);

    const dirLight = new THREE.DirectionalLight(0xffd580, 1.2);
    dirLight.position.set(2, 5, 3);
    scene.add(dirLight);

    let animationFrameId: number;
    let mouseX = 0;
    let mouseY = 0;

    const handleMouseMove = (event: MouseEvent) => {
      mouseX = (event.clientX / window.innerWidth) * 2 - 1;
      mouseY = -(event.clientY / window.innerHeight) * 2 + 1;
    };
    window.addEventListener("mousemove", handleMouseMove);

    const handleResize = () => {
      camera.aspect = window.innerWidth / window.innerHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(window.innerWidth, window.innerHeight);
      composer.setSize(window.innerWidth, window.innerHeight);
    };
    window.addEventListener("resize", handleResize);

    const tick = () => {
      animationFrameId = requestAnimationFrame(tick);

      shieldGroup.rotation.y += 0.003;
      shieldGroup.position.y = Math.sin(Date.now() * 0.001) * 0.08;

      const positions = particlesGeo.attributes.position.array as Float32Array;
      for (let i = 1; i < particleCount * 3; i += 3) {
        positions[i] += 0.003 + Math.random() * 0.005;
        if (positions[i] > 4) {
          positions[i] = -4;
        }
      }
      particlesGeo.attributes.position.needsUpdate = true;

      camera.position.x += (mouseX * 1.5 - camera.position.x) * 0.05;
      camera.position.y += (mouseY * -0.8 - camera.position.y) * 0.05;
      camera.lookAt(0, 0, 0);

      composer.render();
    };
    tick();

    const st = ScrollTrigger.create({
      trigger: "#hero",
      start: "top top",
      end: "bottom top",
      scrub: true,
      onUpdate: (self) => {
        camera.position.z = 6 - 2.5 * self.progress;
        shieldGroup.rotation.y += self.progress * 0.05;
        bloomPass.strength = 0.8 + 1.7 * self.progress;
      },
    });

    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
      window.removeEventListener("resize", handleResize);
      cancelAnimationFrame(animationFrameId);
      st.kill();
      if (mountRef.current && renderer.domElement.parentNode === mountRef.current) {
        mountRef.current.removeChild(renderer.domElement);
      }
      renderer.dispose();
      scene.clear();
    };
  }, []);

  if (webglFailed) {
    return <CssShieldFallback />;
  }

  return <div ref={mountRef} className="absolute inset-0 z-0 pointer-events-none" />;
}
