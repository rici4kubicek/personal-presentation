import { describe, expect, it } from 'vitest';
import { canonicalPath, getAlternates, getLocaleTag, localizePath, localizeRoute, translate } from '@/i18n';

describe('localized URLs', () => {
  it.each([
    ['home', 'en', '/'],
    ['home', 'cs', '/cs/'],
    ['contact', 'en', '/contact'],
    ['contact', 'cs', '/cs/contact'],
  ] as const)('%s in %s is %s', (route, locale, url) => {
    expect(localizeRoute(route, locale)).toBe(url);
  });

  it.each([
    ['/', '/'],
    ['/index.html', '/'],
    ['/cs', '/cs/'],
    ['/cs/index.html', '/cs/'],
    ['/contact.html', '/contact'],
    ['/contact/', '/contact'],
    ['/cs/contact.html', '/cs/contact'],
  ])('%s has the canonical path %s', (built, url) => {
    expect(canonicalPath(built)).toBe(url);
  });

  it('keeps the hash when it localizes a path', () => {
    expect(localizePath('/#projects', 'cs')).toBe('/cs/#projects');
  });

  it('links a page to its translations, from the built file name too', () => {
    expect(getAlternates('/cs/contact.html')).toEqual([
      { locale: 'en', href: '/contact' },
      { locale: 'cs', href: '/cs/contact' },
    ]);
  });
});

describe('locales', () => {
  it('tags the languages with a region', () => {
    expect(getLocaleTag('en')).toBe('en-US');
    expect(getLocaleTag('cs')).toBe('cs-CZ');
  });

  it('translates into Czech', () => {
    expect(translate('cs', 'nav.contact')).toBe('Kontakty');
  });
});
