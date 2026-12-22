import WalkControls from '../WalkControls';
import { walkTowards } from '../navigation';

// Strategy: first person, walking inside the floor
export const walkMode = {
  id: 'walk',
  hint: 'hintWalk',
  Controls: WalkControls,
  hideCeiling: false,

  // The spot on the floor that was clicked, or null (walls and furniture don't count)
  pickPoint: (event, floor) => (event.point.y < floor.floorY + 0.4 ? event.point : null),

  goTo: (point) => walkTowards(point.x, point.z),
};
