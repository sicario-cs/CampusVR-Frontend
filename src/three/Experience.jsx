import { Suspense, useEffect } from 'react';
import { Canvas } from '@react-three/fiber';
import { XR, useXR } from '@react-three/xr';
import { useAppStore } from '../store';
import { resetPlayer } from './navigation';
import { xrStore } from './xrStore';
import FloorModel from './FloorModel';
import PoiMarkers from './PoiMarkers';
import WalkControls from './WalkControls';
import OverviewControls from './OverviewControls';
import VRPlayer from './VRPlayer';

// The whole 3D scene
export default function Experience() {
  const floor = useAppStore((s) => s.floor);

  useEffect(() => resetPlayer(floor), [floor]);

  return (
    <Canvas className="scene" camera={{ fov: 70, near: 0.05, far: 200 }} dpr={[1, 2]}>
      {/* Light background so small holes in the scan blend with the white walls */}
      <color attach="background" args={['#DCE6F1']} />
      {/* The scan is unlit; these lights are only for the VR controller models */}
      <ambientLight intensity={1.2} />
      <directionalLight position={[2, 5, 3]} intensity={1.5} />
      <XR store={xrStore}>
        {/* Separate boundaries so the markers don't wait for the model (and vice versa) */}
        <Suspense fallback={null}>
          {/* `key` remounts the model when the floor changes */}
          <FloorModel key={floor.id} />
        </Suspense>
        <Suspense fallback={null}>
          <PoiMarkers />
        </Suspense>
        <Controls />
      </XR>
    </Canvas>
  );
}

// Picks the right controls for the current mode
function Controls() {
  const inVR = useXR((s) => s.session != null);
  const mode = useAppStore((s) => s.mode);

  return (
    <>
      <VRPlayer />
      {!inVR && mode === 'walk' && <WalkControls />}
      {!inVR && mode === 'overview' && <OverviewControls />}
    </>
  );
}
