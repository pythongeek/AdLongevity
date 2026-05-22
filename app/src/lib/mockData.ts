// ===== AD LONGEVITY - MOCK DATA LAYER =====
// Realistic dropshipping product data for demo

import type { Product, Listing, SearchRecord, ChatMessage, DashboardMetrics, UserProfile } from '@/types';
import { calculateProfitabilityScore, getTier } from './algorithms';

export const currentUser: UserProfile = {
  id: 'user-001',
  fullName: 'Alex Chen',
  email: 'alex@dropshipstudio.com',
  avatarUrl: undefined,
  role: 'pro',
  subscriptionStatus: 'active',
  subscriptionExpiresAt: '2026-12-31T00:00:00Z',
  dailySearchLimit: 999999,
  dailyAiLimit: 100,
  createdAt: '2025-01-15T00:00:00Z',
};

const rawProducts = [
  {
    name: 'LED Desk Lamp with Wireless Charger',
    category: 'Home & Office',
    image: '/prod-lamp.jpg',
    niche: 'workspace-gadgets',
    estimatedCost: 12.50,
    pageName: 'LumiDesk Store',
    pageFollowers: 45200,
    adCreationTime: '2025-01-10T08:00:00Z',
    adCreativeBody: 'Transform your workspace with our 3-in-1 LED desk lamp featuring wireless charging, adjustable brightness, and eye-care technology. Perfect for long work sessions!',
    longevityDays: 132,
    duplicationCount: 8,
    isRunning: true,
    source: 'Facebook',
  },
  {
    name: 'Portable Bluetooth Speaker Pro',
    category: 'Electronics',
    image: '/prod-speaker.jpg',
    niche: 'audio-accessories',
    estimatedCost: 18.00,
    pageName: 'SoundWave Audio',
    pageFollowers: 89300,
    adCreationTime: '2025-02-15T10:30:00Z',
    adCreativeBody: '360-degree surround sound in a pocket-sized design. 24-hour battery life, waterproof IPX7, and deep bass that moves you. Your adventure needs this soundtrack.',
    longevityDays: 96,
    duplicationCount: 12,
    isRunning: true,
    source: 'Website Store',
  },
  {
    name: 'Smart Home Security Camera',
    category: 'Electronics',
    image: '/prod-camera.jpg',
    niche: 'home-security',
    estimatedCost: 22.00,
    pageName: 'SecureHome Tech',
    pageFollowers: 128000,
    adCreationTime: '2025-03-01T14:00:00Z',
    adCreativeBody: 'Keep your family safe with AI-powered motion detection, night vision, and two-way audio. Easy setup in 2 minutes. Cloud storage included free for 30 days.',
    longevityDays: 82,
    duplicationCount: 6,
    isRunning: true,
    source: 'Facebook',
  },
  {
    name: 'Noise-Canceling Wireless Headphones',
    category: 'Electronics',
    image: '/prod-headphones.jpg',
    niche: 'audio-accessories',
    estimatedCost: 28.00,
    pageName: 'AudioLux Brand',
    pageFollowers: 67000,
    adCreationTime: '2025-03-20T09:00:00Z',
    adCreativeBody: 'Studio-quality sound with active noise cancellation. 40-hour battery, premium memory foam ear cups, and foldable design. Escape into your music.',
    longevityDays: 63,
    duplicationCount: 4,
    isRunning: true,
    source: 'Website Store',
  },
  {
    name: 'Fitness Tracker Smart Watch',
    category: 'Health & Fitness',
    image: '/prod-watch.jpg',
    niche: 'wearables',
    estimatedCost: 15.50,
    pageName: 'FitPulse Gear',
    pageFollowers: 234000,
    adCreationTime: '2025-04-05T11:00:00Z',
    adCreativeBody: 'Track your heart rate, sleep, steps, and 25+ sports modes. Waterproof design with 14-day battery life. Your personal health coach on your wrist.',
    longevityDays: 47,
    duplicationCount: 9,
    isRunning: true,
    source: 'Facebook Shop',
  },
  {
    name: 'Electric Hand Blender Set',
    category: 'Kitchen',
    image: '/prod-blender.jpg',
    niche: 'kitchen-gadgets',
    estimatedCost: 16.00,
    pageName: 'ChefMate Appliances',
    pageFollowers: 34500,
    adCreationTime: '2025-04-18T13:30:00Z',
    adCreativeBody: '5-speed powerful immersion blender with whisk and chopper attachments. Make smoothies, soups, and sauces in seconds. Dishwasher safe parts.',
    longevityDays: 34,
    duplicationCount: 3,
    isRunning: true,
    source: 'Website Store',
  },
  {
    name: 'Collapsible Silicone Water Bottle',
    category: 'Outdoor',
    image: '/prod-bottle.jpg',
    niche: 'travel-accessories',
    estimatedCost: 8.50,
    pageName: 'EcoTravel Goods',
    pageFollowers: 18900,
    adCreationTime: '2025-05-01T07:00:00Z',
    adCreativeBody: 'Leak-proof, BPA-free, rolls up when empty. Perfect for travel, hiking, and gym. Saves space and the planet. 500ml capacity.',
    longevityDays: 21,
    duplicationCount: 5,
    isRunning: true,
    source: 'Facebook',
  },
  {
    name: '3-Axis Smartphone Gimbal Stabilizer',
    category: 'Electronics',
    image: '/prod-gimbal.jpg',
    niche: 'content-creation',
    estimatedCost: 35.00,
    pageName: 'CreatorGear Pro',
    pageFollowers: 156000,
    adCreationTime: '2025-04-25T16:00:00Z',
    adCreativeBody: 'Hollywood-smooth videos from your phone. Active tracking, gesture control, and 12-hour battery. The content creator\'s secret weapon.',
    longevityDays: 27,
    duplicationCount: 7,
    isRunning: false,
    source: 'Website Store',
  },
];

export const mockProducts: Product[] = rawProducts.map((raw, idx) => {
  const signals = {
    longevityDays: raw.longevityDays,
    duplicationCount: raw.duplicationCount,
    pageFollowerGrowth: Math.round(raw.pageFollowers / 1000),
    creativeVariation: Math.floor(Math.random() * 4) + 1,
    landingPageQuality: Math.floor(Math.random() * 30) + 60,
    nicheCompetitionDensity: Math.floor(Math.random() * 40) + 30,
    seasonalTrend: Math.floor(Math.random() * 60) - 20,
  };

  const adScore = calculateProfitabilityScore(signals);
  const adTier = getTier(adScore);
  const recommendedPrice = Math.round(raw.estimatedCost * (2.5 + Math.random() * 1.5) * 100) / 100;
  const predictedMargin = Math.round(((recommendedPrice - raw.estimatedCost) / recommendedPrice) * 100 * 100) / 100;

  return {
    id: `prod-${String(idx + 1).padStart(3, '0')}`,
    userId: 'user-001',
    name: raw.name,
    category: raw.category,
    description: raw.adCreativeBody,
    image: raw.image,
    adSnapshot: {
      adCreationTime: raw.adCreationTime,
      adCreativeBody: raw.adCreativeBody,
      pageName: raw.pageName,
      pageFollowers: raw.pageFollowers,
    },
    adScore,
    adTier,
    longevityDays: raw.longevityDays,
    metaAdId: `meta-${Math.random().toString(36).substring(2, 10)}`,
    pageName: raw.pageName,
    pageFollowers: raw.pageFollowers,
    niche: raw.niche,
    estimatedCost: raw.estimatedCost,
    recommendedPrice,
    predictedMargin,
    riskLevel: predictedMargin > 50 ? 'low' : predictedMargin > 30 ? 'medium' : 'high',
    supplierUrl: `https://aliexpress.com/item/${Math.random().toString(36).substring(2, 10)}`,
    status: idx < 3 ? 'selling' : idx < 5 ? 'listed' : 'discovered',
    isRunning: raw.isRunning,
    source: raw.source,
    createdAt: raw.adCreationTime,
    updatedAt: raw.adCreationTime,
    aiAnalysis: {
      productType: raw.category,
      targetAudience: 'General consumers, 25-45',
      urgencyLevel: Math.floor(Math.random() * 5) + 5,
      trustSignals: ['Free shipping', 'Money-back guarantee', 'Verified seller'],
    },
  };
});

export const mockListings: Listing[] = [
  {
    id: 'list-001',
    userId: 'user-001',
    productId: 'prod-001',
    title: 'LED Desk Lamp with Wireless Charger - 3-in-1 Workspace Essential',
    description: 'Transform your desk with this premium LED lamp featuring built-in wireless charging pad. Adjustable brightness levels, eye-care technology, and sleek modern design. Perfect for home offices, dorms, and study spaces.',
    hashtags: ['#DeskLamp', '#WirelessCharger', '#HomeOffice', '#WorkspaceGoals', '#LEDLighting', '#TechGadgets'],
    priceSuggestion: 39.99,
    generatedImages: ['/prod-lamp.jpg'],
    seoScore: 87,
    platform: 'Facebook Marketplace',
    status: 'published',
    performanceData: { views: 1240, clicks: 89, saves: 34 },
    createdAt: '2025-05-10T10:00:00Z',
  },
  {
    id: 'list-002',
    userId: 'user-001',
    productId: 'prod-002',
    title: 'Portable Bluetooth Speaker Pro - 360 Surround Sound',
    description: 'Experience immersive 360-degree audio anywhere. IPX7 waterproof, 24-hour playtime, and deep bass that fills any space. The perfect companion for adventures, pool parties, and outdoor workouts.',
    hashtags: ['#BluetoothSpeaker', '#WirelessAudio', '#OutdoorTech', '#Waterproof', '#BassBoost'],
    priceSuggestion: 49.99,
    generatedImages: ['/prod-speaker.jpg'],
    seoScore: 92,
    platform: 'Facebook Marketplace',
    status: 'draft',
    createdAt: '2025-05-18T14:00:00Z',
  },
];

export const mockSearches: SearchRecord[] = [
  { id: 'search-001', userId: 'user-001', query: 'wireless earbuds', niche: 'audio-accessories', filters: { minAge: 30 }, resultsCount: 24, cacheHit: false, executionTimeMs: 1240, createdAt: '2025-05-20T09:00:00Z' },
  { id: 'search-002', userId: 'user-001', query: 'kitchen gadgets', niche: 'kitchen', filters: { minAge: 14 }, resultsCount: 18, cacheHit: true, executionTimeMs: 180, createdAt: '2025-05-19T16:30:00Z' },
  { id: 'search-003', userId: 'user-001', query: 'fitness tracker', niche: 'wearables', filters: {}, resultsCount: 31, cacheHit: false, executionTimeMs: 2100, createdAt: '2025-05-18T11:00:00Z' },
];

export const initialChatMessages: ChatMessage[] = [
  {
    id: 'msg-001',
    role: 'assistant',
    content: 'Hello! I\'m your AdLongevity AI assistant. I can help you analyze winning products, calculate profit margins, generate listings, and find the best suppliers. What would you like to explore today?',
    timestamp: '2025-05-20T08:00:00Z',
  },
];

export const dashboardMetrics: DashboardMetrics = {
  totalBalance: 84532.53,
  totalEarnings: 12450.75,
  totalSpent: 3890.22,
  productsFound: 39,
  productsListed: 14,
  avgProfitMargin: 47.3,
  weeklyEarnings: [
    { day: 'Mon', amount: 420 },
    { day: 'Tue', amount: 580 },
    { day: 'Wed', amount: 310 },
    { day: 'Thu', amount: 720 },
    { day: 'Fri', amount: 490 },
    { day: 'Sat', amount: 850 },
    { day: 'Sun', amount: 610 },
  ],
};

export const tierFeatures = [
  { feature: 'Searches/day', free: '5', pro: 'Unlimited', enterprise: 'Unlimited' },
  { feature: 'AI Messages', free: '10', pro: 'Unlimited', enterprise: 'Unlimited + Priority' },
  { feature: 'Image Generation', free: '3/mo', pro: '50/mo', enterprise: 'Unlimited' },
  { feature: 'Listings', free: '2/mo', pro: '100/mo', enterprise: 'Unlimited' },
  { feature: 'Trend Reports', free: 'Weekly', pro: 'Daily', enterprise: 'Real-time' },
  { feature: 'Team Members', free: '1', pro: '1', enterprise: '5' },
  { feature: 'API Access', free: 'No', pro: 'No', enterprise: 'Yes' },
];

export function getProductById(id: string): Product | undefined {
  return mockProducts.find(p => p.id === id);
}

export function getProductsByStatus(status: string): Product[] {
  return mockProducts.filter(p => p.status === status);
}

export function getFilteredProducts(
  filter: 'all' | 'running' | 'hot' | 'warm' | 'long-running' | 'website' | 'facebook'
): Product[] {
  switch (filter) {
    case 'running': return mockProducts.filter(p => p.isRunning);
    case 'hot': return mockProducts.filter(p => p.adTier === 'hot');
    case 'warm': return mockProducts.filter(p => p.adTier === 'warm');
    case 'long-running': return mockProducts.filter(p => p.longevityDays > 60);
    case 'website': return mockProducts.filter(p => p.source === 'Website Store');
    case 'facebook': return mockProducts.filter(p => p.source === 'Facebook' || p.source === 'Facebook Shop');
    default: return mockProducts;
  }
}
