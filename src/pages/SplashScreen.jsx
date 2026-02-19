import { useEffect, useRef, useMemo, Suspense, useState } from "react";
import { useNavigate } from "react-router-dom";
import { Canvas, useFrame, useThree, useLoader } from "@react-three/fiber";
import { TextureLoader } from "three";
import * as THREE from "three";
import gsap from "gsap";

import c1 from "../assets/carousel-1.webp";
import c2 from "../assets/carousel-2.webp";
import c3 from "../assets/carousel-3.webp";
import c4 from "../assets/carousel-4.webp";
import c5 from "../assets/carousel-5.webp";

/* ---------- BASE IMAGES ---------- */
const baseImages = [c1, c2, c3, c4, c5];

const rowsData = [
  [...baseImages],
  [...baseImages],
  [...baseImages],
];

function Row({ rotation, radius, images, yOffset, rowRef }) {
  const group = useRef();
  const textures = useLoader(TextureLoader, images);

  const baseAngles = useMemo(
    () => textures.map((_, i) => (i / textures.length) * Math.PI * 2),
    [textures]
  );

  useFrame(() => {
    const target = rowRef?.current || group.current;
    if (!target) return;

    target.children.forEach((child, i) => {
      const angle = baseAngles[i] + rotation.current;
      const x = Math.sin(angle) * radius;
      const z = Math.cos(angle) * radius - radius;

      child.position.set(x, yOffset, z);
      child.rotation.y = -angle;
    });
  });

  return (
    <group ref={rowRef || group}>
      {textures.map((tex, i) => (
        <mesh key={i}>
          <planeGeometry args={[2.4, 1.5]} />
          <meshBasicMaterial map={tex} />
        </mesh>
      ))}
    </group>
  );
}

function OsmoCarousel({ startZoom, onFinish }) {
  const { camera, viewport, gl } = useThree();

  const rotation = useRef(0);
  const velocity = useRef(0);
  const zoomed = useRef(false);
  const isDragging = useRef(false);
  const lastX = useRef(0);

  const rowRefs = [useRef(), useRef(), useRef()];

  const RADIUS = 6;
  const AUTO = 0.002;
  const FRICTION = 0.95;

  /* ---------------- MOUSE DRAG ---------------- */
  useEffect(() => {
    const canvas = gl.domElement;

    const onPointerDown = (e) => {
      isDragging.current = true;
      lastX.current = e.clientX;
    };

    const onPointerMove = (e) => {
      if (!isDragging.current) return;
      const delta = e.clientX - lastX.current;
      lastX.current = e.clientX;

      velocity.current = delta * 0.0005;
    };

    const onPointerUp = () => {
      isDragging.current = false;
    };

    const onWheel = (e) => {
      velocity.current += e.deltaY * 0.000002;
    };

    canvas.addEventListener("pointerdown", onPointerDown);
    window.addEventListener("pointermove", onPointerMove);
    window.addEventListener("pointerup", onPointerUp);
    canvas.addEventListener("wheel", onWheel);

    return () => {
      canvas.removeEventListener("pointerdown", onPointerDown);
      window.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("pointerup", onPointerUp);
      canvas.removeEventListener("wheel", onWheel);
    };
  }, [gl]);

  /* ---------------- ROTATION LOOP ---------------- */
  useFrame(() => {
    if (!zoomed.current) {
      rotation.current += AUTO;
      rotation.current += velocity.current;

      velocity.current *= FRICTION;

      camera.lookAt(0, 0, -RADIUS);
    }
  });

  /* ---------------- ZOOM SEQUENCE ---------------- */
  useEffect(() => {
    if (!startZoom || zoomed.current) return;
    zoomed.current = true;

    gsap.to(rotation, {
      current: 0,
      duration: 1,
      ease: "power3.inOut",
    });

    gsap.to(camera.position, {
      z: 2,
      duration: 2,
      ease: "power3.inOut",
      onComplete: () => {
        const firstRow = rowRefs[1].current;
        const first = firstRow.children[0];

        rowRefs.forEach((ref) => {
          ref.current.children.forEach((child, i) => {
            if (!(ref === rowRefs[1] && i === 0)) {
              child.visible = false;
            }
          });
        });

        first.position.set(0, 0, 0);
        first.rotation.set(0, 0, 0);

        gsap.to(first.scale, {
          x: viewport.width,
          y: viewport.height,
          duration: 1.2,
          ease: "power3.inOut",
          onComplete: () => {
            onFinish();
          },
        });
      },
    });
  }, [startZoom, camera, viewport, onFinish]);

  return (
    <>
      <Row
        rotation={rotation}
        radius={RADIUS}
        images={rowsData[0]}
        yOffset={2}
        rowRef={rowRefs[0]}
      />
      <Row
        rotation={rotation}
        radius={RADIUS}
        images={rowsData[1]}
        yOffset={0}
        rowRef={rowRefs[1]}
      />
      <Row
        rotation={rotation}
        radius={RADIUS}
        images={rowsData[2]}
        yOffset={-2}
        rowRef={rowRefs[2]}
      />
    </>
  );
}

export default function SplashScreen() {
  const navigate = useNavigate();
  const [startZoom, setStartZoom] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => {
      setStartZoom(true);
    }, 6000);

    return () => clearTimeout(timer);
  }, []);

  return (
    <div style={{ height: "100vh", background: "#000" }}>
      <Canvas camera={{ position: [0, 0, 8], fov: 45 }}>
        <ambientLight intensity={1} />
        <Suspense fallback={null}>
          <OsmoCarousel
            startZoom={startZoom}
            onFinish={() => navigate("/home")}
          />
        </Suspense>
      </Canvas>
    </div>
  );
}