// Floors available in the explorer. To add a new floor: put its .glb in /public/models
// and add an entry here (the `id` must match the `floor` field of its POIs in the database).
export const FLOORS = [
  {
    id: 'building-c-3',
    name: { en: 'Building C · Floor 3', ar: 'مبنى C · الطابق الثالث' },
    modelUrl: '/models/building-c-3.glb',
    floorY: -1.25, // height of the floor surface inside the model (meters)
    spawn: { x: 1, z: -3, yaw: 0 }, // where the visitor starts (yaw 0 = looking towards -Z)
  },
];

export const EYE_HEIGHT = 1.6; // meters above the floor
export const WALK_SPEED = 2; // meters per second
export const RUN_MULTIPLIER = 2;
