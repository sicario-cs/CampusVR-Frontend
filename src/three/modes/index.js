import { walkMode } from './walkMode';
import { overviewMode } from './overviewMode';

// Strategy pattern: every view mode has the same shape, so the scene and the UI use the current one
// without knowing which it is. To add a mode, write its file and add it here.
//   id          also the key of its name in i18n.js
//   hint        key of its help text in i18n.js
//   Controls    component that moves the camera
//   hideCeiling cut the ceiling off?
//   pickPoint   (click event, floor) -> the chosen spot on the floor, or null
//   goTo        (point, setMode) -> takes the visitor there
export const MODES = { walk: walkMode, overview: overviewMode };
