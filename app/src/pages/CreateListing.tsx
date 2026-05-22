import { useState, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  Sparkles, Upload, Copy, Check, Image, Type, Hash,
  DollarSign, Eye, ShoppingBag, Zap, Loader2, ChevronRight,
  RefreshCw, Download
} from 'lucide-react';
import { mockProducts } from '@/lib/mockData';
import { formatCurrency } from '@/lib/algorithms';

export default function CreateListing() {
  const navigate = useNavigate();
  const [selectedProduct, setSelectedProduct] = useState(mockProducts[0]);
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [hashtags, setHashtags] = useState<string[]>([]);
  const [price, setPrice] = useState('');
  const [isGenerating, setIsGenerating] = useState(false);
  const [isPublishing, setIsPublishing] = useState(false);
  const [published, setPublished] = useState(false);
  const [selectedImage, setSelectedImage] = useState(0);

  const handleGenerate = async () => {
    setIsGenerating(true);
    // Simulate AI generation
    await new Promise(resolve => setTimeout(resolve, 2000));
    
    setTitle(`${selectedProduct.name} - Premium Quality`);
    setDescription(
      `Transform your daily routine with this incredible ${selectedProduct.name.toLowerCase()}. ` +
      `Designed for modern lifestyles, it combines cutting-edge technology with sleek aesthetics. ` +
      `\n\nKey Features:\n` +
      `✓ Premium build quality that lasts\n` +
      `✓ User-friendly design for everyone\n` +
      `✓ Perfect for home, office, or on-the-go\n` +
      `✓ Satisfaction guaranteed\n\n` +
      `Don't miss out on this trending product! Limited stock available. Order now and elevate your experience.`
    );
    setHashtags([
      `#${selectedProduct.category.replace(/\s+/g, '')}`,
      '#TrendingNow',
      '#MustHave',
      '#FreeShipping',
      '#LimitedStock',
      selectedProduct.niche.startsWith('#') ? selectedProduct.niche : `#${selectedProduct.niche}`,
      '#ShopNow',
      '#DealOfTheDay',
    ]);
    setPrice(selectedProduct.recommendedPrice.toString());
    setIsGenerating(false);
  };

  const handlePublish = async () => {
    setIsPublishing(true);
    await new Promise(resolve => setTimeout(resolve, 1500));
    setIsPublishing(false);
    setPublished(true);
  };

  const copyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text);
  };

  if (published) {
    return (
      <div className="max-w-xl mx-auto text-center py-16">
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ type: 'spring', damping: 15 }}
          className="w-20 h-20 bg-[#2DD4A0]/10 rounded-full flex items-center justify-center mx-auto mb-6"
        >
          <Check className="w-10 h-10 text-[#2DD4A0]" />
        </motion.div>
        <h2 className="text-2xl font-bold mb-3">Listing Published!</h2>
        <p className="text-[#A0A0A5] mb-8">
          Your listing has been successfully created and published to Facebook Marketplace.
        </p>
        <div className="flex gap-3 justify-center">
          <button
            onClick={() => navigate('/dashboard/pipeline')}
            className="px-6 py-3 bg-[#2DD4A0] text-[#0A0A0B] font-semibold rounded-full hover:bg-[#25c090] transition-colors"
          >
            View Pipeline
          </button>
          <button
            onClick={() => {
              setPublished(false);
              setTitle('');
              setDescription('');
              setHashtags([]);
              setPrice('');
            }}
            className="px-6 py-3 border border-[#27272A] text-white rounded-full hover:bg-[#27272A] transition-colors"
          >
            Create Another
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold">Create Listing</h1>
          <p className="text-sm text-[#A0A0A5] mt-1">Generate AI-powered Facebook Marketplace listings</p>
        </div>
      </div>

      <div className="grid lg:grid-cols-2 gap-6">
        {/* Left Panel - Controls */}
        <div className="space-y-4">
          {/* Product Selection */}
          <div className="bg-[#141415] border border-[#27272A] rounded-xl p-5">
            <h3 className="text-sm font-semibold mb-3">Select Product</h3>
            <div className="grid grid-cols-4 gap-2">
              {mockProducts.slice(0, 4).map((product, i) => (
                <button
                  key={product.id}
                  onClick={() => { setSelectedProduct(product); setSelectedImage(0); }}
                  className={`relative aspect-square rounded-lg overflow-hidden border-2 transition-all ${
                    selectedProduct.id === product.id ? 'border-[#2DD4A0]' : 'border-transparent'
                  }`}
                >
                  <img src={product.image} alt={product.name} className="w-full h-full object-cover" />
                </button>
              ))}
            </div>
            <p className="text-xs text-[#A0A0A5] mt-2">{selectedProduct.name}</p>
          </div>

          {/* AI Generate Button */}
          <button
            onClick={handleGenerate}
            disabled={isGenerating}
            className="w-full py-3 bg-[#0A0A0B] border border-[#27272A] text-white font-medium rounded-xl hover:bg-[#27272A] transition-all flex items-center justify-center gap-2 disabled:opacity-50"
          >
            {isGenerating ? (
              <>
                <Loader2 className="w-4 h-4 animate-spin" />
                Generating with AI...
              </>
            ) : (
              <>
                <Sparkles className="w-4 h-4 text-[#C4A77D]" />
                Generate with AI
              </>
            )}
          </button>

          {/* Form Fields */}
          <div className="bg-[#141415] border border-[#27272A] rounded-xl p-5 space-y-4">
            <div>
              <label className="block text-sm font-medium mb-2">Listing Title</label>
              <div className="relative">
                <Type className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[#A0A0A5]" />
                <input
                  type="text"
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  placeholder="Enter listing title..."
                  className="w-full bg-[#0A0A0B] border border-[#27272A] rounded-lg pl-10 pr-4 py-2.5 text-sm text-white placeholder-[#A0A0A5] outline-none focus:border-[#2DD4A0]"
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium mb-2">Description</label>
              <textarea
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                placeholder="Enter product description..."
                rows={6}
                className="w-full bg-[#0A0A0B] border border-[#27272A] rounded-lg px-4 py-2.5 text-sm text-white placeholder-[#A0A0A5] outline-none focus:border-[#2DD4A0] resize-none"
              />
            </div>

            <div>
              <label className="block text-sm font-medium mb-2">Hashtags</label>
              <div className="flex flex-wrap gap-2">
                {hashtags.map((tag, i) => (
                  <span key={i} className="px-2.5 py-1 bg-[#2DD4A0]/10 text-[#2DD4A0] text-xs rounded-full">
                    {tag}
                  </span>
                ))}
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium mb-2">Price ($)</label>
              <div className="relative">
                <DollarSign className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[#A0A0A5]" />
                <input
                  type="number"
                  value={price}
                  onChange={(e) => setPrice(e.target.value)}
                  placeholder="0.00"
                  className="w-full bg-[#0A0A0B] border border-[#27272A] rounded-lg pl-10 pr-4 py-2.5 text-sm text-white placeholder-[#A0A0A5] outline-none focus:border-[#2DD4A0]"
                />
              </div>
            </div>
          </div>

          {/* Publish Button */}
          <button
            onClick={handlePublish}
            disabled={isPublishing || !title || !description}
            className="w-full py-3.5 bg-[#2DD4A0] text-[#0A0A0B] font-semibold rounded-full hover:bg-[#25c090] transition-all flex items-center justify-center gap-2 disabled:opacity-50"
          >
            {isPublishing ? (
              <>
                <Loader2 className="w-4 h-4 animate-spin" />
                Publishing...
              </>
            ) : (
              <>
                <ShoppingBag className="w-4 h-4" />
                Publish to Marketplace
              </>
            )}
          </button>
        </div>

        {/* Right Panel - Preview */}
        <div className="space-y-4">
          <div className="bg-[#141415] border border-[#27272A] rounded-xl p-5">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-sm font-semibold">Facebook Ad Preview</h3>
              <div className="flex items-center gap-2">
                <Eye className="w-4 h-4 text-[#A0A0A5]" />
                <span className="text-xs text-[#A0A0A5]">Live Preview</span>
              </div>
            </div>

            {/* Facebook Mockup */}
            <div className="bg-white rounded-xl overflow-hidden max-w-sm mx-auto">
              {/* Mockup Header */}
              <div className="p-3 flex items-center gap-3">
                <div className="w-10 h-10 bg-[#1877F2] rounded-full flex items-center justify-center">
                  <ShoppingBag className="w-5 h-5 text-white" />
                </div>
                <div>
                  <p className="text-sm font-semibold text-gray-900">Marketplace Seller</p>
                  <p className="text-xs text-gray-500">Just Now &middot; Facebook Marketplace</p>
                </div>
              </div>

              {/* Mockup Text */}
              <div className="px-3 pb-2">
                <p className="text-sm text-gray-800 whitespace-pre-line line-clamp-4">
                  {description || 'Your listing description will appear here...'}
                </p>
                {hashtags.length > 0 && (
                  <p className="text-sm text-[#1877F2] mt-1">{hashtags.slice(0, 4).join(' ')}</p>
                )}
              </div>

              {/* Mockup Image */}
              <div className="aspect-square bg-gray-100">
                <img
                  src={selectedProduct.image}
                  alt={selectedProduct.name}
                  className="w-full h-full object-cover"
                />
              </div>

              {/* Mockup Price & CTA */}
              <div className="p-3 border-t">
                <p className="text-xl font-bold text-gray-900">
                  {price ? formatCurrency(parseFloat(price)) : '$0.00'}
                </p>
                <p className="text-xs text-gray-500 mb-3">Listed in {selectedProduct.category}</p>
                <button className="w-full py-2.5 bg-[#1877F2] text-white font-semibold rounded-lg text-sm">
                  Buy Now
                </button>
              </div>
            </div>
          </div>

          {/* SEO Score */}
          {title && description && (
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="bg-[#141415] border border-[#27272A] rounded-xl p-5"
            >
              <h3 className="text-sm font-semibold mb-3">Listing Quality Score</h3>
              <div className="flex items-center gap-4">
                <div className="relative w-16 h-16">
                  <svg className="w-full h-full -rotate-90" viewBox="0 0 36 36">
                    <circle cx="18" cy="18" r="15.9" fill="none" stroke="#27272A" strokeWidth="3" />
                    <circle
                      cx="18" cy="18" r="15.9" fill="none" stroke="#2DD4A0" strokeWidth="3"
                      strokeDasharray={`${87 * 0.01 * 100} 100`}
                      strokeLinecap="round"
                    />
                  </svg>
                  <span className="absolute inset-0 flex items-center justify-center text-sm font-bold">87</span>
                </div>
                <div className="flex-1 space-y-2">
                  {[
                    { label: 'Title Length', score: 95 },
                    { label: 'Description Quality', score: 82 },
                    { label: 'Hashtag Count', score: 90 },
                    { label: 'Price Competitiveness', score: 78 },
                  ].map((item, i) => (
                    <div key={i} className="flex items-center gap-2">
                      <span className="text-xs text-[#A0A0A5] w-32">{item.label}</span>
                      <div className="flex-1 h-1.5 bg-[#27272A] rounded-full overflow-hidden">
                        <div
                          className="h-full rounded-full transition-all"
                          style={{
                            width: `${item.score}%`,
                            backgroundColor: item.score > 80 ? '#2DD4A0' : item.score > 60 ? '#C4A77D' : '#FF4D4D',
                          }}
                        />
                      </div>
                      <span className="text-xs font-medium w-8 text-right">{item.score}</span>
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>
          )}
        </div>
      </div>
    </div>
  );
}
