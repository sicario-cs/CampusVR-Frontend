# PPU Campus Explorer: Frontend

The website of **PPU Campus Explorer**: walk through 3D scans of Palestine Polytechnic University in the browser, on a
phone, or in VR with a Meta Quest headset. Anyone can explore as a guest or with an account, and admins can add, edit
and delete places directly in the 3D view.

**Live site:** https://campusvr.vercel.app

The API is in [CampusVR-Backend](https://github.com/sicario-cs/CampusVR-Backend).

## Stack

- React + Vite + React Router
- axios for the API calls, zustand for the app state
- Three.js through React Three Fiber and drei
- `@react-three/xr` for WebXR (Meta Quest)
- English and Arabic texts (right to left) in `src/i18n.js`

## Run it locally

Start the backend first (see its README), then:

```bash
npm install
npm run dev     # http://localhost:5173, forwards /api to http://localhost:4000
```

## Tests

```bash
npm test
```

Unit tests (Vitest) for the view modes, the app state and the translations, in `test/`.

## Code style

```bash
npm run lint     # ESLint finds mistakes
npm run format   # Prettier formats the code
```

GitHub Actions checks both on every pull request.

## Docker

The `Dockerfile` builds the site and serves it with nginx on port 80, and on port 443 with a self-signed certificate
(the Meta Quest needs HTTPS for VR). nginx forwards `/api` to the `backend` container. To run the whole site, use
`docker-compose.yml` from the backend repo.

## Design patterns

| Pattern | Where | Why |
| --- | --- | --- |
| Strategy | `src/three/modes/` | Walk and Overview have the same shape, so the scene uses the current one without `if`s for each mode |
| Observer | `src/store.js` (zustand) | Components subscribe to the state they need and update when it changes |
| Facade | `src/api.js` | The rest of the app calls simple functions and never deals with HTTP |

## CI/CD

GitHub Actions (`.github/workflows/ci.yml`) and the hosting do everything by themselves:

| When | What happens |
| --- | --- |
| A pull request is opened or updated | GitHub Actions checks the code style, then runs the tests and the build |
| A pull request is merged to `main` | 1. GitHub Actions runs the same checks again<br>2. It publishes the Docker image `ghcr.io/sicario-cs/campusvr-frontend`<br>3. Vercel builds and publishes the site |

## Hosting

The site runs on Vercel at https://campusvr.vercel.app. `vercel.json` forwards `/api` to the backend on Render and
sends every other path to the React app.

## Floors

| Floor id | Building | Model |
| --- | --- | --- |
| `building-c-3` | Building C, floor 3 | `public/models/building-c-3.glb` |
| `korean-4` | Korean Building, floor 4 | `public/models/korean-4.glb` |

To add another floor:

1. Shrink the scan (smaller textures load much faster, especially on the Quest):
   ```bash
   npx @gltf-transform/cli optimize input.glb public/models/<floor-id>.glb --compress false --simplify false --instance false --texture-compress webp --texture-size 2048
   ```
2. Add it to `FLOORS` in [src/config.js](src/config.js) (`floorY` is the height of the floor inside the model, in meters).
3. Its places are then added from the website by an admin.

## Controls

| Where | How |
| --- | --- |
| Desktop | Drag to look · click the floor to walk there · `W A S D` to walk · arrow keys to walk/turn · `Shift` to run |
| Phone | Drag to look · tap the floor to walk there |
| Overview | Drag to rotate · scroll to zoom · click the floor to jump in · click a marker to go to it |
| Meta Quest | Left stick: walk · right stick: snap turn · point at the floor + trigger: teleport · point at a marker + trigger: go to it |

Walking close to a place opens its details automatically.

## Using a Meta Quest

WebXR only works over HTTPS, so the Quest has to open the HTTPS address of your PC on the same Wi-Fi:

- Dev server: `npm run dev:quest`, then `https://<your-pc-ip>:5173`
- Docker: `https://<your-pc-ip>:8443`

The certificate is self-signed, so the Quest browser shows a warning the first time: choose **Advanced → Proceed**.
If the Quest can't connect, allow the port in Windows Firewall. Then press **Enter VR**.

To try VR on a PC without a headset, install Meta's **Immersive Web Emulator** browser extension.

## Managing places (admins)

1. Log in with an admin account (see the backend README). You land in the 3D tour with an extra **+ Add place** button.
2. **+ Add place** opens a form. Click the floor where the place is (the **Overview** mode is easiest); a red marker
   shows the spot, and clicking again moves it. Fill in the name in English and Arabic, then **Save**.
3. Select a place to **Edit** (its text or location) or **Delete** it.
