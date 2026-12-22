import { Plane, Vector3 } from 'three';
import OverviewControls from '../OverviewControls';
import { canStandAt, teleport } from '../navigation';

// Strategy: the whole floor from above, without its ceiling
export const overviewMode = {
  id: 'overview',
  hint: 'hintOverview',
  Controls: OverviewControls,
  hideCeiling: true,

  // The ceiling is hidden but still "there", so use the floor plane instead of the hit point
  pickPoint: (event, floor) => {
    const floorPlane = new Plane(new Vector3(0, 1, 0), -floor.floorY);
    const point = event.ray?.intersectPlane(floorPlane, new Vector3());
    return point && canStandAt(point.x, point.z) ? point : null;
  },

  // Jump in there and continue walking
  goTo: (point, setMode) => {
    teleport(point.x, point.z);
    setMode('walk');
  },
};
