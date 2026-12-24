/**
 * Enabled locales: the single source of truth for routing, the language
 * switcher, hreflang, the sitemap and Astro's `i18n` config. Plain JS, so
 * astro.config.mjs can import it too. The default locale has no URL prefix;
 * others live under /<locale>/. Each locale needs a translation file in
 * src/i18n/translations/ and a privacy text in src/i18n/privacy/.
 */

/** @type {'en' | 'cs'} */
export const defaultLocale = 'en';

/** @type {readonly ('en' | 'cs')[]} */
export const locales = /** @type {const} */ (['en', 'cs']);
