export type PortfolioCategory =
  | 'All'
  | 'Wedding'
  | 'Engagement'
  | 'Pre-Wedding'
  | 'Haldi'
  | 'Mehendi'
  | 'Birthday'
  | 'Baby Shower'
  | 'Maternity'
  | 'Newborn & Baby'
  | 'Family'
  | 'Cultural Events'
  | 'Corporate Events'
  | 'Cinematic Videos'
  | 'Instagram Reels';

export interface PortfolioItem {
  id: string;
  category: Exclude<PortfolioCategory, 'All'>;
  titleEn: string;
  titleMr: string;
  type: 'photo' | 'video';
  src: string;
  aspect: 'tall' | 'wide' | 'square';
  videoUrl?: string;
}

export const PORTFOLIO_CATEGORIES: { key: PortfolioCategory; labelEn: string; labelMr: string }[] = [
  { key: 'All', labelEn: 'All', labelMr: 'सर्व' },
  { key: 'Wedding', labelEn: 'Wedding', labelMr: 'लग्न' },
  { key: 'Engagement', labelEn: 'Engagement', labelMr: 'साखरपुडा' },
  { key: 'Pre-Wedding', labelEn: 'Pre-Wedding', labelMr: 'प्री-वेडिंग' },
  { key: 'Haldi', labelEn: 'Haldi', labelMr: 'हळद' },
  { key: 'Mehendi', labelEn: 'Mehendi', labelMr: 'मेहंदी' },
  { key: 'Birthday', labelEn: 'Birthday', labelMr: 'वाढदिवस' },
  { key: 'Baby Shower', labelEn: 'Baby Shower', labelMr: 'डोहाळे जेवण' },
  { key: 'Maternity', labelEn: 'Maternity', labelMr: 'मॅटर्निटी' },
  { key: 'Newborn & Baby', labelEn: 'Newborn & Baby', labelMr: 'बाळ व नवजात' },
  { key: 'Family', labelEn: 'Family', labelMr: 'कुटुंब' },
  { key: 'Cultural Events', labelEn: 'Cultural Events', labelMr: 'सांस्कृतिक कार्यक्रम' },
  { key: 'Corporate Events', labelEn: 'Corporate Events', labelMr: 'कॉर्पोरेट इव्हेंट्स' },
  { key: 'Cinematic Videos', labelEn: 'Cinematic Videos', labelMr: 'सिनेमॅटिक व्हिडिओ' },
  { key: 'Instagram Reels', labelEn: 'Instagram Reels', labelMr: 'इंस्टाग्राम रील्स' },
];

export const PORTFOLIO_ITEMS: PortfolioItem[] = [
  {
    id: 'p1',
    category: 'Wedding',
    titleEn: 'Maharashtrian Wedding Rituals',
    titleMr: 'महाराष्ट्रीय लग्नसोहळा क्षण',
    type: 'photo',
    src: 'https://images.unsplash.com/photo-1583939003579-730e3918a45a?auto=format&fit=crop&w=1000&q=80',
    aspect: 'tall',
  },
  {
    id: 'p2',
    category: 'Engagement',
    titleEn: 'Sakharpuda & Ring Ceremony',
    titleMr: 'साखरपुडा व अंगठी सोहळा',
    type: 'photo',
    src: 'https://images.unsplash.com/photo-1606800052052-a08af7148866?auto=format&fit=crop&w=1000&q=80',
    aspect: 'wide',
  },
  {
    id: 'p3',
    category: 'Pre-Wedding',
    titleEn: 'Couple Portrait in Golden Light',
    titleMr: 'वर-वधू प्री-वेडिंग पोर्ट्रेट',
    type: 'photo',
    src: 'https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=1000&q=80',
    aspect: 'wide',
  },
  {
    id: 'p4',
    category: 'Haldi',
    titleEn: 'Traditional Haldi Ceremony',
    titleMr: 'पारंपरिक हळद समारंभ',
    type: 'photo',
    src: 'https://images.unsplash.com/photo-1610173827002-62c0f1f05d04?auto=format&fit=crop&w=1000&q=80',
    aspect: 'square',
  },
  {
    id: 'p5',
    category: 'Mehendi',
    titleEn: 'Bridal Mehendi Celebration',
    titleMr: 'नवरीची मेहंदी कला',
    type: 'photo',
    src: 'https://images.unsplash.com/photo-1595407753234-0882f1e77954?auto=format&fit=crop&w=1000&q=80',
    aspect: 'tall',
  },
  {
    id: 'p6',
    category: 'Birthday',
    titleEn: 'Family Birthday Celebration',
    titleMr: 'कौटुंबिक वाढदिवस सोहळा',
    type: 'photo',
    src: 'https://images.unsplash.com/photo-1530103862676-de8c9debad1d?auto=format&fit=crop&w=1000&q=80',
    aspect: 'wide',
  },
  {
    id: 'p7',
    category: 'Baby Shower',
    titleEn: 'Dohale Jevan Traditions',
    titleMr: 'डोहाळे जेवण समारंभ',
    type: 'photo',
    src: 'https://images.unsplash.com/photo-1519689680058-324335c77eba?auto=format&fit=crop&w=1000&q=80',
    aspect: 'square',
  },
  {
    id: 'p8',
    category: 'Maternity',
    titleEn: 'Motherhood Portrait Session',
    titleMr: 'मॅटर्निटी पोर्ट्रेट शूट',
    type: 'photo',
    src: 'https://images.unsplash.com/photo-1544126592-807ade215a0b?auto=format&fit=crop&w=1000&q=80',
    aspect: 'tall',
  },
  {
    id: 'p9',
    category: 'Newborn & Baby',
    titleEn: 'Naming Ceremony & Baby Moments',
    titleMr: 'बारसे व बाळाचे गोड क्षण',
    type: 'photo',
    src: 'https://images.unsplash.com/photo-1515488042361-ee00e0ddd4e4?auto=format&fit=crop&w=1000&q=80',
    aspect: 'square',
  },
  {
    id: 'p10',
    category: 'Family',
    titleEn: 'Multi-Generational Family Frame',
    titleMr: 'एकत्र कुटुंबाची आठवण',
    type: 'photo',
    src: 'https://images.unsplash.com/photo-1511895426328-dc8714191300?auto=format&fit=crop&w=1000&q=80',
    aspect: 'wide',
  },
  {
    id: 'p11',
    category: 'Cultural Events',
    titleEn: 'Maharashtra Cultural & Festive Coverage',
    titleMr: 'सांस्कृतिक व सण-उत्सव कव्हरेज',
    type: 'photo',
    src: 'https://images.unsplash.com/photo-1524492412937-b28074a5d7da?auto=format&fit=crop&w=1000&q=80',
    aspect: 'wide',
  },
  {
    id: 'p12',
    category: 'Corporate Events',
    titleEn: 'Business & Inauguration Coverage',
    titleMr: 'व्यावसायिक व उद्घाटन सोहळा',
    type: 'photo',
    src: 'https://images.unsplash.com/photo-1511578314322-379afb476865?auto=format&fit=crop&w=1000&q=80',
    aspect: 'square',
  },
  {
    id: 'p13',
    category: 'Cinematic Videos',
    titleEn: 'Wedding Cinematic Film',
    titleMr: 'वेडिंग सिनेमॅटिक फिल्म',
    type: 'video',
    src: 'https://images.unsplash.com/photo-1492691527719-9d1e07e534b4?auto=format&fit=crop&w=1000&q=80',
    aspect: 'wide',
  },
  {
    id: 'p14',
    category: 'Instagram Reels',
    titleEn: 'Wedding & Couple Reel Edit',
    titleMr: 'लग्न व कपल रील एडिट',
    type: 'video',
    src: 'https://images.unsplash.com/photo-1574717024653-61fd2cf4d44d?auto=format&fit=crop&w=1000&q=80',
    aspect: 'tall',
  },
];

export interface ShowreelItem {
  id: string;
  titleEn: string;
  titleMr: string;
  categoryEn: string;
  categoryMr: string;
  thumbnail: string;
  videoUrl?: string;
}

export const SHOWREEL_ITEMS: ShowreelItem[] = [
  {
    id: 's1',
    titleEn: 'Wedding Highlights Film',
    titleMr: 'वेडिंग हायलाइट्स फिल्म',
    categoryEn: 'Wedding Highlights',
    categoryMr: 'वेडिंग हायलाइट्स',
    thumbnail: 'https://images.unsplash.com/photo-1583939003579-730e3918a45a?auto=format&fit=crop&w=1000&q=80',
  },
  {
    id: 's2',
    titleEn: 'Pre-Wedding Cinematic Story',
    titleMr: 'प्री-वेडिंग सिनेमॅटिक स्टोरी',
    categoryEn: 'Pre-Wedding Films',
    categoryMr: 'प्री-वेडिंग फिल्म्स',
    thumbnail: 'https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=1000&q=80',
  },
  {
    id: 's3',
    titleEn: 'Cultural & Event Highlights',
    titleMr: 'सांस्कृतिक व इव्हेंट हायलाइट्स',
    categoryEn: 'Event Highlights',
    categoryMr: 'इव्हेंट हायलाइट्स',
    thumbnail: 'https://images.unsplash.com/photo-1524492412937-b28074a5d7da?auto=format&fit=crop&w=1000&q=80',
  },
  {
    id: 's4',
    titleEn: 'Birthday Celebration Reel',
    titleMr: 'वाढदिवस सेलिब्रेशन रील',
    categoryEn: 'Birthday Reels',
    categoryMr: 'बर्थडे रील्स',
    thumbnail: 'https://images.unsplash.com/photo-1530103862676-de8c9debad1d?auto=format&fit=crop&w=1000&q=80',
  },
  {
    id: 's5',
    titleEn: 'Cinematic Portrait Film',
    titleMr: 'सिनेमॅटिक पोर्ट्रेट फिल्म',
    categoryEn: 'Cinematic Videos',
    categoryMr: 'सिनेमॅटिक व्हिडिओ',
    thumbnail: 'https://images.unsplash.com/photo-1492691527719-9d1e07e534b4?auto=format&fit=crop&w=1000&q=80',
  },
  {
    id: 's6',
    titleEn: 'Business Promotional Edit',
    titleMr: 'व्यावसायिक प्रोमोशनल एडिट',
    categoryEn: 'Promotional Videos',
    categoryMr: 'प्रोमोशनल व्हिडिओ',
    thumbnail: 'https://images.unsplash.com/photo-1574717024653-61fd2cf4d44d?auto=format&fit=crop&w=1000&q=80',
  },
];
