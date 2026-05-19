import { Link } from 'react-router-dom';
import { Zap, Phone, Mail, MapPin, Sparkles, Star } from 'lucide-react';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-brand-darker border-t border-brand-border">
      {/* Main Footer */}
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-4">
          {/* Logo & About */}
          <div className="lg:col-span-1">
            <Link to="/" className="flex items-center gap-3 mb-4 group">
              <div className="relative">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-brand-purple to-brand-cyan">
                  <Zap className="h-5 w-5 text-white" />
                </div>
              </div>
              <div className="leading-tight">
                <span className="text-xl font-black tracking-tight">
                  <span className="text-white">Smart</span>
                  <span className="gradient-text">Home</span>
                </span>
              </div>
            </Link>
            <p className="text-gray-500 text-sm leading-relaxed mb-4">
              AI-powered property assessment. Upload photos, get instant valuation. 
              Sell your house fast for cash. No repairs, no fees, no hassle.
            </p>
            <div className="flex items-center gap-2 text-brand-gold font-semibold text-sm">
              <Star className="h-4 w-4 fill-current" />
              <span>4.9/5 from 147 reviews</span>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-sm font-bold mb-4 text-white uppercase tracking-wider">Quick Links</h3>
            <ul className="space-y-2.5">
              {[
                { name: 'Home', path: '/' },
                { name: 'AI Assessment', path: '/assessment' },
                { name: 'Smart Tools', path: '/tools' },
                { name: 'How It Works', path: '/how-it-works' },
                { name: 'FAQ', path: '/faq' },
                { name: 'About Us', path: '/about' },
              ].map((link) => (
                <li key={link.path}>
                  <Link
                    to={link.path}
                    className="text-gray-500 hover:text-brand-purple transition-colors text-sm"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="text-sm font-bold mb-4 text-white uppercase tracking-wider">Contact</h3>
            <ul className="space-y-3">
              <li className="flex items-start gap-3">
                <Phone className="h-4 w-4 mt-0.5 text-brand-purple shrink-0" />
                <div>
                  <a href="tel:+14409418002" className="text-gray-400 hover:text-white transition-colors text-sm font-semibold">
                    +1 (440) 941-8002
                  </a>
                  <p className="text-xs text-gray-600">24/7 AI Support</p>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <Mail className="h-4 w-4 mt-0.5 text-brand-purple shrink-0" />
                <a href="mailto:Luxedge.dev@gmail.com" className="text-gray-400 hover:text-white transition-colors text-sm">
                  Luxedge.dev@gmail.com
                </a>
              </li>
              <li className="flex items-start gap-3">
                <MapPin className="h-4 w-4 mt-0.5 text-brand-purple shrink-0" />
                <span className="text-gray-500 text-sm">Global Service</span>
              </li>
            </ul>
          </div>

          {/* CTA */}
          <div>
            <h3 className="text-sm font-bold mb-4 text-white uppercase tracking-wider">Ready to Sell?</h3>
            <p className="text-gray-500 text-sm mb-4">
              Get your AI-powered valuation in minutes. Upload photos and receive instant assessment.
            </p>
            <Link
              to="/assessment"
              className="inline-flex items-center gap-2 w-full justify-center rounded-full bg-gradient-to-r from-brand-purple to-brand-cyan px-6 py-3 text-sm font-bold text-white transition-all hover:shadow-lg hover:shadow-brand-purple/30"
            >
              <Sparkles className="h-4 w-4" />
              Start AI Assessment
            </Link>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-brand-border">
        <div className="mx-auto max-w-7xl px-4 py-5 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row items-center justify-between gap-3 text-xs text-gray-600">
            <p>
              © {currentYear} Smart AI. All rights reserved. | Private cash buyers. Not a listing service.
            </p>
            <p className="flex items-center gap-2">
              <Sparkles className="h-3 w-3 text-brand-purple" />
              Powered by Advanced AI Technology
            </p>
          </div>
        </div>
      </div>

      {/* Sticky Bottom CTA - Mobile Only */}
      <div className="fixed bottom-0 left-0 right-0 z-50 p-3 md:hidden glass border-t border-brand-border">
        <div className="flex items-center justify-between gap-2">
          <a
            href="tel:+14409418002"
            className="flex flex-1 items-center justify-center gap-2 rounded-full bg-white/10 px-3 py-2.5 text-sm font-bold text-white"
          >
            <Phone className="h-4 w-4" />
            Call
          </a>
          <Link
            to="/assessment"
            className="flex flex-1 items-center justify-center gap-2 rounded-full bg-gradient-to-r from-brand-purple to-brand-cyan px-3 py-2.5 text-sm font-bold text-white"
          >
            <Sparkles className="h-4 w-4" />
            AI Valuation
          </Link>
        </div>
      </div>
    </footer>
  );
}
