import React, { Component, useEffect, useMemo, useRef, useState } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import * as THREE from 'three';

/**
 * Interactive 3D particle network representing high-dimensional data nodes & signal edges.
 */
function DataConstellation() {
  const groupRef = useRef(null);
  const pointsRef = useRef(null);
  const ringARef = useRef(null);
  const ringBRef = useRef(null);

  const { positions, colors, linePositions } = useMemo(() => {
    const count = 420;
    const pos = new Float32Array(count * 3);
    const col = new Float32Array(count * 3);

    const palette = [
      new THREE.Color('#9B5CFF'),
      new THREE.Color('#42E8FF'),
      new THREE.Color('#FF77C8'),
    ];

    const nodes = [];
    for (let i = 0; i < count; i += 1) {
      // Distribute in an organic spherical shell + core cluster
      const u = Math.random();
      const v = Math.random();
      const theta = u * 2 * Math.PI;
      const phi = Math.acos(2 * v - 1);
      const radius = 2.2 + Math.random() * 3.4;

      const x = radius * Math.sin(phi) * Math.cos(theta);
      const y = radius * Math.sin(phi) * Math.sin(theta) * 0.78;
      const z = radius * Math.cos(phi);

      pos[i * 3] = x;
      pos[i * 3 + 1] = y;
      pos[i * 3 + 2] = z;

      if (i < 130) {
        nodes.push(new THREE.Vector3(x, y, z));
      }

      const c = palette[i % palette.length];
      col[i * 3] = c.r;
      col[i * 3 + 1] = c.g;
      col[i * 3 + 2] = c.b;
    }

    // Connect nearby core nodes with neural filaments
    const segments = [];
    for (let i = 0; i < nodes.length; i += 1) {
      for (let j = i + 1; j < nodes.length; j += 1) {
        const dist = nodes[i].distanceTo(nodes[j]);
        if (dist < 1.65) {
          segments.push(
            nodes[i].x,
            nodes[i].y,
            nodes[i].z,
            nodes[j].x,
            nodes[j].y,
            nodes[j].z
          );
        }
      }
    }

    return {
      positions: pos,
      colors: col,
      linePositions: new Float32Array(segments),
    };
  }, []);

  useFrame((state, delta) => {
    const { pointer, clock } = state;
    const t = clock.getElapsedTime();

    if (groupRef.current) {
      groupRef.current.rotation.y += delta * 0.065;
      groupRef.current.rotation.x = THREE.MathUtils.lerp(
        groupRef.current.rotation.x,
        pointer.y * 0.22,
        0.04
      );
      groupRef.current.rotation.z = THREE.MathUtils.lerp(
        groupRef.current.rotation.z,
        -pointer.x * 0.16,
        0.04
      );
    }

    if (pointsRef.current) {
      pointsRef.current.position.y = Math.sin(t * 0.5) * 0.12;
    }

    if (ringARef.current) {
      ringARef.current.rotation.z = t * 0.14;
      ringARef.current.rotation.x = Math.PI / 2.6 + Math.sin(t * 0.3) * 0.08;
    }

    if (ringBRef.current) {
      ringBRef.current.rotation.z = -t * 0.11;
      ringBRef.current.rotation.y = Math.cos(t * 0.25) * 0.2;
    }
  });

  return (
    <group ref={groupRef} position={[1.1, 0, 0]}>
      <points ref={pointsRef}>
        <bufferGeometry>
          <bufferAttribute
            attach="attributes-position"
            count={positions.length / 3}
            array={positions}
            itemSize={3}
          />
          <bufferAttribute
            attach="attributes-color"
            count={colors.length / 3}
            array={colors}
            itemSize={3}
          />
        </bufferGeometry>
        <pointsMaterial
          size={0.055}
          vertexColors
          transparent
          opacity={0.9}
          sizeAttenuation
          depthWrite={false}
          blending={THREE.AdditiveBlending}
        />
      </points>

      <lineSegments>
        <bufferGeometry>
          <bufferAttribute
            attach="attributes-position"
            count={linePositions.length / 3}
            array={linePositions}
            itemSize={3}
          />
        </bufferGeometry>
        <lineBasicMaterial
          color="#9B5CFF"
          transparent
          opacity={0.18}
          depthWrite={false}
          blending={THREE.AdditiveBlending}
        />
      </lineSegments>

      {/* Orbital Telemetry Rings */}
      <mesh ref={ringARef}>
        <torusGeometry args={[3.15, 0.008, 12, 140]} />
        <meshBasicMaterial color="#42E8FF" transparent opacity={0.35} />
      </mesh>

      <mesh ref={ringBRef} rotation={[Math.PI / 3.4, 0.4, 0]}>
        <torusGeometry args={[2.35, 0.007, 12, 120]} />
        <meshBasicMaterial color="#FF77C8" transparent opacity={0.28} />
      </mesh>
    </group>
  );
}

/**
 * Fallback 2D animated canvas if WebGL is unavailable on a device.
 */
function Canvas2DFallback() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 overflow-hidden bg-[radial-gradient(circle_at_72%_42%,rgba(155,92,255,0.22),transparent_48%),radial-gradient(circle_at_28%_72%,rgba(66,232,255,0.14),transparent_45%)]"
    />
  );
}

class WebGLErrorBoundary extends Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  render() {
    if (this.state.hasError) {
      return <Canvas2DFallback />;
    }
    return this.props.children;
  }
}

export default function HeroParticleField() {
  const [webglSupported, setWebglSupported] = useState(true);

  useEffect(() => {
    try {
      const canvas = document.createElement('canvas');
      const ctx =
        canvas.getContext('webgl') || canvas.getContext('experimental-webgl');
      if (!ctx) setWebglSupported(false);
    } catch {
      setWebglSupported(false);
    }
  }, []);

  if (!webglSupported) {
    return <Canvas2DFallback />;
  }

  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 z-0">
      <WebGLErrorBoundary>
        <Canvas
          camera={{ position: [0, 0, 7.2], fov: 50 }}
          dpr={[1, 1.75]}
          gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
        >
          <ambientLight intensity={0.4} />
          <DataConstellation />
        </Canvas>
      </WebGLErrorBoundary>
    </div>
  );
}
