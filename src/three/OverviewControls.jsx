import { useEffect, useMemo, useRef } from 'react';
import { OrbitControls } from '@react-three/drei';
import { useFrame, useThree } from '@react-three/fiber';
import { Box3, Vector3 } from 'three';
import { useAppStore } from '../store';
import { getFloorObject, player } from './navigation';

// "Doll house" view: orbit around the floor from above (the ceiling is cut off in FloorModel).
export default function OverviewControls() {
  const camera = useThree((s) => s.camera);
  const floorY = useAppStore((s) => s.floor.floorY);

  // Frame the whole floor, whatever its size
  const { center, size } = useMemo(() => {
    const object = getFloorObject();
    if (!object) return { center: new Vector3(), size: 25 };
    const box = new Box3().setFromObject(object);
    return { center: box.getCenter(new Vector3()), size: Math.max(box.max.x - box.min.x, box.max.z - box.min.z) };
  }, []);

  useEffect(() => {
    camera.position.set(center.x, floorY + size * 0.8, center.z + size * 0.35);
  }, [camera, center, size, floorY]);

  return (
    <>
      <OrbitControls
        makeDefault
        target={[center.x, floorY, center.z]}
        enableDamping
        minDistance={4}
        maxDistance={size * 2}
        maxPolarAngle={Math.PI * 0.45} // don't go below the floor
      />
      <PlayerMarker />
    </>
  );
}

// Red "you are here" arrow on the floor
function PlayerMarker() {
  const ref = useRef();
  useFrame(() => {
    ref.current.position.copy(player.position);
    ref.current.rotation.y = player.yaw;
  });

  return (
    <group ref={ref}>
      <mesh position-y={0.05} rotation-x={-Math.PI / 2}>
        <circleGeometry args={[0.3, 32]} />
        <meshBasicMaterial color="#C72127" />
      </mesh>
      <mesh position={[0, 0.06, -0.45]} rotation-x={-Math.PI / 2}>
        <coneGeometry args={[0.18, 0.35, 16]} />
        <meshBasicMaterial color="#C72127" />
      </mesh>
    </group>
  );
}
