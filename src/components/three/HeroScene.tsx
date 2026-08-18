"use client";

import { Canvas } from "@react-three/fiber";
import { Suspense } from "react";
import { FloatingSphere } from "./FloatingSphere";
import { ParticleField } from "./ParticleField";

export function HeroScene() {
  return (
    <div className="absolute inset-0 -z-0">
      <Canvas
        camera={{ position: [0, 0, 6], fov: 60 }}
        dpr={[1, 1.5]}
        gl={{ antialias: true, alpha: true }}
        style={{ background: "transparent" }}
      >
        <Suspense fallback={null}>
          <ambientLight intensity={0.3} />
          <pointLight position={[10, 10, 10]} intensity={0.8} color="#22D3EE" />
          <pointLight position={[-10, -10, -5]} intensity={0.5} color="#A78BFA" />
          <FloatingSphere />
          <ParticleField count={200} />
        </Suspense>
      </Canvas>
    </div>
  );
}
