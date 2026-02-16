# Atomic Sandbox

High performance, browser based nucleus simulation built with React, Three.js (react three fiber), and Vite. The app lets you add protons and neutrons and see a live 3D nucleus respond with lighting and motion.

## Overview
Atomic Sandbox visualizes a nucleus as a clustered particle system rendered in real time. It focuses on simple, readable physics cues (vibration under higher proton counts, stability indicator) while keeping the rendering loop fast and responsive.

## Features
- Interactive 3D nucleus with protons and neutrons
- Real time state updates via Zustand
- Orbit controls for inspection
- Dynamic lighting and starfield background
- Tailwind based UI overlay

## Tech Stack
- React 19 + TypeScript
- Vite
- Three.js via @react-three/fiber and @react-three/drei
- Zustand for state management
- Tailwind CSS

## How It Works
- Nucleons are generated from current proton/neutron counts and placed using `getPositionForIndex`.
- The nucleus group vibrates based on proton count to suggest instability.
- A point light intensity/color shifts as proton count increases.

## Project Structure
- `src/App.tsx` UI overlay and scene setup
- `src/components/Nucleus/Nucleus.tsx` nucleus rendering and animation
- `src/store/useAtomStore.ts` state management

## Getting Started
```bash
npm install
npm run dev
```

## Scripts
```bash
npm run dev
npm run build
npm run preview
npm run lint
```

## Roadmap (Ideas)
These are not implemented yet and are intentionally scoped as future ideas.
- Electron shells visualization
- Better spatial packing / physics constraints
- Performance upgrades (instancing, GPU buffers)
- Educational overlays (element names, stability hints)

## Notes
- This project is client only; there is no backend server.
- Rendering uses individual meshes per nucleon today; future optimizations are listed in the roadmap.
