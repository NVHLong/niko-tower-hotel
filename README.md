# niko-tower-hotel

**NIKO TOWER HOTEL** — a fictional hotel website concept inspired by NIKO Tower.

## Tech Stack

- **React** (`^19.3.1`)
- **TypeScript** (`~7.0.2`)
- **Vite** (`^8.4.0`)

## Prerequisites

- **Node.js**: `^20.19.0` or `>=22.12.0` (verified with Node.js `v26.13.1`)
- **npm**: bundled with Node.js (verified with npm `11.20.0`)

## Installation

Clone the repository and install dependencies:

```bash
npm install
```

## Development

Start the local Vite development server:

```bash
npm run dev
```

## Available Scripts

| Command | Description |
| :--- | :--- |
| `npm run dev` | Start the local development server with HMR |
| `npm run build` | Run TypeScript project type-checking (`tsc -b`) and create the production bundle in `dist/` |
| `npm run preview` | Preview the production build locally |
| `npm run typecheck` | Run TypeScript type-checking (`tsc -b`) without emitting files |

## Project Structure

```text
niko-tower-hotel/
├── docs/                # Project documentation
├── public/              # Static assets served as-is
├── src/
│   ├── assets/          # Imported media and static assets
│   ├── components/      # Reusable UI components
│   ├── data/            # Structured data and content modules
│   ├── pages/           # Route/page-level components
│   ├── styles/          # Global and shared stylesheets
│   ├── App.tsx          # Root application component
│   └── main.tsx         # Application entry point
├── index.html           # HTML entry point
├── package.json         # Project manifest and scripts
├── tsconfig.json        # Root TypeScript project references
├── tsconfig.app.json    # Application TypeScript configuration
├── tsconfig.node.json   # Build tooling TypeScript configuration
└── vite.config.ts       # Vite configuration
```
