import { useEffect, useMemo } from 'react';
import { Bvh, useGLTF } from '@react-three/drei';
import { useThree } from '@react-three/fiber';
import { MeshBasicMaterial, Plane, Vector3 } from 'three';
import { useAppStore } from '../store';
import { setFloorObject } from './navigation';
import { MODES } from './modes';

const isPoiObject = (object) => {
  for (let o = object; o; o = o.parent) if (o.userData.poiId) return true;
  return false;
};

export default function FloorModel() {
  const floor = useAppStore((s) => s.floor);
  const mode = MODES[useAppStore((s) => s.mode)];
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
      if (child.isMesh) child.material.clippingPlanes = mode.hideCeiling ? ceilingCut : null;
    });
  }, [mode, scene, gl, ceilingCut]);

  const handleClick = (e) => {
    if (e.delta > 5) return; // the mouse was dragged (looking around), not clicked
    if (e.intersections?.some((hit) => isPoiObject(hit.object))) return; // a POI marker handles it
    e.stopPropagation();

    const point = mode.pickPoint(e, floor);
    if (!point) return;

    // While an admin is adding/editing a POI, a click on the floor sets its position
    const { draft, setDraftPosition, setMode } = useAppStore.getState();
    if (draft) setDraftPosition(point);
    else mode.goTo(point, setMode);
  };

  return (
    <Bvh firstHitOnly>
      <primitive object={scene} onClick={handleClick} />
    </Bvh>
  );
}
