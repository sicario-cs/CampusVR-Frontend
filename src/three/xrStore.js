import { createXRStore } from '@react-three/xr';

// WebXR session manager. The "Enter VR" button calls `xrStore.enterVR()`.
export const xrStore = createXRStore({
  offerSession: 'immersive-vr', // the Quest would otherwise offer passthrough AR
  emulate: false, // to test VR without a headset use Meta's "Immersive Web Emulator" browser extension
});
