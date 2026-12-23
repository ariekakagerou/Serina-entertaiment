export type Talent = {
  id: string;
  name: string;
  jpName?: string;
  slug: string;
  category: 'model' | 'actress' | 'both';
  biography: string;
  specialties?: string[];
  languages?: string[];
  availability?: 'Available' | 'On Set' | 'International Tour';
  location?: string;
  stats: {
    height: string;
    bust: string;
    waist: string;
    hips: string;
    shoes: string;
  };
  socials: {
    instagram?: string;
    twitter?: string;
    tiktok?: string;
  };
  mainImage: string;
  gallery: string[];
  isFeatured: boolean;
};

export type Work = {
  id: string;
  title: string;
  client: string;
  category: 'Commercial' | 'Editorial' | 'Runway' | 'Film & Drama';
  year: string;
  image: string;
  talentName: string;
  talentId?: string;
  description: string;
  location?: string;
  deliverables?: string[];
};

export type News = {
  id: string;
  title: string;
  slug: string;
  date: string;
  category: 'announcement' | 'event' | 'work';
  categoryLabel?: string;
  content: string;
  paragraphs?: string[];
  thumbnail: string;
  readTime?: string;
};

export type Testimonial = {
  id: string;
  quote: string;
  author: string;
  role: string;
  company: string;
  project: string;
};

export type Inquiry = {
  id: string;
  type: 'booking' | 'contact' | 'audition';
  senderName: string;
  senderEmail: string;
  subject: string;
  message: string;
  status: 'pending' | 'reviewed' | 'resolved';
  createdAt: string;
  company?: string;
  phone?: string;
  talentId?: string;
  budget?: string;
  dates?: string;
  measurements?: {
    height?: string;
    bust?: string;
    waist?: string;
    hips?: string;
  };
};
