import { useFrame } from '@react-three/fiber';
import { useRef } from 'react';
import * as THREE from 'three';
import { useAtomStore } from '../../store/useAtomStore';
import { getPositionForIndex } from './src/functions/getPositionForIndex'; 

export const Nucleus = () => {
  const groupRef = useRef<THREE.Group>(null);
  const { protons, neutrons, quality } = useAtomStore();

  const segments = quality === 'high' ? 32 : 16;
  const total = protons + neutrons;

  // Благодаря React Compiler, этот массив НЕ будет пересоздаваться при каждом рендере.
  // Он автоматически мемоизируется.
  const nucleons = Array.from({ length: total }).map((_, i) => {
    const isProton = i < protons;
    return {
      id: i,
      position: getPositionForIndex(i, total),
      color: isProton ? '#ff3300' : '#4444ff',
    };
  });

  useFrame((state) => {
    if (!groupRef.current) return;
    
    const time = state.clock.getElapsedTime();
    // Эффект вибрации (растет с количеством протонов)
    const shake = (protons / 118) * 0.2;
    
    groupRef.current.position.x = Math.sin(time * 20) * shake;
    groupRef.current.position.y = Math.cos(time * 23) * shake;
  });

  return (
    <group ref={groupRef}>
      {nucleons.map((n) => (
        <mesh key={n.id} position={n.position}>
          {/* Радиус нуклона 0.3 — подбирай под spacing в функции getPositionForIndex */}
          <sphereGeometry args={[0.3, segments, segments]} />
          <meshStandardMaterial 
            color={n.color} 
            emissive={n.color} 
            emissiveIntensity={0.3} 
            roughness={0.4}
            metalness={0.1}
          />
        </mesh>
      ))}
      
      {/* Динамический свет ядра */}
      <pointLight 
        intensity={protons > 50 ? 15 : 5} 
        color={protons > 80 ? "#ffaa00" : "#ffffff"} 
        distance={10} 
      />
    </group>
  );
};