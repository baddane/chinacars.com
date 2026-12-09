import type { Metadata } from 'next';
import Link from 'next/link';
import { Target, Users, Calculator } from 'lucide-react';
import Breadcrumb from '@/src/components/layout/Breadcrumb';
import JsonLd from '@/src/components/seo/JsonLd';
import { organizationSchema } from '@/src/lib/seo/schemas';

const values = [
  {
    icon: Target,
    title: 'Indépendance éditoriale',
    text: "Aucun constructeur ne finance le site ni ne relit nos contenus. Nous ne recevons pas de véhicules de presse.",
  },
  {
    icon: Calculator,
    title: 'Des comparaisons chiffrées',
    text: 'Prix publics, fiches techniques constructeurs et coût d’usage calculé : chaque verdict repose sur des données vérifiables.',
  },
  {
    icon: Users,
    title: "Pensé pour l'acheteur",
    text: 'Prix, autonomie, équipements, garanties : nos guides répondent aux vraies questions.',
  },
];

export const metadata: Metadata = {
  title: 'À propos',
  description:
    "Véhicules Chinois compare les voitures chinoises (BYD, MG, Chery, Jaecoo, Omoda, Zeekr, XPeng…) à leurs rivales européennes et japonaises, chiffres à l'appui.",
  alternates: { canonical: '/a-propos' },
};

export default function AboutPage() {
  return (
    <>
      <JsonLd data={organizationSchema()} id="about-org" />

      <div className="bg-white pt-32 pb-24">
        <div className="mx-auto max-w-4xl px-6 lg:px-8">
          <Breadcrumb items={[{ name: 'À propos', url: '/a-propos' }]} className="mb-8" />

          <h1 className="text-4xl font-bold tracking-tight text-gray-900 sm:text-5xl">
            À propos de Véhicules Chinois
          </h1>
          <p className="mt-6 text-lg leading-8 text-gray-600">
            Véhicules Chinois est un site indépendant qui aide les acheteurs francophones
            (France, Belgique, Suisse) à s&apos;y retrouver dans l&apos;offre des constructeurs
            chinois : BYD, MG, Chery, Jaecoo, Omoda, Geely, Zeekr, XPeng, Leapmotor et
            les autres. Nous les comparons aux modèles qu&apos;ils viennent concurrencer,
            de la Dacia Duster à la Toyota RAV4.
          </p>

          <h2 className="mt-16 text-2xl font-bold tracking-tight text-gray-900">
            Ce que nous faisons, et ce que nous ne faisons pas
          </h2>
          <p className="mt-4 text-base leading-7 text-gray-600">
            Nos comparatifs s&apos;appuient sur les fiches techniques publiées par les
            constructeurs, les prix publics de départ et les résultats Euro NCAP. À partir
            de ces données, nous calculons un coût d&apos;usage indicatif et un score par
            critère (prix, autonomie, performances, sécurité, espace, garantie).
          </p>
          <p className="mt-4 text-base leading-7 text-gray-600">
            Nous ne réalisons pas d&apos;essais routiers : nous ne publions donc ni mesures
            de consommation « maison », ni impressions de conduite présentées comme
            vécues. Quand une donnée réelle compte (autonomie sur autoroute, fiabilité),
            nous le disons et renvoyons vers les sources qui l&apos;ont mesurée. Le détail
            du calcul est expliqué sur la page{' '}
            <Link href="/methode" className="font-semibold text-red-600 hover:underline">
              Notre méthode
            </Link>
            .
          </p>
          <p className="mt-4 text-base leading-7 text-gray-600">
            Une erreur, un prix qui a changé ? Écrivez-nous depuis la page{' '}
            <Link href="/contact" className="font-semibold text-red-600 hover:underline">
              Contact
            </Link>
            : nous corrigeons et datons la mise à jour.
          </p>

          <div className="mt-16 grid grid-cols-1 gap-8 md:grid-cols-3">
            {values.map((value) => (
              <div
                key={value.title}
                className="rounded-2xl border border-gray-100 bg-gray-50 p-6"
              >
                <value.icon
                  className="h-8 w-8 text-red-600"
                  aria-hidden="true"
                />
                <h3 className="mt-4 text-lg font-bold text-gray-900">
                  {value.title}
                </h3>
                <p className="mt-2 text-sm leading-6 text-gray-600">
                  {value.text}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </>
  );
}
