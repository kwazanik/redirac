export type ChannelCategory =
  | 'all'
  | 'sports'
  | 'cinema'
  | 'news'
  | 'documentaries';

export type BillingCycle = '1m' | '6m' | '12m';

export interface ShowcaseItem {
  id: string;
  title: string;
  category: Exclude<ChannelCategory, 'all'>;
  categoryLabel: string;
  meta: string;
  description: string;
  count: string;
  image?: string;
  imageAlt?: string;
  featured?: boolean;
}

export interface PlanItem {
  id: string;
  name: string;
  summary: string;
  screens: string;
  quality: string;
  popular?: boolean;
  prices: Record<BillingCycle, { monthly: string; total: string; saving?: string }>;
  features: string[];
}

export interface DeviceItem {
  id: string;
  platform: string;
  details: string;
  setupTime: string;
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export const HERO_IMAGE = '/src/assets/images/hero_iptv_cinema_1797609581695.jpg';
export const DEVICES_IMAGE = '/src/assets/images/iptv_devices_desk_1797609583279.jpg';

export const HERO_SPECS = [
  { value: '14,000+', label: 'Live TV channels' },
  { value: '45,000+', label: 'Movies & series' },
  { value: '4K HDR', label: 'Up to 60 fps streams' },
  { value: '99.9%', label: 'Measured 12-month uptime' },
];

export const CHANNEL_CATEGORIES: { id: ChannelCategory; label: string }[] = [
  { id: 'all', label: 'All' },
  { id: 'sports', label: 'Live Sports' },
  { id: 'cinema', label: 'Cinema' },
  { id: 'news', label: 'Global News' },
  { id: 'documentaries', label: 'Documentaries' },
];

export const SHOWCASE_ITEMS: ShowcaseItem[] = [
  {
    id: 'sports',
    title: 'Live Football, Motorsport & Fight Nights',
    category: 'sports',
    categoryLabel: 'Live Sports',
    meta: '4K 60 fps · Multi-angle audio · Zero ad injection',
    description:
      'Premier European leagues, Champions nights, Formula 1 sessions, NBA, and pay-per-view cards delivered on low-latency regional edge servers.',
    count: '1,420 channels',
    image: '/src/assets/images/iptv_sports_match_1797609582189.jpg',
    imageAlt: 'Packed football stadium illuminated under night floodlights',
    featured: true,
  },
  {
    id: 'cinema',
    title: 'Premiere Cinema & Box Sets',
    category: 'cinema',
    categoryLabel: 'Cinema',
    meta: 'Dolby Digital 5.1 · Subtitles in 24 languages',
    description:
      'Theatrical releases, European arthouse collections, and complete television seasons organized cleanly without clutter.',
    count: '45,000+ titles',
    image: '/src/assets/images/iptv_cinema_film_1797609586005.jpg',
    imageAlt: 'Rain-slicked European street illuminated by warm amber lamps at dusk',
  },
  {
    id: 'news',
    title: '24/7 International News Desks',
    category: 'news',
    categoryLabel: 'Global News',
    meta: '1080p HD · Direct broadcast feeds · EPG guide',
    description:
      'Direct feeds from North America, Europe, Asia, and the Middle East with an accurate 7-day electronic program guide.',
    count: '680 channels',
  },
  {
    id: 'docs',
    title: 'Nature, Science & History Networks',
    category: 'documentaries',
    categoryLabel: 'Documentaries',
    meta: '4K HDR · Catch-up replay up to 7 days',
    description:
      'Full-length feature documentaries and serialized science programming with instant rewind and catch-up playback.',
    count: '340 channels',
  },
];

export const BILLING_OPTIONS: { id: BillingCycle; label: string }[] = [
  { id: '1m', label: '1 Month' },
  { id: '6m', label: '6 Months' },
  { id: '12m', label: '12 Months' },
];

export const PLANS: PlanItem[] = [
  {
    id: 'standard',
    name: 'Standard',
    summary: 'Built for a single living room screen or laptop.',
    screens: '1 active stream',
    quality: 'Full HD & 4K',
    prices: {
      '1m': { monthly: '$12', total: '$12 billed monthly' },
      '6m': { monthly: '$9', total: '$54 every 6 months', saving: 'Save 25%' },
      '12m': { monthly: '$7', total: '$84 billed yearly', saving: 'Save 42%' },
    },
    features: [
      '14,000+ live channels across 60 countries',
      '45,000+ on-demand movies and full series',
      '7-day electronic program guide (EPG)',
      'M3U playlist and Xtream Codes login',
    ],
  },
  {
    id: 'household',
    name: 'Household',
    summary: 'Our most balanced option for families watching different shows.',
    screens: '2 active streams',
    quality: '4K HDR at 60 fps',
    popular: true,
    prices: {
      '1m': { monthly: '$18', total: '$18 billed monthly' },
      '6m': { monthly: '$14', total: '$84 every 6 months', saving: 'Save 22%' },
      '12m': { monthly: '$11', total: '$132 billed yearly', saving: 'Save 39%' },
    },
    features: [
      'Everything in Standard, plus 2 simultaneous screens',
      'Priority sports routing for peak weekend matches',
      '7-day catch-up replay on major networks',
      'Multi-language audio and subtitle tracks',
    ],
  },
  {
    id: 'ultimate',
    name: 'Multi-Room',
    summary: 'Full home coverage with four independent screens.',
    screens: '4 active streams',
    quality: '4K HDR at 60 fps',
    prices: {
      '1m': { monthly: '$28', total: '$28 billed monthly' },
      '6m': { monthly: '$22', total: '$132 every 6 months', saving: 'Save 21%' },
      '12m': { monthly: '$17', total: '$204 billed yearly', saving: 'Save 39%' },
    },
    features: [
      'Everything in Household, plus 4 simultaneous screens',
      'Dedicated backup stream endpoints during live events',
      'Custom channel list trimming on request',
      'Same-day email and WhatsApp setup help',
    ],
  },
];

export const DEVICES: DeviceItem[] = [
  {
    id: 'apple',
    platform: 'Apple TV, iPhone & iPad',
    details: 'Works with UHF, Smarters, and any M3U-ready iOS player.',
    setupTime: '2 min setup',
  },
  {
    id: 'android',
    platform: 'Android TV, Google TV & Firestick',
    details: 'Direct Xtream Codes login with TiviMate or IPTV Smarters.',
    setupTime: '2 min setup',
  },
  {
    id: 'smart-tv',
    platform: 'Samsung & LG Smart TV',
    details: 'Native playback through IBO Player, Duplex, or Smart IPTV.',
    setupTime: '3 min setup',
  },
  {
    id: 'desktop',
    platform: 'Windows, Mac & Web Player',
    details: 'Stream straight from a browser, VLC, or desktop media client.',
    setupTime: 'Instant',
  },
];

export const FAQS: FaqItem[] = [
  {
    id: 'trial',
    question: 'What is included in the 24-hour free trial?',
    answer:
      'You receive full access to the same live sports, international channels, and 4K on-demand library as paid plans. No payment card is required to start.',
  },
  {
    id: 'speed',
    question: 'What internet speed do I need for 4K playback?',
    answer:
      '15 Mbps is enough for steady 1080p HD streams. For 4K HDR at 60 fps, we recommend a wired Ethernet connection or Wi-Fi at 35 Mbps or faster.',
  },
  {
    id: 'setup',
    question: 'How quickly will I receive my login details?',
    answer:
      'Credentials (Xtream Codes and M3U link) are sent to your email within minutes of requesting a trial, along with a short guide for your chosen device.',
  },
  {
    id: 'cancel',
    question: 'Are there long-term contracts or auto-renewals?',
    answer:
      'No. Plans are prepaid for the duration you choose and stop automatically when the period ends unless you decide to renew.',
  },
];
