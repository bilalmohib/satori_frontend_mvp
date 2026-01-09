# Architecture

Code structure, data flow, and key design decisions.

## Folder Structure

```
src/
├── components/           # Reusable UI components
│   ├── signup/          # Signup wizard-specific components
│   │   ├── SignupProgress.tsx      # Progress bar (01-08)
│   │   ├── SignupWizardLayout.tsx   # Wizard shell (header, card, footer)
│   │   └── SignupStepper.tsx       # Legacy (replaced by SignupProgress)
│   ├── Footer.tsx        # Universal footer (theme toggle)
│   ├── Navbar.tsx        # Navigation bar
│   ├── Layout.tsx        # Page layout wrapper
│   └── ...
├── pages/                # Route components
│   ├── signup/          # Signup wizard steps
│   │   ├── Step1.tsx     # Parent Information (fully implemented)
│   │   ├── Step2.tsx     # Child Information (fully implemented)
│   │   ├── Step3-8.tsx   # Placeholders
│   │   └── SignupCompletePage.tsx  # Thank you page
│   ├── LandingPage.tsx   # Home page
│   ├── SignupStartPage.tsx  # Signup entry page
│   └── ...
├── state/                # Global state management
│   ├── theme.tsx         # Theme provider + useTheme hook
│   └── signupWizard.ts   # Signup wizard state (useSyncExternalStore)
├── services/             # API service functions
│   └── signup.ts         # signup() function
├── lib/                  # Core libraries
│   └── api.ts            # Axios instance + error helpers
├── types/                # TypeScript types
│   └── signup.ts         # SignupRequest, SignupResponse
├── utils/                # Utility functions
│   ├── cn.ts             # className utility
│   └── normalizePhone.ts # Phone number normalization
├── styles/               # Global styles
│   └── globals.css       # Tailwind + CSS variables
├── assets/               # Static assets
│   └── figma/            # Figma-exported assets
│       └── signup/        # Signup wizard assets
├── config.ts             # App configuration (API base URL)
├── routes.tsx             # Route definitions
├── App.tsx                # Root (ThemeProvider, QueryClientProvider)
└── main.tsx               # Entry point
```

## Routing

Routes are defined in `src/routes.tsx` using React Router v6.

### Current Routes

- `/` → `LandingPage`
- `/signup/start` → `SignupStartPage`
- `/signup/1` through `/signup/8` → `Step1` through `Step8`
- `/signup/complete` → `SignupCompletePage`
- `/signup` → `SignupPage` (legacy form)
- `/signup/success` → `SignupSuccessPage` (legacy)
- `*` → `NotFoundPage`

### Adding a Route

```typescript
// src/routes.tsx
import { YourPage } from './pages/YourPage';

export const router = createBrowserRouter([
  // ... existing routes
  {
    path: '/your-route',
    element: <YourPage />,
  },
]);
```

## Data Flow

### Landing Pages (Static)

- No global state
- Direct component rendering
- Optional API calls via React Query

### Signup Wizard Flow

1. **State**: `src/state/signupWizard.ts`
   - Uses `useSyncExternalStore` for reactive updates
   - Persists to `localStorage` (key: `signup_wizard_draft`)
   - Survives page refresh

2. **Step Pages**: `src/pages/signup/Step*.tsx`
   - Read from store: `const { data } = useSignupWizard()`
   - Update store: `update({ field: value })`
   - Navigate: `navigate('/signup/2')`

3. **Submission**: `src/services/signup.ts`
   - Transforms wizard data → `SignupRequest`
   - Calls API: `apiClient.post('/v1/signup', payload)`
   - Navigates to `/signup/complete` on success

### API Integration

**Flow:**
```
Component → Service → API Client → Backend
         ← Response ← Error Handler ←
```

**Files:**
- `src/lib/api.ts` - Axios instance + `getErrorMessage()`
- `src/services/signup.ts` - Service functions
- `src/types/signup.ts` - Request/Response types

**Example:**
```typescript
// In a component
import { useMutation } from '@tanstack/react-query';
import { signup } from '../services/signup';

const mutation = useMutation({
  mutationFn: signup,
  onSuccess: () => navigate('/signup/complete'),
  onError: (error) => setError(getErrorMessage(error)),
});
```

## Theme System

### CSS Variables

Defined in `src/styles/globals.css`:

```css
:root,
[data-theme='dark'] {
  --bg: #0b0c26;
  --surface: #151641;
  --text: #ffffff;
  --text-muted: rgba(255, 255, 255, 0.6);
  --accent: #6366f1;
  --border: #585a7d;
  --shadow: 0px 2px 6px 0px rgba(16, 24, 40, 0.06);
}

[data-theme='light'] {
  --bg: #ffffff;
  --surface: #f9fafb;
  --text: #050620;
  --text-muted: rgba(5, 6, 32, 0.6);
  --accent: #6366f1;
  --border: #e5e7eb;
  --shadow: 0px 2px 6px 0px rgba(16, 24, 40, 0.06);
}
```

### Theme Provider

`src/state/theme.tsx`:
- `ThemeProvider` wraps app in `App.tsx`
- `useTheme()` hook returns `{ theme, setTheme, toggleTheme }`
- Persists to `localStorage` (key: `theme`)
- Applies `data-theme` attribute to `<html>`

### Using Theme

```typescript
import { useTheme } from '../state/theme';

function MyComponent() {
  const { theme, toggleTheme } = useTheme();
  
  return (
    <div className="bg-[var(--bg)] text-[var(--text)]">
      <button onClick={toggleTheme}>Toggle</button>
    </div>
  );
}
```

### Adding New Tokens

1. Add to `:root` in `globals.css`:
```css
:root {
  --your-token: #value;
}
```

2. Add light variant if needed:
```css
[data-theme='light'] {
  --your-token: #light-value;
}
```

3. Use in components:
```tsx
<div className="bg-[var(--your-token)]" />
```

## State Management

### Theme State

- **Location**: `src/state/theme.tsx`
- **Pattern**: React Context + useState
- **Persistence**: localStorage

### Signup Wizard State

- **Location**: `src/state/signupWizard.ts`
- **Pattern**: `useSyncExternalStore` (no external library)
- **Persistence**: localStorage (key: `signup_wizard_draft`)
- **API**:
  ```typescript
  const { data, update, clear } = useSignupWizard();
  ```

### Server State (React Query)

- Configured in `App.tsx`
- Used for API calls (mutations, queries)
- See `src/services/signup.ts` for example

## Assets

### Figma Assets

- **Location**: `src/assets/figma/`
- **Structure**:
  - `src/assets/figma/signup/` - Signup wizard assets
  - `src/assets/figma/` - General assets

### Importing Assets

```typescript
import logo from '../assets/figma/satori-logo.png';
import connector from '../assets/figma/signup/progress-connector.svg';
```

### Naming Convention

- Use deterministic names based on Figma layer names
- No external URLs in production code
- Export via Figma MCP to correct folder

## Component Patterns

### Page Components

```typescript
// src/pages/YourPage.tsx
import { Layout } from '../components/Layout';

export function YourPage() {
  return (
    <Layout>
      <h1>Your Page</h1>
    </Layout>
  );
}
```

### Wizard Step Components

```typescript
// src/pages/signup/Step1.tsx
import { SignupWizardLayout } from '../../components/signup/SignupWizardLayout';
import { useSignupWizard } from '../../state/signupWizard';

export function Step1() {
  const { data, update } = useSignupWizard();
  
  return (
    <SignupWizardLayout currentStep={1} stepTitle="Step Title">
      {/* Form content */}
    </SignupWizardLayout>
  );
}
```

## Error Handling

### API Errors

`src/lib/api.ts` provides `getErrorMessage()`:

```typescript
import { getErrorMessage } from '../lib/api';

try {
  await signup(payload);
} catch (error) {
  const message = getErrorMessage(error);
  // Display to user
}
```

### Form Validation

- Uses `react-hook-form` + `zod`
- Validation schemas in component files
- Error messages displayed inline

## Type Safety

### Backend-Aligned Types

- `src/types/signup.ts` matches backend schema
- Update when backend changes
- Used in services and components

### Environment Variables

- Type-safe via `vite-env.d.ts`
- Access: `import.meta.env.VITE_API_BASE_URL`

## Build & Deployment

### Build Process

1. TypeScript type-check: `tsc`
2. Vite build: `vite build`
3. Output: `dist/` (static files)

### Docker

- Multi-stage build (Node → nginx)
- Production image: `nginx:alpine`
- Serves `dist/` via nginx

### Environment Variables

- Build-time: `VITE_*` variables are embedded
- Runtime: Set `VITE_API_BASE_URL` before build

