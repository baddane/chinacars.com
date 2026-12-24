import { readFileSync } from 'node:fs';
import { mergedArticleMap } from './src/lib/pairMatch.mjs';

/**
 * Articles « X vs Y » fusionnés dans leur duel /comparateur (cf.
 * src/lib/editorial.ts) : 301 de l'article vers le duel. Les slugs sont lus
 * directement dans les fichiers de données, que la routine quotidienne
 * modifie : chaque build recalcule donc la liste, sans étape manuelle.
 */
function readData() {
  const read = (f) => readFileSync(new URL(f, import.meta.url), 'utf8');
  const articleSlugs = [...read('./src/data/articles.ts').matchAll(/^\s{4}slug: '([^']+)'/gm)].map((m) => m[1]);
  const duelsSrc = read('./src/data/duels.ts');
  const list = duelsSrc.slice(duelsSrc.indexOf('COMPARISON_DUELS'), duelsSrc.indexOf('];', duelsSrc.indexOf('COMPARISON_DUELS')));
  const pairs = [...list.matchAll(/\['([^']+)',\s*'([^']+)'\]/g)].map((m) => [m[1], m[2]]);
  if (articleSlugs.length < 50 || pairs.length < 50) {
    throw new Error(`next.config.mjs : lecture des données suspecte (${articleSlugs.length} articles, ${pairs.length} duels)`);
  }
  return { articleSlugs, pairs, merged: mergedArticleMap(pairs, articleSlugs) };
}

function mergedRedirects({ merged }) {
  return [...merged].map(([article, duel]) => ({
    source: `/actualites/${article}`,
    destination: `/comparateur/${duel}`,
    permanent: true,
  }));
}

/**
 * URL signalées « Introuvable (404) » par la Search Console (déc. 2026) :
 * doublons suffixés « -2 » d'articles existants
 * (ex. /actualites/xpeng-marque-intelligence-artificielle-automobile-2) et
 * duels appelés dans l'ordre inverse. Liste explicite plutôt qu'un motif
 * générique, pour ne jamais capter un vrai slug qui finirait par un chiffre.
 * (Une redirection depuis la page elle-même ne convient pas : Next 14 sert
 * ensuite la version en cache sans en-tête Location.)
 */
function legacyRedirects({ articleSlugs, pairs, merged }) {
  const articles = new Set(articleSlugs);
  const duels = new Set(pairs.map(([a, b]) => `${a}-vs-${b}`));
  const out = [];
  for (const slug of articleSlugs) {
    if (articles.has(`${slug}-2`)) continue;
    const duel = merged.get(slug);
    out.push({
      source: `/actualites/${slug}-2`,
      destination: duel ? `/comparateur/${duel}` : `/actualites/${slug}`,
      permanent: true,
    });
  }
  for (const [a, b] of pairs) {
    const slug = `${a}-vs-${b}`;
    const reversed = `${b}-vs-${a}`;
    if (!duels.has(reversed)) out.push({ source: `/comparateur/${reversed}`, destination: `/comparateur/${slug}`, permanent: true });
    if (!duels.has(`${slug}-2`)) out.push({ source: `/comparateur/${slug}-2`, destination: `/comparateur/${slug}`, permanent: true });
  }
  return out;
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
    const data = readData();
    return [
      { source: '/actualites/geely-geometry-c-autonomie-autoroute-casa-rabat', destination: '/comparateur/geely-geometry-c-vs-mg-zs-ev', permanent: true },
      { source: '/actualites/1000-km-mg4-consommation-reelle-autoroute', destination: '/actualites/fiabilite-long-terme-mg4-2023-premiers-retours', permanent: true },
      { source: '/actualites/chery-tiggo-8-voyage-famille-test-habitabilite', destination: '/actualites/chery-tiggo-8-pro-suv-7-places', permanent: true },
      { source: '/actualites/navigation-byd-vs-google-maps-fiabilite', destination: '/actualites', permanent: true },
      ...mergedRedirects(data),
      ...legacyRedirects(data),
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
