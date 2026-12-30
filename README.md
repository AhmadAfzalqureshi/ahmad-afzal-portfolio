# threejs-lab

Standalone, lightweight 3D web development sandbox using **Vite + React 18 + Three.js + React Three Fiber v8 + Drei v9**.

Completely isolated from the AA Traders (`frontend`, `backend`, `electron`) and `noire-ad` projects.

## Scripts

```bash
npm run dev       # Start dev server (default http://localhost:5174)
npm run build     # Build production bundle into dist/
npm run preview   # Preview production build
```

## Hardware Notes (Intel HD Graphics 520 / 8 GB RAM)

- Keeps pixel ratio capped at `dpr={[1, 1.5]}`.
- Uses lightweight lighting (`hemisphereLight` + `directionalLight`) with no heavy HDRIs or post-processing.
- Handles `webglcontextlost` gracefully.
- Close extra browser tabs while running the dev server to keep memory usage low.
- For static scenes, switch `<Canvas>` to `frameloop="demand"` and call `invalidate()` on changes.
