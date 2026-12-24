export interface PackageItem {
  id: string;
  nameEn: string;
  nameMr: string;
  descEn: string;
  descMr: string;
  inclusionsEn: string[];
  inclusionsMr: string[];
  featured?: boolean;
  // Optional: owner can fill price later
  priceLabel?: string;
}

export const PACKAGES: PackageItem[] = [
  {
    id: 'complete-wedding',
    featured: true,
    nameEn: 'Complete Wedding Package',
    nameMr: 'संपूर्ण लग्न पॅकेज',
    descEn: 'End-to-end photography and cinematography coverage for your wedding celebrations.',
    descMr: 'तुमच्या लग्नसोहळ्यासाठी सुरुवातीपासून शेवटपर्यंत संपूर्ण फोटोग्राफी व सिनेमॅटोग्राफी.',
    inclusionsEn: [
      'Traditional & Candid Photography',
      'Full Wedding Videography & Highlights',
      'Wedding Teaser & Reels',
      'Wedding Album Design Option',
    ],
    inclusionsMr: [
      'पारंपरिक व कँडिड फोटोग्राफी',
      'पूर्ण लग्न व्हिडिओग्राफी व हायलाइट्स',
      'वेडिंग टीझर व रील्स',
      'वेडिंग अल्बम डिझाइन पर्याय',
    ],
  },
  {
    id: 'pre-wedding',
    nameEn: 'Pre-Wedding Package',
    nameMr: 'प्री-वेडिंग पॅकेज',
    descEn: 'Creative outdoor couple shoot with cinematic video and save-the-date reels.',
    descMr: 'आउटडोअर कपल फोटोशूट, सिनेमॅटिक व्हिडिओ आणि सेव्ह-द-डेट रील्स.',
    inclusionsEn: [
      'Couple Outdoor Photoshoot',
      'Cinematic Pre-Wedding Video',
      'Save-the-Date & Couple Reels',
      'Edited High-Resolution Photos',
    ],
    inclusionsMr: [
      'कपल आउटडोअर फोटोशूट',
      'सिनेमॅटिक प्री-वेडिंग व्हिडिओ',
      'सेव्ह-द-डेट व कपल रील्स',
      'एडिट केलेले हाय-रिझोल्यूशन फोटो',
    ],
  },
  {
    id: 'engagement',
    nameEn: 'Engagement Package',
    nameMr: 'साखरपुडा पॅकेज',
    descEn: 'Dedicated coverage for your Sakharpuda and Ring Ceremony moments.',
    descMr: 'साखरपुडा व रिंग सेरेमनीच्या प्रत्येक खास क्षणाचे उत्कृष्ट कव्हरेज.',
    inclusionsEn: [
      'Sakharpuda / Ring Ceremony Photos',
      'Candid Couple & Family Shots',
      'Engagement Highlight Reel',
      'Edited Digital Gallery',
    ],
    inclusionsMr: [
      'साखरपुडा / रिंग सेरेमनी फोटो',
      'कँडिड कपल व कौटुंबिक फोटो',
      'एंगेजमेंट हायलाइट रील',
      'एडिटेड डिजिटल फोटो गॅलरी',
    ],
  },
  {
    id: 'haldi-mehendi',
    nameEn: 'Haldi & Mehendi Package',
    nameMr: 'हळद व मेहंदी पॅकेज',
    descEn: 'Vibrant candid coverage designed for pre-wedding rituals and dance moments.',
    descMr: 'हळद, मेहंदी आणि संगीताच्या रंगीत क्षणांचे जिवंत कव्हरेज.',
    inclusionsEn: [
      'Ritual & Candid Photography',
      'Event Highlight Video',
      'Trending Ceremony Reels',
      'Color-Graded Digital Photos',
    ],
    inclusionsMr: [
      'विधी व कँडिड फोटोग्राफी',
      'इव्हेंट हायलाइट व्हिडिओ',
      'ट्रेंडिंग सोहळा रील्स',
      'कलर-ग्रेडेड डिजिटल फोटो',
    ],
  },
  {
    id: 'birthday',
    nameEn: 'Birthday Package',
    nameMr: 'वाढदिवस पॅकेज',
    descEn: 'Fun and memorable coverage for kids birthdays, first birthdays and milestones.',
    descMr: 'लहान मुलांचा वाढदिवस, पहिला वाढदिवस आणि कुटुंबातील सेलिब्रेशनसाठी खास पॅकेज.',
    inclusionsEn: [
      'Party & Cake-Cutting Photography',
      'Highlight Video or Birthday Reel',
      'Group & Family Portraits',
      'Edited Photo Delivery',
    ],
    inclusionsMr: [
      'पार्टी व केक-कटिंग फोटोग्राफी',
      'हायलाइट व्हिडिओ किंवा बर्थडे रील',
      'ग्रुप व फॅमिली पोर्ट्रेट्स',
      'एडिट केलेले फोटो',
    ],
  },
  {
    id: 'baby-shower',
    nameEn: 'Baby Shower Package',
    nameMr: 'डोहाळे जेवण पॅकेज',
    descEn: 'Graceful traditional and candid photography for Dohale Jevan ceremonies.',
    descMr: 'डोहाळे जेवण समारंभासाठी पारंपरिक व कँडिड फोटोग्राफी.',
    inclusionsEn: [
      'Traditional Ritual Coverage',
      'Mother-to-Be Portrait Shots',
      'Family Group Photos',
      'Short Celebration Reel Option',
    ],
    inclusionsMr: [
      'पारंपरिक विधी कव्हरेज',
      'खास पोर्ट्रेट फोटोशूट',
      'कौटुंबिक ग्रुप फोटो',
      'सेलिब्रेशन रील पर्याय',
    ],
  },
  {
    id: 'maternity-baby',
    nameEn: 'Maternity & Baby Package',
    nameMr: 'मॅटर्निटी व बेबी पॅकेज',
    descEn: 'Warm portrait sessions capturing motherhood and precious baby milestones.',
    descMr: 'मातृत्वाचे सुंदर क्षण आणि बाळाच्या गोड आठवणी जपणारे फोटोशूट.',
    inclusionsEn: [
      'Indoor / Outdoor Shoot Options',
      'Creative Portrait Retouching',
      'Edited Digital Collection',
      'Frame / Album Design Option',
    ],
    inclusionsMr: [
      'इनडोअर / आउटडोअर शूट पर्याय',
      'क्रिएटिव्ह पोर्ट्रेट रिटचिंग',
      'एडिटेड डिजिटल फोटो संग्रह',
      'फ्रेम / अल्बम डिझाइन पर्याय',
    ],
  },
  {
    id: 'family-event',
    nameEn: 'Family Event Package',
    nameMr: 'कौटुंबिक कार्यक्रम पॅकेज',
    descEn: 'Reliable coverage for naming ceremonies, housewarmings and gatherings.',
    descMr: 'बारसे, वास्तुशांती आणि इतर कौटुंबिक समारंभांसाठी उपयुक्त पॅकेज.',
    inclusionsEn: [
      'Event Photography & Group Shots',
      'Optional Videography Coverage',
      'Color-Corrected Edited Photos',
      'Highlight Reel Option',
    ],
    inclusionsMr: [
      'कार्यक्रम फोटोग्राफी व ग्रुप फोटो',
      'ऐच्छिक व्हिडिओग्राफी कव्हरेज',
      'कलर-करेक्टेड एडिटेड फोटो',
      'हायलाइट रील पर्याय',
    ],
  },
  {
    id: 'custom',
    nameEn: 'Custom Photography & Videography Package',
    nameMr: 'कस्टम फोटोग्राफी व व्हिडिओग्राफी पॅकेज',
    descEn: 'Mix and match photography, reels, albums or event coverage to fit your needs.',
    descMr: 'तुमच्या गरजेनुसार फोटोग्राफी, रील्स, अल्बम किंवा इव्हेंट कव्हरेज एकत्र निवडा.',
    inclusionsEn: [
      'Tailored Shoot Duration & Team',
      'Choice of Photo / Video / Reels',
      'Custom Editing & Album Options',
      'Flexible Scheduling',
    ],
    inclusionsMr: [
      'गरजेनुसार शूट कालावधी व टीम',
      'फोटो / व्हिडिओ / रील्सची निवड',
      'कस्टम एडिटिंग व अल्बम पर्याय',
      'सोयीस्कर वेळापत्रक',
    ],
  },
];
