import { defineConfig, envField, fontProviders } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import tailwindcss from '@tailwindcss/vite';
import { readFileSync } from 'node:fs';
import { defaultLocale, locales } from './src/i18n/locales.mjs';

/**
 * Register an installed @fontsource-variable package with the Fonts API using
 * the local provider. Every subset the package ships is registered (Czech needs
 * latin-ext); browsers only download the ones a page uses. Latin comes first
 * because BaseLayout preloads the first face.
 */
function fontsourceVariable({ name, pkg, cssVariable, weight, fallbacks }) {
  const dir = `./node_modules/@fontsource-variable/${pkg}`;
  const css = readFileSync(`${dir}/index.css`, 'utf8');
  const faces = [...css.matchAll(/url\(\.\/files\/([^)]+\.woff2)\)[\s\S]*?unicode-range:\s*([^;]+);/g)]
    .map(([, file, range]) => ({ file, range }))
    .sort((a, b) => Number(b.file.includes('-latin-wght')) - Number(a.file.includes('-latin-wght')));

  return {
    provider: fontProviders.local(),
    name,
    cssVariable,
    fallbacks,
    options: {
      variants: faces.map(({ file, range }) => ({
        src: [`${dir}/files/${file}`],
        weight,
        style: 'normal',
        unicodeRange: range.split(',').map((r) => r.trim()),
      })),
    },
  };
}

const withHomeSlash = (url) => (locales.some((locale) => url.endsWith(`/${locale}`)) ? `${url}/` : url);

export default defineConfig({
  // The one place the site URL is set; everything else reads it from here.
  site: process.env.SITE_URL || 'https://richardkubicek.com',
  output: 'static',

  build: {
    // contact.astro becomes contact.html and cs/index.astro cs/index.html, which
    // Firebase Hosting (cleanUrls) serves at /contact and /cs/: the canonical URLs.
    format: 'preserve',
    // Every page's CSS goes into the page itself, so no stylesheet request
    // holds up the first paint.
    inlineStylesheets: 'always',
  },

  i18n: {
    defaultLocale,
    locales: [...locales],
    routing: { prefixDefaultLocale: false },
  },

  // The theme's components are authored with HTML whitespace semantics.
  compressHTML: true,

  // Public values, not secrets. Each can be overridden with an environment variable.
  env: {
    schema: {
      PUBLIC_GA_MEASUREMENT_ID: envField.string({ context: 'client', access: 'public', optional: true, default: 'G-E54D3NS9GH' }),
      PUBLIC_GTM_ID: envField.string({ context: 'client', access: 'public', optional: true }),
      PUBLIC_CONSENT_ENABLED: envField.boolean({ context: 'client', access: 'public', optional: true, default: true }),
    },
  },

  // Self-hosted fonts from the installed @fontsource-variable packages.
  fonts: [
    fontsourceVariable({ name: 'Manrope', pkg: 'manrope', cssVariable: '--font-manrope', weight: '200 800', fallbacks: ['sans-serif'] }),
    fontsourceVariable({ name: 'Outfit', pkg: 'outfit', cssVariable: '--font-outfit', weight: '100 900', fallbacks: ['sans-serif'] }),
  ],

  prefetch: {
    prefetchAll: true,
    defaultStrategy: 'hover',
  },

  image: {
    layout: 'constrained',
  },

  integrations: [
    sitemap({
      i18n: { defaultLocale, locales: { en: 'en-US', cs: 'cs-CZ' } },
      // Same address as the page's canonical URL: a home page ends in a slash.
      serialize: (item) => ({
        ...item,
        url: withHomeSlash(item.url),
        links: item.links?.map((link) => ({ ...link, url: withHomeSlash(link.url) })),
      }),
    }),
  ],

  // Code is shown without colours: Shiki's inline styles don't fit the CSP below.
  markdown: { syntaxHighlight: false },

  vite: {
    plugins: [tailwindcss()],
  },

  security: {
    // Astro hashes every script and style it emits and adds a CSP <meta> to each
    // page. Analytics.astro adds Google's script hosts itself.
    csp: {
      scriptDirective: {
        resources: ["'self'"],
      },
      styleDirective: {
        resources: [
          { resource: "'self'", kind: 'element' },
          { resource: "'unsafe-inline'", kind: 'attribute' },
        ],
      },
      directives: ["object-src 'none'", "base-uri 'self'", "form-action 'self'"],
    },
  },
});
