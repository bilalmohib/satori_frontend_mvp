# Signup Wizard

8-step signup wizard with progress tracking and state persistence.

## Route Map

```
/signup/start          → SignupStartPage (entry point)
/signup/1              → Step1 (Parent Information) ✅ Implemented
/signup/2              → Step2 (Child Information) ✅ Implemented
/signup/3              → Step3 (How their breathing behaves) ⏳ Placeholder
/signup/4              → Step4 (Home & school environment) ⏳ Placeholder
/signup/5              → Step5 (Allergies & sensitivities) ⏳ Placeholder
/signup/6              → Step6 (Indoor Air) ⏳ Placeholder
/signup/7              → Step7 (Illness & recovery tendencies) ⏳ Placeholder
/signup/8              → Step8 (Your experience as a parent) ⏳ Placeholder
/signup/complete       → SignupCompletePage (thank you page) ✅ Implemented
```

## Architecture

### Layout Shell

**File**: `src/components/signup/SignupWizardLayout.tsx`

Provides consistent structure for all steps:
- Header (logo + navigation)
- Page title ("Create your child's Satori account")
- Main card container (`bg-[#151641]`, `rounded-[20px]`)
- Progress bar (via `SignupProgress`)
- Step title (H2, 46px)
- Form content area (900px max width)
- Footer (universal)

**Usage:**
```typescript
<SignupWizardLayout currentStep={1} stepTitle="Parent Information">
  {/* Your form content */}
</SignupWizardLayout>
```

### Progress Bar

**File**: `src/components/signup/SignupProgress.tsx`

Visual stepper showing steps 01-08:
- Active step: `bg-[#6366f1]` with white text
- Inactive steps: `bg-white` with `text-[#050620]`
- Connector lines between steps (SVG dashed)
- Step labels below circles

**Props:**
```typescript
<SignupProgress currentStep={1} />
```

### State Management

**File**: `src/state/signupWizard.ts`

Uses `useSyncExternalStore` (no external library):
- Persists to `localStorage` (key: `signup_wizard_draft`)
- Survives page refresh
- Reactive updates across components

**API:**
```typescript
const { data, update, clear } = useSignupWizard();

// Read
const email = data.parent_email;

// Update
update({ parent_email: 'user@example.com' });

// Clear (on completion)
clear();
```

**State Shape:**
```typescript
interface SignupWizardData {
  // Step 1
  parent_first_name?: string;
  parent_last_name?: string;
  parent_email?: string;
  parent_phone?: string;
  sms_consent?: 'allow' | 'no_for_now';
  
  // Step 2
  child_first_name?: string;
  child_last_name?: string;
  child_age?: string;
  asthma_description?: string;
  
  // Steps 3-8 (to be implemented)
  [key: string]: any;
}
```

## Step Implementation

### Current Status

- ✅ **Step 1**: Fully implemented (Parent Information)
- ✅ **Step 2**: Fully implemented (Child Information)
- ⏳ **Steps 3-8**: Placeholders (ready for implementation)

### Step Structure

Each step follows this pattern:

```typescript
// src/pages/signup/Step1.tsx
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { SignupWizardLayout } from '../../components/signup/SignupWizardLayout';
import { useSignupWizard } from '../../state/signupWizard';

export function Step1() {
  const navigate = useNavigate();
  const { data, update } = useSignupWizard();
  
  // Local state for form fields
  const [firstName, setFirstName] = useState(data.parent_first_name || '');
  
  const handleContinue = () => {
    // Save to store
    update({ parent_first_name: firstName });
    
    // Navigate to next step
    navigate('/signup/2');
  };
  
  return (
    <SignupWizardLayout currentStep={1} stepTitle="Parent Information">
      {/* Form fields */}
      <button onClick={handleContinue}>Continue</button>
    </SignupWizardLayout>
  );
}
```

### Adding Step 9 (Future)

If you need to add Step 9:

1. **Update Progress Component:**
   ```typescript
   // src/components/signup/SignupProgress.tsx
   const steps: Step[] = [
     // ... existing steps
     { number: '09', label: 'Step 9 Title' },
   ];
   ```

2. **Create Step Page:**
   ```typescript
   // src/pages/signup/Step9.tsx
   export function Step9() {
     // Implementation
   }
   ```

3. **Add Route:**
   ```typescript
   // src/routes.tsx
   { path: '/signup/9', element: <Step9 /> },
   ```

4. **Update State:**
   ```typescript
   // src/state/signupWizard.ts
   export interface SignupWizardData {
     // ... existing
     step9_field?: string;
   }
   ```

## Validation

### Current Validation

- **Step 1**: No client-side validation (backend validates)
- **Step 2**: No client-side validation (backend validates)

### Adding Validation

Use `react-hook-form` + `zod`:

```typescript
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';

const schema = z.object({
  parent_email: z.string().email('Invalid email'),
});

export function Step1() {
  const { register, handleSubmit, formState: { errors } } = useForm({
    resolver: zodResolver(schema),
  });
  
  // ...
}
```

## Submission

### Current Flow

1. User completes Step 8
2. Clicks "Submit" button
3. Navigates to `/signup/complete` (no API call yet)

### Future Submission

When ready to submit:

1. **Transform wizard data:**
   ```typescript
   // In Step8.tsx or a submission utility
   import { useSignupWizard } from '../../state/signupWizard';
   import { signup } from '../../services/signup';
   import type { SignupRequest } from '../../types/signup';
   
   const { data } = useSignupWizard();
   
   const payload: SignupRequest = {
     parent_full_name: `${data.parent_first_name} ${data.parent_last_name}`,
     parent_email: data.parent_email,
     // ... map all fields
   };
   
   await signup(payload);
   ```

2. **API Endpoint:**
   - Configured in `src/config.ts`: `API_CONFIG.signupEndpoint = '/v1/signup'`
   - Service: `src/services/signup.ts`
   - Types: `src/types/signup.ts`

3. **Error Handling:**
   ```typescript
   import { useMutation } from '@tanstack/react-query';
   import { getErrorMessage } from '../../lib/api';
   
   const mutation = useMutation({
     mutationFn: signup,
     onSuccess: () => {
       clear(); // Clear wizard state
       navigate('/signup/complete');
     },
     onError: (error) => {
       setError(getErrorMessage(error));
     },
   });
   ```

## Navigation

### Forward Navigation

- Each step's "Continue" button navigates to next step
- Step 8 "Submit" navigates to `/signup/complete`

### Backward Navigation

- Not currently implemented
- Could add "Back" button using `navigate(-1)` or `navigate('/signup/X')`

### Progress Persistence

- State persists in `localStorage`
- User can refresh page without losing progress
- Clear on successful submission (call `clear()`)

## Styling

### Step Pages

- Use `SignupWizardLayout` for consistent shell
- Form content area: `w-[900px]` max width
- Input fields: Match Figma exactly (see `Step1.tsx` for reference)

### Progress Bar

- Active step: Purple circle (`bg-[#6366f1]`)
- Inactive steps: White circle (`bg-white`)
- Labels: White text, 13px, semibold

## Files to Edit

### Adding a New Step

1. **Create step page**: `src/pages/signup/StepX.tsx`
2. **Add route**: `src/routes.tsx`
3. **Update state**: `src/state/signupWizard.ts` (add fields)
4. **Update progress**: `src/components/signup/SignupProgress.tsx` (if adding step 9+)

### Modifying Layout

- **Shell**: `src/components/signup/SignupWizardLayout.tsx`
- **Progress bar**: `src/components/signup/SignupProgress.tsx`
- **Header/nav**: Edit `SignupWizardLayout.tsx`

### Modifying State

- **State shape**: `src/state/signupWizard.ts`
- **Persistence key**: `signup_wizard_draft` (in `signupWizard.ts`)

## Gaps / TODO

- Steps 3-8 are placeholders (need Figma implementation)
- No backward navigation
- No form validation (backend validates)
- Submission not wired to API (navigates to complete page)
- No loading states during submission
- No error handling UI in steps

