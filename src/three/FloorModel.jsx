import { useEffect, useMemo } from 'react';
import { Bvh, useGLTF } from '@react-three/drei';
import { MeshBasicMaterial } from 'three';
import { useAppStore } from '../store';
import { setFloorObject, walkTowards } from './navigation';

export default function FloorModel() {
  const floor = useAppStore((s) => s.floor);
  const { scene } = useGLTF(floor.modelUrl);

  // Scanned models already have the lighting baked into their textures,
  // so we render them unlit (looks right and is much cheaper on Quest).
  useMemo(() => {
    scene.traverse((child) => {
      if (child.isMesh && !child.material.isMeshBasicMaterial) {
        const old = child.material;
        child.material = new MeshBasicMaterial({ map: old.map });
        old.dispose();
      }
    });
  }, [scene]);

  // Used by the walking controls for collisions
  useEffect(() => {
    setFloorObject(scene);
    return () => setFloorObject(null);
  }, [scene]);

  const handleClick = (e) => {
    if (e.delta > 5) return; // the mouse was dragged (looking around), not clicked
    e.stopPropagation();

    // Only react to clicks on the floor (not walls or furniture)
    if (e.point.y < floor.floorY + 0.4) walkTowards(e.point.x, e.point.z);
  };

  return (
    <Bvh firstHitOnly>
      <primitive object={scene} onClick={handleClick} />
    </Bvh>
  );
}
