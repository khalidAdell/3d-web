"use client";

import type { RefObject } from "react";
import { Suspense, useEffect, useMemo, useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { ContactShadows, Environment, Html, PerspectiveCamera, useGLTF } from "@react-three/drei";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Group, MathUtils, Vector2, Vector3 } from "three";
import Image from "next/image";

gsap.registerPlugin(ScrollTrigger, useGSAP);

type PenSceneProps = {
  mode?: "hero" | "interactive";
  className?: string;
};

type PenModelProps = {
  mode: "hero" | "interactive";
  penRef: RefObject<Group | null>;
  mouseRef: RefObject<Vector2>;
  scrollProgressRef: RefObject<number>;
};

function PenModel({ mode, penRef, mouseRef, scrollProgressRef }: PenModelProps) {
  const { scene } = useGLTF("/assets/ballpoint_pen.glb");
  const model = useMemo(() => scene.clone(), [scene]);
  const targetRotation = useRef(
    new Vector3(mode === "hero" ? -0.08 : 0.14, mode === "hero" ? -0.5 : -0.95, mode === "hero" ? -0.12 : -0.08),
  );
  const targetPosition = useRef(new Vector3(0, mode === "hero" ? -0.05 : -0.2, 0));

  useEffect(() => {
    model.traverse((child) => {
      if ("castShadow" in child) {
        child.castShadow = true;
      }
      if ("receiveShadow" in child) {
        child.receiveShadow = true;
      }
    });
  }, [model]);

  useFrame((state, delta) => {
    if (!penRef.current) {
      return;
    }

    if (mode === "hero") {
      const floatY = Math.sin(state.clock.elapsedTime * 1.1) * 0.06;
      targetRotation.current.set(
        -0.08 + mouseRef.current.y * 0.28,
        -0.55 + mouseRef.current.x * 0.55 + Math.sin(state.clock.elapsedTime * 0.42) * 0.1,
        -0.12 + mouseRef.current.x * 0.14,
      );
      targetPosition.current.set(
        mouseRef.current.x * 0.24,
        -0.05 + floatY + mouseRef.current.y * 0.09,
        mouseRef.current.y * 0.22,
      );
    } else {
      const progress = scrollProgressRef.current;
      targetRotation.current.set(
        MathUtils.lerp(0.14, 0.92, progress) + mouseRef.current.y * 0.2,
        MathUtils.lerp(-0.95, 1.45, progress) + mouseRef.current.x * 0.35,
        MathUtils.lerp(-0.08, -0.46, progress) + mouseRef.current.x * 0.08,
      );
      targetPosition.current.set(
        MathUtils.lerp(0, 0.35, progress) + mouseRef.current.x * 0.18,
        MathUtils.lerp(-0.22, 0.3, progress) + mouseRef.current.y * 0.1,
        MathUtils.lerp(0, 0.55, progress),
      );
    }

    penRef.current.rotation.x = MathUtils.lerp(penRef.current.rotation.x, targetRotation.current.x, 0.08);
    penRef.current.rotation.y = MathUtils.lerp(penRef.current.rotation.y, targetRotation.current.y, 0.08);
    penRef.current.rotation.z = MathUtils.lerp(penRef.current.rotation.z, targetRotation.current.z, 0.08);
    penRef.current.position.x = MathUtils.lerp(penRef.current.position.x, targetPosition.current.x, 0.08);
    penRef.current.position.y = MathUtils.lerp(penRef.current.position.y, targetPosition.current.y, 0.08);
    penRef.current.position.z = MathUtils.lerp(penRef.current.position.z, targetPosition.current.z, 0.08);
    penRef.current.rotation.y += delta * (mode === "hero" ? 0.06 : 0.04);
  });

  return (
    <group
      ref={penRef}
      scale={mode === "hero" ? 2.45 : 3.05}
      position={mode === "hero" ? [0, -0.05, 0] : [0, -0.2, 0]}
      rotation={mode === "hero" ? [-0.08, -0.5, -0.12] : [0.14, -0.95, -0.08]}
    >
      <primitive object={model} />
    </group>
  );
}

export function PenScene({ mode = "hero", className }: PenSceneProps) {
  const wrapperRef = useRef<HTMLDivElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const penRef = useRef<Group>(null);
  const mouseRef = useRef(new Vector2(0, 0));
  const scrollProgressRef = useRef(0);

  useEffect(() => {
    const element = wrapperRef.current;

    if (!element) {
      return;
    }

    const handleMove = (event: PointerEvent) => {
      const rect = element.getBoundingClientRect();
      const x = ((event.clientX - rect.left) / rect.width) * 2 - 1;
      const y = ((event.clientY - rect.top) / rect.height) * 2 - 1;
      mouseRef.current.set(MathUtils.clamp(x, -1, 1), MathUtils.clamp(-y, -1, 1));
    };

    const handleLeave = () => {
      mouseRef.current.set(0, 0);
    };

    element.addEventListener("pointermove", handleMove);
    element.addEventListener("pointerleave", handleLeave);

    return () => {
      element.removeEventListener("pointermove", handleMove);
      element.removeEventListener("pointerleave", handleLeave);
    };
  }, []);

  useGSAP(
    () => {
      if (mode !== "interactive" || !wrapperRef.current || !stageRef.current) {
        return;
      }

      const trigger = ScrollTrigger.create({
        trigger: wrapperRef.current,
        start: "top top",
        end: "+=200%",
        scrub: 0.8,
        pin: stageRef.current,
        onUpdate: (self) => {
          scrollProgressRef.current = self.progress;
        },
      });

      return () => {
        trigger.kill();
      };
    },
    { scope: wrapperRef, dependencies: [mode] },
  );

  return (
    <div ref={wrapperRef} className={className}>
      <div
        ref={stageRef}
        className="relative h-full min-h-[540px] overflow-hidden rounded-[2rem] border border-white/10 bg-[radial-gradient(circle_at_top,rgba(198,167,116,0.16),transparent_36%),linear-gradient(180deg,#10131a_0%,#07090d_100%)]"
      >
            <Image
            src="/assets/paper.png"
            alt=""
            fill
            className="pointer-events-none object-cover opacity-40"
          />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(255,255,255,0.08),transparent_55%)]" />
        <Canvas dpr={[1, 1.75]} gl={{ alpha: true, antialias: true }}>
          <Suspense
            fallback={
              <Html center>
                <div className="flex h-28 w-28 items-center justify-center rounded-full border border-white/10 bg-black/50 backdrop-blur-md">
                  <div className="h-14 w-14 animate-spin rounded-full border border-[var(--color-accent)]/30 border-t-[var(--color-accent)]" />
                </div>
              </Html>
            }
          >
            <PerspectiveCamera makeDefault position={[0, 0.25, 5.2]} fov={28} />
            <ambientLight intensity={1.35} />
            <hemisphereLight intensity={1.25} groundColor="#050608" />
            <directionalLight position={[3, 4, 2]} intensity={3.4} color="#fff3d8" />
            <spotLight position={[-3, 5, 4]} intensity={24} angle={0.42} penumbra={1} color="#ffd8a8" />
            <pointLight position={[0, 0, 3]} intensity={10} color="#8fb1ff" />
            <PenModel
              mode={mode}
              penRef={penRef}
              mouseRef={mouseRef}
              scrollProgressRef={scrollProgressRef}
            />
            <ContactShadows position={[0, -1.65, 0]} opacity={0.45} scale={10} blur={2.8} far={4.5} />
            <Environment files="/assets/studio_small_09_2k.exr" />
          </Suspense>
        </Canvas>
      </div>
    </div>
  );
}

useGLTF.preload("/assets/ballpoint_pen.glb");
