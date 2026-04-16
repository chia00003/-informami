import { useParams } from 'react-router-dom';
import { useEffect, useState } from 'react';
import { fetchNews } from '../services/newsService';
import { NewsArticle, Category } from '../types';
import NewsCard from '../components/NewsCard';
import { Loader2 } from 'lucide-react';

export default function CategoryPage() {
  const { category } = useParams<{ category: string }>();
  const [articles, setArticles] = useState<NewsArticle[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function loadNews() {
      setLoading(true);
      const data = await fetchNews(category as Category);
      setArticles(data);
      setLoading(false);
    }
    loadNews();
  }, [category]);

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-[60vh]">
        <Loader2 className="w-8 h-8 animate-spin text-stone-400" />
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 py-12 space-y-12">
      <header className="space-y-4 border-b border-stone-900 pb-8">
        <h1 className="text-5xl font-black uppercase tracking-tighter">{category}</h1>
        <p className="text-stone-600 max-w-2xl text-lg italic">
          Le ultime notizie e gli approfondimenti su {category} da fonti verificate e indipendenti.
        </p>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {articles.map((article) => (
          <NewsCard key={article.id} article={article} variant="medium" />
        ))}
      </div>

      {articles.length === 0 && (
        <div className="text-center py-24">
          <p className="text-stone-400">Nessuna notizia trovata per questa categoria.</p>
        </div>
      )}
    </div>
  );
}
