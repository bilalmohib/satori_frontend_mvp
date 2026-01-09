import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { useMutation } from '@tanstack/react-query';
import { useNavigate } from 'react-router-dom';
import { Layout } from '../components/Layout';
import {
  FormField,
  SelectField,
  CheckboxField,
} from '../components/FormField';
import { MultiSelect } from '../components/MultiSelect';
import { ErrorBox } from '../components/ErrorBox';
import { signup } from '../services/signup';
import { normalizePhone } from '../utils/normalizePhone';
import type { SignupRequest } from '../types/signup';

const severityOptions = [
  { value: 'mild', label: 'Mild' },
  { value: 'moderate', label: 'Moderate' },
  { value: 'severe', label: 'Severe' },
  { value: 'not_sure', label: 'Not Sure' },
];

const childWorseWhenOptions = [
  { value: 'early_morning', label: 'Early Morning' },
  { value: 'late_morning', label: 'Late Morning' },
  { value: 'midday', label: 'Midday' },
  { value: 'late_afternoon', label: 'Late Afternoon' },
  { value: 'evening', label: 'Evening' },
  { value: 'night', label: 'Night' },
  { value: 'not_sure', label: 'Not Sure' },
];

const lifestyleOptions = [
  { value: 'mostly_indoors', label: 'Mostly Indoors' },
  { value: 'mostly_outdoors', label: 'Mostly Outdoors' },
];

const mostActiveTimeOptions = [
  { value: 'early_morning', label: 'Early Morning' },
  { value: 'late_morning', label: 'Late Morning' },
  { value: 'midday', label: 'Midday' },
  { value: 'late_afternoon', label: 'Late Afternoon' },
  { value: 'evening', label: 'Evening' },
  { value: 'night', label: 'Night' },
  { value: 'not_sure', label: 'Not Sure' },
];

const playsSportsOptions = [
  { value: 'yes', label: 'Yes' },
  { value: 'no', label: 'No' },
];

const hasAllergiesOptions = [
  { value: 'yes', label: 'Yes' },
  { value: 'no', label: 'No' },
  { value: 'not_sure', label: 'Not Sure' },
];

const petsAtHomeOptions = [
  { value: 'dog', label: 'Dog' },
  { value: 'cat', label: 'Cat' },
  { value: 'both', label: 'Both' },
  { value: 'other', label: 'Other' },
  { value: 'none', label: 'None' },
];

const homeHumidityOptions = [
  { value: 'low', label: 'Low' },
  { value: 'normal', label: 'Normal' },
  { value: 'high', label: 'High' },
];

const homeHumidityFeelOptions = [
  { value: 'too_dry', label: 'Too Dry' },
  { value: 'comfortable', label: 'Comfortable' },
  { value: 'too_humid', label: 'Too Humid' },
];

const triggerOptions = [
  { value: 'exercise', label: 'Exercise' },
  { value: 'cold_air', label: 'Cold Air' },
  { value: 'pollen', label: 'Pollen' },
  { value: 'dust', label: 'Dust' },
  { value: 'smoke', label: 'Smoke' },
  { value: 'stress', label: 'Stress' },
  { value: 'illness', label: 'Illness' },
];

const symptomOptions = [
  { value: 'cough', label: 'Cough' },
  { value: 'wheeze', label: 'Wheeze' },
  { value: 'shortness_of_breath', label: 'Shortness of Breath' },
  { value: 'chest_tightness', label: 'Chest Tightness' },
  { value: 'runny_nose', label: 'Runny Nose' },
  { value: 'congestion', label: 'Congestion' },
];

const parentUnavailableWindowsOptions = [
  { value: 'early_morning', label: 'Early Morning' },
  { value: 'late_morning', label: 'Late Morning' },
  { value: 'midday', label: 'Midday' },
  { value: 'late_afternoon', label: 'Late Afternoon' },
  { value: 'evening', label: 'Evening' },
  { value: 'night', label: 'Night' },
];

const signupSchema = z.object({
  // Core required fields
  parent_full_name: z.string().min(1, 'Parent name is required'),
  parent_email: z.string().email('Invalid email address'),
  parent_phone: z
    .string()
    .min(1, 'Phone number is required')
    .refine((val) => val.startsWith('+'), 'Phone must start with +'),
  sms_consent: z.boolean().refine((val) => val === true, 'SMS consent is required'),
  child_name: z.string().min(1, 'Child name is required'),
  child_age_years: z.number().min(0).max(99),
  severity: z.enum(['mild', 'moderate', 'severe', 'not_sure']),
  // Optional fields with defaults
  child_worse_when: z.enum([
    'early_morning',
    'late_morning',
    'midday',
    'late_afternoon',
    'evening',
    'night',
    'not_sure',
  ]),
  triggers: z.array(z.string()),
  symptoms: z.array(z.string()),
  lifestyle: z.enum(['mostly_indoors', 'mostly_outdoors']),
  most_active_time: z.enum([
    'early_morning',
    'late_morning',
    'midday',
    'late_afternoon',
    'evening',
    'night',
    'not_sure',
  ]),
  plays_sports: z.enum(['yes', 'no']),
  parent_unavailable_windows: z.array(z.string()),
  home_address: z.string(),
  school_address: z.string(),
  postal_code: z.string(),
  has_allergies: z.enum(['yes', 'no', 'not_sure']),
  allergies: z.array(z.string()),
  pets_at_home: z.enum(['dog', 'cat', 'both', 'other', 'none']),
  home_humidity: z.enum(['low', 'normal', 'high']),
  home_humidity_feel: z.enum(['too_dry', 'comfortable', 'too_humid']),
  home_moisture_issues: z.boolean(),
  has_gas_stove: z.boolean(),
  has_purifier: z.boolean(),
  illness_prone: z.boolean(),
  recent_illness: z.boolean(),
  parent_worries: z.array(z.string()),
});

type SignupFormData = z.infer<typeof signupSchema>;

export function SignupPage() {
  const navigate = useNavigate();
  const {
    register,
    handleSubmit,
    watch,
    setValue,
    formState: { errors },
  } = useForm<SignupFormData>({
    resolver: zodResolver(signupSchema),
    defaultValues: {
      severity: 'not_sure',
      child_worse_when: 'not_sure',
      triggers: [],
      symptoms: [],
      lifestyle: 'mostly_indoors',
      most_active_time: 'not_sure',
      plays_sports: 'no',
      parent_unavailable_windows: [],
      home_address: '',
      school_address: '',
      postal_code: '',
      has_allergies: 'not_sure',
      allergies: [],
      pets_at_home: 'none',
      home_humidity: 'normal',
      home_humidity_feel: 'comfortable',
      home_moisture_issues: false,
      has_gas_stove: false,
      has_purifier: false,
      illness_prone: false,
      recent_illness: false,
      parent_worries: [],
      sms_consent: false,
    },
  });

  const mutation = useMutation({
    mutationFn: (data: SignupRequest) => signup(data),
    onSuccess: () => {
      navigate('/signup/success');
    },
  });

  const onSubmit = (data: SignupFormData) => {
    const payload: SignupRequest = {
      lob_id: 'vora_mvp',
      home_alerts: true,
      parent_full_name: data.parent_full_name,
      parent_email: data.parent_email,
      parent_phone: normalizePhone(data.parent_phone),
      sms_consent: data.sms_consent,
      child_name: data.child_name,
      child_age_years: data.child_age_years,
      severity: data.severity,
      child_worse_when: data.child_worse_when,
      triggers: data.triggers,
      symptoms: data.symptoms,
      lifestyle: data.lifestyle,
      most_active_time: data.most_active_time,
      plays_sports: data.plays_sports,
      parent_unavailable_windows: data.parent_unavailable_windows,
      home_address: data.home_address || '',
      school_address: data.school_address || '',
      postal_code: data.postal_code || '',
      has_allergies: data.has_allergies,
      allergies: data.allergies,
      pets_at_home: data.pets_at_home,
      home_humidity: data.home_humidity,
      home_humidity_feel: data.home_humidity_feel,
      home_moisture_issues: data.home_moisture_issues,
      has_gas_stove: data.has_gas_stove,
      has_purifier: data.has_purifier,
      illness_prone: data.illness_prone,
      recent_illness: data.recent_illness,
      parent_worries: data.parent_worries,
    };
    mutation.mutate(payload);
  };

  const watchedTriggers = watch('triggers') || [];
  const watchedSymptoms = watch('symptoms') || [];
  const watchedAllergies = watch('allergies') || [];
  const watchedParentUnavailableWindows = watch('parent_unavailable_windows') || [];

  return (
    <Layout>
      <div className="max-w-3xl mx-auto">
        <h1 className="text-3xl font-bold text-gray-900 mb-6">Sign Up</h1>

        {mutation.isError && (
          <div className="mb-6">
            <ErrorBox message={mutation.error?.message || 'An error occurred'} />
          </div>
        )}

        <form onSubmit={handleSubmit(onSubmit)} className="space-y-8">
          {/* Parent Information */}
          <section className="bg-white p-6 rounded-lg shadow-sm border border-gray-200">
            <h2 className="text-xl font-semibold text-gray-900 mb-4">
              Parent Information
            </h2>
            <FormField
              label="Full Name"
              {...register('parent_full_name')}
              error={errors.parent_full_name?.message}
              required
            />
            <FormField
              label="Email"
              type="email"
              {...register('parent_email')}
              error={errors.parent_email?.message}
              required
            />
            <FormField
              label="Phone Number (E.164 format, e.g., +15551234567)"
              type="tel"
              {...register('parent_phone')}
              error={errors.parent_phone?.message}
              required
              placeholder="+15551234567"
            />
            <CheckboxField
              label="I consent to receive SMS notifications"
              {...register('sms_consent')}
              error={errors.sms_consent?.message}
              required
            />
          </section>

          {/* Child Information */}
          <section className="bg-white p-6 rounded-lg shadow-sm border border-gray-200">
            <h2 className="text-xl font-semibold text-gray-900 mb-4">
              Child Information
            </h2>
            <FormField
              label="Child Name"
              {...register('child_name')}
              error={errors.child_name?.message}
              required
            />
            <FormField
              label="Age (years)"
              type="number"
              min={0}
              max={99}
              {...register('child_age_years', { valueAsNumber: true })}
              error={errors.child_age_years?.message}
              required
            />
            <SelectField
              label="Severity"
              options={severityOptions}
              {...register('severity')}
              error={errors.severity?.message}
              required
            />
          </section>

          {/* Additional Information (Optional) */}
          <details className="bg-white p-6 rounded-lg shadow-sm border border-gray-200">
            <summary className="text-xl font-semibold text-gray-900 mb-4 cursor-pointer">
              Additional Information (Optional)
            </summary>
            <div className="mt-4 space-y-4">
              <SelectField
                label="When is your child worse?"
                options={childWorseWhenOptions}
                {...register('child_worse_when')}
                error={errors.child_worse_when?.message}
              />
              <MultiSelect
                label="Triggers"
                options={triggerOptions}
                selected={watchedTriggers}
                onChange={(selected) => setValue('triggers', selected)}
                error={errors.triggers?.message}
              />
              <MultiSelect
                label="Symptoms"
                options={symptomOptions}
                selected={watchedSymptoms}
                onChange={(selected) => setValue('symptoms', selected)}
                error={errors.symptoms?.message}
              />
              <SelectField
                label="Lifestyle"
                options={lifestyleOptions}
                {...register('lifestyle')}
                error={errors.lifestyle?.message}
              />
              <SelectField
                label="Most Active Time"
                options={mostActiveTimeOptions}
                {...register('most_active_time')}
                error={errors.most_active_time?.message}
              />
              <SelectField
                label="Plays Sports"
                options={playsSportsOptions}
                {...register('plays_sports')}
                error={errors.plays_sports?.message}
              />
              <MultiSelect
                label="Parent Unavailable Windows"
                options={parentUnavailableWindowsOptions}
                selected={watchedParentUnavailableWindows}
                onChange={(selected) =>
                  setValue('parent_unavailable_windows', selected)
                }
                error={errors.parent_unavailable_windows?.message}
              />
              <FormField
                label="Home Address"
                {...register('home_address')}
                error={errors.home_address?.message}
              />
              <FormField
                label="School Address"
                {...register('school_address')}
                error={errors.school_address?.message}
              />
              <FormField
                label="Postal Code"
                {...register('postal_code')}
                error={errors.postal_code?.message}
              />
              <SelectField
                label="Has Allergies"
                options={hasAllergiesOptions}
                {...register('has_allergies')}
                error={errors.has_allergies?.message}
              />
              <MultiSelect
                label="Allergies"
                options={triggerOptions}
                selected={watchedAllergies}
                onChange={(selected) => setValue('allergies', selected)}
                error={errors.allergies?.message}
              />
              <SelectField
                label="Pets at Home"
                options={petsAtHomeOptions}
                {...register('pets_at_home')}
                error={errors.pets_at_home?.message}
              />
              <SelectField
                label="Home Humidity"
                options={homeHumidityOptions}
                {...register('home_humidity')}
                error={errors.home_humidity?.message}
              />
              <SelectField
                label="Home Humidity Feel"
                options={homeHumidityFeelOptions}
                {...register('home_humidity_feel')}
                error={errors.home_humidity_feel?.message}
              />
              <CheckboxField
                label="Home Moisture Issues"
                {...register('home_moisture_issues')}
                error={errors.home_moisture_issues?.message}
              />
              <CheckboxField
                label="Has Gas Stove"
                {...register('has_gas_stove')}
                error={errors.has_gas_stove?.message}
              />
              <CheckboxField
                label="Has Purifier"
                {...register('has_purifier')}
                error={errors.has_purifier?.message}
              />
              <CheckboxField
                label="Illness Prone"
                {...register('illness_prone')}
                error={errors.illness_prone?.message}
              />
              <CheckboxField
                label="Recent Illness"
                {...register('recent_illness')}
                error={errors.recent_illness?.message}
              />
              <div className="mb-4">
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Parent Worries (comma-separated)
                </label>
                <textarea
                  rows={3}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                  placeholder="Enter worries separated by commas"
                  onChange={(e) => {
                    const worries = e.target.value
                      .split(',')
                      .map((w) => w.trim())
                      .filter(Boolean);
                    setValue('parent_worries', worries);
                  }}
                />
                {errors.parent_worries && (
                  <p className="mt-1 text-sm text-red-600">
                    {errors.parent_worries.message}
                  </p>
                )}
              </div>
            </div>
          </details>

          <div className="flex justify-end">
            <button
              type="submit"
              disabled={mutation.isPending}
              className="px-6 py-3 bg-blue-600 text-white rounded-md hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors font-medium"
            >
              {mutation.isPending ? 'Submitting...' : 'Submit'}
            </button>
          </div>
        </form>
      </div>
    </Layout>
  );
}

