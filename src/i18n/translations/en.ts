/**
 * Every word of the site in English (default locale). Czech is in cs.ts, which
 * is typed after this file, so `npm run check` reports a key missing there.
 * Links are in src/config/site.config.ts.
 */
const en = {
  meta: {
    home: { title: 'Home Page', description: "I'm Software Architecture & Integration Lead at Eledio in Brno. I work on embedded development in C and programming in Python." },
    contact: { title: 'Contacts', description: 'Richard Kubíček - contact page.' },
  },

  nav: {
    home: 'Home',
    projects: 'My Work',
    contact: 'Contacts',
    navigate: 'Navigation',
  },

  home: {
    title: 'Personal presentation',
    lead: "I work on embedded development in C and programming in Python. I'm with Eledio, based in Brno.",
    work: {
      title: 'What I am doing',
      embedded: {
        title: 'Programming of embedded in C',
        description:
          'I write firmware and libraries in C for microcontrollers, including small chips without an FPU. I care about a small memory footprint, portability and minimal dependencies. I publish my Statistics and Software Timer libraries on PlatformIO.',
      },
      python: {
        title: 'Programming in Python',
        description:
          'In Python I build hardware-related tools and integrations with web services, such as a client for the SuperFaktura API. I also contribute to HardPy, a library for building device test benches.',
      },
    },
    projects: {
      title: 'My Work',
      statistics: {
        title: 'PlatformIO Library: Statistics',
        description: 'Reusable statistics library for embedded projects on PlatformIO.',
      },
      softwareTimer: {
        title: 'PlatformIO Library: Software Timer',
        description: 'Software timer library for embedded systems on PlatformIO.',
      },
      superfaktura: {
        title: 'Library: Eledio/superfaktura-client',
        description: 'Client library for SuperFaktura API integration.',
      },
    },
    contributions: {
      title: 'Contributions',
      hardpy: {
        title: 'Contribution: everypinio/hardpy',
        description: 'Partial contribution only (selected improvements), not my main authored project.',
      },
    },
  },

  contact: {
    title: 'Contacts',
    items: {
      email: { title: 'Email', text: 'rici.kubicek+web@gmail.com' },
      github: { title: 'GitHub', text: 'github.com/rici4kubicek' },
      linkedin: { title: 'LinkedIn', text: 'LinkedIn bio' },
    },
  },

  /** The privacy page; its text is in src/i18n/privacy/en.astro. */
  privacy: {
    title: 'Privacy',
    description: 'What this website stores in your browser and when it uses Google Analytics.',
    updated: 'Last updated: {date}',
  },

  /** The cookie banner and its settings panel. */
  consent: {
    label: 'Cookie consent',
    heading: 'Analytics cookies',
    description: 'With your consent, this website uses Google Analytics to measure visits. Nothing is loaded from Google until you agree.',
    acceptAll: 'Accept',
    declineAll: 'Decline',
    customize: 'Customize',
    savePreferences: 'Save preferences',
    settingsHeading: 'Privacy settings',
    openSettings: 'Open privacy settings',
    alwaysOn: 'Always on',
    privacyPolicy: 'Privacy',
    categories: {
      necessary: { label: 'Necessary', description: 'Remembers this choice in your browser.' },
      analytics: { label: 'Analytics', description: 'Google Analytics measures visits to this website.' },
    },
  },

  notFound: {
    title: 'Page not found',
    text: "The page you're looking for doesn't exist.",
    backHome: 'Back to home',
  },

  footer: {
    backToTop: 'Back to top',
    creditWith: 'Built with',
    creditBy: 'by',
    builtOn: '{theme} is built on',
  },

  a11y: {
    skipToContent: 'Skip to content',
    mainNav: 'Main navigation',
    mobileNav: 'Mobile navigation',
    toggleMenu: 'Toggle menu',
    toggleTheme: 'Toggle theme',
    languageSwitcher: 'Choose language',
    close: 'Close',
  },
};

export type SiteStrings = typeof en;
export default en;
