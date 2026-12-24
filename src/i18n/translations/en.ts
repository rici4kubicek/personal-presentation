/**
 * Every word of the site in English (default locale). Czech is in cs.ts, which
 * is typed after this file, so `npm run check` reports a key missing there.
 * Links are in src/config/site.config.ts.
 */
const en = {
  meta: {
    home: { description: "Software Architecture & Integration Lead at Eledio in Brno. I design software architecture, develop firmware and connect devices to web services." },
    contact: { title: 'Contacts', description: 'Email, GitHub and LinkedIn of Richard Kubíček, Software Architecture & Integration Lead at Eledio in Brno.' },
  },

  nav: {
    home: 'Home',
    projects: 'My Work',
    about: 'About me',
    contact: 'Contacts',
    navigate: 'Navigation',
  },

  home: {
    title: 'Personal website',
    lead: "I design software architecture, develop firmware and connect devices to web services. I work at Eledio in Brno.",
    work: {
      title: 'What I do',
      architecture: {
        title: 'Architecture and integration',
        description:
          "At Eledio I'm responsible for software architecture and for connecting the individual parts into one system: from device firmware through production testing to web services. I prefer clear interfaces and solutions that can be rolled out step by step.",
      },
      timeSystems: {
        title: 'Clocks and time systems',
        description:
          'At Elekon I am in charge of developing the MOBATIME HN 60 master clock, which keeps clocks in sync in places such as schools and smaller facilities. As software lead, I also head the development of generation 4 digital clocks. Besides the time and date, they can show temperature or a stopwatch, and they can synchronize over the network using NTP.',
      },
      embedded: {
        title: 'Embedded development in C',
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
      example: 'Code example',
      statistics: {
        title: 'PlatformIO Library: Statistics',
        description: 'Reusable statistics library for embedded projects on PlatformIO.',
        feature1: 'Mean, variance and standard deviation without floating point for integer types',
        feature2: 'Suited to chips without an FPU, such as Cortex-M0',
        feature3: 'Smoothing filters and linear regression',
        more: 'PlatformIO',
      },
      softwareTimer: {
        title: 'PlatformIO Library: Software Timer',
        description: 'Software timer library for embedded systems on PlatformIO.',
        feature1: 'Safe when the 32-bit clock overflows',
        feature2: 'Only two files and 12 bytes per timer on 32-bit systems',
        feature3: 'Works with any clock source, bare-metal or RTOS',
        more: 'PlatformIO',
      },
      superfaktura: {
        title: 'Library: Eledio/superfaktura-client',
        description: 'Client library for SuperFaktura API integration.',
        feature1: 'Creates invoices and downloads them as PDF',
        feature2: 'Works with contacts and bank accounts',
        feature3: 'Written in Python',
        more: 'Documentation',
      },
    },
    contributions: {
      title: 'Contributions',
      hardpy: {
        title: 'Contribution: everypinio/hardpy',
        description:
          'My merged contributions: test history in the operator panel, JSON file storage as an alternative to CouchDB, a fix for saving test reports, and the Czech translation.',
      },
      semaphore: {
        title: 'Contribution: semaphoreui/semaphore',
        description:
          'Merged contributions to a web interface for Ansible, Terraform and other tools: choosing a playbook from a list of files in the repository instead of typing its path, and the Czech translation.',
      },
    },
    caseStudy: {
      title: 'HardPy without a database',
      lead: 'A case study from open source: new storage for a device testing tool.',
      problem: {
        title: 'Problem',
        text: 'HardPy, an open-source tool for testing devices, needed a CouchDB database to run. For development, demos and smaller deployments, that was an unnecessary obstacle.',
      },
      solution: {
        title: 'Solution',
        text: 'A common storage interface, with a new option that saves data to JSON files. The operator panel detects by itself which storage is in use.',
      },
      result: {
        title: 'Result',
        text: 'HardPy can run without an external database, and existing installations work unchanged. The change has been part of the project since December 2025.',
      },
      link: 'View the pull request',
    },
    about: {
      title: 'About me',
      text: "I'm a developer from Brno working where hardware meets software. I start with firmware in C, continue with tools in Python and finish with the integration of the whole system. I publish libraries that may be useful to others as open source, and I contribute to projects I use myself.",
      companies: 'Besides Eledio, I also work with Elekon on MOBATIME clocks and time systems.',
      hobbies: "Outside work, I tinker with my smart home, and I've caught the sailing bug. I've been on two trips so far, and they certainly won't be the last.",
      fandom: "I'm also a fan of Harry Potter and The Lord of the Rings, and I'm a Game Master for The One Ring tabletop role-playing game.",
      photoAlt: 'A sailing yacht at sea in Croatia, photographed from the deck of another boat',
      contact: "Get in touch if you're dealing with embedded development, device testing or connecting hardware to web services.",
    },
  },

  contact: {
    title: 'Contacts',
    items: {
      email: { title: 'Email', text: 'rici.kubicek+web@gmail.com' },
      github: { title: 'GitHub', text: 'github.com/rici4kubicek' },
      linkedin: { title: 'LinkedIn', text: 'LinkedIn profile' },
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
