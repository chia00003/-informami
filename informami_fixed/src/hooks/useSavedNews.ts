import { useState, useEffect } from 'react';
import { NewsArticle } from '../types';

export function useSavedNews() {
  const [savedNews, setSavedNews] = useState<NewsArticle[]>([]);

  useEffect(() => {
    const saved = localStorage.getItem('saved_news');
    if (saved) {
      setSavedNews(JSON.parse(saved));
    }
  }, []);

  const saveArticle = (article: NewsArticle) => {
    const isAlreadySaved = savedNews.find(a => a.id === article.id);
    if (isAlreadySaved) return;

    const newSaved = [...savedNews, article];
    setSavedNews(newSaved);
    localStorage.setItem('saved_news', JSON.stringify(newSaved));
  };

  const removeArticle = (id: string) => {
    const newSaved = savedNews.filter(a => a.id !== id);
    setSavedNews(newSaved);
    localStorage.setItem('saved_news', JSON.stringify(newSaved));
  };

  const isSaved = (id: string) => savedNews.some(a => a.id === id);

  return { savedNews, saveArticle, removeArticle, isSaved };
}
