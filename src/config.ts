/**
 * Frontend configuration.
 */

export const API_CONFIG = {
  baseURL: import.meta.env.VITE_API_BASE_URL || 'http://localhost:8000',
  signupEndpoint: '/v1/signup',
} as const;

