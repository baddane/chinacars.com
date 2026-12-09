/**
 * Titres, descriptions et FAQ des pages /comparateur/[duel], et rapprochement
 * duel <-> article « X vs Y » sur la même paire.
 *
 * Pourquoi : la Search Console (sept.-déc. 2026) montre des duels en position
 * 6 à 11 avec un taux de clic proche de zéro. Tous partageaient le même titre
 * générique (« X vs Y : le comparatif ») et la même description. Ici, le titre
 * pose la question de l'internaute et la description donne les chiffres et le
 * verdict, calculés depuis les fiches de `cars.ts`.
 */

import { carLabel, POWERTRAIN_LABELS, type Car } from '@/src/data/cars';
import { articles, type ArticleSeed } from '@/src/data/articles';
import { compareCars, computeRanges } from '@/src/lib/compare';

const YEAR = 2026;

const eur = (n: number) => `${new Intl.NumberFormat('fr-FR').format(n)} €`.replace(/ /g, ' ');
const num = (n: number) => new Intl.NumberFormat('fr-FR').format(n).replace(/ /g, ' ');

export function duelVerdict(a: Car, b: Car) {
  const result = compareCars(a, b, [], computeRanges());
  const winner = result.winner === 'a' ? a : result.winner === 'b' ? b : null;
  return { result, winner };
}

/** Titre court (< 60 caractères hors suffixe du site quand c'est possible). */
export function duelTitle(a: Car, b: Car): string {
  const base = `${carLabel(a)} vs ${carLabel(b)}`;
  const long = `${base} : lequel choisir en ${YEAR} ?`;
  if (long.length <= 62) return long;
  const mid = `${base} : le comparatif ${YEAR}`;
  if (mid.length <= 62) return mid;
  return base;
}

/** Description chiffrée : prix, autonomie, garantie, puis verdict. */
export function duelDescription(a: Car, b: Car): string {
  const { winner } = duelVerdict(a, b);
  const la = carLabel(a);
  const lb = carLabel(b);
  const parts: string[] = [`${la} (${eur(a.price)}) ou ${lb} (${eur(b.price)}) ?`];
  parts.push(`Autonomie ${num(a.autonomyKm)} contre ${num(b.autonomyKm)} km`);
  if (a.warrantyYears !== b.warrantyYears) {
    parts[1] += `, garantie ${a.warrantyYears} ans contre ${b.warrantyYears}.`;
  } else {
    parts[1] += '.';
  }
  parts.push(winner ? `Notre verdict : ${carLabel(winner)}.` : 'Verdict : match nul, selon votre usage.');
  return parts.join(' ');
}

export interface DuelFaq {
  question: string;
  answer: string;
}

/** FAQ affichée sur la page ET envoyée en données structurées (mêmes textes). */
export function duelFaq(a: Car, b: Car): DuelFaq[] {
  const la = carLabel(a);
  const lb = carLabel(b);
  const { winner } = duelVerdict(a, b);
  const faq: DuelFaq[] = [];

  const cheaper = a.price <= b.price ? a : b;
  const pricier = cheaper === a ? b : a;
  const gap = pricier.price - cheaper.price;
  faq.push({
    question: `Quelle est la moins chère, la ${la} ou la ${lb} ?`,
    answer:
      gap === 0
        ? `Les deux affichent un prix de départ indicatif comparable, autour de ${eur(a.price)}.`
        : `La ${carLabel(cheaper)} démarre à ${eur(cheaper.price)} environ, soit ${eur(gap)} de moins que la ${carLabel(pricier)} (${eur(pricier.price)}). Prix indicatifs, variables selon les finitions et les remises.`,
  });

  const far = a.autonomyKm >= b.autonomyKm ? a : b;
  const near = far === a ? b : a;
  faq.push({
    question: `Laquelle va le plus loin, la ${la} ou la ${lb} ?`,
    answer: `La ${carLabel(far)} (${POWERTRAIN_LABELS[far.powertrain].toLowerCase()}) annonce environ ${num(far.autonomyKm)} km entre deux pleins ou recharges, contre ${num(near.autonomyKm)} km pour la ${carLabel(near)} (${POWERTRAIN_LABELS[near.powertrain].toLowerCase()}).`,
  });

  const cheapRun = a.energyCostPer100 <= b.energyCostPer100 ? a : b;
  const dearRun = cheapRun === a ? b : a;
  faq.push({
    question: `Laquelle coûte le moins cher à l'usage ?`,
    answer: `Sur l'énergie seule, la ${carLabel(cheapRun)} revient à environ ${cheapRun.energyCostPer100.toLocaleString('fr-FR')} € aux 100 km, contre ${dearRun.energyCostPer100.toLocaleString('fr-FR')} € pour la ${carLabel(dearRun)}. Estimation hors entretien et assurance.`,
  });

  faq.push({
    question: `${la} ou ${lb} : laquelle choisir ?`,
    answer: winner
      ? `Sur l'ensemble des critères (prix, autonomie, performances, sécurité, espace, coût d'usage), la ${carLabel(winner)} l'emporte. Le comparatif détaillé ci-dessus montre sur quels points l'autre garde l'avantage.`
      : `Les deux font jeu égal sur l'ensemble des critères. Le choix dépend de votre usage : le comparatif détaillé ci-dessus indique les points forts de chacune.`,
  });

  return faq;
}

/* ---------- Rapprochement duel <-> article ---------- */

const ALIASES: Record<string, string[]> = {
  vw: ['volkswagen'],
  'mg3-hybrid': ['mg3'],
  'byd-seagull': ['byd-dolphin-surf', 'byd-seagull'],
};

function variants(carSlug: string): string[] {
  const out = new Set<string>([carSlug]);
  for (const [k, vals] of Object.entries(ALIASES)) {
    if (carSlug === k) vals.forEach((v) => out.add(v));
    if (carSlug.startsWith(`${k}-`)) vals.forEach((v) => out.add(carSlug.replace(k, v)));
  }
  return [...out];
}

/** Article éditorial « X vs Y » qui traite la même paire que le duel, s'il existe. */
export function articleForPair(aSlug: string, bSlug: string): ArticleSeed | undefined {
  const prefixes: string[] = [];
  for (const x of variants(aSlug)) for (const y of variants(bSlug)) {
    prefixes.push(`${x}-vs-${y}`, `${y}-vs-${x}`);
  }
  return articles.find((art) =>
    prefixes.some((p) => art.slug === p || art.slug.startsWith(`${p}-`)),
  );
}

/**
 * Titre SEO d'un article : les titres « X vs Y : long sous-titre » dépassent
 * souvent 100 caractères et sont coupés par Google. On garde le H1 complet sur
 * la page, mais la balise <title> est raccourcie.
 */
export function articleSeoTitle(title: string): string {
  if (title.length <= 65) return title;
  const head = title.split(' : ')[0];
  if (head !== title && / vs /i.test(head)) {
    const t = `${head} : lequel choisir ?`;
    return t.length <= 65 ? t : head;
  }
  return head.length <= 65 ? head : title;
}

/** Duel /comparateur qui traite la même paire qu'un article, s'il existe. */
export function duelForArticle(articleSlug: string, duels: Array<{ a: Car; b: Car; slug: string }>) {
  return duels.find((d) => articleForPair(d.a.slug, d.b.slug)?.slug === articleSlug);
}
