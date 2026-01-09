import { apiClient, getErrorMessage } from '../lib/api';
import { API_CONFIG } from '../config';
import type { SignupRequest, SignupResponse } from '../types/signup';

/**
 * Submit signup request to backend.
 */
export async function signup(payload: SignupRequest): Promise<SignupResponse> {
  try {
    const response = await apiClient.post<SignupResponse>(
      API_CONFIG.signupEndpoint,
      payload
    );
    return response.data;
  } catch (error) {
    throw new Error(getErrorMessage(error));
  }
}

