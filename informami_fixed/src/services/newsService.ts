import { NewsArticle, Category } from '../types';

const GNEWS_API_KEY = import.meta.env.VITE_GNEWS_API_KEY;

export async function fetchNews(category?: Category): Promise<NewsArticle[]> {
  // If no API key, return mock data for development
  if (!GNEWS_API_KEY) {
    return getMockNews(category);
  }

  try {
    let topic = 'general';
    if (category) {
      const mapping: Record<Category, string> = {
        'Mondo': 'world',
        'Italia': 'nation',
        'Politica': 'nation', // GNews doesn't have politics specifically, using nation
        'Economia': 'business',
        'Tecnologia': 'technology',
        'Cultura': 'entertainment',
        'Cronaca': 'general'
      };
      topic = mapping[category] || 'general';
    }
    
    const url = `https://gnews.io/api/v4/top-headlines?category=${topic}&lang=it&country=it&max=10&apikey=${GNEWS_API_KEY}`;
    
    const response = await fetch(url);
    const data = await response.json();

    if (data.articles) {
      return data.articles.map((article: any, index: number) => ({
        id: `gnews-${index}-${article.publishedAt}`,
        title: article.title,
        description: article.description,
        content: article.content,
        url: article.url,
        image: article.image,
        publishedAt: article.publishedAt,
        source: {
          name: article.source.name,
          url: article.source.url,
        },
        category: category || 'General'
      }));
    }
    return [];
  } catch (error) {
    console.error("Error fetching news:", error);
    return getMockNews(category);
  }
}

const ALL_MOCK_NEWS: NewsArticle[] = [
  // Tecnologia
  {
    id: 't1',
    title: "L'intelligenza artificiale rivoluziona il giornalismo digitale",
    description: "Le nuove tecnologie stanno cambiando il modo in cui consumiamo le informazioni quotidiane.",
    url: "#",
    image: "https://picsum.photos/seed/tech1/800/600",
    publishedAt: new Date().toISOString(),
    source: { name: "TecnoNews", url: "#" },
    category: "Tecnologia"
  },
  {
    id: 't2',
    title: "Apple presenta il nuovo chip M4: prestazioni record",
    description: "Il colosso di Cupertino annuncia un balzo generazionale nelle performance dei suoi processori.",
    url: "#",
    image: "https://picsum.photos/seed/tech2/800/600",
    publishedAt: new Date().toISOString(),
    source: { name: "MacWorld Italia", url: "#" },
    category: "Tecnologia"
  },
  {
    id: 't3',
    title: "5G: l'Italia accelera sulla copertura nelle aree rurali",
    description: "Nuovi investimenti per portare la connettività ultraveloce anche nei piccoli comuni.",
    url: "#",
    image: "https://picsum.photos/seed/tech3/800/600",
    publishedAt: new Date().toISOString(),
    source: { name: "Digital Italia", url: "#" },
    category: "Tecnologia"
  },
  {
    id: 't4',
    title: "Cybersicurezza: aumentano gli attacchi alle infrastrutture critiche",
    description: "Un rapporto europeo segnala un incremento del 40% negli attacchi informatici nell'ultimo anno.",
    url: "#",
    image: "https://picsum.photos/seed/tech4/800/600",
    publishedAt: new Date().toISOString(),
    source: { name: "SecureNet", url: "#" },
    category: "Tecnologia"
  },
  // Economia
  {
    id: 'e1',
    title: "Nuove riforme economiche in arrivo per il prossimo trimestre",
    description: "Il governo annuncia misure drastiche per contrastare l'inflazione e sostenere le imprese.",
    url: "#",
    image: "https://picsum.photos/seed/economy1/800/600",
    publishedAt: new Date().toISOString(),
    source: { name: "Economia Oggi", url: "#" },
    category: "Economia"
  },
  {
    id: 'e2',
    title: "Borsa di Milano: il FTSE MIB chiude in positivo",
    description: "Settimana di rialzi per Piazza Affari, trainata dal settore bancario e dall'energia.",
    url: "#",
    image: "https://picsum.photos/seed/economy2/800/600",
    publishedAt: new Date().toISOString(),
    source: { name: "Il Sole 24 Ore", url: "#" },
    category: "Economia"
  },
  {
    id: 'e3',
    title: "Inflazione in calo nell'eurozona: segnali positivi dalla BCE",
    description: "I dati di marzo confermano una discesa dell'indice dei prezzi al consumo verso il target del 2%.",
    url: "#",
    image: "https://picsum.photos/seed/economy3/800/600",
    publishedAt: new Date().toISOString(),
    source: { name: "Reuters Italia", url: "#" },
    category: "Economia"
  },
  {
    id: 'e4',
    title: "PMI italiane: export record nel settore manifatturiero",
    description: "Le piccole e medie imprese italiane conquistano nuovi mercati in Asia e America Latina.",
    url: "#",
    image: "https://picsum.photos/seed/economy4/800/600",
    publishedAt: new Date().toISOString(),
    source: { name: "Confindustria News", url: "#" },
    category: "Economia"
  },
  // Mondo
  {
    id: 'm1',
    title: "Esplorazione spaziale: Marte è più vicino di quanto pensassimo",
    description: "Nuove scoperte suggeriscono la presenza di acqua liquida nel sottosuolo del pianeta rosso.",
    url: "#",
    image: "https://picsum.photos/seed/world1/800/600",
    publishedAt: new Date().toISOString(),
    source: { name: "Scienza & Futuro", url: "#" },
    category: "Mondo"
  },
  {
    id: 'm2',
    title: "G7: i leader mondiali si riuniscono per discutere il clima",
    description: "Il vertice si concentra su nuovi impegni per ridurre le emissioni entro il 2035.",
    url: "#",
    image: "https://picsum.photos/seed/world2/800/600",
    publishedAt: new Date().toISOString(),
    source: { name: "Internazionale", url: "#" },
    category: "Mondo"
  },
  {
    id: 'm3',
    title: "Tensioni in Medio Oriente: nuovi negoziati di pace al via",
    description: "Le delegazioni si ritrovano a Ginevra per un nuovo round di trattative mediate dall'ONU.",
    url: "#",
    image: "https://picsum.photos/seed/world3/800/600",
    publishedAt: new Date().toISOString(),
    source: { name: "ANSA", url: "#" },
    category: "Mondo"
  },
  {
    id: 'm4',
    title: "Cambiamento climatico: record di temperatura negli oceani",
    description: "Gli scienziati avvertono che le temperature superficiali marine hanno raggiunto livelli storici.",
    url: "#",
    image: "https://picsum.photos/seed/world4/800/600",
    publishedAt: new Date().toISOString(),
    source: { name: "National Geographic IT", url: "#" },
    category: "Mondo"
  },
  // Italia
  {
    id: 'i1',
    title: "Governo italiano approva il nuovo piano per le infrastrutture",
    description: "Un pacchetto da 15 miliardi per autostrade, ferrovie e porti nei prossimi cinque anni.",
    url: "#",
    image: "https://picsum.photos/seed/italy1/800/600",
    publishedAt: new Date().toISOString(),
    source: { name: "Corriere della Sera", url: "#" },
    category: "Italia"
  },
  {
    id: 'i2',
    title: "Serie A: la Juventus vince il derby della Mole",
    description: "I bianconeri si impongono 2-1 sul Torino in una partita ricca di emozioni.",
    url: "#",
    image: "https://picsum.photos/seed/italy2/800/600",
    publishedAt: new Date().toISOString(),
    source: { name: "Gazzetta dello Sport", url: "#" },
    category: "Italia"
  },
  {
    id: 'i3',
    title: "Alluvione in Emilia-Romagna: lo stato di emergenza prorogato",
    description: "Il governo stanzia nuovi fondi per la ricostruzione delle aree colpite dalle inondazioni.",
    url: "#",
    image: "https://picsum.photos/seed/italy3/800/600",
    publishedAt: new Date().toISOString(),
    source: { name: "Repubblica", url: "#" },
    category: "Italia"
  },
  {
    id: 'i4',
    title: "Turismo in crescita: l'Italia supera i 100 milioni di visitatori",
    description: "Il Belpaese si conferma tra le mete più ambite a livello mondiale, record storico di presenze.",
    url: "#",
    image: "https://picsum.photos/seed/italy4/800/600",
    publishedAt: new Date().toISOString(),
    source: { name: "ENIT", url: "#" },
    category: "Italia"
  },
  // Politica
  {
    id: 'p1',
    title: "Parlamento approva la riforma della giustizia",
    description: "La Camera dà il via libera definitivo alla revisione del codice penale con 312 voti favorevoli.",
    url: "#",
    image: "https://picsum.photos/seed/politics1/800/600",
    publishedAt: new Date().toISOString(),
    source: { name: "La Stampa", url: "#" },
    category: "Politica"
  },
  {
    id: 'p2',
    title: "Elezioni regionali: il centrodestra conquista la Sardegna",
    description: "Storica vittoria per la coalizione di governo nell'isola dopo dieci anni di opposizione.",
    url: "#",
    image: "https://picsum.photos/seed/politics2/800/600",
    publishedAt: new Date().toISOString(),
    source: { name: "Il Fatto Quotidiano", url: "#" },
    category: "Politica"
  },
  {
    id: 'p3',
    title: "Vertice europeo: accordo sul nuovo Patto di stabilità",
    description: "I 27 paesi dell'UE trovano un'intesa sulle nuove regole di bilancio dopo mesi di negoziati.",
    url: "#",
    image: "https://picsum.photos/seed/politics3/800/600",
    publishedAt: new Date().toISOString(),
    source: { name: "EuroNews IT", url: "#" },
    category: "Politica"
  },
  {
    id: 'p4',
    title: "Opposizione unita chiede le dimissioni del ministro",
    description: "Lo scandalo sui fondi pubblici scuote Palazzo Chigi: il centrosinistra presenta mozione di sfiducia.",
    url: "#",
    image: "https://picsum.photos/seed/politics4/800/600",
    publishedAt: new Date().toISOString(),
    source: { name: "Il Messaggero", url: "#" },
    category: "Politica"
  },
  // Cultura
  {
    id: 'c1',
    title: "Il festival del cinema apre i battenti con grandi anteprime",
    description: "Le star internazionali arrivano sul red carpet per la serata inaugurale.",
    url: "#",
    image: "https://picsum.photos/seed/culture1/800/600",
    publishedAt: new Date().toISOString(),
    source: { name: "Cultura Viva", url: "#" },
    category: "Cultura"
  },
  {
    id: 'c2',
    title: "La Biennale di Venezia inaugura con un tema sull'identità",
    description: "Artisti da 80 paesi esplorano il concetto di appartenenza nell'era della globalizzazione.",
    url: "#",
    image: "https://picsum.photos/seed/culture2/800/600",
    publishedAt: new Date().toISOString(),
    source: { name: "Arte & Critica", url: "#" },
    category: "Cultura"
  },
  {
    id: 'c3',
    title: "Premio Strega: annunciata la dozzina dei finalisti",
    description: "Dodici romanzi italiani in gara per il premio letterario più prestigioso del paese.",
    url: "#",
    image: "https://picsum.photos/seed/culture3/800/600",
    publishedAt: new Date().toISOString(),
    source: { name: "TuttoLibri", url: "#" },
    category: "Cultura"
  },
  {
    id: 'c4',
    title: "La Scala di Milano torna con la grande opera lirica",
    description: "La stagione si apre con un'acclamata produzione del Don Giovanni di Mozart.",
    url: "#",
    image: "https://picsum.photos/seed/culture4/800/600",
    publishedAt: new Date().toISOString(),
    source: { name: "Musica & Arte", url: "#" },
    category: "Cultura"
  },
  // Cronaca
  {
    id: 'cr1',
    title: "Terremoto di magnitudo 4.2 in Calabria: nessun ferito",
    description: "La scossa è stata avvertita in tutta la regione, la protezione civile monitora la situazione.",
    url: "#",
    image: "https://picsum.photos/seed/news1/800/600",
    publishedAt: new Date().toISOString(),
    source: { name: "ANSA", url: "#" },
    category: "Cronaca"
  },
  {
    id: 'cr2',
    title: "Maxi operazione antimafia a Palermo: 45 arresti",
    description: "I carabinieri del ROS smantellano una rete di traffico di droga legata a Cosa Nostra.",
    url: "#",
    image: "https://picsum.photos/seed/news2/800/600",
    publishedAt: new Date().toISOString(),
    source: { name: "Giornale di Sicilia", url: "#" },
    category: "Cronaca"
  },
  {
    id: 'cr3',
    title: "Incendio a Roma: evacuato un palazzo nel quartiere Prati",
    description: "I Vigili del fuoco hanno domato il rogo in poche ore, 30 famiglie temporaneamente sfollate.",
    url: "#",
    image: "https://picsum.photos/seed/news3/800/600",
    publishedAt: new Date().toISOString(),
    source: { name: "Roma Today", url: "#" },
    category: "Cronaca"
  },
  {
    id: 'cr4',
    title: "Truffa online da 2 milioni di euro: tre arresti nel Nord Italia",
    description: "La polizia postale sgomina una banda specializzata nelle frodi e-commerce e phishing bancario.",
    url: "#",
    image: "https://picsum.photos/seed/news4/800/600",
    publishedAt: new Date().toISOString(),
    source: { name: "Il Mattino", url: "#" },
    category: "Cronaca"
  },
];

function getMockNews(category?: Category): NewsArticle[] {
  if (!category) {
    return ALL_MOCK_NEWS.slice(0, 10);
  }
  return ALL_MOCK_NEWS.filter(article => article.category === category);
}
