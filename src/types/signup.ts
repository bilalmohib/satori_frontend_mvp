/**
 * Signup form types matching backend schema.
 */

export type Severity = 'mild' | 'moderate' | 'severe' | 'not_sure';
export type ChildWorseWhen =
  | 'early_morning'
  | 'late_morning'
  | 'midday'
  | 'late_afternoon'
  | 'evening'
  | 'night'
  | 'not_sure';
export type Lifestyle = 'mostly_indoors' | 'mostly_outdoors';
export type MostActiveTime =
  | 'early_morning'
  | 'late_morning'
  | 'midday'
  | 'late_afternoon'
  | 'evening'
  | 'night'
  | 'not_sure';
export type PlaysSports = 'yes' | 'no';
export type HasAllergies = 'yes' | 'no' | 'not_sure';
export type PetsAtHome = 'dog' | 'cat' | 'both' | 'other' | 'none';
export type HomeHumidity = 'low' | 'normal' | 'high';
export type HomeHumidityFeel = 'too_dry' | 'comfortable' | 'too_humid';

export interface SignupRequest {
  lob_id: string;
  home_alerts: boolean;
  parent_full_name: string;
  parent_email: string;
  parent_phone: string;
  sms_consent: boolean;
  child_name: string;
  child_age_years: number;
  severity: Severity;
  child_worse_when: ChildWorseWhen;
  triggers: string[];
  symptoms: string[];
  lifestyle: Lifestyle;
  most_active_time: MostActiveTime;
  plays_sports: PlaysSports;
  parent_unavailable_windows: string[];
  home_address: string;
  school_address: string;
  postal_code: string;
  has_allergies: HasAllergies;
  allergies: string[];
  pets_at_home: PetsAtHome;
  home_humidity: HomeHumidity;
  home_humidity_feel: HomeHumidityFeel;
  home_moisture_issues: boolean;
  has_gas_stove: boolean;
  has_purifier: boolean;
  illness_prone: boolean;
  recent_illness: boolean;
  parent_worries: string[];
}

export interface SignupResponse {
  user_id: string;
  status: string;
}

