import { useEffect, useState } from 'react';
import { fetchNews } from '../services/newsService';
import { generateSummary } from '../services/geminiService';
import { NewsArticle, Category, CATEGORIES } from '../types';
import NewsCard from '../components/NewsCard';
import { Loader2, TrendingUp, Radio, ChevronRight } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function Home() {
  const [topArticles, setTopArticles] = useState<NewsArticle[]>([]);
  const [categoryNews, setCategoryNews] = useState<Record<string, NewsArticle[]>>({});
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function loadAllNews() {
      setLoading(true);
      
      // Fetch top headlines
      const top = await fetchNews();
      setTopArticles(top);

      // Fetch news for specific categories
      const categoriesToFetch: Category[] = ['Italia', 'Mondo', 'Economia', 'Tecnologia'];
      const results: Record<string, NewsArticle[]> = {};
      
      for (const cat of categoriesToFetch) {
        const news = await fetchNews(cat);
        results[cat] = news.slice(0, 4); // Take only 4 per category for homepage
      }
      
      setCategoryNews(results);
      setLoading(false);

      // Background summary generation for the hero article
      if (top[0]) {
        const summary = await generateSummary(top[0].title, top[0].description);
        setTopArticles(prev => [
          { ...prev[0], summary },
          ...prev.slice(1)
        ]);
      }
    }
    loadAllNews();
  }, []);

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-[60vh]">
        <Loader2 className="w-8 h-8 animate-spin text-stone-400" />
      </div>
    );
  }

  const heroArticle = topArticles[0];
  const secondaryArticles = topArticles.slice(1, 4);

  return (
    <div className="max-w-7xl mx-auto px-4 py-8 space-y-16">
      {/* Hero Section */}
      {heroArticle && (
        <section>
          <NewsCard article={heroArticle} variant="large" />
        </section>
      )}

      {/* Secondary Section */}
      <section className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {secondaryArticles.map((article) => (
          <NewsCard key={article.id} article={article} variant="medium" />
        ))}
      </section>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-12">
        {/* Main Content - Category Sections */}
        <div className="lg:col-span-3 space-y-16">
          {Object.entries(categoryNews).map(([category, articles]) => (
            <section key={category} className="space-y-6">
              <div className="flex items-center justify-between border-b border-stone-900 pb-2">
                <h2 className="text-2xl font-black uppercase tracking-tighter">{category}</h2>
                <Link 
                  to={`/categoria/${category}`}
                  className="flex items-center gap-1 text-xs font-bold uppercase tracking-widest text-stone-500 hover:text-stone-900 transition-colors"
                >
                  Vedi tutto <ChevronRight className="w-4 h-4" />
                </Link>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {(articles as NewsArticle[]).map((article) => (
                  <NewsCard key={article.id} article={article} />
                ))}
              </div>
            </section>
          ))}
        </div>

        {/* Sidebar */}
        <aside className="space-y-12">
          {/* Trending */}
          <section className="space-y-6">
            <div className="flex items-center gap-2 border-b border-stone-200 pb-2">
              <TrendingUp className="w-5 h-5" />
              <h3 className="font-bold uppercase tracking-widest text-sm">Da non perdere</h3>
            </div>
            <div className="space-y-6">
              {topArticles.slice(0, 5).map((article, i) => (
                <div key={article.id} className="flex gap-4 group cursor-pointer">
                  <span className="text-3xl font-black text-stone-200 group-hover:text-stone-900 transition-colors">
                    0{i + 1}
                  </span>
                  <div>
                    <p className="text-[10px] font-bold text-stone-400 uppercase tracking-widest mb-1">
                      {article.source.name}
                    </p>
                    <h4 className="font-bold text-sm leading-snug group-hover:underline">
                      {article.title}
                    </h4>
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* Podcasts */}
          <section className="bg-stone-900 text-white p-6 space-y-6">
            <div className="flex items-center gap-2 border-b border-stone-700 pb-2">
              <Radio className="w-5 h-5" />
              <h3 className="font-bold uppercase tracking-widest text-sm">Podcast</h3>
            </div>
            <div className="space-y-4">
              <div className="space-y-1">
                <h4 className="font-bold text-sm">The Essential</h4>
                <p className="text-xs text-stone-400">Will Media</p>
              </div>
              <div className="space-y-1">
                <h4 className="font-bold text-sm">Now What?</h4>
                <p className="text-xs text-stone-400">Mia Ceran</p>
              </div>
            </div>
            <button className="w-full py-2 border border-stone-700 text-[10px] font-bold uppercase tracking-widest hover:bg-white hover:text-stone-900 transition-colors">
              Ascolta ora
            </button>
          </section>
        </aside>
      </div>
    </div>
  );
}
