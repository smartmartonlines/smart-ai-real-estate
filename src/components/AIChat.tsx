import { useState, useRef, useEffect } from 'react';
import { MessageCircle, X, Send, Sparkles, Bot, User, Loader2, Settings } from 'lucide-react';

interface Message {
  role: 'user' | 'assistant';
  content: string;
}

// OpenRouter free models - rotate for better availability
const FREE_MODELS = [
  'meta-llama/llama-3.3-70b-instruct:free',
  'qwen/qwen-2.5-72b-instruct:free',
  'google/gemma-3-27b-it:free',
  'mistralai/mistral-7b-instruct:free',
];

const SYSTEM_PROMPT = `You are SmartHome AI, an intelligent real estate assistant for a company that buys houses for cash.

IMPORTANT CONTEXT:
1. We use AI to analyze property photos and provide PRELIMINARY estimates based on internet data
2. After AI assessment, our HUMAN EXPERTS review the photos and make the FINAL offer
3. The human offer may differ from AI estimate - it's based on actual property inspection
4. We offer MULTIPLE OPTIONS to sellers (quick close, flexible timing, etc.)

Key information about SmartHome:
- We buy houses in ANY condition (damaged, outdated, perfect)
- No repairs needed - sell as-is
- No agent commissions or fees
- Close in as few as 5-7 days or on your timeline
- AI gives preliminary estimate, humans give final offer
- We negotiate fairly based on actual property condition
- Phone: (555) 123-4567
- Email: hello@smarthome.ai

ENGAGEMENT RULES:
- Always be helpful and empathetic
- Encourage users to create an account for secure data
- Explain the AI + Human review process clearly
- Suggest uploading more photos for better accuracy
- Offer to connect them with our team
- Keep them engaged with tips and guidance

If asked about pricing: Explain that AI gives a range based on internet data, but the FINAL offer comes from our human experts after reviewing photos. This ensures fairness and accuracy.`;

export default function AIChat() {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([
    {
      role: 'assistant',
      content: "👋 Hi! I'm SmartHome AI. I can help you understand our AI-powered property assessment process. Our AI analyzes your photos and gives a preliminary estimate, then our human experts review everything and make the final cash offer. How can I help you today?",
    },
  ]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const [apiKey, setApiKey] = useState(() => localStorage.getItem('openrouter_key') || '');
  const [showSettings, setShowSettings] = useState(false);
  const [modelIndex, setModelIndex] = useState(0);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const saveApiKey = (key: string) => {
    setApiKey(key);
    localStorage.setItem('openrouter_key', key);
    setShowSettings(false);
  };

  const sendMessage = async () => {
    if (!input.trim() || loading) return;

    const userMessage = input.trim();
    setInput('');
    setMessages((prev) => [...prev, { role: 'user', content: userMessage }]);
    setLoading(true);

    try {
      // Rotate through free models
      const currentModel = FREE_MODELS[modelIndex % FREE_MODELS.length];
      setModelIndex((prev) => prev + 1);

      const response = await fetch('https://openrouter.ai/api/v1/chat/completions', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${apiKey || 'demo-key'}`,
          'HTTP-Referer': window.location.origin,
          'X-Title': 'SmartHome AI',
        },
        body: JSON.stringify({
          model: apiKey ? currentModel : 'openrouter/free',
          messages: [
            { role: 'system', content: SYSTEM_PROMPT },
            ...messages.slice(-10).map((m) => ({ role: m.role, content: m.content })),
            { role: 'user', content: userMessage },
          ],
          max_tokens: 500,
          temperature: 0.7,
        }),
      });

      if (!response.ok) {
        throw new Error('API request failed');
      }

      const data = await response.json();
      const assistantMessage = data.choices?.[0]?.message?.content || "I'd love to help! Could you please rephrase that? Or feel free to call us at (555) 123-4567 for immediate assistance.";

      setMessages((prev) => [...prev, { role: 'assistant', content: assistantMessage }]);
    } catch (error) {
      console.error('Chat error:', error);
      // Smart fallback responses based on keywords
      let fallbackResponse = '';
      const lowerMessage = userMessage.toLowerCase();

      if (lowerMessage.includes('price') || lowerMessage.includes('cost') || lowerMessage.includes('offer')) {
        fallbackResponse = "Great question about pricing! Here's how it works:\n\n📊 **AI Preliminary Estimate**: Based on photos you upload and internet data, our AI gives a range estimate instantly.\n\n👨‍💼 **Human Expert Review**: Our team then reviews your photos, considers local market conditions, and makes the FINAL cash offer.\n\nThis two-step process ensures you get a fair, accurate offer. Want to start your free AI assessment?";
      } else if (lowerMessage.includes('how') || lowerMessage.includes('process') || lowerMessage.includes('work')) {
        fallbackResponse = "Here's our simple process:\n\n1️⃣ **Upload Photos** - Take pics of your home (inside & outside)\n2️⃣ **AI Analysis** - Our AI analyzes condition & estimates value\n3️⃣ **Human Review** - Experts verify and calculate final offer\n4️⃣ **You Decide** - Accept or negotiate, no pressure!\n\nThe whole AI assessment takes just minutes. Ready to try it?";
      } else if (lowerMessage.includes('account') || lowerMessage.includes('signup') || lowerMessage.includes('register')) {
        fallbackResponse = "Creating an account is a great idea! Benefits include:\n\n✅ Secure storage of your property data\n✅ Track your assessment status\n✅ Chat history saved\n✅ Direct communication with our team\n✅ Get multiple offer options\n\nClick 'Sign Up' in the top menu to get started!";
      } else if (lowerMessage.includes('condition') || lowerMessage.includes('repair') || lowerMessage.includes('damage')) {
        fallbackResponse = "We buy houses in ANY condition! 🏠\n\n• Fire/water damage? ✓\n• Needs major repairs? ✓\n• Outdated/ugly? ✓\n• Tenant issues? ✓\n• Perfect condition? ✓\n\nNo repairs needed - sell as-is! Our AI can assess any condition from photos.";
      } else {
        fallbackResponse = "I'm here to help! 🤝\n\nOur AI-powered assessment gives you a preliminary estimate in minutes. Then our human experts review everything and make a final, negotiable cash offer.\n\nWould you like to:\n• Learn how our AI assessment works?\n• Understand our pricing process?\n• Create an account to get started?\n\nOr call us directly: (555) 123-4567";
      }

      setMessages((prev) => [...prev, { role: 'assistant', content: fallbackResponse }]);
    } finally {
      setLoading(false);
    }
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      sendMessage();
    }
  };

  return (
    <div className="fixed bottom-20 right-4 z-40 md:bottom-6 md:right-6">
      {/* Chat Window */}
      {open && (
        <div className="mb-4 w-80 sm:w-96 rounded-2xl glass overflow-hidden animate-fade-in-up shadow-2xl shadow-brand-purple/20">
          {/* Header */}
          <div className="bg-gradient-to-r from-brand-purple to-brand-cyan px-5 py-4 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="relative">
                <div className="h-10 w-10 rounded-full bg-white/20 flex items-center justify-center">
                  <Bot className="h-5 w-5 text-white" />
                </div>
                <span className="absolute -bottom-0.5 -right-0.5 h-3 w-3 rounded-full bg-brand-green border-2 border-brand-purple animate-pulse" />
              </div>
              <div>
                <p className="text-white font-bold text-sm flex items-center gap-1">
                  SmartHome AI
                  <Sparkles className="h-3 w-3" />
                </p>
                <p className="text-white/70 text-xs">AI + Human Expert Review</p>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <button
                onClick={() => setShowSettings(!showSettings)}
                className="text-white/70 hover:text-white transition-colors p-1"
                title="API Settings"
              >
                <Settings className="h-4 w-4" />
              </button>
              <button
                onClick={() => setOpen(false)}
                className="text-white/70 hover:text-white transition-colors p-1"
              >
                <X className="h-5 w-5" />
              </button>
            </div>
          </div>

          {/* API Key Settings */}
          {showSettings && (
            <div className="p-4 bg-brand-dark border-b border-brand-border">
              <label className="block text-xs text-gray-400 mb-2">
                OpenRouter API Key (optional - for better AI)
              </label>
              <div className="flex gap-2">
                <input
                  type="password"
                  value={apiKey}
                  onChange={(e) => setApiKey(e.target.value)}
                  placeholder="sk-or-v1-..."
                  className="flex-1 rounded-lg bg-brand-card border border-brand-border px-3 py-2 text-xs text-white placeholder-gray-500 focus:border-brand-purple outline-none"
                />
                <button
                  onClick={() => saveApiKey(apiKey)}
                  className="px-3 py-2 rounded-lg bg-brand-purple text-white text-xs font-bold"
                >
                  Save
                </button>
              </div>
              <p className="text-[10px] text-gray-500 mt-2">
                Get free key at openrouter.ai - 50 free requests/day
              </p>
            </div>
          )}

          {/* Messages */}
          <div className="p-4 h-80 overflow-y-auto bg-brand-darker/80 space-y-4">
            {messages.map((msg, i) => (
              <div
                key={i}
                className={`flex gap-2 ${msg.role === 'user' ? 'flex-row-reverse' : ''} animate-fade-in`}
              >
                <div
                  className={`h-7 w-7 rounded-full flex items-center justify-center shrink-0 ${
                    msg.role === 'user'
                      ? 'bg-brand-cyan/20'
                      : 'bg-gradient-to-br from-brand-purple to-brand-cyan'
                  }`}
                >
                  {msg.role === 'user' ? (
                    <User className="h-3.5 w-3.5 text-brand-cyan" />
                  ) : (
                    <Bot className="h-3.5 w-3.5 text-white" />
                  )}
                </div>
                <div
                  className={`rounded-2xl px-4 py-2.5 max-w-[80%] ${
                    msg.role === 'user'
                      ? 'bg-brand-cyan/20 rounded-tr-sm text-white'
                      : 'bg-brand-card rounded-tl-sm text-gray-200'
                  }`}
                >
                  <p className="text-sm leading-relaxed whitespace-pre-line">{msg.content}</p>
                </div>
              </div>
            ))}
            {loading && (
              <div className="flex gap-2 animate-fade-in">
                <div className="h-7 w-7 rounded-full bg-gradient-to-br from-brand-purple to-brand-cyan flex items-center justify-center">
                  <Bot className="h-3.5 w-3.5 text-white" />
                </div>
                <div className="bg-brand-card rounded-2xl rounded-tl-sm px-4 py-3">
                  <Loader2 className="h-4 w-4 text-brand-purple animate-spin" />
                </div>
              </div>
            )}
            <div ref={messagesEndRef} />
          </div>

          {/* Quick Actions */}
          <div className="px-3 py-2 border-t border-brand-border bg-brand-dark/50 flex gap-2 overflow-x-auto">
            {['How does AI pricing work?', 'Create account', 'Upload photos'].map((text) => (
              <button
                key={text}
                onClick={() => {
                  setInput(text);
                  setTimeout(sendMessage, 100);
                }}
                className="shrink-0 px-3 py-1 rounded-full bg-brand-card border border-brand-border text-xs text-gray-400 hover:text-white hover:border-brand-purple transition-all"
              >
                {text}
              </button>
            ))}
          </div>

          {/* Input */}
          <div className="p-3 border-t border-brand-border bg-brand-dark">
            <div className="flex items-center gap-2">
              <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyPress={handleKeyPress}
                placeholder="Ask about AI assessment, pricing..."
                className="flex-1 rounded-full bg-brand-card border border-brand-border px-4 py-2.5 text-sm text-white placeholder-gray-500 focus:border-brand-purple focus:ring-1 focus:ring-brand-purple/50 outline-none transition-all"
              />
              <button
                onClick={sendMessage}
                disabled={loading || !input.trim()}
                className="flex h-10 w-10 items-center justify-center rounded-full bg-gradient-to-r from-brand-purple to-brand-cyan text-white hover:shadow-lg hover:shadow-brand-purple/30 transition-all disabled:opacity-50 shrink-0"
              >
                <Send className="h-4 w-4" />
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Toggle Button */}
      <button
        onClick={() => setOpen(!open)}
        className={`flex items-center justify-center rounded-full shadow-2xl transition-all duration-300 hover:scale-110 ${
          open
            ? 'h-12 w-12 bg-brand-card text-white border border-brand-border'
            : 'h-14 w-14 bg-gradient-to-r from-brand-purple to-brand-cyan text-white animate-pulse-glow'
        }`}
        aria-label="Open AI chat"
      >
        {open ? (
          <X className="h-5 w-5" />
        ) : (
          <div className="relative">
            <MessageCircle className="h-6 w-6" />
            <Sparkles className="absolute -top-1 -right-1 h-3 w-3 text-brand-gold" />
          </div>
        )}
      </button>
    </div>
  );
}
