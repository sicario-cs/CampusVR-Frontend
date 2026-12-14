# PPU Campus Explorer: Frontend

The website of **PPU Campus Explorer**: walk through 3D scans of Palestine Polytechnic University in the browser, on a
phone, or in VR with a Meta Quest headset. Visitors sign up or log in to open the 3D tour, and admins can add, edit
and delete places directly in the 3D view.

The API is in [CampusVR-Backend](https://github.com/sicario-cs/CampusVR-Backend).

## Stack

- React + Vite + React Router

## Run it locally

Start the backend first (see its README), then:

```bash
npm install
npm run dev     # http://localhost:5173, forwards /api to http://localhost:4000
```
