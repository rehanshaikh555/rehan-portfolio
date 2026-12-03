"use client";

import { useEffect, useMemo, useRef } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import * as THREE from "three";
import { useMotionPreferences } from "@/components/animations/MotionProvider";

type GlobeMode = "continuous" | "interactive";

type NetworkSphereProps = {
  mode: GlobeMode;
  reducedMotion: boolean;
  finePointer: boolean;
};

function NetworkSphere({
  mode,
  reducedMotion,
  finePointer,
}: NetworkSphereProps) {
  const tiltRef = useRef<THREE.Group>(null);
  const rotationRef = useRef<THREE.Group>(null);

  const pointer = useRef({ x: 0, y: 0 });
  const scrollVelocity = useRef(0);

  const { gl } = useThree();

  useEffect(() => {
    pointer.current.x = 0;
    pointer.current.y = 0;
    scrollVelocity.current = 0;

    if (reducedMotion) return;

    const hero = gl.domElement.closest(".poster-hero");

    if (!hero) return;

    let previousScrollY = window.scrollY;

    const handlePointerMove = (event: PointerEvent) => {
      const rect = hero.getBoundingClientRect();

      if (
        event.clientX < rect.left ||
        event.clientX > rect.right ||
        event.clientY < rect.top ||
        event.clientY > rect.bottom
      ) {
        pointer.current.x = 0;
        pointer.current.y = 0;
        return;
      }

      pointer.current.x =
        ((event.clientX - rect.left) / rect.width) * 2 - 1;

      pointer.current.y =
        -(((event.clientY - rect.top) / rect.height) * 2 - 1);
    };

    const handlePointerLeave = () => {
      pointer.current.x = 0;
      pointer.current.y = 0;
    };

    const handleScroll = () => {
      const currentScrollY = window.scrollY;
      const deltaY = currentScrollY - previousScrollY;

      previousScrollY = currentScrollY;

      const rect = hero.getBoundingClientRect();
      const heroVisible = rect.bottom > 0 && rect.top < window.innerHeight;

      if (heroVisible) {
        scrollVelocity.current = THREE.MathUtils.clamp(
          deltaY * 0.0012,
          -0.10,
          0.28
        );
      }
    };

    if (finePointer) {
      window.addEventListener("pointermove", handlePointerMove, {
        passive: true,
      });
      window.addEventListener("pointerleave", handlePointerLeave);
    }

    window.addEventListener("scroll", handleScroll, { passive: true });

    return () => {
      if (finePointer) {
        window.removeEventListener("pointermove", handlePointerMove);
        window.removeEventListener("pointerleave", handlePointerLeave);
      }

      window.removeEventListener("scroll", handleScroll);
    };
  }, [gl, reducedMotion, finePointer]);

  const network = useMemo(() => {
    const positions: number[] = [];
    const count = 190;
    const radius = 2.70;
    const points: THREE.Vector3[] = [];

    const goldenAngle = Math.PI * (3 - Math.sqrt(5));

    for (let i = 0; i < count; i++) {
      const y = 1 - (i / (count - 1)) * 2;
      const ringRadius = Math.sqrt(1 - y * y);
      const theta = goldenAngle * i;

      const point = new THREE.Vector3(
        Math.cos(theta) * ringRadius * radius,
        y * radius,
        Math.sin(theta) * ringRadius * radius
      );

      points.push(point);
      positions.push(point.x, point.y, point.z);
    }

    const edges: number[] = [];

    for (let i = 0; i < points.length; i++) {
      const nearest = points
        .map((point, index) => ({
          index,
          distance: points[i].distanceTo(point),
        }))
        .filter((item) => item.index !== i)
        .sort((a, b) => a.distance - b.distance)
        .slice(0, 3);

      for (const item of nearest) {
        if (item.index > i) {
          const dx = Math.abs(points[i].x - points[item.index].x);
          const dy = Math.abs(points[i].y - points[item.index].y);

          if (dx < 0.14 && dy > 0.12) continue;

          edges.push(
            points[i].x,
            points[i].y,
            points[i].z,
            points[item.index].x,
            points[item.index].y,
            points[item.index].z
          );
        }
      }
    }

    const pointGeometry = new THREE.BufferGeometry();

    pointGeometry.setAttribute(
      "position",
      new THREE.Float32BufferAttribute(positions, 3)
    );

    const lineGeometry = new THREE.BufferGeometry();

    lineGeometry.setAttribute(
      "position",
      new THREE.Float32BufferAttribute(edges, 3)
    );

    return { pointGeometry, lineGeometry };
  }, []);

  useFrame((_, delta) => {
    if (reducedMotion) return;

    if (rotationRef.current && mode === "continuous") {
      const rotationSpeed = THREE.MathUtils.clamp(
        0.14 + scrollVelocity.current,
        0.04,
        0.42
      );

      rotationRef.current.rotation.y += delta * rotationSpeed;
    }

    scrollVelocity.current = THREE.MathUtils.damp(
      scrollVelocity.current,
      0,
      3,
      delta
    );

    if (tiltRef.current) {
      const targetX = finePointer ? pointer.current.y * 0.22 : 0;
      const targetY = finePointer ? pointer.current.x * 0.28 : 0;

      tiltRef.current.rotation.x = THREE.MathUtils.damp(
        tiltRef.current.rotation.x,
        targetX,
        4.5,
        delta
      );

      tiltRef.current.rotation.y = THREE.MathUtils.damp(
        tiltRef.current.rotation.y,
        targetY,
        4.5,
        delta
      );
    }
  });

  return (
    <group ref={tiltRef}>
      <group ref={rotationRef}>
        <mesh>
          <sphereGeometry args={[2.73, 40, 40]} />
          <meshBasicMaterial
            transparent
            opacity={0}
            depthWrite={false}
          />
        </mesh>

        <points geometry={network.pointGeometry}>
          <pointsMaterial
            color="#E8E5DE"
            size={0.026}
            transparent
            opacity={0.88}
            sizeAttenuation
          />
        </points>

        <lineSegments geometry={network.lineGeometry}>
          <lineBasicMaterial
            color="#A4A6A5"
            transparent
            opacity={0.27}
          />
        </lineSegments>

        <mesh>
          <sphereGeometry args={[2.67, 32, 32]} />
          <meshBasicMaterial
            color="#777B7C"
            wireframe
            transparent
            opacity={0.045}
          />
        </mesh>
      </group>
    </group>
  );
}

export default function NetworkScene({ mode }: { mode: GlobeMode }) {
  const { reducedMotion, finePointer } = useMotionPreferences();

  return (
    <Canvas
      camera={{ position: [0, 0, 7.4], fov: 42 }}
      dpr={[1, 1.5]}
      gl={{ alpha: true, antialias: true }}
      frameloop={reducedMotion ? "demand" : "always"}
    >
      <NetworkSphere
        mode={mode}
        reducedMotion={reducedMotion}
        finePointer={finePointer}
      />
    </Canvas>
  );
}
