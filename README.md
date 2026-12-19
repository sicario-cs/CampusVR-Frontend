# PPU Campus Explorer: Frontend

The website of **PPU Campus Explorer**: walk through 3D scans of Palestine Polytechnic University in the browser, on a
phone, or in VR with a Meta Quest headset. Visitors sign up or log in to open the 3D tour, and admins can add, edit
and delete places directly in the 3D view.

The API is in [CampusVR-Backend](https://github.com/sicario-cs/CampusVR-Backend).

## Stack

- React + Vite + React Router
- axios for the API calls, zustand for the app state
- Three.js through React Three Fiber and drei

## Run it locally

Start the backend first (see its README), then:

```bash
npm install
npm run dev     # http://localhost:5173, forwards /api to http://localhost:4000
```

## Docker

The `Dockerfile` builds the site and serves it with nginx on port 80, and on port 443 with a self-signed certificate
(the Meta Quest needs HTTPS for VR). nginx forwards `/api` to the `backend` container. To run the whole site, use
`docker-compose.yml` from the backend repo.

## Floors

| Floor id | Building | Model |
| --- | --- | --- |
| `building-c-3` | Building C, floor 3 | `public/models/building-c-3.glb` |

## Controls

| Where | How |
| --- | --- |
| Desktop | Drag to look · click the floor to walk there · `W A S D` to walk · arrow keys to walk/turn · `Shift` to run |
| Phone | Drag to look · tap the floor to walk there |
