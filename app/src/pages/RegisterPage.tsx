import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuthStore } from '@/store/authStore';
import { Zap, Eye, EyeOff, ArrowRight, Mail, Lock, User } from 'lucide-react';
import { motion } from 'framer-motion';

export default function RegisterPage() {
  const navigate = useNavigate();
  const { register, isLoading } = useAuthStore();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [agreed, setAgreed] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    if (!name || !email || !password) {
      setError('Please fill in all fields');
      return;
    }
    if (password.length < 6) {
      setError('Password must be at least 6 characters');
      return;
    }
    if (!agreed) {
      setError('Please agree to the terms');
      return;
    }

    const success = await register(name, email, password);
    if (success) {
      navigate('/dashboard');
    } else {
      setError('Registration failed. Please try again.');
    }
  };

  return (
    <div className="min-h-screen bg-[#0A0A0B] text-white flex items-center justify-center p-6">
      {/* Background gradient */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-1/4 right-1/4 w-96 h-96 bg-[#2DD4A0]/5 rounded-full blur-3xl" />
        <div className="absolute bottom-1/4 left-1/4 w-96 h-96 bg-[#C4A77D]/5 rounded-full blur-3xl" />
      </div>

      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
        className="w-full max-w-md relative z-10"
      >
        {/* Logo */}
        <div className="flex items-center justify-center gap-2 mb-8">
          <div className="w-10 h-10 bg-[#2DD4A0] rounded-lg flex items-center justify-center">
            <Zap className="w-6 h-6 text-[#0A0A0B]" />
          </div>
          <span className="text-xl font-bold">AdLongevity</span>
        </div>

        <div className="bg-[#141415] border border-[#27272A] rounded-2xl p-8">
          <h1 className="text-2xl font-bold text-center mb-2">Create Account</h1>
          <p className="text-sm text-[#A0A0A5] text-center mb-8">
            Start your 14-day free Pro trial today
          </p>

          {error && (
            <div className="mb-4 p-3 bg-[#FF4D4D]/10 border border-[#FF4D4D]/20 rounded-lg text-sm text-[#FF4D4D]">
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-5">
            {/* Name */}
            <div>
              <label className="block text-sm font-medium mb-2">Full Name</label>
              <div className="relative">
                <User className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[#A0A0A5]" />
                <input
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Alex Chen"
                  className="w-full bg-[#0A0A0B] border border-[#27272A] rounded-lg pl-10 pr-4 py-3 text-sm text-white placeholder-[#A0A0A5] outline-none focus:border-[#2DD4A0] transition-colors"
                />
              </div>
            </div>

            {/* Email */}
            <div>
              <label className="block text-sm font-medium mb-2">Email</label>
              <div className="relative">
                <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[#A0A0A5]" />
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@example.com"
                  className="w-full bg-[#0A0A0B] border border-[#27272A] rounded-lg pl-10 pr-4 py-3 text-sm text-white placeholder-[#A0A0A5] outline-none focus:border-[#2DD4A0] transition-colors"
                />
              </div>
            </div>

            {/* Password */}
            <div>
              <label className="block text-sm font-medium mb-2">Password</label>
              <div className="relative">
                <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[#A0A0A5]" />
                <input
                  type={showPassword ? 'text' : 'password'}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Min 6 characters"
                  className="w-full bg-[#0A0A0B] border border-[#27272A] rounded-lg pl-10 pr-10 py-3 text-sm text-white placeholder-[#A0A0A5] outline-none focus:border-[#2DD4A0] transition-colors"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-[#A0A0A5] hover:text-white transition-colors"
                >
                  {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>
            </div>

            {/* Terms */}
            <label className="flex items-start gap-3 cursor-pointer">
              <input
                type="checkbox"
                checked={agreed}
                onChange={(e) => setAgreed(e.target.checked)}
                className="w-4 h-4 mt-0.5 rounded border-[#27272A] bg-[#0A0A0B] text-[#2DD4A0] focus:ring-[#2DD4A0]"
              />
              <span className="text-xs text-[#A0A0A5]">
                I agree to the{' '}
                <button type="button" className="text-[#2DD4A0] hover:underline">Terms of Service</button>
                {' '}and{' '}
                <button type="button" className="text-[#2DD4A0] hover:underline">Privacy Policy</button>
              </span>
            </label>

            <button
              type="submit"
              disabled={isLoading}
              className="w-full py-3 bg-[#2DD4A0] text-[#0A0A0B] font-semibold rounded-full hover:bg-[#25c090] transition-all flex items-center justify-center gap-2 disabled:opacity-50"
            >
              {isLoading ? (
                <div className="w-5 h-5 border-2 border-[#0A0A0B] border-t-transparent rounded-full animate-spin" />
              ) : (
                <>
                  Create Account
                  <ArrowRight className="w-4 h-4" />
                </>
              )}
            </button>
          </form>

          <div className="mt-6 text-center">
            <p className="text-sm text-[#A0A0A5]">
              Already have an account?{' '}
              <button
                onClick={() => navigate('/login')}
                className="text-[#2DD4A0] hover:underline font-medium"
              >
                Sign In
              </button>
            </p>
          </div>
        </div>

        <button
          onClick={() => navigate('/')}
          className="w-full mt-4 text-sm text-[#A0A0A5] hover:text-white transition-colors"
        >
          &larr; Back to home
        </button>
      </motion.div>
    </div>
  );
}
