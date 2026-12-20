// Floors available in the explorer. To add a new floor: put its .glb in /public/models
// and add an entry here (the `id` must match the `floor` field of its POIs in the database).
export const FLOORS = [
  {
    id: 'building-c-3',
    name: { en: 'Building C · Floor 3', ar: 'مبنى C · الطابق الثالث' },
    modelUrl: '/models/building-c-3.glb',
    floorY: -1.25, // height of the floor surface inside the model (meters)
    ceilingCutY: 0.9, // in overview mode everything above this height is hidden
    spawn: { x: 1, z: -3, yaw: 0 }, // where the visitor starts (yaw 0 = looking towards -Z)
  },
  {
    id: 'korean-4',
    name: { en: 'Korean Building · Floor 4', ar: 'المبنى الكوري · الطابق الرابع' },
    modelUrl: '/models/korean-4.glb',
    floorY: -1.3,
    ceilingCutY: 0.85,
    spawn: { x: -9, z: 10, yaw: 0 },
  },
];

export const EYE_HEIGHT = 1.6; // meters above the floor
export const WALK_SPEED = 2; // meters per second
export const RUN_MULTIPLIER = 2;
export const POI_NEAR_DISTANCE = 3; // POI details open automatically within this distance
