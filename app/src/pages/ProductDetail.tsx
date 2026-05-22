import { useParams, useNavigate } from 'react-router-dom';
import { useState } from 'react';
import { motion } from 'framer-motion';
import {
  ArrowLeft, ExternalLink, Copy, Heart, TrendingUp,
  Activity, Users, Calendar, DollarSign, Package,
  Sparkles, AlertTriangle, CheckCircle, BarChart3,
  ShoppingBag, Target, Shield
} from 'lucide-react';
import { getProductById } from '@/lib/mockData';
import { formatCurrency, getTierColor, getTierLabel, getRiskColor, predictMargins } from '@/lib/algorithms';
import type { TargetMarket } from '@/types';
import {
  PieChart, Pie, Cell, ResponsiveContainer, Tooltip, Legend,
} from 'recharts';

export default function ProductDetail() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const product = getProductById(id || '');
  const [saved, setSaved] = useState(false);
  const [activeTab, setActiveTab] = useState<'overview' | 'profit' | 'ai'>('overview');
  const [targetMarket, setTargetMarket] = useState<TargetMarket>('US');
  const [shippingWeight, setShippingWeight] = useState(0.5);
  const [adSpend, setAdSpend] = useState(500);

  if (!product) {
    return (
      <div className="text-center py-20">
        <Package className="w-12 h-12 text-[#27272A] mx-auto mb-4" />
        <h2 className="text-xl font-bold mb-2">Product Not Found</h2>
        <button
          onClick={() => navigate('/dashboard/products')}
          className="text-[#2DD4A0] hover:underline"
        >
          Back to Products
        </button>
      </div>
    );
  }

  const tierColor = getTierColor(product.adTier);
  const marginPrediction = predictMargins({
    productCategory: product.category,
    estimatedCost: product.estimatedCost,
    targetMarket,
    shippingWeightKg: shippingWeight,
    adSpendEstimate: adSpend,
    competitorPriceRange: [product.recommendedPrice * 0.8, product.recommendedPrice * 1.2],
  });

  const feeData = [
    { name: 'Product Cost', value: product.estimatedCost, color: '#3B82F6' },
    { name: 'Platform Fee', value: marginPrediction.recommendedPrice * 0.05, color: '#C4A77D' },
    { name: 'Payment Fee', value: (marginPrediction.recommendedPrice * 0.029) + 0.30, color: '#F59E0B' },
    { name: 'Shipping', value: 5.99 + (shippingWeight * 2), color: '#8B5CF6' },
    { name: 'Ad Spend', value: adSpend, color: '#EF4444' },
  ];

  return (
    <div className="space-y-6">
      {/* Back Button */}
      <button
        onClick={() => navigate('/dashboard/products')}
        className="flex items-center gap-2 text-sm text-[#A0A0A5] hover:text-white transition-colors"
      >
        <ArrowLeft className="w-4 h-4" />
        Back to Products
      </button>

      {/* Product Header */}
      <div className="flex flex-col lg:flex-row gap-6">
        {/* Image */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          className="lg:w-1/3"
        >
          <div className="bg-[#141415] border border-[#27272A] rounded-xl overflow-hidden">
            <img src={product.image} alt={product.name} className="w-full aspect-square object-cover" />
            <div className="p-4 flex gap-2">
              <button
                onClick={() => setSaved(!saved)}
                className={`flex-1 py-2.5 rounded-lg text-sm font-medium transition-all flex items-center justify-center gap-2 ${
                  saved
                    ? 'bg-[#FF4D4D]/10 border border-[#FF4D4D]/20 text-[#FF4D4D]'
                    : 'bg-[#27272A] text-white hover:bg-[#202024]'
                }`}
              >
                <Heart className={`w-4 h-4 ${saved && 'fill-current'}`} />
                {saved ? 'Saved' : 'Save Product'}
              </button>
              <button className="flex-1 py-2.5 bg-[#2DD4A0] text-[#0A0A0B] rounded-lg text-sm font-medium hover:bg-[#25c090] transition-all flex items-center justify-center gap-2">
                <Copy className="w-4 h-4" />
                Copy Ad
              </button>
            </div>
          </div>
        </motion.div>

        {/* Info */}
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          className="lg:w-2/3 space-y-4"
        >
          {/* Title & Badges */}
          <div className="flex items-start justify-between">
            <div>
              <div className="flex items-center gap-2 mb-2">
                <span
                  className="px-3 py-1 rounded-full text-xs font-semibold"
                  style={{ backgroundColor: `${tierColor}20`, color: tierColor }}
                >
                  {getTierLabel(product.adTier)}
                </span>
                <span className="px-3 py-1 bg-[#27272A] rounded-full text-xs text-[#A0A0A5]">
                  {product.source}
                </span>
              </div>
              <h1 className="text-2xl font-bold">{product.name}</h1>
              <p className="text-sm text-[#A0A0A5] mt-1">{product.category} &middot; {product.niche}</p>
            </div>
            <div className="text-right">
              <p className="text-3xl font-bold text-[#2DD4A0]">{product.adScore}</p>
              <p className="text-xs text-[#A0A0A5]">Profitability Score</p>
            </div>
          </div>

          {/* Quick Stats */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
            {[
              { icon: Calendar, label: 'Ad Age', value: `${product.longevityDays} days` },
              { icon: Users, label: 'Followers', value: `${(product.pageFollowers / 1000).toFixed(0)}K` },
              { icon: DollarSign, label: 'Est. Cost', value: formatCurrency(product.estimatedCost) },
              { icon: TrendingUp, label: 'Margin', value: `${product.predictedMargin}%` },
            ].map((stat, i) => (
              <div key={i} className="bg-[#141415] border border-[#27272A] rounded-lg p-3">
                <div className="flex items-center gap-2 mb-1">
                  <stat.icon className="w-3.5 h-3.5 text-[#A0A0A5]" />
                  <span className="text-xs text-[#A0A0A5]">{stat.label}</span>
                </div>
                <p className="text-sm font-semibold">{stat.value}</p>
              </div>
            ))}
          </div>

          {/* Ad Copy */}
          <div className="bg-[#141415] border border-[#27272A] rounded-xl p-4">
            <h3 className="text-sm font-semibold mb-2">Ad Copy</h3>
            <p className="text-sm text-[#A0A0A5] leading-relaxed">{product.adSnapshot.adCreativeBody}</p>
          </div>

          {/* Supplier Links */}
          <div className="bg-[#141415] border border-[#27272A] rounded-xl p-4">
            <h3 className="text-sm font-semibold mb-3">Direct Links</h3>
            <div className="flex gap-3">
              <button className="flex items-center gap-2 px-4 py-2 bg-[#FF6A00]/10 border border-[#FF6A00]/20 rounded-lg text-sm text-[#FF6A00] hover:bg-[#FF6A00]/20 transition-colors">
                <ShoppingBag className="w-4 h-4" />
                AliExpress
                <ExternalLink className="w-3 h-3" />
              </button>
              <button className="flex items-center gap-2 px-4 py-2 bg-[#C4A77D]/10 border border-[#C4A77D]/20 rounded-lg text-sm text-[#C4A77D] hover:bg-[#C4A77D]/20 transition-colors">
                <Package className="w-4 h-4" />
                CJ Dropshipping
                <ExternalLink className="w-3 h-3" />
              </button>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Tabs */}
      <div className="bg-[#141415] border border-[#27272A] rounded-xl">
        <div className="flex border-b border-[#27272A]">
          {[
            { key: 'overview' as const, label: 'Overview', icon: BarChart3 },
            { key: 'profit' as const, label: 'Profit Calculator', icon: DollarSign },
            { key: 'ai' as const, label: 'AI Analysis', icon: Sparkles },
          ].map((tab) => (
            <button
              key={tab.key}
              onClick={() => setActiveTab(tab.key)}
              className={`flex items-center gap-2 px-6 py-4 text-sm font-medium transition-colors border-b-2 ${
                activeTab === tab.key
                  ? 'text-[#2DD4A0] border-[#2DD4A0]'
                  : 'text-[#A0A0A5] border-transparent hover:text-white'
              }`}
            >
              <tab.icon className="w-4 h-4" />
              {tab.label}
            </button>
          ))}
        </div>

        <div className="p-6">
          {activeTab === 'overview' && (
            <div className="space-y-6">
              <div className="grid md:grid-cols-3 gap-4">
                <div className="p-4 bg-[#0A0A0B] rounded-lg">
                  <p className="text-xs text-[#A0A0A5] mb-1">Recommended Price</p>
                  <p className="text-2xl font-bold text-[#2DD4A0]">{formatCurrency(product.recommendedPrice)}</p>
                </div>
                <div className="p-4 bg-[#0A0A0B] rounded-lg">
                  <p className="text-xs text-[#A0A0A5] mb-1">Break-even Price</p>
                  <p className="text-2xl font-bold">{formatCurrency(marginPrediction.breakEvenPrice)}</p>
                </div>
                <div className="p-4 bg-[#0A0A0B] rounded-lg">
                  <p className="text-xs text-[#A0A0A5] mb-1">Net Profit</p>
                  <p className="text-2xl font-bold" style={{ color: marginPrediction.netProfit > 0 ? '#2DD4A0' : '#FF4D4D' }}>
                    {formatCurrency(marginPrediction.netProfit)}
                  </p>
                </div>
              </div>

              <div className="grid md:grid-cols-2 gap-4">
                <div className="p-4 bg-[#0A0A0B] rounded-lg">
                  <p className="text-xs text-[#A0A0A5] mb-1">Risk Level</p>
                  <div className="flex items-center gap-2">
                    <Shield className="w-5 h-5" style={{ color: getRiskColor(marginPrediction.riskLevel) }} />
                    <span className="text-lg font-semibold capitalize">{marginPrediction.riskLevel}</span>
                  </div>
                </div>
                <div className="p-4 bg-[#0A0A0B] rounded-lg">
                  <p className="text-xs text-[#A0A0A5] mb-1">Confidence</p>
                  <p className="text-lg font-semibold">{(marginPrediction.confidence * 100).toFixed(0)}%</p>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'profit' && (
            <div className="space-y-6">
              {/* Inputs */}
              <div className="grid md:grid-cols-3 gap-4">
                <div>
                  <label className="block text-sm font-medium mb-2">Target Market</label>
                  <select
                    value={targetMarket}
                    onChange={(e) => setTargetMarket(e.target.value as TargetMarket)}
                    className="w-full bg-[#0A0A0B] border border-[#27272A] rounded-lg px-3 py-2.5 text-sm text-white outline-none"
                  >
                    <option value="US">United States</option>
                    <option value="UK">United Kingdom</option>
                    <option value="EU">European Union</option>
                    <option value="CA">Canada</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium mb-2">Shipping Weight (kg)</label>
                  <input
                    type="number"
                    step="0.1"
                    value={shippingWeight}
                    onChange={(e) => setShippingWeight(parseFloat(e.target.value) || 0)}
                    className="w-full bg-[#0A0A0B] border border-[#27272A] rounded-lg px-3 py-2.5 text-sm text-white outline-none"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-2">Ad Spend ($)</label>
                  <input
                    type="number"
                    value={adSpend}
                    onChange={(e) => setAdSpend(parseFloat(e.target.value) || 0)}
                    className="w-full bg-[#0A0A0B] border border-[#27272A] rounded-lg px-3 py-2.5 text-sm text-white outline-none"
                  />
                </div>
              </div>

              {/* Chart & Results */}
              <div className="grid lg:grid-cols-2 gap-6">
                <div className="h-64">
                  <h4 className="text-sm font-medium mb-3">Cost Breakdown</h4>
                  <ResponsiveContainer width="100%" height="100%">
                    <PieChart>
                      <Pie
                        data={feeData}
                        cx="50%"
                        cy="50%"
                        innerRadius={60}
                        outerRadius={90}
                        dataKey="value"
                        stroke="none"
                      >
                        {feeData.map((entry, i) => (
                          <Cell key={i} fill={entry.color} />
                        ))}
                      </Pie>
                      <Tooltip
                        contentStyle={{
                          backgroundColor: '#141415',
                          border: '1px solid #27272A',
                          borderRadius: '8px',
                          color: '#fff',
                        }}
                        formatter={(value: number) => formatCurrency(value)}
                      />
                    </PieChart>
                  </ResponsiveContainer>
                </div>

                <div className="space-y-3">
                  <h4 className="text-sm font-medium">Scenario Analysis</h4>
                  <div className="p-4 bg-[#0A0A0B] rounded-lg border border-[#2DD4A0]/20">
                    <div className="flex items-center justify-between mb-1">
                      <span className="text-sm text-[#2DD4A0]">Optimistic</span>
                      <span className="text-sm font-bold">{formatCurrency(marginPrediction.scenarioAnalysis.optimistic.price)}</span>
                    </div>
                    <p className="text-xs text-[#A0A0A5]">Margin: {marginPrediction.scenarioAnalysis.optimistic.margin.toFixed(1)}%</p>
                  </div>
                  <div className="p-4 bg-[#0A0A0B] rounded-lg border border-[#C4A77D]/20">
                    <div className="flex items-center justify-between mb-1">
                      <span className="text-sm text-[#C4A77D]">Realistic</span>
                      <span className="text-sm font-bold">{formatCurrency(marginPrediction.recommendedPrice)}</span>
                    </div>
                    <p className="text-xs text-[#A0A0A5]">Margin: {marginPrediction.marginPercent}%</p>
                  </div>
                  <div className="p-4 bg-[#0A0A0B] rounded-lg border border-[#FF4D4D]/20">
                    <div className="flex items-center justify-between mb-1">
                      <span className="text-sm text-[#FF4D4D]">Pessimistic</span>
                      <span className="text-sm font-bold">{formatCurrency(marginPrediction.scenarioAnalysis.pessimistic.price)}</span>
                    </div>
                    <p className="text-xs text-[#A0A0A5]">Margin: {marginPrediction.scenarioAnalysis.pessimistic.margin.toFixed(1)}%</p>
                  </div>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'ai' && (
            <div className="space-y-4">
              {product.aiAnalysis ? (
                <>
                  <div className="grid md:grid-cols-2 gap-4">
                    <div className="p-4 bg-[#0A0A0B] rounded-lg">
                      <div className="flex items-center gap-2 mb-2">
                        <Target className="w-4 h-4 text-[#2DD4A0]" />
                        <span className="text-sm font-medium">Product Type</span>
                      </div>
                      <p className="text-sm text-[#A0A0A5]">{product.aiAnalysis.productType}</p>
                    </div>
                    <div className="p-4 bg-[#0A0A0B] rounded-lg">
                      <div className="flex items-center gap-2 mb-2">
                        <Users className="w-4 h-4 text-[#C4A77D]" />
                        <span className="text-sm font-medium">Target Audience</span>
                      </div>
                      <p className="text-sm text-[#A0A0A5]">{product.aiAnalysis.targetAudience}</p>
                    </div>
                  </div>

                  <div className="p-4 bg-[#0A0A0B] rounded-lg">
                    <div className="flex items-center gap-2 mb-3">
                      <Activity className="w-4 h-4 text-[#2DD4A0]" />
                      <span className="text-sm font-medium">Urgency Level</span>
                    </div>
                    <div className="w-full bg-[#27272A] rounded-full h-2">
                      <div
                        className="h-2 rounded-full transition-all"
                        style={{
                          width: `${(product.aiAnalysis.urgencyLevel / 10) * 100}%`,
                          backgroundColor: product.aiAnalysis.urgencyLevel > 7 ? '#2DD4A0' : product.aiAnalysis.urgencyLevel > 4 ? '#C4A77D' : '#FF4D4D',
                        }}
                      />
                    </div>
                    <p className="text-xs text-[#A0A0A5] mt-2">{product.aiAnalysis.urgencyLevel}/10</p>
                  </div>

                  <div className="p-4 bg-[#0A0A0B] rounded-lg">
                    <div className="flex items-center gap-2 mb-3">
                      <CheckCircle className="w-4 h-4 text-[#2DD4A0]" />
                      <span className="text-sm font-medium">Trust Signals</span>
                    </div>
                    <div className="flex flex-wrap gap-2">
                      {product.aiAnalysis.trustSignals.map((signal, i) => (
                        <span key={i} className="px-3 py-1 bg-[#2DD4A0]/10 text-[#2DD4A0] text-xs rounded-full">
                          {signal}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="p-4 bg-[#0A0A0B] rounded-lg border border-[#C4A77D]/20">
                    <div className="flex items-center gap-2 mb-3">
                      <Sparkles className="w-4 h-4 text-[#C4A77D]" />
                      <span className="text-sm font-medium">AI Recommendation</span>
                    </div>
                    <p className="text-sm text-[#A0A0A5] leading-relaxed">
                      This product shows strong signals with a longevity of {product.longevityDays} days and a score of {product.adScore}/100.
                      The {product.niche} niche has moderate competition with good profit margins. Recommended to list at {formatCurrency(product.recommendedPrice)} for optimal conversion.
                    </p>
                  </div>
                </>
              ) : (
                <div className="text-center py-12">
                  <Sparkles className="w-10 h-10 text-[#27272A] mx-auto mb-3" />
                  <p className="text-sm text-[#A0A0A5]">AI analysis not yet generated for this product.</p>
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
