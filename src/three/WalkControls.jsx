import { useEffect, useRef } from 'react';
import { useFrame, useThree } from '@react-three/fiber';
import { MathUtils, Vector3 } from 'three';
import { EYE_HEIGHT, RUN_MULTIPLIER, WALK_SPEED } from '../config';
import { canStandAt, distanceToSurface, player } from './navigation';

const LOOK_SPEED = 0.004; // radians per dragged pixel
const TURN_SPEED = 1.8; // radians per second (arrow keys)
const WALL_DISTANCE = 0.35; // how close you can get to a wall

const UP = new Vector3(0, 1, 0);
const move = new Vector3();
const step = new Vector3();
const waist = new Vector3();

// First-person controls for desktop and mobile:
//  - drag (mouse or finger) to look around
//  - click / tap on the floor to walk there (handled in FloorModel)
//  - W A S D to walk, arrow keys to walk and turn, Shift to run
export default function WalkControls() {
  const camera = useThree((s) => s.camera);
  const canvas = useThree((s) => s.gl.domElement);
  const keys = useKeyboard();

  // Drag to look around ("grab the view" like a street-view panorama)
  useEffect(() => {
    let last = null;
    const onDown = (e) => (last = { x: e.clientX, y: e.clientY });
    const onMove = (e) => {
      if (!last) return;
      player.yaw += (e.clientX - last.x) * LOOK_SPEED;
      player.pitch = MathUtils.clamp(player.pitch + (e.clientY - last.y) * LOOK_SPEED, -1.3, 1.3);
      player.targetYaw = null;
      last = { x: e.clientX, y: e.clientY };
    };
    const onUp = () => (last = null);

    canvas.addEventListener('pointerdown', onDown);
    window.addEventListener('pointermove', onMove);
    window.addEventListener('pointerup', onUp);
    window.addEventListener('pointercancel', onUp);
    return () => {
      canvas.removeEventListener('pointerdown', onDown);
      window.removeEventListener('pointermove', onMove);
      window.removeEventListener('pointerup', onUp);
      window.removeEventListener('pointercancel', onUp);
    };
  }, [canvas]);

  useFrame((_, rawDelta) => {
    const delta = Math.min(rawDelta, 0.1); // avoid big jumps after a lag spike
    const pressed = keys.current;
    const isDown = (...codes) => codes.some((code) => pressed.has(code));

    // Arrow keys turn
    const turn = isDown('ArrowLeft') - isDown('ArrowRight');
    if (turn) {
      player.yaw += turn * TURN_SPEED * delta;
      player.targetYaw = null;
    }

    // Keyboard walking (cancels click-to-move)
    const forward = isDown('KeyW', 'ArrowUp') - isDown('KeyS', 'ArrowDown');
    const strafe = isDown('KeyD') - isDown('KeyA');
    if (forward || strafe) {
      player.target = null;
      const speed = WALK_SPEED * (isDown('ShiftLeft', 'ShiftRight') ? RUN_MULTIPLIER : 1);
      move.set(strafe, 0, -forward).normalize().applyAxisAngle(UP, player.yaw);
      walk(move, speed * delta);
    } else if (player.target) {
      // Smoothly walk to the clicked spot: fast at first, slowing down at the end
      move.subVectors(player.target, player.position).setY(0);
      const distance = move.length();
      if (distance < 0.02) {
        player.target = null;
      } else {
        player.position.addScaledVector(move.normalize(), Math.min(distance, Math.max(distance * 4, 1.5) * delta));
      }
    }

    // Smoothly turn to face something (after "go to POI")
    if (player.targetYaw !== null) {
      const diff = Math.atan2(Math.sin(player.targetYaw - player.yaw), Math.cos(player.targetYaw - player.yaw));
      player.yaw += diff * Math.min(1, delta * 4);
      if (Math.abs(diff) < 0.01) player.targetYaw = null;
    }

    camera.position.set(player.position.x, player.position.y + EYE_HEIGHT, player.position.z);
    camera.rotation.set(player.pitch, player.yaw, 0, 'YXZ');
  });

  return null;
}

// Move in `direction` unless a wall is in the way. If blocked, try sliding along the wall.
function walk(direction, distance) {
  waist.set(player.position.x, player.position.y + 1, player.position.z);
  const attempts = [direction, new Vector3(direction.x, 0, 0), new Vector3(0, 0, direction.z)];

  for (const dir of attempts) {
    const length = dir.length();
    if (length < 0.001) continue;
    step.copy(dir).divideScalar(length);
    const free = distanceToSurface(waist, step, distance + WALL_DISTANCE) === Infinity;
    const next = player.position.clone().addScaledVector(step, distance * length);
    if (free && canStandAt(next.x, next.z)) {
      player.position.copy(next);
      return;
    }
  }
}

// Keeps track of which keys are held down (by physical key, so it works with any keyboard layout)
function useKeyboard() {
  const keys = useRef(new Set());
  useEffect(() => {
    const onDown = (e) => {
      if (e.target.closest?.('input, textarea, select')) return; // typing in a form
      keys.current.add(e.code);
    };
    const onUp = (e) => keys.current.delete(e.code);
    const clear = () => keys.current.clear();
    window.addEventListener('keydown', onDown);
    window.addEventListener('keyup', onUp);
    window.addEventListener('blur', clear);
    return () => {
      window.removeEventListener('keydown', onDown);
      window.removeEventListener('keyup', onUp);
      window.removeEventListener('blur', clear);
    };
  }, []);
  return keys;
}
