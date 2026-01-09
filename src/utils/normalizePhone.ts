/**
 * Normalize phone number to E.164 format.
 * Very basic implementation - ensures leading + and digits only.
 */
export function normalizePhone(phone: string): string {
  // Remove all non-digit characters except +
  let normalized = phone.replace(/[^\d+]/g, '');
  
  // Ensure it starts with +
  if (!normalized.startsWith('+')) {
    // If it starts with 1 (US), add +
    if (normalized.startsWith('1') && normalized.length >= 10) {
      normalized = '+' + normalized;
    } else {
      // Otherwise assume US and add +1
      normalized = '+1' + normalized;
    }
  }
  
  return normalized;
}

