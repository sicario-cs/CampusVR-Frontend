import { useEffect, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { XROrigin, useXR, useXRInputSourceState } from '@react-three/xr';
import { Euler, Quaternion, Vector3 } from 'three';
import { useAppStore } from '../store';
import { WALK_SPEED } from '../config';
import { canStandAt, distanceToSurface, player } from './navigation';

const SNAP_ANGLE = Math.PI / 4; // 45° per snap turn (more comfortable than smooth turning)
const DEAD_ZONE = 0.2;

const UP = new Vector3(0, 1, 0);
const head = new Vector3();
const move = new Vector3();
const waist = new Vector3();
const headRotation = new Quaternion();
const euler = new Euler(0, 0, 0, 'YXZ');

// Movement inside the Meta Quest:
//  - left thumbstick: walk in the direction you're looking
//  - right thumbstick left/right: snap turn
//  - point at the floor and press the trigger: teleport there (click handled in FloorModel)
export default function VRPlayer() {
  const originRef = useRef();
  const session = useXR((s) => s.session);
  const leftController = useXRInputSourceState('controller', 'left');
  const rightController = useXRInputSourceState('controller', 'right');
  const snapReady = useRef(true);

  // When VR starts, place the visitor where they were on the screen
  useEffect(() => {
    if (!session) return;
    useAppStore.getState().setMode('walk');
    originRef.current.position.copy(player.position);
    originRef.current.rotation.set(0, player.yaw, 0);
  }, [session]);

  useFrame((state, rawDelta) => {
    if (!session) return;
    const delta = Math.min(rawDelta, 0.1);
    const origin = originRef.current;
    state.gl.xr.getCamera().getWorldPosition(head);

    // Teleport requested by clicking the floor / a POI
    if (player.target) {
      origin.position.x += player.target.x - head.x;
      origin.position.z += player.target.z - head.z;
      player.target = null;
      player.targetYaw = null;
    }

    // Right stick: snap turn around the head
    const turnX = rightController?.gamepad['xr-standard-thumbstick']?.xAxis ?? 0;
    if (Math.abs(turnX) < DEAD_ZONE) {
      snapReady.current = true;
    } else if (snapReady.current) {
      snapReady.current = false;
      const angle = turnX > 0 ? -SNAP_ANGLE : SNAP_ANGLE;
      origin.position.sub(head).applyAxisAngle(UP, angle).add(head);
      origin.rotation.y += angle;
    }

    // Left stick: walk where you're looking, stopping at walls
    const stick = leftController?.gamepad['xr-standard-thumbstick'];
    const x = stick?.xAxis ?? 0;
    const y = stick?.yAxis ?? 0;
    if (Math.hypot(x, y) > DEAD_ZONE) {
      euler.setFromQuaternion(state.gl.xr.getCamera().getWorldQuaternion(headRotation));
      move
        .set(x, 0, y)
        .applyAxisAngle(UP, euler.y)
        .multiplyScalar(WALK_SPEED * delta);
      const distance = move.length();
      waist.set(head.x, player.position.y + 1, head.z);
      const free = distanceToSurface(waist, move.clone().normalize(), distance + 0.3) === Infinity;
      if (free && canStandAt(head.x + move.x, head.z + move.z)) {
        origin.position.add(move);
      }
    }

    // Share the position so POIs, the overview marker and the desktop view stay in sync
    state.gl.xr.getCamera().getWorldPosition(head);
    player.position.x = head.x;
    player.position.z = head.z;
    euler.setFromQuaternion(state.gl.xr.getCamera().getWorldQuaternion(headRotation));
    player.yaw = euler.y;
  });

  return <XROrigin ref={originRef} />;
}
