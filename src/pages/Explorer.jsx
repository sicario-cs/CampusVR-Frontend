import { useEffect } from 'react';
import { useAppStore } from '../store';
import Experience from '../three/Experience';
import TopBar from '../ui/TopBar';
import PlacesPanel from '../ui/PlacesPanel';
import PoiDetails from '../ui/PoiDetails';
import PoiForm from '../ui/PoiForm';
import { BottomBar, LoadingScreen } from '../ui/Overlays';

// The 3D tour: the scene plus the HTML panels on top of it
export default function Explorer() {
  const floorId = useAppStore((s) => s.floor.id);
  const loadPois = useAppStore((s) => s.loadPois);

  useEffect(() => {
    loadPois(floorId);
  }, [floorId, loadPois]);

  return (
    <div className="app">
      <Experience />
      <TopBar />
      <PlacesPanel />
      <PoiDetails />
      <PoiForm />
      <BottomBar />
      <LoadingScreen />
    </div>
  );
}
