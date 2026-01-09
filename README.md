# Satori Frontend

Production-ready frontend for Satori/Jarvis OS.

## Tech Stack

- **Vite** 5.4+ - Build tool and dev server
- **React** 18.3+ - UI framework
- **TypeScript** 5.5+ - Type safety
- **TailwindCSS** 3.4+ - Utility-first CSS
- **React Router** 6.26+ - Client-side routing
- **@tanstack/react-query** 5.56+ - Server state management
- **axios** 1.7+ - HTTP client
- **react-hook-form** 7.52+ + **zod** 3.23+ - Form handling and validation

## Quick Start

### Prerequisites

- Node.js 20+ and npm

### Setup

1. Install dependencies:
```bash
npm install
```

2. Create `.env` file (optional, defaults to `http://localhost:8000`):
```bash
# Copy .env.example if it exists, or create manually:
VITE_API_BASE_URL=http://localhost:8000
```

3. Start development server:
```bash
npm run dev
```

App runs at `http://localhost:5173`.

## Scripts

- `npm run dev` - Start Vite dev server (HMR enabled)
- `npm run build` - Type-check + build for production (`dist/`)
- `npm run preview` - Preview production build locally
- `npm run lint` - Run ESLint (TypeScript + React rules)

## Environment Variables

Create `.env` in `frontend/`:

```bash
VITE_API_BASE_URL=http://localhost:8000
```

- **Development**: Vite proxy rewrites `/api` → backend (see `vite.config.ts`)
- **Production**: Set `VITE_API_BASE_URL` to your backend URL (e.g., `https://api.example.com`)

## Routing

Routes are defined in `src/routes.tsx`:

```typescript
import { createBrowserRouter } from 'react-router-dom';
import { YourPage } from './pages/YourPage';

export const router = createBrowserRouter([
  { path: '/', element: <LandingPage /> },
  { path: '/your-route', element: <YourPage /> },
  { path: '*', element: <NotFoundPage /> },
]);
```

See `docs/ARCHITECTURE.md` for full routing structure.

## Development Proxy

Vite proxies `/api/*` to `http://localhost:8000` (see `vite.config.ts`). This avoids CORS in development.

- Frontend calls: `/api/v1/signup`
- Vite rewrites to: `http://localhost:8000/v1/signup`

## Production

### Docker Build

```bash
docker build -t satori-frontend .
docker run -p 8080:80 satori-frontend
```

### Build Output

- `dist/` contains static files (HTML, JS, CSS, assets)
- Served by nginx (see `nginx.conf`)
- SPA routing: nginx serves `index.html` for all routes

### Nginx Configuration

`nginx.conf` includes:
- SPA routing (`try_files` fallback to `index.html`)
- Gzip compression
- Static asset caching (1 year)
- Optional API reverse proxy (commented out)

## Project Structure

```
frontend/
├── src/
│   ├── components/        # Reusable UI components
│   │   ├── signup/        # Signup wizard components
│   │   └── ...
│   ├── pages/             # Page components (routes)
│   │   ├── signup/        # Signup wizard steps
│   │   └── ...
│   ├── state/             # Global state (theme, wizard)
│   ├── services/          # API service functions
│   ├── lib/               # API client (axios instance)
│   ├── types/             # TypeScript types (backend-aligned)
│   ├── utils/             # Utility functions
│   ├── styles/             # Global CSS + theme tokens
│   ├── assets/            # Static assets (images, SVGs)
│   │   └── figma/         # Figma-exported assets
│   ├── config.ts          # App configuration
│   ├── routes.tsx          # Route definitions
│   ├── App.tsx             # Root component (providers)
│   └── main.tsx           # Entry point
├── public/                # Public static files
├── docs/                  # Documentation
├── Dockerfile             # Production Docker image
├── nginx.conf             # Nginx configuration
└── package.json
```

## Documentation

- **[ARCHITECTURE.md](docs/ARCHITECTURE.md)** - Code structure, data flow, theme system
- **[FIGMA_WORKFLOW.md](docs/FIGMA_WORKFLOW.md)** - How to implement designs from Figma
- **[SIGNUP_WIZARD.md](docs/SIGNUP_WIZARD.md)** - Signup wizard structure and extension guide
- **[TROUBLESHOOTING.md](docs/TROUBLESHOOTING.md)** - Common issues and fixes

## API Integration

API client is configured in `src/lib/api.ts` using axios. Base URL comes from `src/config.ts` (reads `VITE_API_BASE_URL`).

Example service:
```typescript
// src/services/signup.ts
import { apiClient } from '../lib/api';
import type { SignupRequest } from '../types/signup';

export async function signup(payload: SignupRequest) {
  const response = await apiClient.post('/v1/signup', payload);
  return response.data;
}
```

See `docs/ARCHITECTURE.md` for full API integration patterns.

## Key Features

- **Theme System**: Dark/light mode with CSS variables (`src/state/theme.tsx`)
- **Signup Wizard**: 8-step wizard with progress tracking and localStorage persistence
- **Form Validation**: react-hook-form + zod schemas
- **Error Handling**: Centralized error extraction (`src/lib/api.ts`)

## Gaps / TODO

- `.env.example` file not present (create manually)
- Some signup steps (3-8) are placeholders
- API error handling could be more granular
- No E2E tests currently
