import { useState } from 'react';
import { motion } from 'framer-motion';
import {
  User, CreditCard, Bell, Shield, Zap, Check, Sparkles,
  TrendingUp, Image, ShoppingBag, FileText, Users, Globe,
  ChevronRight, Lock, Eye, EyeOff
} from 'lucide-react';
import { useAuthStore } from '@/store/authStore';
import { tierFeatures, currentUser } from '@/lib/mockData';

const tabs = [
  { id: 'profile', label: 'Profile', icon: User },
  { id: 'billing', label: 'Billing & Plan', icon: CreditCard },
  { id: 'notifications', label: 'Notifications', icon: Bell },
  { id: 'security', label: 'Security', icon: Shield },
];

const plans = [
  {
    name: 'Free',
    price: '$0',
    period: '/mo',
    description: 'Get started with basic research',
    icon: Zap,
    color: '#A0A0A5',
    features: ['5 searches/day', '10 AI messages', '3 images/mo', '2 listings/mo'],
    current: false,
  },
  {
    name: 'Pro',
    price: '$29',
    period: '/mo',
    description: 'Power tools for serious dropshippers',
    icon: Sparkles,
    color: '#C4A77D',
    features: ['Unlimited searches', 'Unlimited AI messages', '50 images/mo', '100 listings/mo', 'Daily trend reports'],
    current: true,
  },
  {
    name: 'Enterprise',
    price: '$99',
    period: '/mo',
    description: 'Scale with team features',
    icon: Shield,
    color: '#2DD4A0',
    features: ['Everything in Pro', 'Unlimited everything', '5 team members', 'API access', 'Priority support'],
    current: false,
  },
];

export default function SettingsPage() {
  const { user, updateUser } = useAuthStore();
  const [activeTab, setActiveTab] = useState('profile');
  const [showApiKey, setShowApiKey] = useState(false);
  const [notifications, setNotifications] = useState({
    email: true,
    productAlerts: true,
    weeklyReport: true,
    newFeatures: false,
  });

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-bold">Settings</h1>
        <p className="text-sm text-[#A0A0A5] mt-1">Manage your account and preferences</p>
      </div>

      <div className="flex flex-col lg:flex-row gap-6">
        {/* Sidebar Tabs */}
        <div className="lg:w-64 space-y-1">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg text-sm font-medium transition-all ${
                activeTab === tab.id
                  ? 'bg-[#27272A] text-white'
                  : 'text-[#A0A0A5] hover:text-white hover:bg-[#1A1A1C]'
              }`}
            >
              <tab.icon className="w-4 h-4" />
              {tab.label}
            </button>
          ))}
        </div>

        {/* Content */}
        <div className="flex-1">
          {activeTab === 'profile' && (
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="bg-[#141415] border border-[#27272A] rounded-xl p-6 space-y-6"
            >
              <h2 className="text-lg font-semibold">Profile Information</h2>

              <div className="flex items-center gap-4">
                <div className="w-16 h-16 rounded-full bg-[#2DD4A0] flex items-center justify-center text-xl font-bold text-[#0A0A0B]">
                  {user?.fullName?.charAt(0) || 'U'}
                </div>
                <div>
                  <p className="font-medium">{user?.fullName}</p>
                  <p className="text-sm text-[#A0A0A5]">{user?.email}</p>
                  <span className="inline-block mt-1 px-2 py-0.5 bg-[#C4A77D]/10 text-[#C4A77D] text-xs rounded-full capitalize">
                    {user?.role} Plan
                  </span>
                </div>
              </div>

              <div className="grid md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium mb-2">Full Name</label>
                  <input
                    type="text"
                    defaultValue={user?.fullName}
                    className="w-full bg-[#0A0A0B] border border-[#27272A] rounded-lg px-4 py-2.5 text-sm text-white outline-none focus:border-[#2DD4A0]"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-2">Email</label>
                  <input
                    type="email"
                    defaultValue={user?.email}
                    className="w-full bg-[#0A0A0B] border border-[#27272A] rounded-lg px-4 py-2.5 text-sm text-white outline-none focus:border-[#2DD4A0]"
                  />
                </div>
              </div>

              <div className="flex justify-end">
                <button className="px-6 py-2.5 bg-[#2DD4A0] text-[#0A0A0B] font-semibold rounded-full hover:bg-[#25c090] transition-colors">
                  Save Changes
                </button>
              </div>
            </motion.div>
          )}

          {activeTab === 'billing' && (
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="space-y-6"
            >
              {/* Current Plan */}
              <div className="bg-[#141415] border border-[#27272A] rounded-xl p-6">
                <h2 className="text-lg font-semibold mb-4">Current Plan</h2>
                <div className="flex items-center justify-between p-4 bg-[#C4A77D]/5 border border-[#C4A77D]/20 rounded-lg">
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 bg-[#C4A77D]/10 rounded-xl flex items-center justify-center">
                      <Sparkles className="w-6 h-6 text-[#C4A77D]" />
                    </div>
                    <div>
                      <p className="font-semibold">Pro Plan</p>
                      <p className="text-sm text-[#A0A0A5]">$29/month &middot; Renews on Dec 31, 2026</p>
                    </div>
                  </div>
                  <button className="px-4 py-2 border border-[#27272A] rounded-full text-sm hover:bg-[#27272A] transition-colors">
                    Cancel Plan
                  </button>
                </div>
              </div>

              {/* Plans */}
              <div className="grid md:grid-cols-3 gap-4">
                {plans.map((plan, i) => (
                  <div
                    key={i}
                    className={`p-5 rounded-xl border ${
                      plan.current
                        ? 'bg-[#141415] border-[#C4A77D]'
                        : 'bg-[#0A0A0B] border-[#27272A]'
                    }`}
                  >
                    <div className="flex items-center gap-2 mb-3">
                      <plan.icon className="w-5 h-5" style={{ color: plan.color }} />
                      <span className="font-semibold">{plan.name}</span>
                    </div>
                    <div className="mb-3">
                      <span className="text-2xl font-bold">{plan.price}</span>
                      <span className="text-[#A0A0A5]">{plan.period}</span>
                    </div>
                    <p className="text-xs text-[#A0A0A5] mb-4">{plan.description}</p>
                    <ul className="space-y-2 mb-4">
                      {plan.features.map((feature, fi) => (
                        <li key={fi} className="flex items-center gap-2 text-xs text-[#A0A0A5]">
                          <Check className="w-3 h-3 text-[#2DD4A0]" />
                          {feature}
                        </li>
                      ))}
                    </ul>
                    {plan.current ? (
                      <button className="w-full py-2 bg-[#C4A77D]/10 text-[#C4A77D] text-sm font-medium rounded-lg cursor-default">
                        Current Plan
                      </button>
                    ) : (
                      <button className="w-full py-2 bg-[#27272A] text-white text-sm font-medium rounded-lg hover:bg-[#202024] transition-colors">
                        Upgrade
                      </button>
                    )}
                  </div>
                ))}
              </div>

              {/* Feature Comparison */}
              <div className="bg-[#141415] border border-[#27272A] rounded-xl p-6">
                <h3 className="text-sm font-semibold mb-4">Feature Comparison</h3>
                <div className="overflow-x-auto">
                  <table className="w-full">
                    <thead>
                      <tr className="border-b border-[#27272A]">
                        <th className="text-left py-2 px-3 text-xs font-medium text-[#A0A0A5]">Feature</th>
                        <th className="text-center py-2 px-3 text-xs font-medium text-[#A0A0A5]">Free</th>
                        <th className="text-center py-2 px-3 text-xs font-medium text-[#C4A77D]">Pro</th>
                        <th className="text-center py-2 px-3 text-xs font-medium text-[#2DD4A0]">Enterprise</th>
                      </tr>
                    </thead>
                    <tbody>
                      {tierFeatures.map((row, i) => (
                        <tr key={i} className="border-b border-[#27272A]/50">
                          <td className="py-2 px-3 text-sm">{row.feature}</td>
                          <td className="py-2 px-3 text-sm text-center text-[#A0A0A5]">{row.free}</td>
                          <td className="py-2 px-3 text-sm text-center text-[#C4A77D]">{row.pro}</td>
                          <td className="py-2 px-3 text-sm text-center text-[#2DD4A0]">{row.enterprise}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </motion.div>
          )}

          {activeTab === 'notifications' && (
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="bg-[#141415] border border-[#27272A] rounded-xl p-6 space-y-6"
            >
              <h2 className="text-lg font-semibold">Notification Preferences</h2>

              {[
                { key: 'email' as const, label: 'Email Notifications', desc: 'Receive updates about your account via email' },
                { key: 'productAlerts' as const, label: 'Product Alerts', desc: 'Get notified when new winning products match your criteria' },
                { key: 'weeklyReport' as const, label: 'Weekly Reports', desc: 'Receive a summary of your performance every week' },
                { key: 'newFeatures' as const, label: 'New Features', desc: 'Be the first to know about new tools and updates' },
              ].map((item) => (
                <div key={item.key} className="flex items-center justify-between py-3 border-b border-[#27272A]/50">
                  <div>
                    <p className="text-sm font-medium">{item.label}</p>
                    <p className="text-xs text-[#A0A0A5]">{item.desc}</p>
                  </div>
                  <button
                    onClick={() => setNotifications(prev => ({ ...prev, [item.key]: !prev[item.key] }))}
                    className={`w-11 h-6 rounded-full transition-colors relative ${
                      notifications[item.key] ? 'bg-[#2DD4A0]' : 'bg-[#27272A]'
                    }`}
                  >
                    <span className={`absolute top-0.5 w-5 h-5 bg-white rounded-full transition-transform ${
                      notifications[item.key] ? 'translate-x-5.5' : 'translate-x-0.5'
                    }`} style={{ transform: notifications[item.key] ? 'translateX(20px)' : 'translateX(2px)' }} />
                  </button>
                </div>
              ))}
            </motion.div>
          )}

          {activeTab === 'security' && (
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="space-y-6"
            >
              <div className="bg-[#141415] border border-[#27272A] rounded-xl p-6 space-y-6">
                <h2 className="text-lg font-semibold">Security</h2>

                <div>
                  <label className="block text-sm font-medium mb-2">Change Password</label>
                  <div className="space-y-3">
                    <input
                      type="password"
                      placeholder="Current password"
                      className="w-full bg-[#0A0A0B] border border-[#27272A] rounded-lg px-4 py-2.5 text-sm text-white placeholder-[#A0A0A5] outline-none"
                    />
                    <input
                      type="password"
                      placeholder="New password"
                      className="w-full bg-[#0A0A0B] border border-[#27272A] rounded-lg px-4 py-2.5 text-sm text-white placeholder-[#A0A0A5] outline-none"
                    />
                  </div>
                  <button className="mt-3 px-4 py-2 bg-[#27272A] text-sm rounded-lg hover:bg-[#202024] transition-colors">
                    Update Password
                  </button>
                </div>
              </div>

              <div className="bg-[#141415] border border-[#27272A] rounded-xl p-6 space-y-4">
                <h3 className="text-sm font-semibold">API Key</h3>
                <p className="text-xs text-[#A0A0A5]">Use this key to access the AdLongevity API (Enterprise only)</p>
                <div className="flex items-center gap-3">
                  <div className="flex-1 relative">
                    <input
                      type={showApiKey ? 'text' : 'password'}
                      value="adl_live_xxxxxxxxxxxxxxxxxxxx"
                      readOnly
                      className="w-full bg-[#0A0A0B] border border-[#27272A] rounded-lg px-4 py-2.5 text-sm text-[#A0A0A5] outline-none"
                    />
                  </div>
                  <button
                    onClick={() => setShowApiKey(!showApiKey)}
                    className="w-10 h-10 bg-[#27272A] rounded-lg flex items-center justify-center hover:bg-[#202024] transition-colors"
                  >
                    {showApiKey ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                  </button>
                  <button className="px-4 py-2.5 bg-[#27272A] rounded-lg text-sm hover:bg-[#202024] transition-colors">
                    Regenerate
                  </button>
                </div>
              </div>
            </motion.div>
          )}
        </div>
      </div>
    </div>
  );
}
