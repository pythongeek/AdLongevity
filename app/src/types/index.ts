// ===== AD LONGEVITY - CORE TYPE DEFINITIONS =====

export type AdTier = 'hot' | 'warm' | 'cold' | 'avoid';
export type RiskLevel = 'low' | 'medium' | 'high';
export type ProductStatus = 'discovered' | 'sourcing' | 'listed' | 'selling' | 'paused';
export type UserRole = 'free' | 'pro' | 'enterprise' | 'admin';
export type TargetMarket = 'US' | 'UK' | 'EU' | 'CA';

export interface AdSignals {
  longevityDays: number;
  duplicationCount: number;
  pageFollowerGrowth: number;
  creativeVariation: number;
  landingPageQuality: number;
  nicheCompetitionDensity: number;
  seasonalTrend: number;
}

export interface ProfitInputs {
  productCategory: string;
  estimatedCost: number;
  targetMarket: TargetMarket;
  shippingWeightKg: number;
  adSpendEstimate: number;
  competitorPriceRange: [number, number];
}

export interface MarginPrediction {
  recommendedPrice: number;
  breakEvenPrice: number;
  netProfit: number;
  marginPercent: number;
  cac: number;
  ltvEstimate: number;
  riskLevel: RiskLevel;
  confidence: number;
  scenarioAnalysis: {
    optimistic: { price: number; margin: number };
    pessimistic: { price: number; margin: number };
  };
}

export interface Product {
  id: string;
  userId?: string;
  name: string;
  category: string;
  description?: string;
  image: string;
  adSnapshot: {
    adCreationTime: string;
    adCreativeBody: string;
    pageName: string;
    pageFollowers: number;
  };
  adScore: number;
  adTier: AdTier;
  longevityDays: number;
  metaAdId?: string;
  pageName: string;
  pageFollowers: number;
  niche: string;
  estimatedCost: number;
  recommendedPrice: number;
  predictedMargin: number;
  riskLevel: RiskLevel;
  supplierUrl?: string;
  affiliateLink?: string;
  aiAnalysis?: {
    productType: string;
    targetAudience: string;
    urgencyLevel: number;
    trustSignals: string[];
    supplier?: unknown;
    competition?: unknown;
    listingDraft?: unknown;
    analyzedAt?: string;
  };
  status: ProductStatus;
  isRunning: boolean;
  source: string;
  createdAt: string;
  updatedAt: string;
}

export interface Listing {
  id: string;
  userId?: string;
  productId: string;
  title: string;
  description: string;
  hashtags: string[];
  priceSuggestion: number;
  generatedImages: string[];
  seoScore: number;
  platform: string;
  status: 'draft' | 'published' | 'archived';
  performanceData?: Record<string, unknown>;
  createdAt: string;
}

export interface SearchRecord {
  id: string;
  userId?: string;
  query: string;
  niche?: string;
  filters: Record<string, unknown>;
  resultsCount?: number;
  cacheHit: boolean;
  executionTimeMs?: number;
  createdAt: string;
}

export interface AdPerformance {
  id: string;
  userId?: string;
  productId: string;
  adSpend: number;
  impressions: number;
  clicks: number;
  conversions: number;
  revenue: number;
  roas: number;
  cpa: number;
  recordedAt: string;
}

export interface UserProfile {
  id: string;
  fullName: string;
  email: string;
  avatarUrl?: string;
  role: UserRole;
  subscriptionStatus: string;
  subscriptionExpiresAt?: string;
  dailySearchLimit: number;
  dailyAiLimit: number;
  createdAt: string;
}

export interface ChatMessage {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  timestamp: string;
  isStreaming?: boolean;
}

export interface DashboardMetrics {
  totalBalance: number;
  totalEarnings: number;
  totalSpent: number;
  productsFound: number;
  productsListed: number;
  avgProfitMargin: number;
  weeklyEarnings: { day: string; amount: number }[];
}
