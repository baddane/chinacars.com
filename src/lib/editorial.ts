/**
 * Politique éditoriale : quelles pages sont publiées, fusionnées ou retirées
 * de l'index.
 *
 * Contexte : AdSense a refusé le site pour « contenu à faible valeur
 * informative » (motif lu le 12/12/2026). Trois causes, traitées ici :
 *
 * 1. DOUBLONS. La routine publiait, pour une même paire de voitures, un duel
 *    /comparateur ET un article /actualites (110 paires). Deux pages, même
 *    sujet, mêmes chiffres. Désormais l'article est FUSIONNÉ dans le duel :
 *    son texte s'affiche sous le tableau du duel, et son URL redirige en 301
 *    vers le duel (next.config.mjs, même règle de rapprochement :
 *    src/lib/pairMatch.mjs). Le duel garde l'URL, c'est lui qui reçoit le
 *    trafic Google.
 *
 * 2. PAGES MINCES. Un article de moins de MIN_WORDS mots que Google n'a
 *    presque jamais montré (< MIN_ARTICLE_IMPRESSIONS impressions en 3 mois)
 *    est RETIRÉ : noindex, absent du sitemap, des listes et des suggestions.
 *    Il reste accessible par son URL (aucun lien cassé). Pour le republier :
 *    l'étoffer au-delà de MIN_WORDS mots.
 *
 * 3. DUELS SANS ANALYSE. Un duel sans article fusionné n'est qu'un tableau
 *    généré. Il reste indexé seulement si Google le montre déjà
 *    (≥ MIN_DUEL_IMPRESSIONS impressions) ; sinon noindex jusqu'à ce que la
 *    routine lui écrive son analyse (FILE_SUJETS.md), qui le fusionne
 *    automatiquement et le rend indexable.
 */

import { articles, type ArticleSeed } from '@/src/data/articles';
import { COMPARISON_DUELS, VALID_DUELS, type DuelCars } from '@/src/data/duels';
import { GSC_IMPRESSIONS, GSC_SNAPSHOT_END } from '@/src/data/gscImpressions';
import { mergedArticleMap } from '@/src/lib/pairMatch.mjs';

export const MIN_WORDS = 600;
export const MIN_ARTICLE_IMPRESSIONS = 20;
export const MIN_DUEL_IMPRESSIONS = 30;

/** Un article publié moins de 30 jours avant l'export n'a pas encore pu être jugé par Google. */
const JUDGEABLE_BEFORE = new Date(new Date(GSC_SNAPSHOT_END).getTime() - 30 * 86_400_000);

/** slug d'article → slug de duel. */
export const MERGED_ARTICLES: Map<string, string> = mergedArticleMap(
  COMPARISON_DUELS,
  articles.map((a) => a.slug),
);

const articleBySlug = new Map(articles.map((a) => [a.slug, a]));

/** Article fusionné dans un duel, s'il existe. */
const ARTICLE_BY_DUEL = new Map<string, ArticleSeed>();
for (const [articleSlug, duelSlug] of MERGED_ARTICLES) {
  const art = articleBySlug.get(articleSlug);
  if (art) ARTICLE_BY_DUEL.set(duelSlug, art);
}

export function mergedArticleForDuel(duelSlug: string): ArticleSeed | undefined {
  return ARTICLE_BY_DUEL.get(duelSlug);
}

export function wordCount(article: ArticleSeed): number {
  if (!article.body) return 0;
  return article.body.replace(/<[^>]+>/g, ' ').split(/\s+/).filter(Boolean).length;
}

export function isRetired(article: ArticleSeed): boolean {
  if (MERGED_ARTICLES.has(article.slug)) return false;
  if (new Date(article.publishedAt) > JUDGEABLE_BEFORE) return false;
  const impressions = GSC_IMPRESSIONS[`/actualites/${article.slug}`] ?? 0;
  return wordCount(article) < MIN_WORDS && impressions < MIN_ARTICLE_IMPRESSIONS;
}

/** Articles visibles : ni fusionnés dans un duel, ni retirés. Ordre de articles.ts conservé. */
export const publishedArticles: ArticleSeed[] = articles.filter(
  (a) => !MERGED_ARTICLES.has(a.slug) && !isRetired(a),
);

export function isDuelIndexable(duel: DuelCars): boolean {
  if (ARTICLE_BY_DUEL.has(duel.slug)) return true;
  return (GSC_IMPRESSIONS[`/comparateur/${duel.slug}`] ?? 0) >= MIN_DUEL_IMPRESSIONS;
}

export const indexableDuels: DuelCars[] = VALID_DUELS.filter(isDuelIndexable);

/**
 * Réécrit, dans le HTML d'un article, les liens vers des articles fusionnés
 * pour pointer directement sur le duel (évite une redirection par clic).
 */
export function rewriteMergedLinks(html: string): string {
  return unlinkHiddenPages(
    html.replace(/href="\/actualites\/([a-z0-9-]+)"/g, (m, slug: string) => {
      const duel = MERGED_ARTICLES.get(slug);
      return duel ? `href="/comparateur/${duel}"` : m;
    }),
  );
}

/**
 * Pages hors index (articles retirés, duels sans analyse) : jamais liées
 * depuis une page publiée.
 *
 * Constat du 30/12/2026, second refus AdSense : le noindex ne cache rien à
 * l'examinateur, qui navigue de lien en lien. 80 pages minces restaient liées
 * depuis les pages publiées — l'article « garantie 7 ans » depuis 99 duels,
 * « sécurité » depuis 94. Le lien est retiré, son texte conservé ; la page
 * reste accessible par son URL (aucun 404 dans la Search Console).
 */
const RETIRED_ARTICLE_SLUGS = new Set(articles.filter(isRetired).map((a) => a.slug));
const HIDDEN_DUEL_SLUGS = new Set(VALID_DUELS.filter((d) => !isDuelIndexable(d)).map((d) => d.slug));

export function isHiddenPath(path: string): boolean {
  const m = /^\/(actualites|comparateur)\/([a-z0-9-]+)\/?$/.exec(path);
  if (!m) return false;
  return m[1] === 'actualites' ? RETIRED_ARTICLE_SLUGS.has(m[2]) : HIDDEN_DUEL_SLUGS.has(m[2]);
}

function unlinkHiddenPages(html: string): string {
  return html.replace(/<a\b[^>]*\bhref="([^"#?]+)[^"]*"[^>]*>([\s\S]*?)<\/a>/g, (m, href: string, text: string) =>
    isHiddenPath(href) ? text : m,
  );
}

const BRAND_TOKENS = (slug: string) => slug.split('-').slice(0, 2);

/** Suggestions de lecture, prises parmi les seuls articles publiés. */
export function relatedPublished(current: ArticleSeed, limit = 3): ArticleSeed[] {
  const tokens = BRAND_TOKENS(current.slug);
  return publishedArticles
    .filter((a) => a.slug !== current.slug)
    .map((a) => {
      let score = BRAND_TOKENS(a.slug).filter((t) => tokens.includes(t)).length * 3;
      if (a.categorySlug === current.categorySlug) score += 2;
      return { a, score, t: new Date(a.publishedAt).getTime() };
    })
    .sort((x, y) => y.score - x.score || y.t - x.t)
    .slice(0, limit)
    .map((e) => e.a);
}

/** Duels proches (une voiture en commun), pour le maillage des pages duel. */
export function relatedDuels(duel: DuelCars, limit = 6): DuelCars[] {
  const cars = [duel.a.slug, duel.b.slug];
  const pool = indexableDuels.filter((d) => d.slug !== duel.slug);
  const shared = pool.filter((d) => cars.includes(d.a.slug) || cars.includes(d.b.slug));
  const rest = pool.filter((d) => !shared.includes(d) && d.a.segment === duel.a.segment);
  return [...shared, ...rest].slice(0, limit);
}
