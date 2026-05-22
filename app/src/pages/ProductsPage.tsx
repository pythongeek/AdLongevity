import { useState, useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Search, LayoutGrid, List, Filter,
  TrendingUp, Activity, Globe, Flame, Clock, X
} from 'lucide-react';
import { mockProducts, getFilteredProducts } from '@/lib/mockData';
import { formatCurrency, getTierColor, getTierLabel, formatNumber, getScoreBarSegments } from '@/lib/algorithms';
import type { Product } from '@/types';

type FilterType = 'all' | 'running' | 'hot' | 'warm' | 'long-running' | 'website' | 'facebook';

const filterPills: { key: FilterType; label: string; icon: typeof TrendingUp }[] = [
  { key: 'all', label: 'All Products', icon: LayoutGrid },
  { key: 'running', label: 'Running Now', icon: Activity },
  { key: 'hot', label: 'Hot Picks', icon: Flame },
  { key: 'long-running', label: 'Long Running', icon: Clock },
  { key: 'website', label: 'Website Store', icon: Globe },
  { key: 'facebook', label: 'Facebook', icon: TrendingUp },
];

const sortOptions = [
  { value: 'score', label: 'Profitability Score' },
  { value: 'date', label: 'Discover Date' },
  { value: 'longevity', label: 'Ad Longevity' },
  { value: 'margin', label: 'Predicted Margin' },
];

export default function ProductsPage() {
  const navigate = useNavigate();
  const [activeFilter, setActiveFilter] = useState<FilterType>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [sortBy, setSortBy] = useState('score');
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');

  const filteredProducts = useMemo(() => {
    let products = getFilteredProducts(activeFilter);

    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      products = products.filter(p =>
        p.name.toLowerCase().includes(q) ||
        p.category.toLowerCase().includes(q) ||
        p.niche.toLowerCase().includes(q) ||
        p.pageName.toLowerCase().includes(q)
      );
    }

    switch (sortBy) {
      case 'score':
        products = [...products].sort((a, b) => b.adScore - a.adScore);
        break;
      case 'date':
        products = [...products].sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());
        break;
      case 'longevity':
        products = [...products].sort((a, b) => b.longevityDays - a.longevityDays);
        break;
      case 'margin':
        products = [...products].sort((a, b) => b.predictedMargin - a.predictedMargin);
        break;
    }

    return products;
  }, [activeFilter, searchQuery, sortBy]);

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold">Winning Products</h1>
          <p className="text-sm text-[#A0A0A5] mt-1">
            {filteredProducts.length} products found
          </p>
        </div>

        {/* Search */}
        <div className="relative w-full lg:w-80">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[#A0A0A5]" />
          <input
            type="text"
            placeholder="Search products, niches..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full bg-[#141415] border border-[#27272A] rounded-lg pl-10 pr-4 py-2.5 text-sm text-white placeholder-[#A0A0A5] outline-none focus:border-[#2DD4A0] transition-colors"
          />
          {searchQuery && (
            <button onClick={() => setSearchQuery('')} className="absolute right-3 top-1/2 -translate-y-1/2 text-[#A0A0A5]">
              <X className="w-4 h-4" />
            </button>
          )}
        </div>
      </div>

      {/* Filter Bar */}
      <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-4">
        <div className="flex items-center gap-2 overflow-x-auto pb-1 scrollbar-hide">
          {filterPills.map((pill) => {
            const Icon = pill.icon;
            const active = activeFilter === pill.key;
            return (
              <button
                key={pill.key}
                onClick={() => setActiveFilter(pill.key)}
                className={`flex items-center gap-2 px-4 py-2 rounded-full text-sm font-medium whitespace-nowrap transition-all ${
                  active
                    ? 'bg-[#2DD4A0] text-[#0A0A0B]'
                    : 'bg-[#141415] border border-[#27272A] text-[#A0A0A5] hover:text-white hover:border-[#A0A0A5]'
                }`}
              >
                <Icon className="w-4 h-4" />
                {pill.label}
              </button>
            );
          })}
        </div>

        <div className="flex items-center gap-3">
          {/* Sort Dropdown */}
          <select
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value)}
            className="bg-[#141415] border border-[#27272A] rounded-lg px-3 py-2 text-sm text-[#A0A0A5] outline-none"
          >
            {sortOptions.map(opt => (
              <option key={opt.value} value={opt.value}>{opt.label}</option>
            ))}
          </select>

          {/* View Toggle */}
          <div className="flex items-center bg-[#141415] border border-[#27272A] rounded-lg overflow-hidden">
            <button
              onClick={() => setViewMode('grid')}
              className={`p-2 transition-colors ${viewMode === 'grid' ? 'bg-[#27272A] text-white' : 'text-[#A0A0A5] hover:text-white'}`}
            >
              <LayoutGrid className="w-4 h-4" />
            </button>
            <button
              onClick={() => setViewMode('list')}
              className={`p-2 transition-colors ${viewMode === 'list' ? 'bg-[#27272A] text-white' : 'text-[#A0A0A5] hover:text-white'}`}
            >
              <Filter className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>

      {/* Product Grid */}
      <AnimatePresence mode="popLayout">
        <motion.div
          layout
          className={viewMode === 'grid'
            ? 'grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 2xl:grid-cols-4 gap-4'
            : 'space-y-3'
          }
        >
          {filteredProducts.map((product, i) => (
            <ProductCard
              key={product.id}
              product={product}
              viewMode={viewMode}
              index={i}
              onClick={() => navigate(`/dashboard/products/${product.id}`)}
            />
          ))}
        </motion.div>
      </AnimatePresence>

      {filteredProducts.length === 0 && (
        <div className="text-center py-20">
          <Search className="w-12 h-12 text-[#27272A] mx-auto mb-4" />
          <h3 className="text-lg font-semibold mb-2">No products found</h3>
          <p className="text-sm text-[#A0A0A5]">Try adjusting your filters or search query</p>
        </div>
      )}
    </div>
  );
}

function ProductCard({
  product,
  viewMode,
  index,
  onClick,
}: {
  product: Product;
  viewMode: 'grid' | 'list';
  index: number;
  onClick: () => void;
}) {
  const tierColor = getTierColor(product.adTier);
  const tierLabel = getTierLabel(product.adTier);
  const { filled, total } = getScoreBarSegments(product.adScore);

  if (viewMode === 'list') {
    return (
      <motion.div
        layout
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        exit={{ opacity: 0, scale: 0.95 }}
        transition={{ delay: index * 0.03, duration: 0.2 }}
        onClick={onClick}
        className="bg-[#141415] border border-[#27272A] rounded-xl p-4 flex items-center gap-4 hover:border-[#2DD4A0]/30 transition-all cursor-pointer group"
      >
        <img src={product.image} alt={product.name} className="w-16 h-16 rounded-lg object-cover flex-shrink-0" />
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2 mb-1">
            <h3 className="text-sm font-semibold truncate">{product.name}</h3>
            <span
              className="px-2 py-0.5 rounded-full text-xs font-medium flex-shrink-0"
              style={{ backgroundColor: `${tierColor}20`, color: tierColor }}
            >
              {tierLabel}
            </span>
          </div>
          <div className="flex items-center gap-4 text-xs text-[#A0A0A5]">
            <span>{product.pageName}</span>
            <span>{product.longevityDays} days</span>
            <span>{formatNumber(product.pageFollowers)} followers</span>
          </div>
        </div>
        <div className="text-right flex-shrink-0">
          <p className="text-sm font-bold text-[#2DD4A0]">{product.adScore}/100</p>
          <p className="text-xs text-[#A0A0A5]">Score</p>
        </div>
      </motion.div>
    );
  }

  return (
    <motion.div
      layout
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.95 }}
      transition={{ delay: index * 0.05, duration: 0.3 }}
      onClick={onClick}
      className="bg-[#141415] border border-[#27272A] rounded-xl overflow-hidden hover:border-[#2DD4A0]/30 transition-all cursor-pointer group hover:-translate-y-1 hover:shadow-xl hover:shadow-[#2DD4A0]/5"
    >
      {/* Image Section */}
      <div className="relative aspect-square overflow-hidden">
        <img
          src={product.image}
          alt={product.name}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
        />
        {/* Badges */}
        <div className="absolute top-3 left-3 flex flex-col gap-2">
          {product.isRunning && (
            <span className="px-2.5 py-1 bg-[#2DD4A0] text-[#0A0A0B] text-xs font-semibold rounded-full flex items-center gap-1">
              <Activity className="w-3 h-3" />
              Running Now
            </span>
          )}
        </div>
        <div className="absolute top-3 right-3">
          <span className="px-2.5 py-1 bg-[rgba(10,10,11,0.7)] backdrop-blur text-white text-xs rounded-full">
            {product.source}
          </span>
        </div>
        {/* Hover Overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-[#0A0A0B] via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300">
          <div className="absolute bottom-3 left-3 right-3 flex gap-2">
            <button className="flex-1 py-2 bg-[#2DD4A0] text-[#0A0A0B] text-xs font-semibold rounded-lg hover:bg-[#25c090] transition-colors">
              Copy Ad
            </button>
            <button className="px-3 py-2 bg-[#27272A] text-white text-xs rounded-lg hover:bg-[#202024]">
              <TrendingUp className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="p-4">
        {/* Store & Source */}
        <div className="flex items-center justify-between mb-2">
          <span className="text-xs text-[#A0A0A5]">{product.pageName}</span>
          <span className="text-xs text-[#A0A0A5]">{product.source}</span>
        </div>

        {/* Product Name */}
        <h3 className="text-sm font-semibold mb-2 line-clamp-2">{product.name}</h3>

        {/* Ad Date & Longevity */}
        <div className="space-y-1 mb-3">
          <p className="text-xs text-[#A0A0A5]">
            Ad Posted: {new Date(product.adSnapshot.adCreationTime).toLocaleDateString()}
          </p>
          <p className="text-xs text-[#A0A0A5]">
            Ad Longevity: <span className="text-white">{product.longevityDays} Days</span>
          </p>
        </div>

        {/* Score Bar */}
        <div className="flex items-center gap-2 mb-3">
          <div className="flex-1 flex gap-0.5">
            {Array.from({ length: total }).map((_, i) => (
              <div
                key={i}
                className="h-1.5 flex-1 rounded-full transition-all"
                style={{
                  backgroundColor: i < filled ? tierColor : '#27272A',
                }}
              />
            ))}
          </div>
          <span className="text-xs font-bold" style={{ color: tierColor }}>
            {product.adScore}/100
          </span>
        </div>

        {/* Price Info */}
        <div className="flex items-center justify-between pt-3 border-t border-[#27272A]">
          <div>
            <p className="text-xs text-[#A0A0A5]">Est. Cost</p>
            <p className="text-sm font-semibold">{formatCurrency(product.estimatedCost)}</p>
          </div>
          <div className="text-right">
            <p className="text-xs text-[#A0A0A5]">Sell Price</p>
            <p className="text-sm font-semibold text-[#2DD4A0]">{formatCurrency(product.recommendedPrice)}</p>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
