/**
 * Rapprochement « article X vs Y » ↔ duel /comparateur.
 *
 * Module JavaScript pur, partagé par le site (src/lib/duelSeo.ts) ET par
 * next.config.mjs, qui en tire les redirections 301 des articles fusionnés
 * dans leur duel. Une seule implémentation : si les deux divergeaient, une
 * redirection pointerait vers un duel qui n'affiche pas l'article.
 */

const ALIASES = {
  vw: ['volkswagen'],
  'mg3-hybrid': ['mg3'],
  'byd-seagull': ['byd-dolphin-surf', 'byd-seagull'],
};

function variants(carSlug) {
  const out = new Set([carSlug]);
  for (const [k, vals] of Object.entries(ALIASES)) {
    if (carSlug === k) vals.forEach((v) => out.add(v));
    if (carSlug.startsWith(`${k}-`)) vals.forEach((v) => out.add(carSlug.replace(k, v)));
  }
  return [...out];
}

/** Slug de l'article qui traite la paire (a, b), parmi `articleSlugs`. */
export function articleSlugForPair(aSlug, bSlug, articleSlugs) {
  const prefixes = [];
  for (const x of variants(aSlug)) for (const y of variants(bSlug)) {
    prefixes.push(`${x}-vs-${y}`, `${y}-vs-${x}`);
  }
  return articleSlugs.find((s) => prefixes.some((p) => s === p || s.startsWith(`${p}-`)));
}

/**
 * Articles fusionnés : slug d'article → slug de duel.
 * `pairs` = liste [a, b] des duels, dans l'ordre de duels.ts. Un article n'est
 * rattaché qu'à un seul duel (le premier qui le revendique).
 */
export function mergedArticleMap(pairs, articleSlugs) {
  const map = new Map();
  for (const [a, b] of pairs) {
    const s = articleSlugForPair(a, b, articleSlugs);
    if (s && !map.has(s)) map.set(s, `${a}-vs-${b}`);
  }
  return map;
}
