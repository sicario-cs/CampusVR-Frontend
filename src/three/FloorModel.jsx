import { useEffect, useMemo } from 'react';
import { Bvh, useGLTF } from '@react-three/drei';
import { useThree } from '@react-three/fiber';
import { MeshBasicMaterial, Plane, Vector3 } from 'three';
import { useAppStore } from '../store';
import { canStandAt, setFloorObject, teleport, walkTowards } from './navigation';

const isPoiObject = (object) => {
  for (let o = object; o; o = o.parent) if (o.userData.poiId) return true;
  return false;
};

export default function FloorModel() {
  const floor = useAppStore((s) => s.floor);
  const mode = useAppStore((s) => s.mode);
  const gl = useThree((s) => s.gl);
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

  // In overview mode we cut the ceiling off so the floor plan is visible from above
  const ceilingCut = useMemo(() => [new Plane(new Vector3(0, -1, 0), floor.ceilingCutY)], [floor]);
  useEffect(() => {
    gl.localClippingEnabled = true;
    scene.traverse((child) => {
      if (child.isMesh) child.material.clippingPlanes = mode === 'overview' ? ceilingCut : null;
    });
  }, [mode, scene, gl, ceilingCut]);

  const floorPlane = useMemo(() => new Plane(new Vector3(0, 1, 0), -floor.floorY), [floor]);

  const handleClick = (e) => {
    if (e.delta > 5) return; // the mouse was dragged (looking around), not clicked
    if (e.intersections?.some((hit) => isPoiObject(hit.object))) return; // a POI marker handles it
    e.stopPropagation();

    // While an admin is adding/editing a POI, a click on the floor sets its position
    const { draft, setDraftPosition, setMode } = useAppStore.getState();

    if (mode === 'overview') {
      // The ceiling is hidden but still "there", so use the floor plane instead of the hit point
      const point = e.ray?.intersectPlane(floorPlane, new Vector3());
      if (!point || !canStandAt(point.x, point.z)) return;
      if (draft) {
        setDraftPosition(point);
      } else {
        teleport(point.x, point.z);
        setMode('walk');
      }
    } else if (e.point.y < floor.floorY + 0.4) {
      // Only react to clicks on the floor (not walls or furniture)
      if (draft) setDraftPosition(e.point);
      else walkTowards(e.point.x, e.point.z);
    }
  };

  return (
    <Bvh firstHitOnly>
      <primitive object={scene} onClick={handleClick} />
    </Bvh>
  );
}
