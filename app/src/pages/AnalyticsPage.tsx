import { useState } from 'react';
import { motion } from 'framer-motion';
import {
  TrendingUp, DollarSign, ShoppingBag, Target,
  ArrowUpRight, ArrowDownRight
} from 'lucide-react';
import { formatCurrency } from '@/lib/algorithms';
import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
  PieChart, Pie, Cell, Legend,
} from 'recharts';

const fadeInUp = {
  hidden: { opacity: 0, y: 20 },
  visible: (i: number) => ({
    opacity: 1, y: 0,
    transition: { delay: i * 0.08, duration: 0.5, ease: [0.16, 1, 0.3, 1] as const },
  }),
};

const monthlyData = [
  { month: 'Jan', revenue: 3200, adSpend: 1200, profit: 2000 },
  { month: 'Feb', revenue: 4100, adSpend: 1400, profit: 2700 },
  { month: 'Mar', revenue: 3800, adSpend: 1100, profit: 2700 },
  { month: 'Apr', revenue: 5200, adSpend: 1800, profit: 3400 },
  { month: 'May', revenue: 6100, adSpend: 2100, profit: 4000 },
];

const categoryData = [
  { name: 'Electronics', value: 35, color: '#2DD4A0' },
  { name: 'Home & Office', value: 25, color: '#C4A77D' },
  { name: 'Health & Fitness', value: 20, color: '#3B82F6' },
  { name: 'Kitchen', value: 12, color: '#F59E0B' },
  { name: 'Outdoor', value: 8, color: '#8B5CF6' },
];

const topProducts = [
  { name: 'LED Desk Lamp', sales: 124, revenue: 4956, roas: 4.2 },
  { name: 'Bluetooth Speaker', sales: 98, revenue: 4899, roas: 3.8 },
  { name: 'Security Camera', sales: 87, revenue: 4356, roas: 3.5 },
  { name: 'Fitness Tracker', sales: 76, revenue: 3040, roas: 3.2 },
  { name: 'Headphones', sales: 65, revenue: 3245, roas: 2.9 },
];

export default function AnalyticsPage() {
  const [timeRange, setTimeRange] = useState('7d');

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold">Analytics</h1>
          <p className="text-sm text-[#A0A0A5] mt-1">Track your performance and optimize your strategy</p>
        </div>
        <div className="flex items-center gap-2 bg-[#141415] border border-[#27272A] rounded-lg overflow-hidden">
          {['7d', '30d', '90d', '1y'].map((range) => (
            <button
              key={range}
              onClick={() => setTimeRange(range)}
              className={`px-4 py-2 text-sm font-medium transition-colors ${
                timeRange === range
                  ? 'bg-[#27272A] text-white'
                  : 'text-[#A0A0A5] hover:text-white'
              }`}
            >
              {range === '7d' ? '7 Days' : range === '30d' ? '30 Days' : range === '90d' ? '90 Days' : '1 Year'}
            </button>
          ))}
        </div>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {[
          {
            label: 'Total Revenue',
            value: '$24,450',
            change: '+18.2%',
            positive: true,
            icon: DollarSign,
          },
          {
            label: 'Total Orders',
            value: '450',
            change: '+12.5%',
            positive: true,
            icon: ShoppingBag,
          },
          {
            label: 'Conversion Rate',
            value: '3.24%',
            change: '+0.8%',
            positive: true,
            icon: Target,
          },
          {
            label: 'Avg ROAS',
            value: '3.52',
            change: '-0.3%',
            positive: false,
            icon: TrendingUp,
          },
        ].map((kpi, i) => (
          <motion.div
            key={i}
            custom={i}
            initial="hidden"
            animate="visible"
            variants={fadeInUp}
            className="bg-[#141415] border border-[#27272A] rounded-xl p-5"
          >
            <div className="flex items-center justify-between mb-3">
              <span className="text-xs text-[#A0A0A5] uppercase tracking-wider">{kpi.label}</span>
              <div className="w-8 h-8 bg-[#2DD4A0]/10 rounded-lg flex items-center justify-center">
                <kpi.icon className="w-4 h-4 text-[#2DD4A0]" />
              </div>
            </div>
            <p className="text-2xl font-bold">{kpi.value}</p>
            <div className="flex items-center gap-1 mt-2">
              {kpi.positive ? (
                <ArrowUpRight className="w-3 h-3 text-[#2DD4A0]" />
              ) : (
                <ArrowDownRight className="w-3 h-3 text-[#FF4D4D]" />
              )}
              <span className={`text-xs font-medium ${kpi.positive ? 'text-[#2DD4A0]' : 'text-[#FF4D4D]'}`}>
                {kpi.change}
              </span>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Charts Row */}
      <div className="grid lg:grid-cols-3 gap-6">
        {/* Revenue Chart */}
        <motion.div
          custom={4}
          initial="hidden"
          animate="visible"
          variants={fadeInUp}
          className="lg:col-span-2 bg-[#141415] border border-[#27272A] rounded-xl p-6"
        >
          <div className="flex items-center justify-between mb-6">
            <div>
              <h3 className="text-lg font-semibold">Revenue vs Ad Spend</h3>
              <p className="text-xs text-[#A0A0A5]">Compare your revenue against advertising costs</p>
            </div>
          </div>
          <div className="h-72">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={monthlyData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#27272A" />
                <XAxis dataKey="month" stroke="#A0A0A5" fontSize={12} />
                <YAxis stroke="#A0A0A5" fontSize={12} tickFormatter={(v) => `$${v}`} />
                <Tooltip
                  contentStyle={{
                    backgroundColor: '#141415',
                    border: '1px solid #27272A',
                    borderRadius: '8px',
                    color: '#fff',
                  }}
                  formatter={(value: number) => [formatCurrency(value)]}
                />
                <Legend />
                <Bar dataKey="revenue" name="Revenue" fill="#2DD4A0" radius={[4, 4, 0, 0]} />
                <Bar dataKey="adSpend" name="Ad Spend" fill="#FF4D4D" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </motion.div>

        {/* Category Breakdown */}
        <motion.div
          custom={5}
          initial="hidden"
          animate="visible"
          variants={fadeInUp}
          className="bg-[#141415] border border-[#27272A] rounded-xl p-6"
        >
          <h3 className="text-lg font-semibold mb-1">Sales by Category</h3>
          <p className="text-xs text-[#A0A0A5] mb-6">Revenue distribution across niches</p>
          <div className="h-48">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={categoryData}
                  cx="50%"
                  cy="50%"
                  innerRadius={50}
                  outerRadius={80}
                  dataKey="value"
                  stroke="none"
                >
                  {categoryData.map((entry, i) => (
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
                />
              </PieChart>
            </ResponsiveContainer>
          </div>
          <div className="space-y-2 mt-4">
            {categoryData.map((cat, i) => (
              <div key={i} className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full" style={{ backgroundColor: cat.color }} />
                  <span className="text-xs text-[#A0A0A5]">{cat.name}</span>
                </div>
                <span className="text-xs font-medium">{cat.value}%</span>
              </div>
            ))}
          </div>
        </motion.div>
      </div>

      {/* Top Products Table */}
      <motion.div
        custom={6}
        initial="hidden"
        animate="visible"
        variants={fadeInUp}
        className="bg-[#141415] border border-[#27272A] rounded-xl p-6"
      >
        <h3 className="text-lg font-semibold mb-1">Top Performing Products</h3>
        <p className="text-xs text-[#A0A0A5] mb-4">Your best sellers by revenue and ROAS</p>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-[#27272A]">
                <th className="text-left py-3 px-4 text-xs font-medium text-[#A0A0A5] uppercase tracking-wider">Product</th>
                <th className="text-right py-3 px-4 text-xs font-medium text-[#A0A0A5] uppercase tracking-wider">Sales</th>
                <th className="text-right py-3 px-4 text-xs font-medium text-[#A0A0A5] uppercase tracking-wider">Revenue</th>
                <th className="text-right py-3 px-4 text-xs font-medium text-[#A0A0A5] uppercase tracking-wider">ROAS</th>
                <th className="text-right py-3 px-4 text-xs font-medium text-[#A0A0A5] uppercase tracking-wider">Status</th>
              </tr>
            </thead>
            <tbody>
              {topProducts.map((product, i) => (
                <tr key={i} className="border-b border-[#27272A]/50 hover:bg-[#0A0A0B] transition-colors">
                  <td className="py-3 px-4">
                    <div className="flex items-center gap-3">
                      <span className="text-sm font-medium text-[#A0A0A5] w-6">#{i + 1}</span>
                      <span className="text-sm font-medium">{product.name}</span>
                    </div>
                  </td>
                  <td className="text-right py-3 px-4 text-sm">{product.sales}</td>
                  <td className="text-right py-3 px-4 text-sm font-medium text-[#2DD4A0]">{formatCurrency(product.revenue)}</td>
                  <td className="text-right py-3 px-4">
                    <span className={`text-sm font-medium ${product.roas >= 3 ? 'text-[#2DD4A0]' : product.roas >= 2 ? 'text-[#C4A77D]' : 'text-[#FF4D4D]'}`}>
                      {product.roas}x
                    </span>
                  </td>
                  <td className="text-right py-3 px-4">
                    <span className="px-2.5 py-1 bg-[#2DD4A0]/10 text-[#2DD4A0] text-xs rounded-full">
                      Active
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </motion.div>
    </div>
  );
}
