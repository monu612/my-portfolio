'use client';

import { useMemo, useRef, useState } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { OrbitControls, Text } from '@react-three/drei';
import * as THREE from 'three';
import { PORTFOLIO_DATA } from '@/lib/data';

function Word({ children, position }: { children: string; position: THREE.Vector3 }) {
  const color = new THREE.Color();
  const fontProps = {
    font: '/fonts/Inter-Bold.woff', // Assuming an inter font or standard web font, but Text falls back to default if not provided
    fontSize: 1.5,
    letterSpacing: -0.05,
    lineHeight: 1,
    'material-toneMapped': false,
  };
  const ref = useRef<any>(null);
  const [hovered, setHovered] = useState(false);

  const over = (e: any) => {
    e.stopPropagation();
    setHovered(true);
  };
  const out = () => setHovered(false);

  // Change color on hover
  useFrame(() => {
    if (ref.current) {
      ref.current.material.color.lerp(
        color.set(hovered ? '#34d399' : '#9ca3b0'),
        0.1
      );
    }
  });

  return (
    <Text
      ref={ref}
      onPointerOver={over}
      onPointerOut={out}
      position={position}
      {...fontProps}
    >
      {children}
    </Text>
  );
}

function Cloud({ count = 8, radius = 20 }: { count?: number; radius?: number }) {
  // Combine all skills for the cloud
  const allSkills = useMemo(() => {
    return Object.values(PORTFOLIO_DATA.skills).flat();
  }, []);

  const words = useMemo(() => {
    const temp = [];
    const phi = Math.PI * (3 - Math.sqrt(5)); // golden angle
    for (let i = 0; i < allSkills.length; i++) {
      const y = 1 - (i / (allSkills.length - 1)) * 2; // y goes from 1 to -1
      const radiusAtY = Math.sqrt(1 - y * y); // radius at y
      const theta = phi * i; // golden angle increment

      const x = Math.cos(theta) * radiusAtY;
      const z = Math.sin(theta) * radiusAtY;

      const pos = new THREE.Vector3(x, y, z).multiplyScalar(radius);
      temp.push([pos, allSkills[i]]);
    }
    return temp;
  }, [allSkills, radius]);

  const groupRef = useRef<THREE.Group>(null);

  useFrame(() => {
    if (groupRef.current) {
      groupRef.current.rotation.y += 0.002;
      groupRef.current.rotation.x += 0.001;
    }
  });

  return (
    <group ref={groupRef}>
      {words.map(([pos, word], index) => (
        <Word key={index} position={pos as THREE.Vector3}>
          {word as string}
        </Word>
      ))}
    </group>
  );
}

export default function TechSphere() {
  return (
    <div className="w-full h-[400px] lg:h-[500px] relative cursor-grab active:cursor-grabbing">
      <Canvas camera={{ position: [0, 0, 35], fov: 60 }}>
        <fog attach="fog" args={['#030712', 0, 50]} />
        <ambientLight intensity={1} />
        <Cloud count={8} radius={15} />
        <OrbitControls enableZoom={false} enablePan={false} autoRotate autoRotateSpeed={0.5} />
      </Canvas>
    </div>
  );
}
