export type PortfolioCategory =
  | 'Wedding'
  | 'Pre-Wedding'
  | 'Couple'
  | 'Event'
  | 'Portrait';

export interface StudioService {
  id: string;
  index: string;
  title: string;
  category: PortfolioCategory;
  description: string;
  confirmedByProfile: boolean;
}

export interface PortfolioSlot {
  id: string;
  title: string;
  category: PortfolioCategory;
  location: string;
  aspectClass: string;
  lensSpec: string;
}

export interface UploadedPhoto {
  id: string;
  slotId?: string;
  target: 'hero' | 'about' | 'gallery';
  title: string;
  category: PortfolioCategory;
  location: string;
  dataUrl: string;
  width?: number;
  height?: number;
  createdAt: number;
}

export interface VerifiedPlaceInfo {
  placeId?: string;
  displayName?: string;
  formattedAddress?: string;
  location?: {lat: number; lng: number};
  rating?: number;
  userRatingCount?: number;
  googleMapsUri?: string;
  reviews?: Array<{
    authorName: string;
    authorUri?: string;
    authorPhotoUri?: string;
    rating?: number;
    relativeTime?: string;
    text?: string;
    googleMapsUri?: string;
  }>;
}

export const STUDIO_INFO = {
  name: 'JS Digital',
  tagline: 'Photography, Wedding Cinematography & Portrait Studio',
  phoneDisplay: '+91 70043 50353',
  phoneHref: 'tel:+917004350353',
  whatsappNumber: '917004350353',
  addressLine1: '3rd Floor, Chandan Still, JS Digital Apartments',
  addressLine2: 'Bhattacharya More, Rajendra Path, Opposite Ashish Lok Apartment',
  addressLine3: 'Kadamkuan, Patna, Bihar – 800001, India',
  fullAddress:
    '3rd Floor, Chandan Still, JS Digital Apartments, Bhattacharya More, Rajendra Path, Opposite Ashish Lok Apartment, Kadamkuan, Patna, Bihar – 800001, India',
  googleMapsUrl: 'https://maps.app.goo.gl/cwMcV94swCRgrKyW7',
  googleRating: 4.7,
  // Kadamkuan / Bhattacharya More, Rajendra Path, Patna fallback coordinates prior to Place resolution
  defaultCoordinates: {
    lat: 25.6127,
    lng: 85.147,
  },
} as const;

export const STUDIO_SERVICES: StudioService[] = [
  {
    id: 'wedding-photography',
    index: '01',
    title: 'Wedding Photography',
    category: 'Wedding',
    description:
      'Editorial multi-day wedding documentation capturing sacred rituals, heirloom details, and family celebrations across Patna and Bihar.',
    confirmedByProfile: true,
  },
  {
    id: 'candid-photography',
    index: '02',
    title: 'Candid Photography',
    category: 'Wedding',
    description:
      'Unscripted, emotionally resonant moments photographed discreetly in natural and ambient light without stiff posing.',
    confirmedByProfile: true,
  },
  {
    id: 'pre-wedding-photography',
    index: '03',
    title: 'Pre-Wedding Photography',
    category: 'Pre-Wedding',
    description:
      'Art-directed couple stories crafted across heritage architecture, riverbanks, and bespoke indoor studio environments.',
    confirmedByProfile: false,
  },
  {
    id: 'wedding-cinematography',
    index: '04',
    title: 'Wedding Cinematography',
    category: 'Wedding',
    description:
      '4K narrative wedding films with stabilized cinema motion, synchronized vows, and bespoke color grading.',
    confirmedByProfile: true,
  },
  {
    id: 'traditional-photography',
    index: '05',
    title: 'Traditional Photography',
    category: 'Wedding',
    description:
      'Classic, dignified ceremonial coverage ensuring every family elder, guest portrait, and ritual milestone is archived clearly.',
    confirmedByProfile: false,
  },
  {
    id: 'event-photography',
    index: '06',
    title: 'Event Photography',
    category: 'Event',
    description:
      'Comprehensive visual coverage for receptions, engagements, cultural galas, and private milestone gatherings.',
    confirmedByProfile: true,
  },
  {
    id: 'couple-photography',
    index: '07',
    title: 'Couple Photography',
    category: 'Couple',
    description:
      'Intimate engagement and anniversary portraiture framed with timeless monochrome and warm film aesthetics.',
    confirmedByProfile: false,
  },
  {
    id: 'portrait-photography',
    index: '08',
    title: 'Portrait Photography',
    category: 'Portrait',
    description:
      'Controlled studio lighting portraits at our Kadamkuan studio for individuals, families, and editorial profiles.',
    confirmedByProfile: true,
  },
  {
    id: 'birthday-photography',
    index: '09',
    title: 'Birthday Photography',
    category: 'Event',
    description:
      'Joyful celebration photography capturing candid laughter, decor, and family warmth at intimate or grand venues.',
    confirmedByProfile: false,
  },
  {
    id: 'photography-albums',
    index: '10',
    title: 'Photography Albums',
    category: 'Wedding',
    description:
      'Archival lay-flat coffee-table wedding books curated, retouched, and sequenced to endure for generations.',
    confirmedByProfile: false,
  },
];

export const PORTFOLIO_SLOTS: PortfolioSlot[] = [
  {
    id: 'slot-wedding-1',
    title: 'Bridal Editorial & Mandap',
    category: 'Wedding',
    location: 'Patna, Bihar',
    aspectClass: 'aspect-[3/4]',
    lensSpec: '85mm · f/1.4 · Editorial Frame',
  },
  {
    id: 'slot-prewedding-1',
    title: 'Golden Hour Heritage Walk',
    category: 'Pre-Wedding',
    location: 'Patna Sahib / Ganga Ghats',
    aspectClass: 'aspect-[4/3]',
    lensSpec: '35mm · f/1.8 · Natural Light',
  },
  {
    id: 'slot-couple-1',
    title: 'Intimate Engagement Study',
    category: 'Couple',
    location: 'Kadamkuan Studio',
    aspectClass: 'aspect-[4/5]',
    lensSpec: '50mm · f/1.2 · Soft Diffused Key',
  },
  {
    id: 'slot-wedding-2',
    title: 'Candid Sangeet & Celebration',
    category: 'Wedding',
    location: 'Patna, Bihar',
    aspectClass: 'aspect-[16/10]',
    lensSpec: '24-70mm · f/2.8 · Ambient Cinema',
  },
  {
    id: 'slot-event-1',
    title: 'Reception Stage & Grand Gala',
    category: 'Event',
    location: 'Patna, Bihar',
    aspectClass: 'aspect-[4/3]',
    lensSpec: '35mm · f/1.4 · Dual-Body Coverage',
  },
  {
    id: 'slot-portrait-1',
    title: 'Fine-Art Studio Portrait',
    category: 'Portrait',
    location: 'JS Digital Studio, Patna',
    aspectClass: 'aspect-[3/4]',
    lensSpec: '85mm · f/2.0 · Classic Key Light',
  },
];

export const PORTFOLIO_CATEGORIES: Array<'All' | PortfolioCategory> = [
  'All',
  'Wedding',
  'Pre-Wedding',
  'Couple',
  'Event',
  'Portrait',
];

export function buildWhatsAppUrl(message: string): string {
  return `https://wa.me/${STUDIO_INFO.whatsappNumber}?text=${encodeURIComponent(message)}`;
}
