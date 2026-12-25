/**
 * The language switcher and hreflang link a case study to the same file name
 * in the other locales, and a draft in one locale only would leave a dead link.
 */
import fs from 'node:fs';
import path from 'node:path';
import { describe, expect, it } from 'vitest';
import { getAlternates, locales } from '@/i18n';

const root = path.join(process.cwd(), 'src/content/case-studies');
const studies = (locale: string) =>
  fs
    .readdirSync(path.join(root, locale))
    .filter((file) => file.endsWith('.md'))
    .sort()
    .map((file) => ({ file, draft: /^draft:\s*true\s*$/m.test(fs.readFileSync(path.join(root, locale, file), 'utf8')) }));

describe('case studies', () => {
  it.each(locales.slice(1))('are the same in %s as in the default locale', (locale) => {
    expect(studies(locale)).toEqual(studies(locales[0]));
  });

  it('link to their translations', () => {
    expect(getAlternates('/cs/case-studies/example.html')).toEqual([
      { locale: 'en', href: '/case-studies/example' },
      { locale: 'cs', href: '/cs/case-studies/example' },
    ]);
  });
});
