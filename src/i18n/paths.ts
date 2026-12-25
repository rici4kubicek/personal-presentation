/**
 * Locale-aware URLs.
 *
 *   localizeRoute('contact', 'cs') → '/cs/contact'
 *   localizeRoute('home', 'cs')    → '/cs/'
 *   getLocalizedStaticPaths('contact', 'contact') → params for src/pages/[lang]/[...contact].astro
 */
import { CASE_STUDIES_PATH, routes, type RouteId, type RouteDefinition } from '@/config/nav.config';
import { defaultLocale, getLocaleFromPath, locales, stripLocale, type Locale } from './config';

const ROUTES: Record<string, RouteDefinition> = routes;

function slugFor(route: RouteDefinition, locale: string): string {
  return route.slugs?.[locale] ?? route.path;
}

function join(locale: string, slug: string): string {
  const prefix = locale === defaultLocale ? '' : `/${locale}`;
  return `${prefix}/${slug}`;
}

/**
 * The public URL path of a built page: '/', '/cs/', '/contact', '/cs/contact'.
 * Only a home page ends in a slash, as Firebase Hosting serves it. While the
 * site builds, Astro.url.pathname can carry the file name (contact.html).
 */
export function canonicalPath(pathname: string): string {
  const clean = pathname.replace(/(?:index)?\.html$/, '').replace(/\/+$/, '');
  return stripLocale(clean) === '/' ? `${clean}/` : clean;
}

/** URL of a route in a locale. */
export function localizeRoute(id: RouteId, locale: Locale | string): string {
  const route = ROUTES[id];
  if (!route) throw new Error(`[i18n] Unknown route "${id}". Add it to routes in src/config/nav.config.ts.`);
  return join(locale, slugFor(route, locale));
}

/** Find which route a pathname belongs to (any locale). */
export function matchRoute(pathname: string): RouteId | undefined {
  const locale = getLocaleFromPath(pathname);
  const rest = stripLocale(canonicalPath(pathname)).replace(/^\/|\/$/g, '');
  return (Object.keys(ROUTES) as RouteId[]).find((id) => slugFor(ROUTES[id], locale) === rest);
}

/**
 * Localize an internal href. Known routes get their translated slug, other
 * absolute paths get the locale prefix, and #hashes or external URLs are left alone.
 */
export function localizePath(href: string, locale: Locale | string): string {
  if (!href.startsWith('/') || href.startsWith('//')) return href;
  const [path, hash = ''] = href.split('#');
  const suffix = hash ? `#${hash}` : '';
  const route = matchRoute(path);
  if (route) return localizeRoute(route, locale) + suffix;
  if (locale === defaultLocale) return href;
  return join(locale, stripLocale(path).replace(/^\//, '')) + suffix;
}

/**
 * hreflang alternates for the current page, or [] when the page is neither a known
 * route nor a case study, or only one locale is enabled.
 */
export function getAlternates(pathname: string): { locale: Locale; href: string }[] {
  if (locales.length < 2) return [];
  const route = matchRoute(pathname);
  if (!route) {
    // A case study has the same file name in every locale (tests/unit/case-studies.test.ts)
    const path = stripLocale(canonicalPath(pathname));
    if (!path.startsWith(`/${CASE_STUDIES_PATH}/`)) return [];
    return locales.map((locale) => ({ locale, href: localizePath(path, locale) }));
  }
  return locales.map((locale) => ({ locale, href: localizeRoute(route, locale) }));
}

/**
 * getStaticPaths() for a page under src/pages/[lang]/: one entry per
 * non-default locale. `param` is the rest-parameter name in the file name,
 * e.g. [...about].astro → 'about'. Pass `null` when there is no slug param.
 */
export function getLocalizedStaticPaths(id: RouteId, param: string | null) {
  const route = ROUTES[id];
  return locales
    .filter((locale) => locale !== defaultLocale)
    .map((lang) => ({
      params: param ? { lang, [param]: slugFor(route, lang) || undefined } : { lang },
      props: { locale: lang },
    }));
}
