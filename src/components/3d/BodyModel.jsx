import { Canvas } from '@react-three/fiber';
import { OrbitControls, Environment } from '@react-three/drei';
import { BodyPart } from './BodyPart';

export default function BodyModel() {
  return (
    <div className="w-full h-[500px] bg-white rounded-2xl overflow-hidden shadow-sm border border-slate-100">
      <Canvas camera={{ position: [0, 0, 5], fov: 50 }}>
        <ambientLight intensity={0.6} />
        <directionalLight position={[5, 10, 5]} intensity={0.8} />
        <Environment preset="city" />
        
        <group position={[0, -0.5, 0]}>
          {/* Head */}
          <BodyPart name="head" position={[0, 2.5, 0]} args={[0.5, 32, 32]} type="sphere" />
          
          {/* Torso / Chest */}
          <BodyPart name="chest" position={[0, 1.2, 0]} args={[1.2, 1.2, 0.6]} type="box" />
          
          {/* Abdomen */}
          <BodyPart name="abdomen" position={[0, 0.1, 0]} args={[1.1, 0.8, 0.55]} type="box" />
          
          {/* Arms */}
          <BodyPart name="left_arm" position={[-0.9, 1.0, 0]} args={[0.3, 1.6, 0.3]} type="box" />
          <BodyPart name="right_arm" position={[0.9, 1.0, 0]} args={[0.3, 1.6, 0.3]} type="box" />
          
          {/* Legs */}
          <BodyPart name="left_leg" position={[-0.3, -1.2, 0]} args={[0.4, 1.8, 0.4]} type="box" />
          <BodyPart name="right_leg" position={[0.3, -1.2, 0]} args={[0.4, 1.8, 0.4]} type="box" />
        </group>

        <OrbitControls enableZoom={false} enablePan={false} minPolarAngle={Math.PI / 4} maxPolarAngle={Math.PI / 1.5} />
      </Canvas>
    </div>
  );
}
