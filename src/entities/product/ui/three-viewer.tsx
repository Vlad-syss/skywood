"use client";

import { Suspense, useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { OrbitControls, useGLTF, Center, Bounds } from "@react-three/drei";
import type { Group } from "three";

type ThreeViewerProps = {
  modelUrl: string;
  label: string;
};

function Model({ url }: { url: string }) {
  const { scene } = useGLTF(url);
  const ref = useRef<Group>(null);
  useFrame((_, dt) => {
    if (ref.current) ref.current.rotation.y += dt * 0.18;
  });
  return (
    <group ref={ref}>
      <primitive object={scene} />
    </group>
  );
}

function FallbackModel() {
  const ref = useRef<Group>(null);
  useFrame((_, dt) => {
    if (ref.current) ref.current.rotation.y += dt * 0.3;
  });
  return (
    <group ref={ref}>
      <mesh castShadow receiveShadow position={[0, 0.6, 0]}>
        <boxGeometry args={[2.2, 0.1, 1.1]} />
        <meshStandardMaterial color="#8b6f47" roughness={0.6} metalness={0.05} />
      </mesh>
      {[
        [-1, 0, -0.45],
        [1, 0, -0.45],
        [-1, 0, 0.45],
        [1, 0, 0.45],
      ].map((p, i) => (
        <mesh key={i} castShadow receiveShadow position={[p[0], p[1], p[2]]}>
          <boxGeometry args={[0.12, 1.2, 0.12]} />
          <meshStandardMaterial color="#5c4a32" roughness={0.7} />
        </mesh>
      ))}
    </group>
  );
}

export function ThreeViewer({ modelUrl, label }: ThreeViewerProps) {
  return (
    <div
      style={{
        position: "absolute",
        inset: 0,
        background: "linear-gradient(135deg,#ddd0b3 0%,#d4c5a2 100%)",
      }}
    >
      <Canvas
        camera={{ position: [2.2, 1.6, 2.8], fov: 38 }}
        shadows
        gl={{ preserveDrawingBuffer: true }}
        aria-label={`Interactive 3D model: ${label}`}
      >
        <color attach="background" args={["#e6d9b8"]} />
        <ambientLight intensity={0.55} />
        <hemisphereLight args={["#faf8f3", "#5c4a32", 0.45]} />
        <directionalLight
          position={[5, 8, 5]}
          intensity={1.4}
          castShadow
          shadow-mapSize={[1024, 1024]}
        />
        <directionalLight position={[-5, 3, -5]} intensity={0.5} />
        <Suspense fallback={null}>
          <Bounds fit clip observe margin={1.2}>
            <Center>
              {modelUrl.endsWith(".glb") ? <Model url={modelUrl} /> : <FallbackModel />}
            </Center>
          </Bounds>
          <mesh
            rotation={[-Math.PI / 2, 0, 0]}
            position={[0, -1, 0]}
            receiveShadow
          >
            <planeGeometry args={[20, 20]} />
            <shadowMaterial opacity={0.15} />
          </mesh>
        </Suspense>
        <OrbitControls
          enablePan={false}
          minDistance={2}
          maxDistance={6}
          enableDamping
          dampingFactor={0.1}
        />
      </Canvas>
    </div>
  );
}
