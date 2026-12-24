/**
 * Structured data (schema.org JSON-LD) for search engines, rendered with
 * <JsonLd schema={...} />. Only state what the page itself shows.
 */
import type { Person, WebSite, WithContext } from 'schema-dts';
import siteConfig from '@/config/site.config';

/** Every page (BaseLayout). */
export function createWebsiteSchema(description: string): WithContext<WebSite> {
  return {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    name: siteConfig.name,
    url: siteConfig.url,
    description,
  };
}

/** The home page. */
export function createPersonSchema(): WithContext<Person> {
  return {
    '@context': 'https://schema.org',
    '@type': 'Person',
    name: siteConfig.name,
    url: siteConfig.url,
    jobTitle: siteConfig.jobTitle,
    worksFor: [
      { '@type': 'Organization', name: 'Eledio' },
      { '@type': 'Organization', name: 'Elekon' },
    ],
    address: { '@type': 'PostalAddress', addressLocality: 'Brno' },
    sameAs: siteConfig.contacts.filter((c) => c.href.startsWith('https:')).map((c) => c.href),
  };
}
