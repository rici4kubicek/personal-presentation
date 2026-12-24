import { aurora } from './aurora.config.mjs';
import { colorHex } from './colors.mjs';

/**
 * Names and links. The words around them, in both languages, are in
 * src/i18n/translations/<locale>.ts.
 */
const siteConfig = {
  name: 'Richard Kubíček',
  /** Under the name on the home page; English in both languages. */
  jobTitle: 'Software Architecture & Integration Lead',
  /** From `site` in astro.config.mjs (SITE_URL). */
  url: import.meta.env.SITE,
  /** Theme for visitors who haven't used the toggle: 'system', 'light' or 'dark'. */
  defaultTheme: 'system',
  /** Browser toolbar colour. */
  themeColor: colorHex[aurora.color][600],

  /** Contacts: the text shown is `contact.items.<id>` in the translations. */
  contacts: [
    { id: 'email', icon: 'at-sign', href: 'mailto:rici.kubicek+web@gmail.com' },
    { id: 'github', icon: 'github', href: 'https://github.com/rici4kubicek' },
    { id: 'linkedin', icon: 'linkedin', href: 'https://www.linkedin.com/in/richard-kub%C3%AD%C4%8Dek-119635aa/' },
  ],

  /** "What I am doing": the text is `home.work.<id>`. */
  work: [
    { id: 'embedded', icon: 'cpu' },
    { id: 'python', icon: 'code' },
  ],

  /** "My Work": the text is `home.projects.<id>`. */
  projects: [
    { id: 'statistics', href: 'https://github.com/rici4kubicek/statistics' },
    { id: 'softwareTimer', href: 'https://github.com/rici4kubicek/software-timer' },
    { id: 'superfaktura', href: 'https://github.com/Eledio/superfaktura-client' },
  ],

  /** "Contributions": the text is `home.contributions.<id>`. */
  contributions: [{ id: 'hardpy', href: 'https://github.com/everypinio/hardpy' }],
} as const;

export default siteConfig;
