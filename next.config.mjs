import { readFileSync } from 'node:fs';
import { mergedArticleMap } from './src/lib/pairMatch.mjs';

/**
 * Articles « X vs Y » fusionnés dans leur duel /comparateur (cf.
 * src/lib/editorial.ts) : 301 de l'article vers le duel. Les slugs sont lus
 * directement dans les fichiers de données, que la routine quotidienne
 * modifie : chaque build recalcule donc la liste, sans étape manuelle.
 */
function mergedRedirects() {
  const read = (f) => readFileSync(new URL(f, import.meta.url), 'utf8');
  const articleSlugs = [...read('./src/data/articles.ts').matchAll(/^\s{4}slug: '([^']+)'/gm)].map((m) => m[1]);
  const duelsSrc = read('./src/data/duels.ts');
  const list = duelsSrc.slice(duelsSrc.indexOf('COMPARISON_DUELS'), duelsSrc.indexOf('];', duelsSrc.indexOf('COMPARISON_DUELS')));
  const pairs = [...list.matchAll(/\['([^']+)',\s*'([^']+)'\]/g)].map((m) => [m[1], m[2]]);
  if (articleSlugs.length < 50 || pairs.length < 50) {
    throw new Error(`next.config.mjs : lecture des données suspecte (${articleSlugs.length} articles, ${pairs.length} duels)`);
  }
  return [...mergedArticleMap(pairs, articleSlugs)].map(([article, duel]) => ({
    source: `/actualites/${article}`,
    destination: `/comparateur/${duel}`,
    permanent: true,
  }));
}

/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  poweredByHeader: false,
  images: {
    formats: ['image/avif', 'image/webp'],
    remotePatterns: [
      { protocol: 'https', hostname: 'cdn.sanity.io' },
      { protocol: 'https', hostname: 'picsum.photos' },
      { protocol: 'https', hostname: 'loremflickr.com' },
      { protocol: 'https', hostname: 'live.staticflickr.com' },
    ],
  },
  // Articles retirés le 09/12/2026 : ils revendiquaient des essais que le site n'a pas réalisés.
  async redirects() {
    return [
      { source: '/actualites/geely-geometry-c-autonomie-autoroute-casa-rabat', destination: '/comparateur/geely-geometry-c-vs-mg-zs-ev', permanent: true },
      { source: '/actualites/1000-km-mg4-consommation-reelle-autoroute', destination: '/actualites/fiabilite-long-terme-mg4-2023-premiers-retours', permanent: true },
      { source: '/actualites/chery-tiggo-8-voyage-famille-test-habitabilite', destination: '/actualites/chery-tiggo-8-pro-suv-7-places', permanent: true },
      { source: '/actualites/navigation-byd-vs-google-maps-fiabilite', destination: '/actualites', permanent: true },
      ...mergedRedirects(),
    ];
  },
  async headers() {
    return [
      {
        source: '/(.*)',
        headers: [
          { key: 'X-Content-Type-Options', value: 'nosniff' },
          { key: 'X-Frame-Options', value: 'SAMEORIGIN' },
          { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
          {
            key: 'Permissions-Policy',
            value: 'camera=(), microphone=(), geolocation=(self)',
          },
        ],
      },
      {
        source: '/assets/(.*)',
        headers: [
          { key: 'Cache-Control', value: 'public, max-age=31536000, immutable' },
        ],
      },
    ];
  },
};

export default nextConfig;
