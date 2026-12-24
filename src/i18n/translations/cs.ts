/** Every word of the site in Czech. Same keys as en.ts. */
import type { SiteStrings } from './en';

const cs: SiteStrings = {
  meta: {
    home: { description: 'Software Architecture & Integration Lead v Eledio v Brně. Navrhuji softwarovou architekturu, vyvíjím firmware a propojuji zařízení s webovými službami.' },
    contact: { title: 'Kontakty', description: 'E-mail, GitHub a LinkedIn: Richard Kubíček, Software Architecture & Integration Lead v Eledio v Brně.' },
  },

  nav: {
    home: 'Domů',
    projects: 'Moje práce',
    about: 'O mně',
    contact: 'Kontakty',
    navigate: 'Navigace',
  },

  home: {
    title: 'Osobní prezentace',
    lead: 'Navrhuji softwarovou architekturu, vyvíjím firmware a propojuji zařízení s webovými službami. Působím v Eledio v Brně.',
    work: {
      title: 'Čemu se věnuji',
      architecture: {
        title: 'Architektura a integrace',
        description:
          'V Eledio mám na starosti softwarovou architekturu a propojení jednotlivých částí do jednoho celku: od firmwaru v zařízeních přes testování ve výrobě po webové služby. Dávám přednost jasným rozhraním a řešením, která jde nasadit postupně.',
      },
      timeSystems: {
        title: 'Hodiny a systémy jednotného času',
        description:
          'V Elekonu mám na starosti vývoj hlavních hodin MOBATIME HN 60, které řídí jednotný čas například ve školách a menších provozech. Jako softwarový vedoucí vedu také vývoj digitálních hodin generace 4. Ty kromě času a data umí zobrazit teplotu nebo stopky a synchronizují se i po síti přes NTP.',
      },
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
      semaphore: {
        title: 'Příspěvek: semaphoreui/semaphore',
        description:
          'Přijaté příspěvky do webového rozhraní pro Ansible, Terraform a další nástroje: výběr playbooku ze seznamu souborů v repozitáři místo ručního psaní cesty a český překlad.',
      },
    },
    caseStudy: {
      title: 'HardPy bez databáze',
      lead: 'Případová studie z open source: nové úložiště pro nástroj na testování zařízení.',
      problem: {
        title: 'Problém',
        text: 'HardPy, open-source nástroj pro testování zařízení, potřeboval ke svému běhu databázi CouchDB. Pro vývoj, ukázky a menší nasazení to byla zbytečná překážka.',
      },
      solution: {
        title: 'Řešení',
        text: 'Společné rozhraní pro úložiště a k němu nová varianta, která ukládá data do souborů JSON. Panel operátora sám pozná, které úložiště se používá.',
      },
      result: {
        title: 'Výsledek',
        text: 'HardPy jde spustit bez externí databáze a stávající instalace fungují beze změny. Úprava je součástí projektu od prosince 2025.',
      },
      link: 'Zobrazit pull request',
    },
    about: {
      title: 'O mně',
      text: 'Jsem vývojář z Brna a pohybuji se na pomezí hardwaru a softwaru. Začínám u firmwaru v C, pokračuji nástroji v Pythonu a končím u integrace celého systému. Knihovny, které se mohou hodit i ostatním, zveřejňuji jako open source a přispívám do projektů, které sám používám.',
      companies: 'Vedle Eledio působím také ve firmě Elekon, kde se věnuji hodinám a systémům jednotného času MOBATIME.',
      hobbies: 'Mimo práci si hraju s chytrou domácností a chytlo mě jachtění. Zatím mám za sebou dvě plavby a určitě nebyly poslední.',
      fandom: 'Jsem taky fanda Harryho Pottera a Pána prstenů. Ve stolní hře na hrdiny Jeden prsten (The One Ring) dělám Game Mastera.',
      photoAlt: 'Plachetnice na moři v Chorvatsku, vyfocená z paluby jiné lodi',
      contact: 'Ozvěte se mi, pokud řešíte embedded vývoj, testování zařízení nebo propojení hardwaru s webovými službami.',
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
