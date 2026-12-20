import { Suspense, useEffect } from 'react';
import { Canvas } from '@react-three/fiber';
import { useAppStore } from '../store';
import { resetPlayer } from './navigation';
import FloorModel from './FloorModel';
import PoiMarkers from './PoiMarkers';
import WalkControls from './WalkControls';
import OverviewControls from './OverviewControls';

// The whole 3D scene
export default function Experience() {
  const floor = useAppStore((s) => s.floor);

  useEffect(() => resetPlayer(floor), [floor]);

  return (
    <Canvas className="scene" camera={{ fov: 70, near: 0.05, far: 200 }} dpr={[1, 2]}>
      {/* Light background so small holes in the scan blend with the white walls */}
      <color attach="background" args={['#DCE6F1']} />
      {/* Separate boundaries so the markers don't wait for the model (and vice versa) */}
      <Suspense fallback={null}>
        {/* `key` remounts the model when the floor changes */}
        <FloorModel key={floor.id} />
      </Suspense>
      <Suspense fallback={null}>
        <PoiMarkers />
      </Suspense>
      <Controls />
    </Canvas>
  );
}

// Picks the right controls for the current mode
function Controls() {
  const mode = useAppStore((s) => s.mode);
  return mode === 'walk' ? <WalkControls /> : <OverviewControls />;
}
