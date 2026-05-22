import { useState, useRef, useEffect } from 'react';
import { motion } from 'framer-motion';
import {
  Send, Sparkles, User, Loader2, Copy, Check,
  TrendingUp, ShoppingBag, DollarSign, BarChart3,
} from 'lucide-react';
import type { ChatMessage } from '@/types';
import { initialChatMessages } from '@/lib/mockData';

const suggestionPrompts = [
  { icon: TrendingUp, label: 'Find winning products', prompt: 'What are the hottest trending products this week for dropshipping?' },
  { icon: DollarSign, label: 'Calculate margins', prompt: 'How do I calculate profit margins for a $15 product selling at $45?' },
  { icon: ShoppingBag, label: 'Write listing copy', prompt: 'Write a compelling Facebook Marketplace listing for a wireless charging desk lamp' },
  { icon: BarChart3, label: 'Analyze competition', prompt: 'What metrics should I track to measure ad performance?' },
];

const aiResponses: Record<string, string> = {
  'What are the hottest trending products this week for dropshipping?':
    'Based on current Meta Ad Library data and longevity scores, here are the top trending products this week:\n\n1. **Smart Home Security Cameras** - Ad longevity averaging 82+ days, high engagement from homeowners\n2. **Portable Bluetooth Speakers** - Consistent 90+ day runs, strong margins at 45-60%\n3. **LED Desk Lamps with Wireless Charging** - Workspace trend driving 100+ day campaigns\n4. **Fitness Tracker Watches** - Health consciousness post-holidays, 70+ day average runs\n5. **Collapsible Water Bottles** - Eco-travel niche growing, lower competition\n\nI recommend focusing on the security camera and speaker categories for the highest probability of success right now.',

  'How do I calculate profit margins for a $15 product selling at $45?':
    'Here is the margin breakdown for a $15 cost product at $45 selling price:\n\n**Revenue: $45.00**\n**Costs:**\n- Product Cost: $15.00\n- Platform Fee (5%): $2.25\n- Payment Processing (2.9% + $0.30): $1.61\n- Shipping Estimate: $7.99\n- Ad Spend Allocation: $5.00\n- Fulfillment: $3.50\n\n**Total Costs: $35.35**\n**Net Profit: $9.65**\n**Profit Margin: 21.4%**\n\nThis is a healthy margin. To improve it further, consider negotiating supplier costs below $12 or testing a $49.99 price point.',

  'Write a compelling Facebook Marketplace listing for a wireless charging desk lamp':
    '**Title:** Premium LED Desk Lamp with Wireless Charger - Transform Your Workspace\n\n**Description:**\n\nUpgrade your desk setup with this sleek 3-in-1 LED desk lamp featuring a built-in wireless charging pad! Perfect for home offices, dorms, and study spaces.\n\n✨ **Why You\'ll Love It:**\n✓ 10W fast wireless charging - compatible with all Qi-enabled phones\n✓ 3 color temperatures + 5 brightness levels\n✓ Eye-care technology reduces strain during long work sessions\n✓ Modern minimalist design fits any decor\n✓ Adjustable arm and head for perfect positioning\n\n📦 **What\'s Included:**\n- 1x LED Desk Lamp\n- 1x Power Adapter\n- 1x User Manual\n\n🚚 **FREE shipping within 3-5 business days!**\n\n💯 30-day money-back guarantee. Don\'t miss out - limited stock available!\n\n**Hashtags:** #DeskLamp #WirelessCharger #HomeOffice #WorkspaceGoals #TechGadgets #StudyEssentials #FreeShipping #DealOfTheDay',

  'What metrics should I track to measure ad performance?':
    'Here are the essential metrics every dropshipper should track for ad performance:\n\n**1. ROAS (Return on Ad Spend)**\nTarget: 3x or higher. This means every $1 spent returns $3 in revenue.\n\n**2. CPA (Cost Per Acquisition)**\nKeep this below 30% of your product selling price.\n\n**3. CTR (Click-Through Rate)**\nA good CTR on Facebook is 1-2%. Below 1% means your creative needs work.\n\n**4. Conversion Rate**\nE-commerce average is 2-3%. Top performers hit 5%+.\n\n**5. Frequency**\nKeep below 3 per week. Higher means ad fatigue.\n\n**6. Ad Longevity**\nThe #1 predictor of success. Ads running 60+ days indicate a winning product.\n\nI recommend checking your AdLongevity dashboard weekly to track these trends.',
};

export default function AIChatPage() {
  const [messages, setMessages] = useState<ChatMessage[]>(initialChatMessages);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const simulateAIResponse = async (userMessage: string) => {
    setIsLoading(true);

    // Find matching response or generate generic
    let responseText = aiResponses[userMessage];
    if (!responseText) {
      // Generic response for unmatched queries
      await new Promise(resolve => setTimeout(resolve, 1500));
      responseText = `I\'ve analyzed your query about "${userMessage}". Based on current market data and AdLongevity intelligence, here are my insights:\n\nThis is a competitive niche with moderate to high opportunity. I recommend starting with a test budget of $300-500, focusing on the 25-45 demographic. Monitor your ad longevity closely - products that sustain 30+ days typically have the highest scaling potential.\n\nWould you like me to dive deeper into any specific aspect, such as supplier recommendations, pricing strategy, or ad creative optimization?`;
    } else {
      await new Promise(resolve => setTimeout(resolve, 1200));
    }

    // Simulate streaming
    const streamingMsg: ChatMessage = {
      id: `msg-${Date.now()}`,
      role: 'assistant',
      content: '',
      timestamp: new Date().toISOString(),
      isStreaming: true,
    };

    setMessages(prev => [...prev, streamingMsg]);

    const words = responseText.split(' ');
    let currentContent = '';

    for (let i = 0; i < words.length; i++) {
      await new Promise(resolve => setTimeout(resolve, 30));
      currentContent += (i > 0 ? ' ' : '') + words[i];
      setMessages(prev =>
        prev.map(msg =>
          msg.id === streamingMsg.id
            ? { ...msg, content: currentContent }
            : msg
        )
      );
    }

    setMessages(prev =>
      prev.map(msg =>
        msg.id === streamingMsg.id
          ? { ...msg, isStreaming: false }
          : msg
      )
    );

    setIsLoading(false);
  };

  const handleSend = async () => {
    if (!input.trim() || isLoading) return;

    const userMsg: ChatMessage = {
      id: `msg-${Date.now()}`,
      role: 'user',
      content: input.trim(),
      timestamp: new Date().toISOString(),
    };

    setMessages(prev => [...prev, userMsg]);
    setInput('');
    await simulateAIResponse(input.trim());
  };

  const handleCopy = (content: string, id: string) => {
    navigator.clipboard.writeText(content);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  const handleSuggestion = async (prompt: string) => {
    const userMsg: ChatMessage = {
      id: `msg-${Date.now()}`,
      role: 'user',
      content: prompt,
      timestamp: new Date().toISOString(),
    };
    setMessages(prev => [...prev, userMsg]);
    await simulateAIResponse(prompt);
  };

  return (
    <div className="h-[calc(100vh-140px)] flex flex-col">
      {/* Header */}
      <div className="flex items-center gap-3 mb-4 pb-4 border-b border-[#27272A]">
        <div className="w-10 h-10 bg-[#C4A77D]/10 rounded-xl flex items-center justify-center">
          <Sparkles className="w-5 h-5 text-[#C4A77D]" />
        </div>
        <div>
          <h1 className="text-lg font-semibold">AI Assistant</h1>
          <div className="flex items-center gap-1.5">
            <span className="w-2 h-2 bg-[#2DD4A0] rounded-full animate-pulse" />
            <span className="text-xs text-[#A0A0A5]">Online - Powered by Gemini 2.5 Flash</span>
          </div>
        </div>
      </div>

      {/* Messages */}
      <div className="flex-1 overflow-y-auto space-y-4 pr-2">
        {messages.map((msg) => (
          <motion.div
            key={msg.id}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className={`flex gap-3 ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}
          >
            {msg.role === 'assistant' && (
              <div className="w-8 h-8 bg-[#C4A77D]/10 rounded-lg flex items-center justify-center flex-shrink-0 mt-1">
                <Sparkles className="w-4 h-4 text-[#C4A77D]" />
              </div>
            )}

            <div className={`max-w-[80%] ${msg.role === 'user' ? 'order-first' : ''}`}>
              <div
                className={`p-4 rounded-xl ${
                  msg.role === 'user'
                    ? 'bg-[#2DD4A0] text-[#0A0A0B]'
                    : 'bg-[#141415] border border-[#27272A] text-white'
                }`}
              >
                <div className="text-sm whitespace-pre-line leading-relaxed">
                  {msg.content}
                  {msg.isStreaming && (
                    <span className="inline-block w-2 h-4 bg-[#C4A77D] ml-1 animate-pulse" />
                  )}
                </div>
              </div>

              {msg.role === 'assistant' && !msg.isStreaming && (
                <button
                  onClick={() => handleCopy(msg.content, msg.id)}
                  className="mt-1.5 flex items-center gap-1 text-xs text-[#A0A0A5] hover:text-white transition-colors"
                >
                  {copiedId === msg.id ? (
                    <>
                      <Check className="w-3 h-3 text-[#2DD4A0]" />
                      Copied
                    </>
                  ) : (
                    <>
                      <Copy className="w-3 h-3" />
                      Copy
                    </>
                  )}
                </button>
              )}
            </div>

            {msg.role === 'user' && (
              <div className="w-8 h-8 bg-[#2DD4A0] rounded-lg flex items-center justify-center flex-shrink-0 mt-1">
                <User className="w-4 h-4 text-[#0A0A0B]" />
              </div>
            )}
          </motion.div>
        ))}

        {/* Suggestion Chips (only at start) */}
        {messages.length === 1 && (
          <div className="pt-4">
            <p className="text-xs text-[#A0A0A5] mb-3">Quick suggestions:</p>
            <div className="grid grid-cols-2 gap-2">
              {suggestionPrompts.map((suggestion, i) => (
                <button
                  key={i}
                  onClick={() => handleSuggestion(suggestion.prompt)}
                  className="flex items-center gap-2 p-3 bg-[#141415] border border-[#27272A] rounded-lg hover:border-[#C4A77D]/30 transition-colors text-left"
                >
                  <suggestion.icon className="w-4 h-4 text-[#C4A77D] flex-shrink-0" />
                  <span className="text-xs text-[#A0A0A5]">{suggestion.label}</span>
                </button>
              ))}
            </div>
          </div>
        )}

        <div ref={messagesEndRef} />
      </div>

      {/* Input */}
      <div className="pt-4 border-t border-[#27272A]">
        <div className="flex items-center gap-3">
          <div className="flex-1 relative">
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && handleSend()}
              placeholder="Ask about products, margins, listings..."
              className="w-full bg-[#141415] border border-[#27272A] rounded-xl pl-4 pr-12 py-3.5 text-sm text-white placeholder-[#A0A0A5] outline-none focus:border-[#C4A77D] transition-colors"
            />
          </div>
          <button
            onClick={handleSend}
            disabled={!input.trim() || isLoading}
            className="w-11 h-11 bg-[#C4A77D] rounded-xl flex items-center justify-center hover:bg-[#b89a70] transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {isLoading ? (
              <Loader2 className="w-5 h-5 text-[#0A0A0B] animate-spin" />
            ) : (
              <Send className="w-5 h-5 text-[#0A0A0B]" />
            )}
          </button>
        </div>
      </div>
    </div>
  );
}
