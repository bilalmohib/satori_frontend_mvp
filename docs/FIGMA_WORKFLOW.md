# Figma Workflow

How to implement designs from Figma with pixel-perfect accuracy.

## Prerequisites

- Cursor IDE with Figma MCP access
- Figma design file URL
- Node ID from Figma (format: `8046:12245`)

## Workflow

### 1. Identify Figma Node

Get the node ID from Figma URL:
```
https://www.figma.com/design/w9nKBOxAfaLcS8ptL6J4cm/...?node-id=8046-12245
                                                              ^^^^^^^^^^^^
                                                              Convert to: 8046:12245
```

### 2. Extract Design via MCP

Use Cursor's Figma MCP tools:

```typescript
// In Cursor, use MCP to extract:
mcp_Figma_get_design_context({
  fileKey: 'w9nKBOxAfaLcS8ptL6J4cm',
  nodeId: '8046:12245',
  clientLanguages: 'typescript,javascript',
  clientFrameworks: 'react'
})
```

**Output includes:**
- React + Tailwind code (needs conversion)
- Exact spacing, colors, fonts, radii
- Asset URLs (export these)

### 3. Export Assets

If Figma includes images/icons:

1. **Export via MCP** (if available):
   ```typescript
   fetch_mcp_resource({
     server: 'Figma',
     uri: 'https://www.figma.com/api/mcp/asset/...',
     downloadPath: 'src/assets/figma/your-folder/asset-name.svg'
   })
   ```

2. **Or manually export** from Figma:
   - Export as SVG/PNG
   - Save to `src/assets/figma/[category]/[name].[ext]`
   - Use deterministic names (match Figma layer names)

### 4. Implement Component

**Rules:**
- ✅ Use CSS variables from `globals.css` (not hardcoded hex)
- ✅ Match exact spacing (use Figma values: `gap-[28px]`, `px-[20px]`)
- ✅ Match exact typography (font size, weight, line-height)
- ✅ Match exact colors (use tokens: `bg-[var(--surface)]`)
- ✅ Match exact border radius (`rounded-[16px]`)
- ✅ Match exact shadows (`shadow-[var(--shadow-sm)]`)

**Don't:**
- ❌ Guess spacing or colors
- ❌ Use random values
- ❌ Hardcode hex colors repeatedly
- ❌ Skip asset exports

### 5. Verify 1:1 Match

- Compare with Figma screenshot
- Check responsive behavior (desktop/tablet/mobile)
- Verify all assets load correctly

## Examples

### Example 1: Adding a New Landing Section

**Scenario**: Add a new hero section from Figma node `8046:5000`

1. **Extract design:**
   ```typescript
   // Get design context from Figma
   // Note: spacing, colors, typography
   ```

2. **Export assets:**
   ```bash
   # Save to: src/assets/figma/hero-background.svg
   ```

3. **Create component:**
   ```typescript
   // src/components/HeroSection.tsx
   import heroBg from '../assets/figma/hero-background.svg';
   
   export function HeroSection() {
     return (
       <section className="bg-[var(--bg)] py-[96px] px-[64px]">
         <div className="max-w-[1321px] mx-auto">
           <h1
             className="text-[var(--text)] font-bold"
             style={{
               fontSize: '52px',
               fontFamily: 'var(--font-h1-family)',
               fontWeight: 'var(--font-h1-weight)',
               lineHeight: 'var(--font-h1-line-height)',
               letterSpacing: 'var(--font-h1-letter-spacing)',
             }}
           >
             Your Title
           </h1>
         </div>
       </section>
     );
   }
   ```

4. **Add to page:**
   ```typescript
   // src/pages/LandingPage.tsx
   import { HeroSection } from '../components/HeroSection';
   
   export function LandingPage() {
     return (
       <Layout>
         <HeroSection />
         {/* other sections */}
       </Layout>
     );
   }
   ```

### Example 2: Adding a New Signup Step

**Scenario**: Implement Step 3 from Figma node `8046:28401`

1. **Extract design:**
   - Get exact form fields, labels, spacing
   - Note helper text and "See why this matters?" components

2. **Update state:**
   ```typescript
   // src/state/signupWizard.ts
   export interface SignupWizardData {
     // ... existing fields
     step3_field?: string; // Add new fields
   }
   ```

3. **Create step page:**
   ```typescript
   // src/pages/signup/Step3.tsx
   import { SignupWizardLayout } from '../../components/signup/SignupWizardLayout';
   import { useSignupWizard } from '../../state/signupWizard';
   
   export function Step3() {
     const { data, update } = useSignupWizard();
     const navigate = useNavigate();
     
     const handleContinue = () => {
       update({ step3_field: value });
       navigate('/signup/4');
     };
     
     return (
       <SignupWizardLayout currentStep={3} stepTitle="Step 3 Title">
         {/* Form fields matching Figma exactly */}
       </SignupWizardLayout>
     );
   }
   ```

4. **Add route:**
   ```typescript
   // src/routes.tsx (already exists)
   { path: '/signup/3', element: <Step3 /> },
   ```

## Hard Rules

### Spacing

- ✅ Use exact Figma values: `gap-[28px]`, `px-[20px]`, `py-[16px]`
- ❌ Don't use: `gap-4`, `p-4` (unless Figma specifies Tailwind scale)

### Colors

- ✅ Use tokens: `bg-[var(--surface)]`, `text-[var(--text)]`
- ✅ Add new tokens to `globals.css` if needed
- ❌ Don't hardcode: `bg-[#151641]` (use `bg-[var(--surface)]`)

### Typography

- ✅ Use CSS variables: `fontFamily: 'var(--font-h1-family)'`
- ✅ Match exact size, weight, line-height, letter-spacing
- ❌ Don't use: `text-2xl` (use exact Figma values)

### Border Radius

- ✅ Use exact values: `rounded-[16px]`, `rounded-[20px]`
- ✅ Or use tokens: `rounded-[var(--radius-button)]`

### Shadows

- ✅ Use tokens: `shadow-[var(--shadow-sm)]`
- ✅ Or exact values: `shadow-[0px_2px_6px_0px_rgba(16,24,40,0.06)]`

## Asset Management

### Naming Convention

- Use Figma layer names as filenames
- Lowercase, hyphens: `progress-connector.svg`
- Group by feature: `src/assets/figma/signup/`

### Import Pattern

```typescript
import asset from '../assets/figma/signup/asset-name.svg';
```

### No External URLs

- ❌ Don't use: `src="https://figma.com/api/asset/..."`
- ✅ Export and import locally

## Common Patterns

### Input Fields

```typescript
<div className="flex flex-col gap-[8px]">
  <label className="text-[var(--text)]" style={{ fontSize: '14px' }}>
    Label*
  </label>
  <input
    className="bg-white border border-[var(--border)] px-[20px] py-[16px] rounded-[16px] text-[var(--text)]"
    style={{ fontSize: '16px' }}
  />
</div>
```

### Buttons

```typescript
<button
  className="bg-[var(--accent)] border border-[var(--accent)] px-[20px] py-[14px] rounded-[8px] shadow-[var(--shadow-sm)]"
  style={{
    fontSize: '16px',
    fontFamily: 'var(--font-button-family)',
    fontWeight: 'var(--font-button-weight)',
  }}
>
  Continue
</button>
```

### Helper Text

```typescript
<p
  className="opacity-60 text-[var(--text-muted)]"
  style={{ fontSize: '12px', lineHeight: '20px' }}
>
  Helper text here
</p>
```

## Verification Checklist

- [ ] Spacing matches Figma (use browser dev tools to measure)
- [ ] Colors match (use color picker)
- [ ] Typography matches (size, weight, line-height)
- [ ] Border radius matches
- [ ] Shadows match
- [ ] Assets load correctly
- [ ] Responsive behavior matches Figma constraints
- [ ] Theme switching works (if applicable)

## Gaps / TODO

- Some Figma assets may need manual export if MCP fails
- Responsive breakpoints should be documented in Figma
- Animation/transition specs not always in Figma (use reasonable defaults)

