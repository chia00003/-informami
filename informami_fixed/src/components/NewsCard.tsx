import React from 'react';
import { Bookmark, ExternalLink, Share2 } from 'lucide-react';
import { NewsArticle } from '../types';
import { cn, formatDate } from '../lib/utils';
import { useSavedNews } from '../hooks/useSavedNews';
import { motion } from 'motion/react';

interface NewsCardProps {
  article: NewsArticle;
  variant?: 'large' | 'medium' | 'small';
}

const NewsCard: React.FC<NewsCardProps> = ({ article, variant = 'small' }) => {
  const { isSaved, saveArticle, removeArticle } = useSavedNews();
  const saved = isSaved(article.id);

  const handleToggleSave = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (saved) {
      removeArticle(article.id);
    } else {
      saveArticle(article);
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      className={cn(
        "group relative flex flex-col bg-white border border-stone-200 overflow-hidden transition-all hover:shadow-xl",
        variant === 'large' && "md:flex-row md:h-[500px]",
        variant === 'medium' && "h-full"
      )}
    >
      <div className={cn(
        "relative overflow-hidden",
        variant === 'large' ? "md:w-2/3 h-64 md:h-full" : "h-48"
      )}>
        <img
          src={article.image}
          alt={article.title}
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
          referrerPolicy="no-referrer"
        />
        <div className="absolute top-4 left-4">
          <span className="px-3 py-1 bg-stone-900 text-white text-[10px] font-bold uppercase tracking-widest">
            {article.category || 'News'}
          </span>
        </div>
      </div>

      <div className={cn(
        "flex flex-col p-6",
        variant === 'large' ? "md:w-1/3 justify-center" : "flex-1"
      )}>
        <div className="flex items-center gap-2 mb-3">
          <span className="text-[10px] font-bold text-stone-400 uppercase tracking-widest">
            {article.source.name}
          </span>
          <span className="w-1 h-1 rounded-full bg-stone-300" />
          <span className="text-[10px] text-stone-400">
            {formatDate(article.publishedAt)}
          </span>
        </div>

        <h3 className={cn(
          "font-bold text-stone-900 leading-tight mb-3 group-hover:text-stone-600 transition-colors",
          variant === 'large' ? "text-3xl" : "text-xl"
        )}>
          {article.title}
        </h3>

        <p className="text-stone-600 text-sm line-clamp-3 mb-6">
          {article.summary || article.description}
        </p>

        <div className="mt-auto flex items-center justify-between pt-4 border-t border-stone-100">
          <a
            href={article.url}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-1 text-xs font-bold uppercase tracking-widest text-stone-900 hover:underline"
          >
            Leggi tutto <ExternalLink className="w-3 h-3" />
          </a>

          <div className="flex items-center gap-3">
            <button
              onClick={handleToggleSave}
              className={cn(
                "p-2 rounded-full transition-colors",
                saved ? "bg-stone-900 text-white" : "text-stone-400 hover:bg-stone-100"
              )}
            >
              <Bookmark className={cn("w-4 h-4", saved && "fill-current")} />
            </button>
            <button className="p-2 text-stone-400 hover:bg-stone-100 rounded-full transition-colors">
              <Share2 className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </motion.div>
  );
};

export default NewsCard;
