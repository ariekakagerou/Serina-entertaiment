import { Talent, News, Inquiry, Work } from '@/types';

const MOCK_TALENTS: Talent[] = [
  {
    id: '1',
    name: 'Aoi Tanaka',
    jpName: '田中 あおい',
    slug: 'aoi-tanaka',
    category: 'model',
    biography: 'A versatile high-fashion model known for her poise, striking editorial aesthetics, and regular appearances in Tokyo Fashion Week and international brand campaigns.',
    stats: { height: '174cm', bust: '82cm', waist: '58cm', hips: '86cm', shoes: '24.5cm' },
    socials: { instagram: '@aoi.tanaka_official', twitter: '@aoi_tanaka' },
    mainImage: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=1964&auto=format&fit=crop',
    gallery: [
      'https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=1964&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1529139574466-a303027c1d8b?q=80&w=1974&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?q=80&w=1920&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1496747611176-843222e1e57c?q=80&w=1973&auto=format&fit=crop'
    ],
    isFeatured: true
  },
  {
    id: '2',
    name: 'Mina Sato',
    jpName: '佐藤 みな',
    slug: 'mina-sato',
    category: 'actress',
    biography: 'Award-winning dramatic actress recognized for nuanced performances in cinema and television. Featured in prime-time drama series and acclaimed indie features.',
    stats: { height: '165cm', bust: '80cm', waist: '57cm', hips: '84cm', shoes: '23.5cm' },
    socials: { instagram: '@mina_sato_official', twitter: '@mina_actress' },
    mainImage: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?q=80&w=1974&auto=format&fit=crop',
    gallery: [
      'https://images.unsplash.com/photo-1517841905240-472988babdf9?q=80&w=1974&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1524504388940-b1c1722653e1?q=80&w=1974&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1509967419530-da38b4704bc6?q=80&w=1995&auto=format&fit=crop'
    ],
    isFeatured: true
  },
  {
    id: '3',
    name: 'Yuki Koyama',
    jpName: '小山 ゆき',
    slug: 'yuki-koyama',
    category: 'model',
    biography: 'With classical ballet training, Yuki brings unparalleled fluidity, posture, and elegance to luxury beauty visuals and haute couture runways.',
    stats: { height: '176cm', bust: '84cm', waist: '59cm', hips: '88cm', shoes: '25.0cm' },
    socials: { instagram: '@yuki.koyama', tiktok: '@yuki_koyama' },
    mainImage: 'https://images.unsplash.com/photo-1531746020798-e6953c6e8e04?q=80&w=1964&auto=format&fit=crop',
    gallery: [
      'https://images.unsplash.com/photo-1531746020798-e6953c6e8e04?q=80&w=1964&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1508214751196-bcfd4ca60f91?q=80&w=1970&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1488426862026-3ee34a7d66df?q=80&w=1974&auto=format&fit=crop'
    ],
    isFeatured: true
  },
  {
    id: '4',
    name: 'Rina Suzuki',
    jpName: '鈴木 りな',
    slug: 'rina-suzuki',
    category: 'actress',
    biography: 'A captivating presence on screen with an expressive emotional range. Frequently cast in commercial campaigns, theatrical productions, and streaming originals.',
    stats: { height: '163cm', bust: '79cm', waist: '56cm', hips: '83cm', shoes: '23.0cm' },
    socials: { instagram: '@rina_suzuki_jp' },
    mainImage: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?q=80&w=1976&auto=format&fit=crop',
    gallery: [
      'https://images.unsplash.com/photo-1544005313-94ddf0286df2?q=80&w=1976&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1524504388940-b1c1722653e1?q=80&w=1974&auto=format&fit=crop'
    ],
    isFeatured: true
  },
  {
    id: '5',
    name: 'Kaori Hayashi',
    jpName: '林 かおり',
    slug: 'kaori-hayashi',
    category: 'both',
    biography: 'Dual-threat talent moving seamlessly between prestigious runway showcases and major motion pictures. Fluent in Japanese and English.',
    stats: { height: '173cm', bust: '83cm', waist: '58cm', hips: '87cm', shoes: '24.0cm' },
    socials: { instagram: '@kaori_hayashi', twitter: '@kaori_h' },
    mainImage: 'https://images.unsplash.com/photo-1524504388940-b1c1722653e1?q=80&w=1974&auto=format&fit=crop',
    gallery: [
      'https://images.unsplash.com/photo-1524504388940-b1c1722653e1?q=80&w=1974&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=1964&auto=format&fit=crop'
    ],
    isFeatured: false
  },
  {
    id: '6',
    name: 'Shiori Takahashi',
    jpName: '高橋 しおり',
    slug: 'shiori-takahashi',
    category: 'model',
    biography: 'The quintessential face of modern cosmetic minimalism. Brand ambassador for top-tier skincare labels across Asia.',
    stats: { height: '170cm', bust: '81cm', waist: '57cm', hips: '85cm', shoes: '24.0cm' },
    socials: { instagram: '@shiori_takahashi' },
    mainImage: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=1974&auto=format&fit=crop',
    gallery: [
      'https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=1974&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1517841905240-472988babdf9?q=80&w=1974&auto=format&fit=crop'
    ],
    isFeatured: false
  }
];

const MOCK_WORKS: Work[] = [
  {
    id: 'w1',
    title: 'The Radiance Season Campaign',
    client: 'Shiseido Ginza',
    category: 'Commercial',
    year: '2025',
    image: 'https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?q=80&w=2069&auto=format&fit=crop',
    talentName: 'Aoi Tanaka',
    talentId: '1',
    description: 'National multi-channel campaign covering billboards across Shibuya, Ginza flagship store displays, and digital commercial spots.'
  },
  {
    id: 'w2',
    title: 'Midnight in Roppongi (Feature Film)',
    client: 'Toho Pictures & Shochiku',
    category: 'Film & Drama',
    year: '2025',
    image: 'https://images.unsplash.com/photo-1485846234645-a62644f84728?q=80&w=2059&auto=format&fit=crop',
    talentName: 'Mina Sato',
    talentId: '2',
    description: 'Lead protagonist role in the critically acclaimed mystery drama, premiering at Tokyo International Film Festival.'
  },
  {
    id: 'w3',
    title: 'Autumn / Winter Editorial Story',
    client: 'Vogue Japan',
    category: 'Editorial',
    year: '2024',
    image: 'https://images.unsplash.com/photo-1509631179647-0177331693ae?q=80&w=1976&auto=format&fit=crop',
    talentName: 'Yuki Koyama',
    talentId: '3',
    description: 'Twelve-page high fashion editorial spread shot on location in Hakone, celebrating modern architectural couture.'
  },
  {
    id: 'w4',
    title: 'Tokyo Fashion Week Headline Runway',
    client: 'Rakuten Fashion Week Tokyo',
    category: 'Runway',
    year: '2025',
    image: 'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?q=80&w=1920&auto=format&fit=crop',
    talentName: 'Kaori Hayashi',
    talentId: '5',
    description: 'Opened and closed three showcase runway presentations for leading contemporary Japanese designers.'
  },
  {
    id: 'w5',
    title: 'Acoustic Soul - Global Audio Campaign',
    client: 'Sony Audio Japan',
    category: 'Commercial',
    year: '2024',
    image: 'https://images.unsplash.com/photo-1508700115892-45ecd05ae2ad?q=80&w=2069&auto=format&fit=crop',
    talentName: 'Rina Suzuki',
    talentId: '4',
    description: 'Global promotional video and key visual campaign for flagship noise-cancelling lifestyle headphones.'
  },
  {
    id: 'w6',
    title: 'Minimalist Glow Beauty Cover',
    client: "Harper's BAZAAR",
    category: 'Editorial',
    year: '2025',
    image: 'https://images.unsplash.com/photo-1492691527719-9d1e07e534b4?q=80&w=2071&auto=format&fit=crop',
    talentName: 'Shiori Takahashi',
    talentId: '6',
    description: 'Special edition cover story and interior visual spread highlighting clean skincare aesthetics.'
  }
];

const MOCK_NEWS: News[] = [
  {
    id: 'n1',
    title: 'Mina Sato Wins Best New Actress at the 48th Japan Film Awards',
    slug: 'mina-sato-wins-japan-film-awards',
    date: 'OCT 12, 2026',
    category: 'announcement',
    readTime: '3 min read',
    thumbnail: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?q=80&w=1974&auto=format&fit=crop',
    content: 'We are exceptionally thrilled to announce that Mina Sato has been honored with the Best New Actress trophy for her spellbinding performance in "Midnight in Roppongi". The entire Serina Entertainment team congratulates Mina on this milestone achievement.'
  },
  {
    id: 'n2',
    title: 'Aoi Tanaka Fronts Shiseido Ginza 2026 Global Autumn Campaign',
    slug: 'aoi-tanaka-shiseido-campaign',
    date: 'SEP 28, 2026',
    category: 'work',
    readTime: '2 min read',
    thumbnail: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=1964&auto=format&fit=crop',
    content: 'Aoi Tanaka has officially been announced as the face of the new luxury skincare line by Shiseido. The campaign launches globally across print, digital, and prominent retail installations.'
  },
  {
    id: 'n3',
    title: 'Serina Entertainment Announces Annual Winter Talent Auditions',
    slug: 'winter-talent-auditions-2026',
    date: 'AUG 15, 2026',
    category: 'event',
    readTime: '4 min read',
    thumbnail: 'https://images.unsplash.com/photo-1509631179647-0177331693ae?q=80&w=1976&auto=format&fit=crop',
    content: 'Our scouting department is opening digital and in-person auditions for aspiring female models and dramatic actresses. Candidates from both Japan and internationally are invited to apply via our new portal.'
  },
  {
    id: 'n4',
    title: 'Strategic Partnership with European Fashion Management Announced',
    slug: 'european-partnership-expansion',
    date: 'JUL 04, 2026',
    category: 'announcement',
    readTime: '3 min read',
    thumbnail: 'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?q=80&w=1920&auto=format&fit=crop',
    content: 'Serina Entertainment has formalized a bilateral agency exchange agreement with premier modeling agencies in Paris and Milan, opening direct opportunities for our roster in European Fashion Weeks.'
  }
];

// Mock API service
export const api = {
  talents: {
    getAll: async (): Promise<Talent[]> => {
      return MOCK_TALENTS;
    },
    getById: async (id: string): Promise<Talent | null> => {
      return MOCK_TALENTS.find(t => t.id === id || t.slug === id) || null;
    },
  },
  works: {
    getAll: async (): Promise<Work[]> => {
      return MOCK_WORKS;
    },
    getByCategory: async (category: string): Promise<Work[]> => {
      if (category === 'All') return MOCK_WORKS;
      return MOCK_WORKS.filter(w => w.category === category);
    }
  },
  news: {
    getAll: async (): Promise<News[]> => {
      return MOCK_NEWS;
    },
    getById: async (slug: string): Promise<News | null> => {
      return MOCK_NEWS.find(n => n.slug === slug || n.id === slug) || null;
    }
  },
  inquiries: {
    create: async (data: Omit<Inquiry, 'id' | 'status' | 'createdAt'>): Promise<boolean> => {
      console.log('Inquiry received:', data);
      return true;
    },
  },
};

