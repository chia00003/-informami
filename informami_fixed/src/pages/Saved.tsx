import { useSavedNews } from '../hooks/useSavedNews';
import NewsCard from '../components/NewsCard';
import { Bookmark } from 'lucide-react';

export default function Saved() {
  const { savedNews } = useSavedNews();

  return (
    <div className="max-w-7xl mx-auto px-4 py-12 space-y-12">
      <header className="space-y-4 border-b border-stone-900 pb-8">
        <div className="flex items-center gap-4">
          <Bookmark className="w-10 h-10" />
          <h1 className="text-5xl font-black uppercase tracking-tighter">Salvati</h1>
        </div>
        <p className="text-stone-600 max-w-2xl text-lg italic">
          La tua rassegna stampa personale. Articoli salvati per una lettura approfondita.
        </p>
      </header>

      {savedNews.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {savedNews.map((article) => (
            <NewsCard key={article.id} article={article} variant="medium" />
          ))}
        </div>
      ) : (
        <div className="text-center py-24 space-y-4">
          <Bookmark className="w-16 h-16 mx-auto text-stone-200" />
          <p className="text-stone-400 text-xl">Non hai ancora salvato nessun articolo.</p>
          <p className="text-stone-500">Clicca sull'icona del segnalibro per salvare le notizie che ti interessano.</p>
        </div>
      )}
    </div>
  );
}
