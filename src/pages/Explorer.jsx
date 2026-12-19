import Experience from '../three/Experience';
import TopBar from '../ui/TopBar';
import { BottomBar, LoadingScreen } from '../ui/Overlays';

// The 3D tour: the scene plus the HTML panels on top of it
export default function Explorer() {
  return (
    <div className="app">
      <Experience />
      <TopBar />
      <BottomBar />
      <LoadingScreen />
    </div>
  );
}
