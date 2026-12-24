/**
 * The theme's own switches. Your name, email and links are in site.config.ts;
 * the menu is in nav.config.ts.
 */
/** @type {{ color: 'blue', motion: boolean, backToTop: boolean }} */
export const aurora = {
  /** The site's colour. Its scale is in src/styles/theme.css. */
  color: 'blue',

  /** The animations (fx/Motion.astro). Visitors who ask for reduced motion see none. */
  motion: true,

  /** The round button in the bottom-right corner (site/BackToTop.astro). */
  backToTop: true,
};
