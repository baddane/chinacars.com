import type { Metadata } from 'next';
import CategoryArticlesPage from '@/src/components/layout/CategoryArticlesPage';
import { publishedArticles as articles } from '@/src/lib/editorial';

export const metadata: Metadata = {
  title: 'Comparatifs voitures chinoises',
  description:
    'Retrouvez tous nos comparatifs détaillés entre les voitures chinoises et leurs rivales : performances, autonomie, prix, équipements.',
  alternates: { canonical: '/comparatifs' },
};

const comparatifs = articles.filter((a) => a.categorySlug === 'comparatif');

export default function ComparatifsPage() {
  return (
    <CategoryArticlesPage
      title="Comparatifs"
      description="Face-à-face détaillés entre les voitures chinoises et leurs rivales : performances, autonomie, prix, équipements."
      canonical="/comparatifs"
      breadcrumbLabel="Comparatifs"
      articles={comparatifs}
    />
  );
}
