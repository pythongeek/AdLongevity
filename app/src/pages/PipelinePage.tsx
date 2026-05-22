import { useState } from 'react';
import { motion } from 'framer-motion';
import {
  Layers, Plus, MoreHorizontal, Clock, CheckCircle2,
  Package, Send, Pause, TrendingUp, DollarSign,
  ArrowRight, Calendar
} from 'lucide-react';
import { mockProducts, mockListings } from '@/lib/mockData';
import { formatCurrency } from '@/lib/algorithms';
import type { ProductStatus } from '@/types';

interface PipelineColumn {
  id: ProductStatus;
  label: string;
  icon: typeof Package;
  color: string;
}

const columns: PipelineColumn[] = [
  { id: 'discovered', label: 'Discovered', icon: Package, color: '#8B5CF6' },
  { id: 'sourcing', label: 'Sourcing', icon: TrendingUp, color: '#F59E0B' },
  { id: 'listed', label: 'Listed', icon: CheckCircle2, color: '#3B82F6' },
  { id: 'selling', label: 'Selling', icon: DollarSign, color: '#2DD4A0' },
  { id: 'paused', label: 'Paused', icon: Pause, color: '#A0A0A5' },
];

export default function PipelinePage() {
  const [products, setProducts] = useState(mockProducts);

  const moveProduct = (productId: string, newStatus: ProductStatus) => {
    setProducts(prev =>
      prev.map(p => p.id === productId ? { ...p, status: newStatus } : p)
    );
  };

  const getProductsByStatus = (status: ProductStatus) =>
    products.filter(p => p.status === status);

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold">Product Pipeline</h1>
          <p className="text-sm text-[#A0A0A5] mt-1">Manage your products from discovery to sale</p>
        </div>
        <button className="px-4 py-2 bg-[#2DD4A0] text-[#0A0A0B] text-sm font-semibold rounded-full hover:bg-[#25c090] transition-colors flex items-center gap-2">
          <Plus className="w-4 h-4" />
          Add Product
        </button>
      </div>

      {/* Pipeline Board */}
      <div className="flex gap-4 overflow-x-auto pb-4">
        {columns.map((column) => {
          const columnProducts = getProductsByStatus(column.id);
          const Icon = column.icon;

          return (
            <div
              key={column.id}
              className="flex-shrink-0 w-80"
            >
              {/* Column Header */}
              <div className="flex items-center justify-between mb-3">
                <div className="flex items-center gap-2">
                  <div
                    className="w-6 h-6 rounded flex items-center justify-center"
                    style={{ backgroundColor: `${column.color}15` }}
                  >
                    <Icon className="w-3.5 h-3.5" style={{ color: column.color }} />
                  </div>
                  <span className="text-sm font-semibold">{column.label}</span>
                  <span className="px-2 py-0.5 bg-[#27272A] rounded-full text-xs text-[#A0A0A5]">
                    {columnProducts.length}
                  </span>
                </div>
              </div>

              {/* Cards */}
              <div className="space-y-3">
                {columnProducts.map((product, i) => (
                  <motion.div
                    key={product.id}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: i * 0.05 }}
                    className="bg-[#141415] border border-[#27272A] rounded-xl p-4 hover:border-[#2DD4A0]/20 transition-colors"
                  >
                    <div className="flex items-start gap-3 mb-3">
                      <img
                        src={product.image}
                        alt={product.name}
                        className="w-12 h-12 rounded-lg object-cover flex-shrink-0"
                      />
                      <div className="min-w-0">
                        <h4 className="text-sm font-medium truncate">{product.name}</h4>
                        <p className="text-xs text-[#A0A0A5]">{product.category}</p>
                      </div>
                    </div>

                    <div className="flex items-center justify-between text-xs text-[#A0A0A5] mb-3">
                      <span>Score: {product.adScore}/100</span>
                      <span>{product.longevityDays}d</span>
                    </div>

                    <div className="flex items-center justify-between">
                      <span className="text-sm font-semibold text-[#2DD4A0]">
                        {formatCurrency(product.recommendedPrice)}
                      </span>
                      <div className="flex gap-1">
                        {columns.map((col) => (
                          col.id !== product.status && (
                            <button
                              key={col.id}
                              onClick={() => moveProduct(product.id, col.id)}
                              className="w-6 h-6 rounded bg-[#27272A] flex items-center justify-center hover:bg-[#2DD4A0] hover:text-[#0A0A0B] transition-colors"
                              title={`Move to ${col.label}`}
                            >
                              <ArrowRight className="w-3 h-3" />
                            </button>
                          )
                        ))}
                      </div>
                    </div>
                  </motion.div>
                ))}

                {columnProducts.length === 0 && (
                  <div className="p-6 border border-dashed border-[#27272A] rounded-xl text-center">
                    <p className="text-xs text-[#A0A0A5]">No products</p>
                  </div>
                )}
              </div>
            </div>
          );
        })}
      </div>

      {/* Recent Listings */}
      <div className="mt-8">
        <h2 className="text-lg font-semibold mb-4">Recent Listings</h2>
        <div className="bg-[#141415] border border-[#27272A] rounded-xl overflow-hidden">
          <table className="w-full">
            <thead>
              <tr className="border-b border-[#27272A]">
                <th className="text-left py-3 px-4 text-xs font-medium text-[#A0A0A5] uppercase tracking-wider">Listing</th>
                <th className="text-left py-3 px-4 text-xs font-medium text-[#A0A0A5] uppercase tracking-wider">Platform</th>
                <th className="text-right py-3 px-4 text-xs font-medium text-[#A0A0A5] uppercase tracking-wider">Price</th>
                <th className="text-right py-3 px-4 text-xs font-medium text-[#A0A0A5] uppercase tracking-wider">SEO Score</th>
                <th className="text-right py-3 px-4 text-xs font-medium text-[#A0A0A5] uppercase tracking-wider">Status</th>
              </tr>
            </thead>
            <tbody>
              {mockListings.map((listing, i) => (
                <tr key={listing.id} className="border-b border-[#27272A]/50 hover:bg-[#0A0A0B] transition-colors">
                  <td className="py-3 px-4">
                    <div className="flex items-center gap-3">
                      <img
                        src={listing.generatedImages[0] || '/prod-lamp.jpg'}
                        alt={listing.title}
                        className="w-8 h-8 rounded object-cover"
                      />
                      <span className="text-sm font-medium truncate max-w-xs">{listing.title}</span>
                    </div>
                  </td>
                  <td className="py-3 px-4 text-sm text-[#A0A0A5]">{listing.platform}</td>
                  <td className="py-3 px-4 text-sm text-right font-medium">{formatCurrency(listing.priceSuggestion)}</td>
                  <td className="py-3 px-4 text-right">
                    <span className={`text-sm font-medium ${listing.seoScore > 80 ? 'text-[#2DD4A0]' : listing.seoScore > 60 ? 'text-[#C4A77D]' : 'text-[#FF4D4D]'}`}>
                      {listing.seoScore}
                    </span>
                  </td>
                  <td className="py-3 px-4 text-right">
                    <span className={`px-2.5 py-1 rounded-full text-xs font-medium ${
                      listing.status === 'published'
                        ? 'bg-[#2DD4A0]/10 text-[#2DD4A0]'
                        : listing.status === 'draft'
                        ? 'bg-[#F59E0B]/10 text-[#F59E0B]'
                        : 'bg-[#A0A0A5]/10 text-[#A0A0A5]'
                    }`}>
                      {listing.status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
