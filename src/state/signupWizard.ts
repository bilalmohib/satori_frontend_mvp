import { useSyncExternalStore } from 'react';

export interface SignupWizardData {
  // Step 1: Parent Information
  parent_first_name?: string;
  parent_last_name?: string;
  parent_email?: string;
  parent_phone?: string;
  sms_consent?: 'allow' | 'no_for_now';

  // Step 2: Child Information
  child_first_name?: string;
  child_last_name?: string;
  child_age?: string;
  asthma_description?: string;

  // Steps 3-8: Placeholders for future implementation
  [key: string]: any;
}

const STORAGE_KEY = 'signup_wizard_draft';

class SignupWizardStore {
  private data: SignupWizardData = {};
  private listeners = new Set<() => void>();

  constructor() {
    // Load from localStorage on initialization
    if (typeof window !== 'undefined') {
      try {
        const stored = localStorage.getItem(STORAGE_KEY);
        if (stored) {
          this.data = JSON.parse(stored);
        }
      } catch (e) {
        console.error('Failed to load signup wizard draft:', e);
      }
    }
  }

  getSnapshot = () => this.data;

  subscribe = (listener: () => void) => {
    this.listeners.add(listener);
    return () => {
      this.listeners.delete(listener);
    };
  };

  update = (updates: Partial<SignupWizardData>) => {
    this.data = { ...this.data, ...updates };
    this.persist();
    this.notify();
  };

  clear = () => {
    this.data = {};
    this.persist();
    this.notify();
  };

  private persist = () => {
    if (typeof window !== 'undefined') {
      try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(this.data));
      } catch (e) {
        console.error('Failed to persist signup wizard draft:', e);
      }
    }
  };

  private notify = () => {
    this.listeners.forEach((listener) => listener());
  };
}

const store = new SignupWizardStore();

export function useSignupWizard() {
  const data = useSyncExternalStore(store.subscribe, store.getSnapshot);

  return {
    data,
    update: store.update,
    clear: store.clear,
  };
}

