# Troubleshooting

Common issues and fixes.

## TypeScript

### ImportMetaEnv Type Errors

**Error:**
```
Property 'VITE_API_BASE_URL' does not exist on type 'ImportMetaEnv'
```

**Fix:**
Add type definition in `src/vite-env.d.ts`:
```typescript
/// <reference types="vite/client" />

interface ImportMetaEnv {
  readonly VITE_API_BASE_URL: string;
}

interface ImportMeta {
  readonly env: ImportMetaEnv;
}
```

## PowerShell Issues

### Command Separator Error

**Error:**
```
The token '&&' is not a valid statement separator
```

**Cause:** PowerShell doesn't support `&&` like bash.

**Fix:**
Use semicolon (`;`) instead:
```powershell
# ❌ Wrong
npm run build && npm run preview

# ✅ Correct
npm run build; npm run preview
```

Or use separate commands:
```powershell
npm run build
npm run preview
```

### Path Not Found (cd frontend)

**Error:**
```
Cannot find path 'E:\Work\satori_vora\frontend\frontend\frontend'
```

**Cause:** Already in `frontend/` directory, trying to `cd frontend` again.

**Fix:**
Check current directory first:
```powershell
pwd  # or Get-Location
# If already in frontend/, don't cd again
```

## Vite / Build

### API Base URL Mismatch

**Issue:** API calls fail in production.

**Cause:** `VITE_API_BASE_URL` not set or incorrect.

**Fix:**
1. Set environment variable before build:
   ```bash
   export VITE_API_BASE_URL=https://api.example.com
   npm run build
   ```

2. Or create `.env.production`:
   ```
   VITE_API_BASE_URL=https://api.example.com
   ```

3. Verify in `src/config.ts`:
   ```typescript
   baseURL: import.meta.env.VITE_API_BASE_URL || 'http://localhost:8000'
   ```

### Proxy Not Working in Dev

**Issue:** `/api` requests fail in development.

**Check:**
1. Verify `vite.config.ts` has proxy:
   ```typescript
   server: {
     proxy: {
       '/api': {
         target: 'http://localhost:8000',
         changeOrigin: true,
         rewrite: (path) => path.replace(/^\/api/, ''),
       },
     },
   }
   ```

2. Ensure backend is running on port 8000
3. Check browser network tab for actual request URL

### Build Fails with Type Errors

**Error:**
```
error TS2304: Cannot find name 'X'
```

**Fix:**
1. Run type-check separately:
   ```bash
   npx tsc --noEmit
   ```

2. Fix type errors before building
3. Check `tsconfig.json` includes all source files

## Assets

### Assets Not Found (404)

**Issue:** Images/SVGs don't load.

**Causes:**
1. **Wrong import path:**
   ```typescript
   // ❌ Wrong (relative to wrong location)
   import img from './assets/logo.png';
   
   // ✅ Correct (relative to current file)
   import img from '../assets/figma/logo.png';
   ```

2. **Asset not in `src/assets/`:**
   - Move to `src/assets/figma/` or appropriate folder
   - Update import path

3. **Case sensitivity:**
   - Use exact filename (case-sensitive on Linux)

**Fix:**
- Use absolute imports from `src/` (if configured)
- Or verify relative path is correct
- Check file actually exists

### Figma Asset URLs Expire

**Issue:** Figma MCP asset URLs stop working after 7 days.

**Fix:**
- Export assets immediately via MCP or manually
- Save to `src/assets/figma/` with deterministic names
- Never commit external Figma URLs to code

## React / Components

### Theme Not Working

**Issue:** Theme toggle doesn't change colors.

**Check:**
1. `ThemeProvider` wraps app in `App.tsx`:
   ```typescript
   <ThemeProvider>
     <QueryClientProvider>
       <RouterProvider router={router} />
     </QueryClientProvider>
   </ThemeProvider>
   ```

2. CSS variables defined in `globals.css`:
   ```css
   [data-theme='dark'] { --bg: #0b0c26; }
   [data-theme='light'] { --bg: #ffffff; }
   ```

3. Components use variables:
   ```tsx
   <div className="bg-[var(--bg)]" />
   ```

4. `data-theme` attribute applied to `<html>` (check in dev tools)

### Signup Wizard State Lost on Refresh

**Issue:** Form data disappears after page refresh.

**Check:**
1. State persists to `localStorage` (key: `signup_wizard_draft`)
2. Check browser console for localStorage errors
3. Verify `useSignupWizard()` loads from localStorage on mount

**Debug:**
```typescript
// In browser console
localStorage.getItem('signup_wizard_draft')
```

### Router Navigation Not Working

**Issue:** `navigate('/signup/2')` doesn't change route.

**Check:**
1. Route exists in `src/routes.tsx`
2. Using `useNavigate()` from `react-router-dom`:
   ```typescript
   import { useNavigate } from 'react-router-dom';
   const navigate = useNavigate();
   ```

3. Component is inside `<RouterProvider>` (in `App.tsx`)

## Styling

### Tailwind Classes Not Applied

**Issue:** Tailwind classes don't work.

**Check:**
1. `tailwind.config.js` includes content:
   ```js
   content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}']
   ```

2. `globals.css` imports Tailwind:
   ```css
   @tailwind base;
   @tailwind components;
   @tailwind utilities;
   ```

3. `globals.css` imported in `App.tsx` or `main.tsx`

### CSS Variables Not Working

**Issue:** `var(--bg)` doesn't resolve.

**Check:**
1. Variables defined in `:root` or `[data-theme]` in `globals.css`
2. Using bracket notation in Tailwind:
   ```tsx
   <div className="bg-[var(--bg)]" />
   ```

3. Or inline style:
   ```tsx
   <div style={{ backgroundColor: 'var(--bg)' }} />
   ```

## Docker

### Build Fails in Docker

**Error:**
```
npm ci fails
```

**Fix:**
1. Ensure `package-lock.json` is committed
2. Check Dockerfile uses `npm ci` (not `npm install`)
3. Verify Node version matches (20+)

### Nginx 404 on Refresh

**Issue:** Direct URL or refresh shows 404.

**Fix:**
Ensure `nginx.conf` has SPA fallback:
```nginx
location / {
    try_files $uri $uri/ /index.html;
}
```

### Assets Not Loading in Docker

**Issue:** Images don't load in production.

**Check:**
1. Assets are in `src/assets/` (not `public/`)
2. Vite processes `src/assets/` during build
3. Check `dist/assets/` after build contains assets

## API / Network

### CORS Errors

**Issue:** Browser blocks API requests.

**Development:**
- Use Vite proxy (configured in `vite.config.ts`)
- Frontend calls `/api/*`, Vite proxies to backend

**Production:**
- Backend must allow frontend origin
- Or use nginx reverse proxy (see `nginx.conf`)

### API Base URL Wrong

**Issue:** Requests go to wrong URL.

**Check:**
1. `src/config.ts`:
   ```typescript
   baseURL: import.meta.env.VITE_API_BASE_URL || 'http://localhost:8000'
   ```

2. Environment variable set:
   ```bash
   echo $VITE_API_BASE_URL
   ```

3. Rebuild after changing env var (build-time variable)

## Common Fixes Summary

| Issue | Quick Fix |
|-------|-----------|
| TypeScript errors | Run `npx tsc --noEmit` to see all errors |
| PowerShell `&&` | Use `;` or separate commands |
| Assets 404 | Check import path, verify file exists |
| Theme not working | Verify `ThemeProvider` wraps app, check `data-theme` attribute |
| State lost | Check localStorage, verify persistence code |
| API fails | Check `VITE_API_BASE_URL`, verify backend running |
| Build fails | Run `npm run build` and fix TypeScript errors first |

## Getting Help

1. Check browser console for errors
2. Check terminal for build/type errors
3. Verify file paths and imports
4. Check `docs/ARCHITECTURE.md` for structure
5. Review existing working components for patterns

