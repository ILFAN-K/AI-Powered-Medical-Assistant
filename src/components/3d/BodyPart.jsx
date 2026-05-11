import { useRef, useState } from 'react';
import { useSymptomStore } from '../../store/symptomStore';
import { useCursor } from '@react-three/drei';

export function BodyPart({ name, position, args, type = 'box' }) {
  const mesh = useRef();
  const [hovered, setHover] = useState(false);
  const selectedBodyParts = useSymptomStore(state => state.selectedBodyParts);
  const toggleBodyPart = useSymptomStore(state => state.toggleBodyPart);

  const isSelected = selectedBodyParts.includes(name);

  useCursor(hovered);

  // Red for selected, blue for hover, default medical slate
  const color = isSelected ? '#ef4444' : hovered ? '#60a5fa' : '#cbd5e1';

  return (
    <mesh
      ref={mesh}
      position={position}
      onClick={(e) => {
        e.stopPropagation();
        toggleBodyPart(name);
      }}
      onPointerOver={(e) => {
        e.stopPropagation();
        setHover(true);
      }}
      onPointerOut={() => setHover(false)}
    >
      {type === 'box' ? (
        <boxGeometry args={args} />
      ) : (
        <sphereGeometry args={args} />
      )}
      <meshStandardMaterial color={color} roughness={0.4} metalness={0.1} />
    </mesh>
  );
}
