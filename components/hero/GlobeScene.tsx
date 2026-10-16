"use client";

import { Suspense, useEffect, useMemo, useRef, useState } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { useTexture } from "@react-three/drei";
import * as THREE from "three";
import gsap from "gsap";
import { ASCII_FRAGMENT, ASCII_VERTEX } from "./asciiShader";

const GLOBE_SCALE = 4.38;
const GLOBE_POSITION: [number, number, number] = [-0.08, -1.85, 0];
const CHAR_COLOR = new THREE.Color("#CDC8C7");

/** Deterministic pseudo-continent noise so land dots cluster like the GLB. */
function landness(x: number, y: number, z: number) {
  const a = Math.sin(x * 3.1 + 1.3) * Math.cos(y * 2.7 - 0.7);
  const b = Math.sin(z * 3.9 + 2.1) * Math.cos(x * 2.2 + 0.4);
  const c = Math.sin((x + z) * 5.3 - 1.1) * 0.5;
  return a + b + c;
}

function ProceduralGlobe({ count = 4200 }: { count?: number }) {
  const { positions, colors } = useMemo(() => {
    const pos = new Float32Array(count * 3);
    const col = new Float32Array(count * 3);
    const golden = Math.PI * (3 - Math.sqrt(5));
    for (let i = 0; i < count; i++) {
      const y = 1 - (i / (count - 1)) * 2;
      const r = Math.sqrt(1 - y * y);
      const theta = golden * i;
      const x = Math.cos(theta) * r;
      const z = Math.sin(theta) * r;
      const land = landness(x, y, z) > 0.55;
      const jitter = land ? 0.004 : 0.012;
      pos[i * 3] = x * (1 + (Math.random() - 0.5) * jitter);
      pos[i * 3 + 1] = y * (1 + (Math.random() - 0.5) * jitter);
      pos[i * 3 + 2] = z * (1 + (Math.random() - 0.5) * jitter);
      const v = land ? 1 : 0.35;
      col[i * 3] = v;
      col[i * 3 + 1] = v;
      col[i * 3 + 2] = v;
    }
    return { positions: pos, colors: col };
  }, [count]);

  return (
    <points>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
        <bufferAttribute attach="attributes-color" args={[colors, 3]} />
      </bufferGeometry>
      <pointsMaterial size={0.011} vertexColors sizeAttenuation depthWrite={false} />
    </points>
  );
}

function Globe() {
  const ref = useRef<THREE.Group>(null);
  useFrame((_, delta) => {
    if (ref.current) ref.current.rotation.y += 0.3 * delta;
  });
  return (
    <group ref={ref} position={GLOBE_POSITION}>
      <group scale={GLOBE_SCALE}>
        <ProceduralGlobe />
        <ProceduralGlobe count={900} />
      </group>
    </group>
  );
}

/** Manual render loop: scene → render target → ASCII quad → screen. */
function AsciiPost() {
  const { gl, size, scene, camera } = useThree();
  const [postScene, postCamera, quad] = useMemo(() => {
    const s = new THREE.Scene();
    const c = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1);
    const mesh = new THREE.Mesh(new THREE.PlaneGeometry(1, 1));
    s.add(mesh);
    return [s, c, mesh];
  }, []);

  const rt = useMemo(
    () => new THREE.WebGLRenderTarget(1, 1, { samples: 0 }),
    []
  );

  const atlas = useTexture("/ascii-three.svg");
  const material = useMemo(
    () =>
      new THREE.ShaderMaterial({
        vertexShader: ASCII_VERTEX,
        fragmentShader: ASCII_FRAGMENT,
        transparent: true,
        uniforms: {
          tScene: { value: rt.texture },
          tChars: { value: atlas },
          uResolution: { value: new THREE.Vector2(1, 1) },
          uPixelSize: { value: 20 },
          uCharCount: { value: 9 },
          uDiscardThreshold: { value: 0.01 },
          uVScaleY: { value: 0.8 },
          uColor: { value: CHAR_COLOR.clone() },
        },
      }),
    [rt, atlas]
  );

  useEffect(() => {
    quad.material = material;
  }, [quad, material]);

  useEffect(() => {
    const buf = new THREE.Vector2();
    gl.getDrawingBufferSize(buf);
    rt.setSize(buf.x, buf.y);
    (material.uniforms.uResolution.value as THREE.Vector2).set(buf.x, buf.y);
  }, [gl, size, rt, material]);

  useEffect(() => {
    return () => {
      rt.dispose();
      material.dispose();
      quad.geometry.dispose();
    };
  }, [rt, material, quad]);

  useFrame(() => {
    gl.setRenderTarget(rt);
    gl.clear();
    gl.render(scene, camera);
    gl.setRenderTarget(null);
    gl.render(postScene, postCamera);
  }, 1);

  return null;
}

function Ticker() {
  const invalidate = useThree((s) => s.invalidate);
  useEffect(() => {
    const tick = () => invalidate();
    gsap.ticker.add(tick);
    return () => gsap.ticker.remove(tick);
  }, [invalidate]);
  return null;
}

export function GlobeScene() {
  const [webglOk, setWebglOk] = useState(true);
  useEffect(() => {
    try {
      const c = document.createElement("canvas");
      setWebglOk(!!(c.getContext("webgl2") || c.getContext("webgl")));
    } catch {
      setWebglOk(false);
    }
  }, []);
  if (!webglOk) return null;

  return (
    <Canvas
      dpr={[1, 2]}
      frameloop="never"
      flat
      gl={{
        antialias: false,
        alpha: true,
        preserveDrawingBuffer: true,
        powerPreference: "high-performance",
      }}
      camera={{ position: [0, 0, 5], fov: 50 }}
      style={{ pointerEvents: "none" }}
    >
      <Ticker />
      <Globe />
      <Suspense fallback={null}>
        <AsciiPost />
      </Suspense>
    </Canvas>
  );
}
