import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  Eye, EyeOff, TrendingUp, TrendingDown,
  Search, Sparkles, ChevronRight, Activity, DollarSign,
  Package, ShoppingBag
} from 'lucide-react';
import { dashboardMetrics } from '@/lib/mockData';
import { formatCurrency } from '@/lib/algorithms';
import {
  AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
} from 'recharts';

const fadeInUp = {
  hidden: { opacity: 0, y: 20 },
  visible: (i: number) => ({
    opacity: 1, y: 0,
    transition: { delay: i * 0.08, duration: 0.5, ease: [0.16, 1, 0.3, 1] as const },
  }),
};

export default function HomeDashboard() {
  const navigate = useNavigate();
  const [showBalance, setShowBalance] = useState(true);
  const metrics = dashboardMetrics;

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold">Dashboard Overview</h1>
          <p className="text-sm text-[#A0A0A5] mt-1">Track your dropshipping performance at a glance</p>
        </div>
        <button
          onClick={() => navigate('/dashboard/products')}
          className="px-4 py-2 bg-[#2DD4A0] text-[#0A0A0B] text-sm font-semibold rounded-full hover:bg-[#25c090] transition-colors flex items-center gap-2"
        >
          <Search className="w-4 h-4" />
          Find Products
        </button>
      </div>

      {/* Metric Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {[
          {
            label: 'Total Balance',
            value: showBalance ? formatCurrency(metrics.totalBalance) : '****',
            icon: DollarSign,
            change: '+12.5%',
            positive: true,
            action: () => setShowBalance(!showBalance),
          },
          {
            label: 'Total Earnings',
            value: formatCurrency(metrics.totalEarnings),
            icon: TrendingUp,
            change: '+23.1%',
            positive: true,
          },
          {
            label: 'Total Spent',
            value: formatCurrency(metrics.totalSpent),
            icon: TrendingDown,
            change: '-5.2%',
            positive: false,
          },
          {
            label: 'Avg Margin',
            value: `${metrics.avgProfitMargin}%`,
            icon: Activity,
            change: '+3.4%',
            positive: true,
          },
        ].map((card, i) => (
          <motion.div
            key={i}
            custom={i}
            initial="hidden"
            animate="visible"
            variants={fadeInUp}
            className="bg-[#141415] border border-[#27272A] rounded-xl p-5 hover:border-[#2DD4A0]/20 transition-colors"
          >
            <div className="flex items-start justify-between mb-3">
              <span className="text-xs text-[#A0A0A5] uppercase tracking-wider">{card.label}</span>
              <div className="flex items-center gap-2">
                {card.action && (
                  <button onClick={card.action} className="text-[#A0A0A5] hover:text-white transition-colors">
                    {showBalance ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                  </button>
                )}
                <div className="w-8 h-8 bg-[#2DD4A0]/10 rounded-lg flex items-center justify-center">
                  <card.icon className="w-4 h-4 text-[#2DD4A0]" />
                </div>
              </div>
            </div>
            <p className="text-2xl font-bold">{card.value}</p>
            <div className="flex items-center gap-1 mt-2">
              {card.positive ? (
                <TrendingUp className="w-3 h-3 text-[#2DD4A0]" />
              ) : (
                <TrendingDown className="w-3 h-3 text-[#FF4D4D]" />
              )}
              <span className={`text-xs font-medium ${card.positive ? 'text-[#2DD4A0]' : 'text-[#FF4D4D]'}`}>
                {card.change}
              </span>
              <span className="text-xs text-[#A0A0A5]">vs last week</span>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Main Content Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Earnings Chart - Left Column (2/3) */}
        <motion.div
          custom={4}
          initial="hidden"
          animate="visible"
          variants={fadeInUp}
          className="lg:col-span-2 bg-[#141415] border border-[#27272A] rounded-xl p-6"
        >
          <div className="flex items-center justify-between mb-6">
            <div>
              <h2 className="text-lg font-semibold">Earnings Analytics</h2>
              <p className="text-xs text-[#A0A0A5]">Revenue trend over the past 7 days</p>
            </div>
            <select className="bg-[#0A0A0B] border border-[#27272A] rounded-lg px-3 py-2 text-sm text-[#A0A0A5] outline-none">
              <option>This Week</option>
              <option>Last Week</option>
              <option>This Month</option>
            </select>
          </div>

          <div className="h-72">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={metrics.weeklyEarnings}>
                <defs>
                  <linearGradient id="colorEarnings" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#2DD4A0" stopOpacity={0.3} />
                    <stop offset="95%" stopColor="#2DD4A0" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#27272A" />
                <XAxis dataKey="day" stroke="#A0A0A5" fontSize={12} />
                <YAxis stroke="#A0A0A5" fontSize={12} tickFormatter={(v) => `$${v}`} />
                <Tooltip
                  contentStyle={{
                    backgroundColor: '#141415',
                    border: '1px solid #27272A',
                    borderRadius: '8px',
                    color: '#fff',
                  }}
                  formatter={(value: number) => [formatCurrency(value), 'Earnings']}
                />
                <Area
                  type="monotone"
                  dataKey="amount"
                  stroke="#2DD4A0"
                  strokeWidth={2}
                  fillOpacity={1}
                  fill="url(#colorEarnings)"
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </motion.div>

        {/* Right Sidebar */}
        <div className="space-y-6">
          {/* Active Workflow */}
          <motion.div
            custom={5}
            initial="hidden"
            animate="visible"
            variants={fadeInUp}
            className="bg-[#141415] border border-[#27272A] rounded-xl p-5"
          >
            <h3 className="text-sm font-semibold uppercase tracking-wider mb-4">Active Workflow</h3>
            <div className="space-y-3">
              {[
                { label: 'Draft', count: 20, color: '#F59E0B' },
                { label: 'Listed', count: 14, color: '#2DD4A0' },
                { label: 'Payout', count: 5, color: '#3B82F6' },
              ].map((item, i) => (
                <button
                  key={i}
                  onClick={() => navigate('/dashboard/pipeline')}
                  className="w-full flex items-center justify-between p-3 bg-[#0A0A0B] rounded-lg hover:bg-[#202024] transition-colors"
                >
                  <div className="flex items-center gap-3">
                    <span className="w-2 h-2 rounded-full" style={{ backgroundColor: item.color }} />
                    <span className="text-sm">{item.label}</span>
                  </div>
                  <span className="text-sm font-semibold" style={{ color: item.color }}>
                    {String(item.count).padStart(2, '0')}
                  </span>
                </button>
              ))}
            </div>
          </motion.div>

          {/* Quick Actions */}
          <motion.div
            custom={6}
            initial="hidden"
            animate="visible"
            variants={fadeInUp}
            className="bg-[#141415] border border-[#27272A] rounded-xl p-5"
          >
            <h3 className="text-sm font-semibold uppercase tracking-wider mb-4">Quick Actions</h3>
            <div className="space-y-2">
              {[
                { icon: Search, label: 'Search Products', path: '/dashboard/products', color: '#2DD4A0' },
                { icon: Sparkles, label: 'AI Chat Assistant', path: '/dashboard/ai-chat', color: '#C4A77D' },
                { icon: ShoppingBag, label: 'Create Listing', path: '/dashboard/create-listing', color: '#3B82F6' },
              ].map((action, i) => (
                <button
                  key={i}
                  onClick={() => navigate(action.path)}
                  className="w-full flex items-center gap-3 p-3 bg-[#0A0A0B] rounded-lg hover:bg-[#202024] transition-colors group"
                >
                  <div className="w-8 h-8 rounded-lg flex items-center justify-center" style={{ backgroundColor: `${action.color}15` }}>
                    <action.icon className="w-4 h-4" style={{ color: action.color }} />
                  </div>
                  <span className="text-sm flex-1 text-left">{action.label}</span>
                  <ChevronRight className="w-4 h-4 text-[#A0A0A5] group-hover:text-white transition-colors" />
                </button>
              ))}
            </div>
          </motion.div>

          {/* Recent Activity */}
          <motion.div
            custom={7}
            initial="hidden"
            animate="visible"
            variants={fadeInUp}
            className="bg-[#141415] border border-[#27272A] rounded-xl p-5"
          >
            <h3 className="text-sm font-semibold uppercase tracking-wider mb-4">Recent Activity</h3>
            <div className="space-y-3">
              {[
                { text: 'New product saved: LED Desk Lamp', time: '2 min ago', icon: Package },
                { text: 'Listing published: Bluetooth Speaker', time: '15 min ago', icon: ShoppingBag },
                { text: 'AI analysis complete for 3 products', time: '1 hour ago', icon: Sparkles },
                { text: 'Profit margin updated: +12%', time: '3 hours ago', icon: TrendingUp },
              ].map((activity, i) => (
                <div key={i} className="flex items-start gap-3">
                  <div className="w-7 h-7 bg-[#202024] rounded-lg flex items-center justify-center flex-shrink-0 mt-0.5">
                    <activity.icon className="w-3.5 h-3.5 text-[#A0A0A5]" />
                  </div>
                  <div>
                    <p className="text-xs text-white">{activity.text}</p>
                    <p className="text-xs text-[#A0A0A5] mt-0.5">{activity.time}</p>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
