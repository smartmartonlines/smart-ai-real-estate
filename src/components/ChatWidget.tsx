import { useState } from 'react';
import { MessageCircle, X, Send } from 'lucide-react';

export default function ChatWidget() {
  const [open, setOpen] = useState(false);
  const [message, setMessage] = useState('');

  return (
    <div className="fixed bottom-20 right-4 z-40 md:bottom-6 md:right-6">
      {/* Chat Window */}
      {open && (
        <div className="mb-4 w-80 rounded-2xl bg-white shadow-2xl border border-gray-200 overflow-hidden animate-fade-in-up">
          {/* Header */}
          <div className="bg-brand-red px-5 py-4 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="relative">
                <div className="h-10 w-10 rounded-full bg-white/20 flex items-center justify-center">
                  <MessageCircle className="h-5 w-5 text-white" />
                </div>
                <span className="absolute -bottom-0.5 -right-0.5 h-3 w-3 rounded-full bg-brand-green border-2 border-brand-red" />
              </div>
              <div>
                <p className="text-white font-bold text-sm">HomeVest Solutions</p>
                <p className="text-red-100 text-xs">Typically replies in minutes</p>
              </div>
            </div>
            <button
              onClick={() => setOpen(false)}
              className="text-white/70 hover:text-white transition-colors"
            >
              <X className="h-5 w-5" />
            </button>
          </div>

          {/* Chat Body */}
          <div className="p-5 bg-gray-50 min-h-[200px]">
            <div className="flex gap-3 mb-4">
              <div className="h-8 w-8 rounded-full bg-brand-red/10 flex items-center justify-center shrink-0">
                <MessageCircle className="h-4 w-4 text-brand-red" />
              </div>
              <div className="bg-white rounded-xl rounded-tl-none p-3 shadow-sm border border-gray-100 max-w-[220px]">
                <p className="text-sm text-gray-700">
                  👋 Hi! Welcome to HomeVest Solutions. How can we help you today?
                </p>
                <p className="text-xs text-gray-400 mt-1">Just now</p>
              </div>
            </div>
            <div className="flex gap-3">
              <div className="h-8 w-8 rounded-full bg-brand-red/10 flex items-center justify-center shrink-0">
                <MessageCircle className="h-4 w-4 text-brand-red" />
              </div>
              <div className="bg-white rounded-xl rounded-tl-none p-3 shadow-sm border border-gray-100 max-w-[220px]">
                <p className="text-sm text-gray-700">
                  Looking to sell your house fast? We can make you a cash offer today! 
                </p>
                <p className="text-xs text-gray-400 mt-1">Just now</p>
              </div>
            </div>
          </div>

          {/* Chat Input */}
          <div className="p-3 border-t border-gray-200 bg-white">
            <div className="flex items-center gap-2">
              <input
                type="text"
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Type your message..."
                className="flex-1 rounded-full border border-gray-300 px-4 py-2 text-sm focus:border-brand-red focus:ring-1 focus:ring-brand-red/20 outline-none"
              />
              <button className="flex h-9 w-9 items-center justify-center rounded-full bg-brand-red text-white hover:bg-brand-red-dark transition-colors shrink-0">
                <Send className="h-4 w-4" />
              </button>
            </div>
            <p className="text-[10px] text-gray-400 text-center mt-2">
              Live chat integration placeholder (Tidio / Intercom)
            </p>
          </div>
        </div>
      )}

      {/* Toggle Button */}
      <button
        onClick={() => setOpen(!open)}
        className={`flex items-center justify-center rounded-full shadow-xl transition-all duration-300 hover:scale-110 ${
          open
            ? 'h-12 w-12 bg-gray-600 text-white'
            : 'h-14 w-14 bg-brand-red text-white animate-pulse-slow'
        }`}
        aria-label="Open chat"
      >
        {open ? (
          <X className="h-5 w-5" />
        ) : (
          <MessageCircle className="h-6 w-6" />
        )}
      </button>
    </div>
  );
}
