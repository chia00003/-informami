export interface NewsArticle {
  id: string;
  title: string;
  description: string;
  content?: string;
  url: string;
  image: string;
  publishedAt: string;
  source: {
    name: string;
    url: string;
  };
  category?: string;
  summary?: string;
}

export type Category = 'Mondo' | 'Italia' | 'Politica' | 'Economia' | 'Tecnologia' | 'Cultura' | 'Cronaca';

export const CATEGORIES: Category[] = [
  'Mondo',
  'Italia',
  'Politica',
  'Economia',
  'Tecnologia',
  'Cultura',
  'Cronaca'
];
