import { useRef, useState } from 'react';
import { Billboard, Text, useCursor } from '@react-three/drei';
import { useFrame } from '@react-three/fiber';
import { useXR } from '@react-three/xr';
import { useAppStore } from '../store';
import { useTranslation } from '../i18n';
import { POI_NEAR_DISTANCE } from '../config';
import { goToPoi, player } from './navigation';

const COLOR = '#1D6FB8'; // PPU blue
const SELECTED_COLOR = '#10375C'; // PPU navy
const DRAFT_COLOR = '#C72127'; // PPU red: the place an admin is adding or editing

export default function PoiMarkers() {
  const pois = useAppStore((s) => s.pois);
  const selectedPoiId = useAppStore((s) => s.selectedPoiId);
  const draft = useAppStore((s) => s.draft);
  const nearbyRef = useRef(null);

  // Open the details of a POI automatically when the visitor walks close to it
  useFrame(() => {
    const { mode, selectedPoiId: current, selectPoi } = useAppStore.getState();
    if (mode !== 'walk') return;

    let nearest = null;
    let nearestDistance = POI_NEAR_DISTANCE;
    for (const poi of pois) {
      const distance = Math.hypot(poi.position.x - player.position.x, poi.position.z - player.position.z);
      if (distance < nearestDistance) {
        nearest = poi._id;
        nearestDistance = distance;
      }
    }

    if (nearest !== nearbyRef.current) {
      if (nearest) selectPoi(nearest);
      else if (current === nearbyRef.current) selectPoi(null); // walked away
      nearbyRef.current = nearest;
    }
  });

  return (
    <>
      {pois
        .filter((poi) => poi._id !== draft?._id) // the one being edited is shown as the draft marker
        .map((poi) => (
          <PoiMarker key={poi._id} poi={poi} selected={poi._id === selectedPoiId} />
        ))}
      {draft?.position && <DraftMarker position={draft.position} />}
    </>
  );
}

function DraftMarker({ position }) {
  return (
    <group position={[position.x, position.y, position.z]}>
      <mesh position-y={0.03} rotation-x={-Math.PI / 2}>
        <ringGeometry args={[0.3, 0.42, 48]} />
        <meshBasicMaterial color={DRAFT_COLOR} />
      </mesh>
      <Billboard position-y={2.1}>
        <mesh>
          <circleGeometry args={[0.13, 32]} />
          <meshBasicMaterial color={DRAFT_COLOR} />
        </mesh>
      </Billboard>
    </group>
  );
}

function PoiMarker({ poi, selected }) {
  const { loc } = useTranslation();
  const inVR = useXR((s) => s.session != null);
  const [hovered, setHovered] = useState(false);
  useCursor(hovered); // pointer cursor on hover
  const color = selected || hovered ? SELECTED_COLOR : COLOR;

  const handleClick = (e) => {
    e.stopPropagation();
    const { mode, setMode, selectPoi } = useAppStore.getState();
    selectPoi(poi._id);
    // In VR, or when picked from the overview, take the visitor there
    if (inVR || mode === 'overview') {
      setMode('walk');
      goToPoi(poi);
    }
  };

  return (
    <group
      position={[poi.position.x, poi.position.y, poi.position.z]}
      userData={{ poiId: poi._id }}
      onClick={handleClick}
      onPointerOver={(e) => (e.stopPropagation(), setHovered(true))}
      onPointerOut={() => setHovered(false)}
    >
      {/* Ring on the floor */}
      <mesh position-y={0.03} rotation-x={-Math.PI / 2}>
        <ringGeometry args={[0.3, 0.42, 48]} />
        <meshBasicMaterial color={color} transparent opacity={0.85} />
      </mesh>

      {/* Floating pin + name, always facing the camera */}
      <Billboard position-y={2.1}>
        <mesh>
          <circleGeometry args={[0.13, 32]} />
          <meshBasicMaterial color={color} />
        </mesh>
        <Text position-y={0.22} fontSize={0.17} anchorY="bottom" outlineWidth={0.012} outlineColor="#10375C">
          {loc(poi.name)}
        </Text>
        {/* There is no HTML panel inside VR, so show the description in 3D */}
        {inVR && selected && loc(poi.description) && (
          <Text
            position-y={-0.22}
            fontSize={0.09}
            maxWidth={1.6}
            textAlign="center"
            anchorY="top"
            outlineWidth={0.008}
            outlineColor="#10375C"
          >
            {loc(poi.description)}
          </Text>
        )}
      </Billboard>
    </group>
  );
}
