import { MapContainer, TileLayer, Marker, Popup } from 'react-leaflet';
import 'leaflet/dist/leaflet.css';
import L from 'leaflet';
import { useEffect, useState } from 'react';
import { fetchNews } from '../services/newsService';
import { NewsArticle } from '../types';
import { ExternalLink, Loader2 } from 'lucide-react';

// Fix for default marker icon in Leaflet + React
// @ts-ignore
import icon from 'leaflet/dist/images/marker-icon.png';
// @ts-ignore
import iconShadow from 'leaflet/dist/images/marker-shadow.png';

let DefaultIcon = L.icon({
    iconUrl: icon,
    shadowUrl: iconShadow,
    iconSize: [25, 41],
    iconAnchor: [12, 41]
});

L.Marker.prototype.options.icon = DefaultIcon;

// Mock coordinates for news locations (in a real app, this would come from the news metadata or AI extraction)
const LOCATIONS: Record<string, [number, number]> = {
  'Mondo': [20, 0],
  'Italia': [41.8719, 12.5674],
  'Roma': [41.9028, 12.4964],
  'Milano': [45.4642, 9.1900],
  'New York': [40.7128, -74.0060],
  'Londra': [51.5074, -0.1278],
  'Parigi': [48.8566, 2.3522],
  'Berlino': [52.5200, 13.4050],
  'Tokyo': [35.6762, 139.6503],
  'Pechino': [39.9042, 116.4074],
};

export default function MapPage() {
  const [articles, setArticles] = useState<NewsArticle[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function loadNews() {
      const data = await fetchNews();
      setArticles(data);
      setLoading(false);
    }
    loadNews();
  }, []);

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-[60vh]">
        <Loader2 className="w-8 h-8 animate-spin text-stone-400" />
      </div>
    );
  }

  return (
    <div className="h-[calc(100vh-104px)] relative">
      <div className="absolute top-6 left-6 z-[1000] bg-white p-6 border border-stone-200 shadow-2xl max-w-sm hidden md:block">
        <h1 className="text-3xl font-black uppercase tracking-tighter mb-2">Mappa Notizie</h1>
        <p className="text-stone-600 text-sm">
          Esplora le notizie del mondo attraverso la geografia. Clicca sui marker per leggere le ultime novità da ogni regione.
        </p>
      </div>

      <MapContainer center={[20, 0]} zoom={3} className="h-full w-full">
        <TileLayer
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />
        
        {articles.map((article, idx) => {
          // Randomly assign a location for demo purposes if not specific
          const locationKeys = Object.keys(LOCATIONS);
          const coords = LOCATIONS[article.category === 'Italia' ? 'Italia' : locationKeys[idx % locationKeys.length]];

          return (
            <Marker key={article.id} position={coords}>
              <Popup className="custom-popup">
                <div className="p-2 space-y-2 max-w-xs">
                  <span className="text-[10px] font-bold text-stone-400 uppercase tracking-widest">
                    {article.source.name}
                  </span>
                  <h3 className="font-bold text-sm leading-tight">{article.title}</h3>
                  <p className="text-xs text-stone-600 line-clamp-2">{article.description}</p>
                  <a
                    href={article.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-1 text-[10px] font-bold uppercase tracking-widest text-stone-900 hover:underline pt-2"
                  >
                    Approfondisci <ExternalLink className="w-3 h-3" />
                  </a>
                </div>
              </Popup>
            </Marker>
          );
        })}
      </MapContainer>
    </div>
  );
}
