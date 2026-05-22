// ===== AD PROFITABILITY SCORE ALGORITHM =====
// Core intelligence: calculates winning potential of an ad

import type { AdSignals, AdTier, RiskLevel, ProfitInputs, MarginPrediction, TargetMarket } from '@/types';

export function calculateProfitabilityScore(signals: AdSignals): number {
  const weights = {
    longevity: 0.35,
    duplication: 0.20,
    followerGrowth: 0.10,
    creativeVariation: 0.10,
    landingPage: 0.10,
    competition: -0.10,
    seasonal: 0.05,
  };

  const normalized = {
    longevity: Math.min(signals.longevityDays / 90, 1),
    duplication: Math.min(signals.duplicationCount / 10, 1),
    followerGrowth: Math.min(signals.pageFollowerGrowth / 50, 1),
    creativeVariation: Math.min(signals.creativeVariation / 5, 1),
    landingPage: signals.landingPageQuality / 100,
    competition: signals.nicheCompetitionDensity / 100,
    seasonal: (signals.seasonalTrend + 100) / 200,
  };

  let score = 0;
  score += normalized.longevity * weights.longevity * 100;
  score += normalized.duplication * weights.duplication * 100;
  score += normalized.followerGrowth * weights.followerGrowth * 100;
  score += normalized.creativeVariation * weights.creativeVariation * 100;
  score += normalized.landingPage * weights.landingPage * 100;
  score -= normalized.competition * Math.abs(weights.competition) * 100;
  score += normalized.seasonal * weights.seasonal * 100;

  if (signals.longevityDays < 14) score *= 0.3;
  if (signals.longevityDays > 60) score += 10;

  return Math.round(Math.max(0, Math.min(100, score)));
}

export function getTier(score: number): AdTier {
  if (score >= 75) return 'hot';
  if (score >= 55) return 'warm';
  if (score >= 35) return 'cold';
  return 'avoid';
}

export function getTierColor(tier: AdTier): string {
  switch (tier) {
    case 'hot': return '#2DD4A0';
    case 'warm': return '#C4A77D';
    case 'cold': return '#60A5FA';
    case 'avoid': return '#FF4D4D';
  }
}

export function getTierLabel(tier: AdTier): string {
  switch (tier) {
    case 'hot': return 'Hot Pick';
    case 'warm': return 'Warming Up';
    case 'cold': return 'Cold';
    case 'avoid': return 'Avoid';
  }
}

// ===== DYNAMIC MARGIN PREDICTOR =====

interface FeeStructure {
  platformFee: number;
  paymentFee: number;
  paymentFixed: number;
  avgShipping: number;
}

const feeStructures: Record<TargetMarket, FeeStructure> = {
  US: { platformFee: 0.05, paymentFee: 0.029, paymentFixed: 0.30, avgShipping: 5.99 },
  UK: { platformFee: 0.02, paymentFee: 0.025, paymentFixed: 0.20, avgShipping: 4.50 },
  EU: { platformFee: 0.05, paymentFee: 0.029, paymentFixed: 0.30, avgShipping: 6.50 },
  CA: { platformFee: 0.05, paymentFee: 0.029, paymentFixed: 0.30, avgShipping: 7.99 },
};

export function predictMargins(inputs: ProfitInputs): MarginPrediction {
  const fees = feeStructures[inputs.targetMarket];

  // AI-simulated pricing recommendation
  const competitorAvg = (inputs.competitorPriceRange[0] + inputs.competitorPriceRange[1]) / 2;
  const recommendedPrice = Math.round(competitorAvg * (0.9 + Math.random() * 0.2) * 100) / 100;

  const platformFee = recommendedPrice * fees.platformFee;
  const paymentFee = (recommendedPrice * fees.paymentFee) + fees.paymentFixed;
  const shippingCost = fees.avgShipping + (inputs.shippingWeightKg * 2);
  const fulfillmentCost = 3.50;

  const totalCost = inputs.estimatedCost + platformFee + paymentFee + shippingCost + fulfillmentCost + inputs.adSpendEstimate;
  const netProfit = recommendedPrice - totalCost;
  const marginPercent = (netProfit / recommendedPrice) * 100;

  return {
    recommendedPrice,
    breakEvenPrice: Math.round(totalCost * 100) / 100,
    netProfit: Math.round(netProfit * 100) / 100,
    marginPercent: Math.round(marginPercent * 100) / 100,
    cac: inputs.adSpendEstimate,
    ltvEstimate: Math.round(recommendedPrice * 1.8 * 100) / 100,
    riskLevel: marginPercent > 40 ? 'low' : marginPercent > 20 ? 'medium' : 'high',
    confidence: Math.round((0.7 + Math.random() * 0.25) * 100) / 100,
    scenarioAnalysis: {
      optimistic: {
        price: Math.round(recommendedPrice * 1.1 * 100) / 100,
        margin: Math.round(((recommendedPrice * 1.1 - totalCost) / (recommendedPrice * 1.1)) * 100 * 100) / 100,
      },
      pessimistic: {
        price: Math.round(recommendedPrice * 0.9 * 100) / 100,
        margin: Math.round(((recommendedPrice * 0.9 - totalCost) / (recommendedPrice * 0.9)) * 100 * 100) / 100,
      },
    },
  };
}

export function getRiskColor(risk: RiskLevel): string {
  switch (risk) {
    case 'low': return '#2DD4A0';
    case 'medium': return '#C4A77D';
    case 'high': return '#FF4D4D';
  }
}

// ===== UTILITY FUNCTIONS =====

export function formatCurrency(amount: number): string {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    minimumFractionDigits: 2,
  }).format(amount);
}

export function formatNumber(num: number): string {
  if (num >= 1000000) return (num / 1000000).toFixed(1) + 'M';
  if (num >= 1000) return (num / 1000).toFixed(1) + 'K';
  return num.toString();
}

export function daysSince(dateStr: string): number {
  const date = new Date(dateStr);
  const now = new Date();
  return Math.floor((now.getTime() - date.getTime()) / (1000 * 60 * 60 * 24));
}

export function generateId(): string {
  return Math.random().toString(36).substring(2, 15) + Math.random().toString(36).substring(2, 15);
}

export function getScoreBarSegments(score: number): { filled: number; total: number } {
  const total = 10;
  const filled = Math.round((score / 100) * total);
  return { filled, total };
}
