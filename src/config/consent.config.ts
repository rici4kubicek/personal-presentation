import type { ConsentConfig } from '@/lib/consent.types';

/** The banner's words are under `consent` in src/i18n/translations/<locale>.ts. */
const consentConfig: ConsentConfig = {
  /** Bump to ask again when categories change */
  version: 1,

  /** Nothing is requested from Google until the visitor agrees. */
  mode: 'strict',

  /** localStorage key for stored preferences */
  storageKey: 'velocity-consent',

  categories: {
    necessary: { required: true, defaultEnabled: true, gcmTypes: ['security_storage'] },
    analytics: { required: false, defaultEnabled: false, gcmTypes: ['analytics_storage'] },
  },

  /** Milliseconds before banner slides in */
  showDelay: 500,
};

export default consentConfig;
