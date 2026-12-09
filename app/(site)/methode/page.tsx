import type { Metadata } from 'next';
import Link from 'next/link';
import Breadcrumb from '@/src/components/layout/Breadcrumb';
import { CRITERIA } from '@/src/lib/compare';

export const metadata: Metadata = {
  title: 'Notre méthode de comparaison',
  description:
    "Comment Véhicules Chinois compare deux voitures : sources des données, critères notés, calcul du coût d'usage et limites de l'exercice.",
  alternates: { canonical: '/methode' },
};

export default function MethodePage() {
  return (
    <div className="bg-white pt-32 pb-24">
      <div className="mx-auto max-w-3xl px-6 lg:px-8">
        <Breadcrumb items={[{ name: 'Notre méthode', url: '/methode' }]} className="mb-8" />
        <h1 className="text-4xl font-bold tracking-tight text-gray-900 sm:text-5xl">
          Notre méthode de comparaison
        </h1>
        <p className="mt-6 text-lg leading-8 text-gray-600">
          Chaque duel du{' '}
          <Link href="/comparateur" className="font-semibold text-red-600 hover:underline">
            comparateur
          </Link>{' '}
          oppose deux modèles sur les mêmes critères, à partir des mêmes sources. Voici
          lesquelles, et comment le verdict est calculé.
        </p>

        <h2 className="mt-14 text-2xl font-bold tracking-tight text-gray-900">Les sources</h2>
        <ul className="mt-4 list-disc space-y-2 pl-6 text-base leading-7 text-gray-600">
          <li>Fiches techniques publiées par les constructeurs et leurs importateurs (puissance, batterie, autonomie homologuée, coffre, dimensions).</li>
          <li>Prix publics de départ constatés, hors remises et hors aides : ils varient selon la finition et le pays.</li>
          <li>Résultats Euro NCAP pour la sécurité (nombre d&apos;étoiles).</li>
          <li>Durée de garantie constructeur annoncée.</li>
        </ul>

        <h2 className="mt-14 text-2xl font-bold tracking-tight text-gray-900">Les critères notés</h2>
        <p className="mt-4 text-base leading-7 text-gray-600">
          Chaque critère reçoit une note de 0 à 1, calculée par rapport à l&apos;ensemble des
          modèles du comparateur (le meilleur de la base obtient 1, le moins bon 0). Le score
          sur 100 est la moyenne des critères retenus ; le comparateur interactif permet de ne
          garder que ceux qui comptent pour vous.
        </p>
        <dl className="mt-6 space-y-4">
          {CRITERIA.map((c) => (
            <div key={c.id}>
              <dt className="text-base font-semibold text-gray-900">{c.label}</dt>
              <dd className="mt-1 text-base leading-7 text-gray-600">{c.description}</dd>
            </div>
          ))}
        </dl>

        <h2 className="mt-14 text-2xl font-bold tracking-tight text-gray-900">Le coût d&apos;usage</h2>
        <p className="mt-4 text-base leading-7 text-gray-600">
          Le coût aux 100 km est une estimation de l&apos;énergie consommée (électricité et/ou
          carburant) au prix moyen de l&apos;énergie, à partir des consommations homologuées.
          Il n&apos;inclut ni l&apos;entretien, ni l&apos;assurance, ni la décote.
        </p>

        <h2 className="mt-14 text-2xl font-bold tracking-tight text-gray-900">Les limites</h2>
        <ul className="mt-4 list-disc space-y-2 pl-6 text-base leading-7 text-gray-600">
          <li>Nous ne réalisons pas d&apos;essais routiers : les autonomies et consommations sont celles annoncées, pas mesurées par nous.</li>
          <li>Les prix bougent vite sur ce marché : vérifiez toujours le tarif du jour auprès d&apos;un distributeur.</li>
          <li>Un score global ne remplace pas un essai personnel : il sert à faire un premier tri.</li>
        </ul>

        <p className="mt-14 text-base leading-7 text-gray-600">
          Une donnée vous semble fausse ?{' '}
          <Link href="/contact" className="font-semibold text-red-600 hover:underline">
            Écrivez-nous
          </Link>
          , nous corrigeons.
        </p>
      </div>
    </div>
  );
}
