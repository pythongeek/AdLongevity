import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  Zap, TrendingUp, Search, Sparkles, Shield, BarChart3,
  ArrowRight, Check, Menu, X, ChevronDown, Globe,
  ShoppingBag, Target, Clock
} from 'lucide-react';
import { useState } from 'react';

const fadeInUp = {
  hidden: { opacity: 0, y: 30 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { delay: i * 0.1, duration: 0.6, ease: [0.16, 1, 0.3, 1] as const },
  }),
};

const features = [
  {
    icon: Search,
    title: 'Meta Ad Library Intelligence',
    description: 'Search and filter millions of ads to find winning products before they go viral. Track ad longevity, duplication count, and engagement metrics.',
  },
  {
    icon: TrendingUp,
    title: 'Profitability Scoring',
    description: 'Our proprietary Ad Profitability Score (APS) algorithm analyzes 7 key signals to predict which products will generate the highest margins.',
  },
  {
    icon: Sparkles,
    title: 'AI-Powered Listings',
    description: 'Generate optimized Facebook Marketplace listings, ad copy, and product images with a single click using Gemini 2.5 Flash.',
  },
  {
    icon: BarChart3,
    title: 'Dynamic Margin Calculator',
    description: 'Calculate exact profit margins across US, UK, EU, and CA markets with real-time fee structures and scenario analysis.',
  },
  {
    icon: Target,
    title: 'Competitor Analysis',
    description: 'Deep-dive into competitor stores, track their ad spend, and identify gaps in the market you can exploit.',
  },
  {
    icon: Shield,
    title: 'Secure & Scalable',
    description: 'Enterprise-grade security with Row Level Security, encrypted data, and real-time analytics tracking.',
  },
];

const pricingTiers = [
  {
    name: 'Free',
    price: '$0',
    period: '/month',
    description: 'Get started with basic product research',
    features: ['5 searches/day', '10 AI messages', '3 image generations/mo', '2 listings/mo', 'Weekly trend reports'],
    cta: 'Get Started Free',
    highlighted: false,
  },
  {
    name: 'Pro',
    price: '$29',
    period: '/month',
    description: 'Power tools for serious dropshippers',
    features: ['Unlimited searches', 'Unlimited AI messages', '50 image generations/mo', '100 listings/mo', 'Daily trend reports', 'Priority support'],
    cta: 'Start Pro Trial',
    highlighted: true,
  },
  {
    name: 'Enterprise',
    price: '$99',
    period: '/month',
    description: 'Scale your operation with team features',
    features: ['Everything in Pro', 'Unlimited everything', '5 team members', 'Real-time reports', 'API access', 'Dedicated account manager'],
    cta: 'Contact Sales',
    highlighted: false,
  },
];

export default function LandingPage() {
  const navigate = useNavigate();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <div className="min-h-screen bg-[#0A0A0B] text-white overflow-x-hidden">
      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 z-50 bg-[rgba(10,10,11,0.9)] backdrop-blur-xl border-b border-[#27272A]">
        <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-[#2DD4A0] rounded-lg flex items-center justify-center">
              <Zap className="w-5 h-5 text-[#0A0A0B]" />
            </div>
            <span className="text-lg font-bold tracking-tight">AdLongevity</span>
          </div>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center gap-8 text-sm text-[#A0A0A5]">
            <button onClick={() => document.getElementById('features')?.scrollIntoView({ behavior: 'smooth' })} className="hover:text-white transition-colors">Features</button>
            <button onClick={() => document.getElementById('pricing')?.scrollIntoView({ behavior: 'smooth' })} className="hover:text-white transition-colors">Pricing</button>
            <button onClick={() => document.getElementById('how-it-works')?.scrollIntoView({ behavior: 'smooth' })} className="hover:text-white transition-colors">How It Works</button>
          </div>

          <div className="hidden md:flex items-center gap-4">
            <button onClick={() => navigate('/login')} className="text-sm text-[#A0A0A5] hover:text-white transition-colors">
              Sign In
            </button>
            <button
              onClick={() => navigate('/register')}
              className="px-4 py-2 bg-[#2DD4A0] text-[#0A0A0B] text-sm font-semibold rounded-full hover:bg-[#25c090] transition-colors"
            >
              Get Started
            </button>
          </div>

          {/* Mobile Menu Button */}
          <button className="md:hidden" onClick={() => setMobileMenuOpen(!mobileMenuOpen)}>
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        {/* Mobile Menu */}
        {mobileMenuOpen && (
          <div className="md:hidden bg-[#141415] border-t border-[#27272A] px-6 py-4 space-y-3">
            <button onClick={() => { document.getElementById('features')?.scrollIntoView({ behavior: 'smooth' }); setMobileMenuOpen(false); }} className="block text-sm text-[#A0A0A5]">Features</button>
            <button onClick={() => { document.getElementById('pricing')?.scrollIntoView({ behavior: 'smooth' }); setMobileMenuOpen(false); }} className="block text-sm text-[#A0A0A5]">Pricing</button>
            <button onClick={() => { document.getElementById('how-it-works')?.scrollIntoView({ behavior: 'smooth' }); setMobileMenuOpen(false); }} className="block text-sm text-[#A0A0A5]">How It Works</button>
            <button onClick={() => navigate('/login')} className="block text-sm text-[#A0A0A5]">Sign In</button>
            <button onClick={() => navigate('/register')} className="block w-full py-2 bg-[#2DD4A0] text-[#0A0A0B] text-sm font-semibold rounded-full">Get Started</button>
          </div>
        )}
      </nav>

      {/* Hero Section */}
      <section className="relative pt-32 pb-20 px-6 overflow-hidden">
        <div className="absolute inset-0 opacity-20">
          <img src="/hero-bg.jpg" alt="" className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-b from-[#0A0A0B] via-transparent to-[#0A0A0B]" />
        </div>

        <div className="max-w-5xl mx-auto text-center relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            className="inline-flex items-center gap-2 px-4 py-2 bg-[#2DD4A0]/10 border border-[#2DD4A0]/20 rounded-full mb-8"
          >
            <Sparkles className="w-4 h-4 text-[#2DD4A0]" />
            <span className="text-sm text-[#2DD4A0]">Powered by Gemini 2.5 Flash AI</span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
            className="text-5xl md:text-7xl font-bold tracking-tight leading-tight mb-6"
          >
            Find Winning Products
            <br />
            <span className="text-[#2DD4A0]">Before They Go Viral</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
            className="text-lg md:text-xl text-[#A0A0A5] max-w-2xl mx-auto mb-10"
          >
            The most advanced Meta Ad Library intelligence platform. Predict profitability,
            generate AI listings, and scale your dropshipping business with data-driven confidence.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-col sm:flex-row items-center justify-center gap-4"
          >
            <button
              onClick={() => navigate('/register')}
              className="px-8 py-4 bg-[#2DD4A0] text-[#0A0A0B] font-semibold rounded-full hover:bg-[#25c090] transition-all flex items-center gap-2 text-lg"
            >
              Start Free Trial
              <ArrowRight className="w-5 h-5" />
            </button>
            <button
              onClick={() => navigate('/login')}
              className="px-8 py-4 border border-[#27272A] text-white font-medium rounded-full hover:bg-[#27272A] transition-all text-lg"
            >
              Sign In
            </button>
          </motion.div>

          {/* Stats */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.5, ease: [0.16, 1, 0.3, 1] }}
            className="mt-16 grid grid-cols-3 gap-8 max-w-xl mx-auto"
          >
            {[
              { value: '2M+', label: 'Ads Analyzed' },
              { value: '94%', label: 'Accuracy Rate' },
              { value: '$12M+', label: 'User Revenue' },
            ].map((stat, i) => (
              <div key={i} className="text-center">
                <p className="text-3xl font-bold text-white">{stat.value}</p>
                <p className="text-sm text-[#A0A0A5] mt-1">{stat.label}</p>
              </div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* How It Works */}
      <section id="how-it-works" className="py-20 px-6 bg-[#141415]">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">How It Works</h2>
            <p className="text-[#A0A0A5] max-w-xl mx-auto">From discovery to profit in three simple steps</p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                step: '01',
                icon: Search,
                title: 'Discover',
                description: 'Search the Meta Ad Library with advanced filters. Our AI identifies high-performing ads with proven longevity.',
              },
              {
                step: '02',
                icon: TrendingUp,
                title: 'Analyze',
                description: 'Get instant profitability scores, margin predictions, and competitor analysis for any product.',
              },
              {
                step: '03',
                icon: ShoppingBag,
                title: 'Launch',
                description: 'Generate AI-powered listings and ad creatives. Publish to Facebook Marketplace and start selling.',
              },
            ].map((item, i) => (
              <motion.div
                key={i}
                custom={i}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                variants={fadeInUp}
                className="relative"
              >
                <span className="text-6xl font-bold text-[#27272A] absolute -top-4 -left-2 select-none">
                  {item.step}
                </span>
                <div className="relative pt-8">
                  <div className="w-12 h-12 bg-[#2DD4A0]/10 rounded-xl flex items-center justify-center mb-4">
                    <item.icon className="w-6 h-6 text-[#2DD4A0]" />
                  </div>
                  <h3 className="text-xl font-semibold mb-2">{item.title}</h3>
                  <p className="text-[#A0A0A5] text-sm leading-relaxed">{item.description}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Features */}
      <section id="features" className="py-20 px-6">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Everything You Need to Scale</h2>
            <p className="text-[#A0A0A5] max-w-xl mx-auto">
              A complete toolkit for modern dropshippers powered by AI and real-time data
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {features.map((feature, i) => (
              <motion.div
                key={i}
                custom={i}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                variants={fadeInUp}
                className="p-6 bg-[#141415] border border-[#27272A] rounded-xl hover:border-[#2DD4A0]/30 transition-colors group"
              >
                <div className="w-10 h-10 bg-[#2DD4A0]/10 rounded-lg flex items-center justify-center mb-4 group-hover:bg-[#2DD4A0]/20 transition-colors">
                  <feature.icon className="w-5 h-5 text-[#2DD4A0]" />
                </div>
                <h3 className="text-lg font-semibold mb-2">{feature.title}</h3>
                <p className="text-sm text-[#A0A0A5] leading-relaxed">{feature.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing */}
      <section id="pricing" className="py-20 px-6 bg-[#141415]">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Simple Pricing</h2>
            <p className="text-[#A0A0A5] max-w-xl mx-auto">Start free, scale as you grow. No hidden fees.</p>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {pricingTiers.map((tier, i) => (
              <motion.div
                key={i}
                custom={i}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                variants={fadeInUp}
                className={`relative p-6 rounded-xl border ${
                  tier.highlighted
                    ? 'bg-[#141415] border-[#2DD4A0] shadow-lg shadow-[#2DD4A0]/10'
                    : 'bg-[#0A0A0B] border-[#27272A]'
                }`}
              >
                {tier.highlighted && (
                  <div className="absolute -top-3 left-1/2 -translate-x-1/2 px-3 py-1 bg-[#2DD4A0] text-[#0A0A0B] text-xs font-semibold rounded-full">
                    Most Popular
                  </div>
                )}

                <h3 className="text-lg font-semibold mb-1">{tier.name}</h3>
                <p className="text-sm text-[#A0A0A5] mb-4">{tier.description}</p>

                <div className="mb-6">
                  <span className="text-4xl font-bold">{tier.price}</span>
                  <span className="text-[#A0A0A5]">{tier.period}</span>
                </div>

                <ul className="space-y-3 mb-6">
                  {tier.features.map((feature, fi) => (
                    <li key={fi} className="flex items-center gap-2 text-sm">
                      <Check className="w-4 h-4 text-[#2DD4A0] flex-shrink-0" />
                      <span className="text-[#A0A0A5]">{feature}</span>
                    </li>
                  ))}
                </ul>

                <button
                  onClick={() => navigate(tier.name === 'Enterprise' ? '/register' : '/register')}
                  className={`w-full py-3 rounded-full font-semibold transition-all ${
                    tier.highlighted
                      ? 'bg-[#2DD4A0] text-[#0A0A0B] hover:bg-[#25c090]'
                      : 'border border-[#27272A] text-white hover:bg-[#27272A]'
                  }`}
                >
                  {tier.cta}
                </button>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-6">
        <div className="max-w-3xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-3xl md:text-5xl font-bold mb-6">Ready to Find Your First Winning Product?</h2>
            <p className="text-lg text-[#A0A0A5] mb-8">
              Join thousands of dropshippers using AdLongevity to discover profitable products every day.
            </p>
            <button
              onClick={() => navigate('/register')}
              className="px-8 py-4 bg-[#2DD4A0] text-[#0A0A0B] font-semibold rounded-full hover:bg-[#25c090] transition-all flex items-center gap-2 mx-auto text-lg"
            >
              Get Started Free
              <ArrowRight className="w-5 h-5" />
            </button>
          </motion.div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 px-6 border-t border-[#27272A]">
        <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-2">
            <div className="w-6 h-6 bg-[#2DD4A0] rounded flex items-center justify-center">
              <Zap className="w-4 h-4 text-[#0A0A0B]" />
            </div>
            <span className="font-semibold">AdLongevity</span>
          </div>
          <p className="text-sm text-[#A0A0A5]">
            &copy; 2025 AdLongevity. All rights reserved.
          </p>
          <div className="flex items-center gap-6 text-sm text-[#A0A0A5]">
            <button className="hover:text-white transition-colors">Privacy</button>
            <button className="hover:text-white transition-colors">Terms</button>
            <button className="hover:text-white transition-colors">Support</button>
          </div>
        </div>
      </footer>
    </div>
  );
}
