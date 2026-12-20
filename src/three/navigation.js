import { Raycaster, Vector3 } from 'three';

// Where the visitor is. Shared by the desktop controls and the VR controls.
// It is a plain object (not React state) because it changes every frame.
export const player = {
  position: new Vector3(), // feet position: x/z on the floor, y = floor height
  yaw: 0, // horizontal look direction (radians, 0 = looking towards -Z)
  pitch: 0, // vertical look direction (radians)
  target: null, // Vector3 the visitor is walking to (click-to-move / go to POI)
  targetYaw: null, // direction to face once the target is reached
};

export function resetPlayer(floor) {
  player.position.set(floor.spawn.x, floor.floorY, floor.spawn.z);
  player.yaw = floor.spawn.yaw;
  player.pitch = 0;
  player.target = null;
  player.targetYaw = null;
}

// Walk smoothly to a spot on the floor, optionally turning to face `lookAt`.
export function moveTo(x, z, lookAt) {
  player.target = new Vector3(x, player.position.y, z);
  player.targetYaw = lookAt ? yawTowards(player.target, lookAt) : null;
}

// Walk towards a clicked spot, but stop before hitting a wall or furniture on the way.
export function walkTowards(x, z) {
  const KEEP_AWAY = 0.5;
  tmpOrigin.set(player.position.x, player.position.y + 1, player.position.z);
  tmpDir.set(x - player.position.x, 0, z - player.position.z);
  const length = tmpDir.length();
  if (length < 0.01) return;
  tmpDir.divideScalar(length);
  const clear = distanceToSurface(tmpOrigin, tmpDir, length + KEEP_AWAY);
  const distance = clear === Infinity ? length : Math.max(0, clear - KEEP_AWAY);
  moveTo(player.position.x + tmpDir.x * distance, player.position.z + tmpDir.z * distance);
}

// Jump to a spot instantly, facing the most open direction (so you don't land facing a wall).
export function teleport(x, z) {
  player.position.set(x, player.position.y, z);
  player.target = null;
  player.targetYaw = null;
  player.pitch = 0;

  let bestDistance = -1;
  for (let i = 0; i < 16; i++) {
    const yaw = (i / 16) * Math.PI * 2;
    tmpOrigin.set(x, player.position.y + 1.5, z);
    tmpDir.set(-Math.sin(yaw), 0, -Math.cos(yaw));
    const distance = Math.min(distanceToSurface(tmpOrigin, tmpDir, 15), 15);
    if (distance > bestDistance) {
      bestDistance = distance;
      player.yaw = yaw;
    }
  }
}

// Yaw that makes someone standing at `from` look at `to`.
export function yawTowards(from, to) {
  return Math.atan2(-(to.x - from.x), -(to.z - from.z));
}

// ---------------------------------------------------------------------------
// Collision helpers. They raycast against the floor model (accelerated by a BVH).

let floorObject = null;
export function setFloorObject(object) {
  floorObject = object;
}
export function getFloorObject() {
  return floorObject;
}

const raycaster = new Raycaster();
raycaster.firstHitOnly = true;
const DOWN = new Vector3(0, -1, 0);
const tmpOrigin = new Vector3();
const tmpDir = new Vector3();

// Distance from `origin` to the first surface in `direction`, or Infinity.
export function distanceToSurface(origin, direction, maxDistance) {
  if (!floorObject) return Infinity;
  raycaster.set(origin, direction);
  raycaster.far = maxDistance;
  const hit = raycaster.intersectObject(floorObject, true)[0];
  return hit ? hit.distance : Infinity;
}

// True when there is walkable floor (not a table, not empty space) under x/z.
export function canStandAt(x, z) {
  if (!floorObject) return true;
  const floorY = player.position.y;
  tmpOrigin.set(x, floorY + 1, z);
  const distance = distanceToSurface(tmpOrigin, DOWN, 1.5);
  return Math.abs(tmpOrigin.y - distance - floorY) < 0.3;
}

// True when a straight walk at waist height from `from` to `to` hits nothing.
export function isPathClear(from, to) {
  tmpOrigin.set(from.x, player.position.y + 1, from.z);
  tmpDir.set(to.x - from.x, 0, to.z - from.z);
  const length = tmpDir.length();
  if (length < 0.001) return true;
  tmpDir.divideScalar(length);
  return distanceToSurface(tmpOrigin, tmpDir, length) === Infinity;
}

// Walk to a spot ~1.8 m in front of a POI, choosing the side closest to the visitor
// that has a clear view of the POI, and face it.
export function goToPoi(poi) {
  const poiPos = new Vector3(poi.position.x, player.position.y, poi.position.z);
  const DISTANCE = 1.8;
  let best = null;
  let bestScore = Infinity;

  for (let i = 0; i < 8; i++) {
    const angle = (i / 8) * Math.PI * 2;
    const spot = new Vector3(poiPos.x + Math.cos(angle) * DISTANCE, poiPos.y, poiPos.z + Math.sin(angle) * DISTANCE);
    if (!canStandAt(spot.x, spot.z) || !isPathClear(poiPos, spot)) continue;
    const score = spot.distanceTo(player.position);
    if (score < bestScore) {
      bestScore = score;
      best = spot;
    }
  }

  const destination = best ?? poiPos;
  moveTo(destination.x, destination.z, best ? poiPos : null);
}
