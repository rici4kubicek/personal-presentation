/**
 * Routes and menu. `routes` lists every page; it builds the localized links,
 * hreflang alternates and the [lang] pages. Labels are translation keys.
 */
export interface RouteDefinition {
  /** URL path for the default locale, without slashes ('' = home). */
  path: string;
  /** Translated slugs for other locales. Falls back to `path`. */
  slugs?: Partial<Record<string, string>>;
}

export const routes = {
  home: { path: '' },
  contact: { path: 'contact' },
  privacy: { path: 'privacy' },
} satisfies Record<string, RouteDefinition>;

/** Folder of the case study pages, the same in every locale. */
export const CASE_STUDIES_PATH = 'case-studies';

export type RouteId = keyof typeof routes;

export interface NavItem {
  /** Translation key */
  label: string;
  /** A path on this site, localized automatically */
  href: string;
  /** A Lucide icon for the mobile menu */
  icon: string;
}

export const navItems: NavItem[] = [
  { label: 'nav.home', href: '/', icon: 'house' },
  { label: 'nav.projects', href: '/#projects', icon: 'layers' },
  { label: 'nav.about', href: '/#about', icon: 'user' },
  { label: 'nav.contact', href: '/contact', icon: 'mail' },
];
