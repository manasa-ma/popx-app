# Assignment - React + Docker

This project is a React (Vite) implementation of the provided design, with responsive behavior for mobile, tablet, and desktop layouts.

## Tech stack

- React
- Vite
- CSS
- Docker (multi-stage build + Nginx)

## Prerequisites

- Node.js 20+ (recommended: Node 22)
- npm
- Docker Desktop (for containerized run)

## Run locally

```bash
npm install
npm run dev
```

Open:

- [http://localhost:5173](http://localhost:5173)

## Production build check

```bash
npm run build
npm run preview
```

Open:

- [http://localhost:4173](http://localhost:4173)

## Run with Docker (required for submission)

Build image:

```bash
docker build -t my-assignment .
```

Run container:

```bash
docker run --rm -p 8080:80 my-assignment
```

Open:

- [http://localhost:8080](http://localhost:8080)

Stop container:

- Press `Ctrl + C` in the same terminal.

## Files added for Docker

- `Dockerfile` - multi-stage image (Node build -> Nginx serve)
- `.dockerignore` - keeps image context clean/smaller
- `postcss.config.js` - avoids PostCSS plugin conflicts

## Responsiveness notes

- Mobile-first implementation
- Tablet adjustments from `768px`
- Desktop refinements from `1024px`
- Layout, spacing, and typography scale across breakpoints

## Lint and quality checks

```bash
npm run lint
npm run build
```

## Troubleshooting

- `docker: command not found`: install/start Docker Desktop and reopen terminal
- Port already in use:
  - Dev: `npm run dev -- --port 3000`
  - Docker: `docker run --rm -p 8081:80 my-assignment`
- Blank page after container run:
  - Rebuild image: `docker build --no-cache -t my-assignment .`

## Submission checklist

- [ ] Source code included
- [ ] `Dockerfile` included
- [ ] `.dockerignore` included
- [ ] `postcss.config.js` included
- [ ] App runs at `http://localhost:8080` via Docker
