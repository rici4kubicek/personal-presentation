/** Every word of the site in Czech. Same keys as en.ts. */
import type { SiteStrings } from './en';

const cs: SiteStrings = {
  meta: {
    home: { description: 'V Eledio v Brně působím jako Software Architecture & Integration Lead. Věnuji se embedded vývoji v C a programování v Pythonu.' },
    contact: { title: 'Kontakty', description: 'E-mail, GitHub a LinkedIn: Richard Kubíček, Software Architecture & Integration Lead v Eledio v Brně.' },
  },

  nav: {
    home: 'Domů',
    projects: 'Moje práce',
    contact: 'Kontakty',
    navigate: 'Navigace',
  },

  home: {
    title: 'Osobní prezentace',
    lead: 'Věnuji se embedded vývoji v C a programování v Pythonu. Působím v Eledio v Brně.',
    work: {
      title: 'Čemu se věnuji',
      embedded: {
        title: 'Programování embedded v jazyce C',
        description:
          'Píšu firmware a knihovny v C pro mikrokontroléry, včetně malých čipů bez FPU. Záleží mi na malé spotřebě paměti, přenositelnosti a minimu závislostí. Své knihovny Statistics a Software Timer zveřejňuji na PlatformIO.',
      },
      python: {
        title: 'Programování v jazyce Python',
        description:
          'V Pythonu píšu nástroje kolem hardwaru i integrace s webovými službami, například klienta pro API SuperFaktura. Přispívám také do HardPy, knihovny pro testování zařízení.',
      },
    },
    projects: {
      title: 'Moje práce',
      example: 'Ukázka kódu',
      statistics: {
        title: 'PlatformIO knihovna: Statistics',
        description: 'Znovupoužitelná statistická knihovna pro embedded projekty na PlatformIO.',
        feature1: 'Průměr, rozptyl a směrodatná odchylka bez floatu pro celočíselné typy',
        feature2: 'Vhodná pro čipy bez FPU, například Cortex-M0',
        feature3: 'Vyhlazovací filtry a lineární regrese',
        more: 'PlatformIO',
      },
      softwareTimer: {
        title: 'PlatformIO knihovna: Software Timer',
        description: 'Knihovna softwarového časovače pro embedded systémy na PlatformIO.',
        feature1: 'Odolná proti přetečení 32bitových hodin',
        feature2: 'Jen dva soubory a 12 bajtů na časovač na 32bitových systémech',
        feature3: 'Funguje s libovolným zdrojem času, bez OS i s RTOS',
        more: 'PlatformIO',
      },
      superfaktura: {
        title: 'Knihovna: Eledio/superfaktura-client',
        description: 'Klientská knihovna pro integraci API SuperFaktura.',
        feature1: 'Vytvoří fakturu a stáhne ji jako PDF',
        feature2: 'Pracuje s kontakty a bankovními účty',
        feature3: 'Napsaná v Pythonu',
        more: 'Dokumentace',
      },
    },
    contributions: {
      title: 'Příspěvky',
      hardpy: {
        title: 'Příspěvek: everypinio/hardpy',
        description:
          'Moje přijaté příspěvky: historie testů v panelu operátora, ukládání do souborů JSON jako alternativa k CouchDB, oprava ukládání reportů z testů a český překlad.',
      },
    },
  },

  contact: {
    title: 'Kontakty',
    items: {
      email: { title: 'E-mail', text: 'rici.kubicek+web@gmail.com' },
      github: { title: 'GitHub', text: 'github.com/rici4kubicek' },
      linkedin: { title: 'LinkedIn', text: 'Profil na LinkedInu' },
    },
  },

  privacy: {
    title: 'Ochrana soukromí',
    description: 'Co tento web ukládá ve vašem prohlížeči a kdy používá Google Analytics.',
    updated: 'Poslední aktualizace: {date}',
  },

  consent: {
    label: 'Souhlas s cookies',
    heading: 'Analytické cookies',
    description: 'S vaším souhlasem tento web měří návštěvnost pomocí Google Analytics. Dokud nesouhlasíte, nic se z Googlu nenačítá.',
    acceptAll: 'Přijmout',
    declineAll: 'Odmítnout',
    customize: 'Nastavit',
    savePreferences: 'Uložit nastavení',
    settingsHeading: 'Nastavení soukromí',
    openSettings: 'Otevřít nastavení soukromí',
    alwaysOn: 'Vždy zapnuto',
    privacyPolicy: 'Ochrana soukromí',
    categories: {
      necessary: { label: 'Nezbytné', description: 'Zapamatuje si tuto volbu ve vašem prohlížeči.' },
      analytics: { label: 'Analytické', description: 'Google Analytics měří návštěvnost tohoto webu.' },
    },
  },

  notFound: {
    title: 'Stránka nenalezena',
    text: 'Hledaná stránka neexistuje.',
    backHome: 'Zpět na úvod',
  },

  footer: {
    backToTop: 'Zpět nahoru',
    creditWith: 'Vytvořeno s',
    creditBy: 'od',
    builtOn: '{theme} je postaven na',
  },

  a11y: {
    skipToContent: 'Přejít k obsahu',
    mainNav: 'Hlavní navigace',
    mobileNav: 'Mobilní navigace',
    toggleMenu: 'Otevřít nebo zavřít menu',
    toggleTheme: 'Přepnout světlý a tmavý režim',
    languageSwitcher: 'Vybrat jazyk',
    close: 'Zavřít',
  },
};

export default cs;
