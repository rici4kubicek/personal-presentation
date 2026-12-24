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
    { id: 'architecture', icon: 'network' },
    { id: 'timeSystems', icon: 'clock' },
    { id: 'embedded', icon: 'cpu' },
    { id: 'python', icon: 'code' },
  ],

  /**
   * "My Work": the text is `home.projects.<id>`. `more` is the package or the
   * documentation; `code` is a short example of the library's real API.
   */
  projects: [
    {
      id: 'statistics',
      href: 'https://github.com/rici4kubicek/statistics',
      more: 'https://registry.platformio.org/libraries/rici4kubicek/Statistics',
      code: `#include "exponential_smoothing_i32.h"

ExponentialSmoothingI32 ema;

/* alpha = 1/4, fixed-point */
ExponentialSmoothingI32_Init(&ema, 2,
    EXPONENTIAL_SMOOTHING_I32_FRAC_DEFAULT, 0);

ExponentialSmoothingI32_Process(&ema, 100);
int32_t value = ExponentialSmoothingI32_GetValue(&ema);`,
    },
    {
      id: 'softwareTimer',
      href: 'https://github.com/rici4kubicek/software-timer',
      more: 'https://registry.platformio.org/libraries/rici4kubicek/SoftwareTimer',
      code: `#include "software_timer.h"

SoftwareTimer timer;

SoftwareTimer_Init(HAL_GetTick);
SoftwareTimer_Set(&timer, 1000);

while (1) {
    if (SoftwareTimer_IsExpired(&timer)) {
        SoftwareTimer_Set(&timer, 1000);
    }
}`,
    },
    {
      id: 'superfaktura',
      href: 'https://github.com/Eledio/superfaktura-client',
      more: 'https://eledio.github.io/superfaktura-client',
      code: `from pprint import pprint

from superfaktura.utils.country import country_list

pprint(country_list())`,
    },
  ],

  /** "Contributions": the text is `home.contributions.<id>`. */
  contributions: [
    { id: 'hardpy', href: 'https://github.com/everypinio/hardpy/pulls?q=is%3Apr+is%3Amerged+author%3Arici4kubicek' },
    { id: 'semaphore', href: 'https://github.com/semaphoreui/semaphore/pulls?q=is%3Apr+is%3Amerged+author%3Arici4kubicek' },
  ],

  /** The case study: the text is `home.caseStudy`. */
  caseStudy: { href: 'https://github.com/everypinio/hardpy/pull/239' },
} as const;

export default siteConfig;
