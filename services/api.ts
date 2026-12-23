import { Talent, News, Inquiry, Work, Testimonial } from '@/types';

const MOCK_TALENTS: Talent[] = [
  {
    id: '1',
    name: 'Aoi Tanaka',
    jpName: '田中 あおい',
    slug: 'aoi-tanaka',
    category: 'model',
    biography:
      'A versatile high-fashion model known for her poise, striking editorial aesthetics, and regular appearances in Tokyo Fashion Week and international brand campaigns.',
    specialties: ['Haute Couture', 'Beauty', 'Runway'],
    languages: ['Japanese', 'English'],
    availability: 'Available',
    location: 'Tokyo / Paris',
    stats: { height: '174cm', bust: '82cm', waist: '58cm', hips: '86cm', shoes: '24.5cm' },
    socials: { instagram: '@aoi.tanaka_official', twitter: '@aoi_tanaka' },
    mainImage:
      'https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=1964&auto=format&fit=crop',
    gallery: [
      'https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=1964&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1529139574466-a303027c1d8b?q=80&w=1974&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?q=80&w=1920&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1496747611176-843222e1e57c?q=80&w=1973&auto=format&fit=crop',
    ],
    isFeatured: true,
  },
  {
    id: '2',
    name: 'Mina Sato',
    jpName: '佐藤 みな',
    slug: 'mina-sato',
    category: 'actress',
    biography:
      'Award-winning dramatic actress recognized for nuanced performances in cinema and television. Featured in prime-time drama series and acclaimed indie features.',
    specialties: ['Feature Film', 'TV Drama', 'Brand Voice'],
    languages: ['Japanese', 'English'],
    availability: 'Available',
    location: 'Tokyo',
    stats: { height: '165cm', bust: '80cm', waist: '57cm', hips: '84cm', shoes: '23.5cm' },
    socials: { instagram: '@mina_sato_official', twitter: '@mina_actress' },
    mainImage:
      'https://images.unsplash.com/photo-1517841905240-472988babdf9?q=80&w=1974&auto=format&fit=crop',
    gallery: [
      'https://images.unsplash.com/photo-1517841905240-472988babdf9?q=80&w=1974&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1524504388940-b1c1722653e1?q=80&w=1974&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1509967419530-da38b4704bc6?q=80&w=1995&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1485846234645-a62644f84728?q=80&w=2059&auto=format&fit=crop',
    ],
    isFeatured: true,
  },
  {
    id: '3',
    name: 'Yuki Koyama',
    jpName: '小山 ゆき',
    slug: 'yuki-koyama',
    category: 'model',
    biography:
      'With classical ballet training, Yuki brings unparalleled fluidity, posture, and elegance to luxury beauty visuals and haute couture runways.',
    specialties: ['Editorial', 'Luxury Jewelry', 'Movement'],
    languages: ['Japanese', 'French'],
    availability: 'International Tour',
    location: 'Tokyo / Milan',
    stats: { height: '176cm', bust: '84cm', waist: '59cm', hips: '88cm', shoes: '25.0cm' },
    socials: { instagram: '@yuki.koyama', tiktok: '@yuki_koyama' },
    mainImage:
      'https://images.unsplash.com/photo-1531746020798-e6953c6e8e04?q=80&w=1964&auto=format&fit=crop',
    gallery: [
      'https://images.unsplash.com/photo-1531746020798-e6953c6e8e04?q=80&w=1964&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1508214751196-bcfd4ca60f91?q=80&w=1970&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1488426862026-3ee34a7d66df?q=80&w=1974&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1509631179647-0177331693ae?q=80&w=1976&auto=format&fit=crop',
    ],
    isFeatured: true,
  },
  {
    id: '4',
    name: 'Rina Suzuki',
    jpName: '鈴木 りな',
    slug: 'rina-suzuki',
    category: 'actress',
    biography:
      'A captivating presence on screen with an expressive emotional range. Frequently cast in commercial campaigns, theatrical productions, and streaming originals.',
    specialties: ['Commercial Film', 'Stage Theatre', 'Streaming Series'],
    languages: ['Japanese'],
    availability: 'Available',
    location: 'Tokyo',
    stats: { height: '163cm', bust: '79cm', waist: '56cm', hips: '83cm', shoes: '23.0cm' },
    socials: { instagram: '@rina_suzuki_jp' },
    mainImage:
      'https://images.unsplash.com/photo-1544005313-94ddf0286df2?q=80&w=1976&auto=format&fit=crop',
    gallery: [
      'https://images.unsplash.com/photo-1544005313-94ddf0286df2?q=80&w=1976&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1524504388940-b1c1722653e1?q=80&w=1974&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1508700115892-45ecd05ae2ad?q=80&w=2069&auto=format&fit=crop',
    ],
    isFeatured: true,
  },
  {
    id: '5',
    name: 'Kaori Hayashi',
    jpName: '林 かおり',
    slug: 'kaori-hayashi',
    category: 'both',
    biography:
      'Dual-threat talent moving seamlessly between prestigious runway showcases and major motion pictures. Fluent in Japanese and English.',
    specialties: ['Runway', 'Cinema', 'Bilingual Hosting'],
    languages: ['Japanese', 'English'],
    availability: 'On Set',
    location: 'Tokyo / London',
    stats: { height: '173cm', bust: '83cm', waist: '58cm', hips: '87cm', shoes: '24.0cm' },
    socials: { instagram: '@kaori_hayashi', twitter: '@kaori_h' },
    mainImage:
      'https://images.unsplash.com/photo-1524504388940-b1c1722653e1?q=80&w=1974&auto=format&fit=crop',
    gallery: [
      'https://images.unsplash.com/photo-1524504388940-b1c1722653e1?q=80&w=1974&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=1964&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?q=80&w=1920&auto=format&fit=crop',
    ],
    isFeatured: false,
  },
  {
    id: '6',
    name: 'Shiori Takahashi',
    jpName: '高橋 しおり',
    slug: 'shiori-takahashi',
    category: 'model',
    biography:
      'The quintessential face of modern cosmetic minimalism. Brand ambassador for top-tier skincare labels across Asia.',
    specialties: ['Skincare & Beauty', 'Editorial Cover', 'Brand Ambassador'],
    languages: ['Japanese', 'Mandarin'],
    availability: 'Available',
    location: 'Tokyo / Seoul',
    stats: { height: '170cm', bust: '81cm', waist: '57cm', hips: '85cm', shoes: '24.0cm' },
    socials: { instagram: '@shiori_takahashi' },
    mainImage:
      'https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=1974&auto=format&fit=crop',
    gallery: [
      'https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=1974&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1517841905240-472988babdf9?q=80&w=1974&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1492691527719-9d1e07e534b4?q=80&w=2071&auto=format&fit=crop',
    ],
    isFeatured: false,
  },
];

const MOCK_WORKS: Work[] = [
  {
    id: 'w1',
    title: 'The Radiance Season Campaign',
    client: 'Shiseido Ginza',
    category: 'Commercial',
    year: '2025',
    location: 'Tokyo & Shibuya OOH',
    image:
      'https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?q=80&w=2069&auto=format&fit=crop',
    talentName: 'Aoi Tanaka',
    talentId: '1',
    description:
      'National multi-channel campaign covering billboards across Shibuya, Ginza flagship store displays, and digital commercial spots.',
    deliverables: ['30s & 60s TVC', 'Ginza Flagship Key Visual', 'APAC Digital Out-of-Home'],
  },
  {
    id: 'w2',
    title: 'Midnight in Roppongi (Feature Film)',
    client: 'Toho Pictures & Shochiku',
    category: 'Film & Drama',
    year: '2025',
    location: 'Tokyo International Film Festival',
    image:
      'https://images.unsplash.com/photo-1485846234645-a62644f84728?q=80&w=2059&auto=format&fit=crop',
    talentName: 'Mina Sato',
    talentId: '2',
    description:
      'Lead protagonist role in the critically acclaimed mystery drama, premiering at Tokyo International Film Festival.',
    deliverables: ['Lead Feature Performance', 'Press Junket Tour', 'Festival Red Carpet'],
  },
  {
    id: 'w3',
    title: 'Autumn / Winter Editorial Story',
    client: 'Vogue Japan',
    category: 'Editorial',
    year: '2024',
    location: 'Hakone, Kanagawa',
    image:
      'https://images.unsplash.com/photo-1509631179647-0177331693ae?q=80&w=1976&auto=format&fit=crop',
    talentName: 'Yuki Koyama',
    talentId: '3',
    description:
      'Twelve-page high fashion editorial spread shot on location in Hakone, celebrating modern architectural couture.',
    deliverables: ['12-Page Print Spread', 'Motion Lookbook Film', 'Digital Cover Story'],
  },
  {
    id: 'w4',
    title: 'Tokyo Fashion Week Headline Runway',
    client: 'Rakuten Fashion Week Tokyo',
    category: 'Runway',
    year: '2025',
    location: 'Shibuya Hikarie',
    image:
      'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?q=80&w=1920&auto=format&fit=crop',
    talentName: 'Kaori Hayashi',
    talentId: '5',
    description:
      'Opened and closed three showcase runway presentations for leading contemporary Japanese designers.',
    deliverables: ['Opening & Finale Walk', 'Backstage Editorial Reel', 'Showroom Lookbook'],
  },
  {
    id: 'w5',
    title: 'Acoustic Soul - Global Audio Campaign',
    client: 'Sony Audio Japan',
    category: 'Commercial',
    year: '2024',
    location: 'Tokyo / Berlin',
    image:
      'https://images.unsplash.com/photo-1508700115892-45ecd05ae2ad?q=80&w=2069&auto=format&fit=crop',
    talentName: 'Rina Suzuki',
    talentId: '4',
    description:
      'Global promotional video and key visual campaign for flagship noise-cancelling lifestyle headphones.',
    deliverables: ['Global Launch Film', 'Retail Hero Visuals', 'Social Cutdowns'],
  },
  {
    id: 'w6',
    title: 'Minimalist Glow Beauty Cover',
    client: "Harper's BAZAAR",
    category: 'Editorial',
    year: '2025',
    location: 'Aoyama Studio, Tokyo',
    image:
      'https://images.unsplash.com/photo-1492691527719-9d1e07e534b4?q=80&w=2071&auto=format&fit=crop',
    talentName: 'Shiori Takahashi',
    talentId: '6',
    description:
      'Special edition cover story and interior visual spread highlighting clean skincare aesthetics.',
    deliverables: ['Newsstand & Collector Cover', 'Beauty Feature Interview', 'BTS Short'],
  },
];

const MOCK_NEWS: News[] = [
  {
    id: 'n1',
    title: 'Mina Sato Wins Best New Actress at the 48th Japan Film Awards',
    slug: 'mina-sato-wins-japan-film-awards',
    date: 'OCT 12, 2026',
    category: 'announcement',
    categoryLabel: 'Talent News',
    readTime: '3 min read',
    thumbnail:
      'https://images.unsplash.com/photo-1517841905240-472988babdf9?q=80&w=1974&auto=format&fit=crop',
    content:
      'We are exceptionally thrilled to announce that Mina Sato has been honored with the Best New Actress trophy for her spellbinding performance in "Midnight in Roppongi". The entire Serina Entertainment team congratulates Mina on this milestone achievement.',
    paragraphs: [
      'We are exceptionally thrilled to announce that Mina Sato has been honored with the Best New Actress trophy at the 48th Japan Film Awards for her spellbinding performance in "Midnight in Roppongi".',
      'Directed as an intimate nocturnal thriller set across Ginza and Roppongi, the film demanded extraordinary emotional restraint and physical presence—qualities the jury praised unanimously during the Tokyo ceremony.',
      'Following this milestone recognition, Mina will begin rehearsals for an upcoming spring theatrical co-production while continuing select luxury brand ambassadorships managed exclusively through Serina Entertainment.',
    ],
  },
  {
    id: 'n2',
    title: 'Aoi Tanaka Fronts Shiseido Ginza 2026 Global Autumn Campaign',
    slug: 'aoi-tanaka-shiseido-campaign',
    date: 'SEP 28, 2026',
    category: 'work',
    categoryLabel: 'Campaign Debut',
    readTime: '2 min read',
    thumbnail:
      'https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=1964&auto=format&fit=crop',
    content:
      'Aoi Tanaka has officially been announced as the face of the new luxury skincare line by Shiseido. The campaign launches globally across print, digital, and prominent retail installations.',
    paragraphs: [
      'Aoi Tanaka has officially been unveiled as the global muse for Shiseido Ginza’s 2026 Autumn skincare collection, bridging modern Japanese minimalism with timeless editorial poise.',
      'Shot on large-format film across Tokyo and Kyoto, the campaign rolls out simultaneously across Ginza flagship windows, international digital media, and luxury department stores in Paris and Milan.',
    ],
  },
  {
    id: 'n3',
    title: 'Serina Entertainment Announces Annual Winter Talent Auditions',
    slug: 'winter-talent-auditions-2026',
    date: 'AUG 15, 2026',
    category: 'event',
    categoryLabel: 'Auditions',
    readTime: '4 min read',
    thumbnail:
      'https://images.unsplash.com/photo-1509631179647-0177331693ae?q=80&w=1976&auto=format&fit=crop',
    content:
      'Our scouting department is opening digital and in-person auditions for aspiring female models and dramatic actresses. Candidates from both Japan and internationally are invited to apply via our new portal.',
    paragraphs: [
      'Serina Entertainment is opening its annual Winter Executive Auditions for high-fashion runway models, beauty specialists, and dramatic actresses.',
      'Selected finalists will be invited to our Ginza Tokyo headquarters for natural-light polaroid testing, camera slating workshops, and personalized career consultations with our scouting board.',
    ],
  },
  {
    id: 'n4',
    title: 'Strategic Partnership with European Fashion Management Announced',
    slug: 'european-partnership-expansion',
    date: 'JUL 04, 2026',
    category: 'announcement',
    categoryLabel: 'Agency Announcement',
    readTime: '3 min read',
    thumbnail:
      'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?q=80&w=1920&auto=format&fit=crop',
    content:
      'Serina Entertainment has formalized a bilateral agency exchange agreement with premier modeling agencies in Paris and Milan, opening direct opportunities for our roster in European Fashion Weeks.',
    paragraphs: [
      'Serina Entertainment has formalized a bilateral management alliance with partner houses in Paris and Milan, establishing a seamless Tokyo · Paris · Milan talent bridge.',
      'Under this agreement, our roster gains direct runway and showroom representation during Paris Haute Couture and Milan Fashion Week, supported by dedicated bilingual on-ground chaperones and legal clearance.',
    ],
  },
];

const MOCK_TESTIMONIALS: Testimonial[] = [
  {
    id: 't1',
    quote:
      'Serina Entertainment operates with an unmistakable Ginza precision. From casting slate delivery to on-set professionalism in Shibuya and Paris, Aoi Tanaka elevated every single frame of our autumn flagship film.',
    author: 'Haruka Nishimura',
    role: 'Executive Creative Producer',
    company: 'Dentsu Luxury Division',
    project: 'Shiseido Ginza Radiance Campaign',
  },
  {
    id: 't2',
    quote:
      'When casting a lead actress capable of holding long, quiet dramatic beats without dialogue, Mina Sato was effortless. Her preparation and agency support made our entire festival schedule seamless.',
    author: 'Takeshi Morimoto',
    role: 'Film Director',
    company: 'Toho Pictures Collaboration',
    project: 'Midnight in Roppongi',
  },
  {
    id: 't3',
    quote:
      'Rarely do you find a boutique Japanese agency whose talent transitions so naturally between Hakone architectural editorials and Milanese couture fittings.',
    author: 'Claire Laurent',
    role: 'Senior Fashion Editor',
    company: 'International Editorial Partner',
    project: 'Autumn / Winter Couture Story',
  },
];

export const api = {
  talents: {
    getAll: async (): Promise<Talent[]> => {
      return MOCK_TALENTS;
    },
    getById: async (id: string): Promise<Talent | null> => {
      return MOCK_TALENTS.find((t) => t.id === id || t.slug === id) || null;
    },
  },
  works: {
    getAll: async (): Promise<Work[]> => {
      return MOCK_WORKS;
    },
    getByCategory: async (category: string): Promise<Work[]> => {
      if (category === 'All') return MOCK_WORKS;
      return MOCK_WORKS.filter((w) => w.category === category);
    },
  },
  news: {
    getAll: async (): Promise<News[]> => {
      return MOCK_NEWS;
    },
    getById: async (slug: string): Promise<News | null> => {
      return MOCK_NEWS.find((n) => n.slug === slug || n.id === slug) || null;
    },
  },
  testimonials: {
    getAll: async (): Promise<Testimonial[]> => {
      return MOCK_TESTIMONIALS;
    },
  },
  inquiries: {
    create: async (data: Omit<Inquiry, 'id' | 'status' | 'createdAt'>): Promise<boolean> => {
      console.log('Inquiry received:', data);
      return true;
    },
  },
};
