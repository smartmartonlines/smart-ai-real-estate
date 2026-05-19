import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ChevronDown, Phone, ArrowRight, MessageCircle, Brain, Upload } from 'lucide-react';

const faqs = [
  {
    q: 'How does the AI property assessment work?',
    a: 'Our AI analyzes the photos you upload — it examines the condition of your roof, siding, interior spaces, fixtures, and more. It then compares your property against millions of recent sales data points in your area to estimate fair market value. The AI considers factors like square footage, number of rooms, condition, and local market trends to provide an accurate estimate within minutes.',
  },
  {
    q: 'Do you buy houses in any condition?',
    a: 'Absolutely! Our AI is trained to assess properties in any condition — whether your home needs major repairs, has fire or water damage, has code violations, or is simply outdated. We purchase homes as-is, so you never need to spend money on repairs, cleaning, or upgrades before selling to us.',
  },
  {
    q: 'Is there any obligation when I get an AI assessment?',
    a: 'None whatsoever. When our AI gives you an estimate and our team presents a final cash offer, it\'s completely free and no-obligation. You\'re under no pressure to accept. Take your time, compare with other options, and only move forward when you\'re 100% comfortable.',
  },
  {
    q: 'How accurate is the AI assessment?',
    a: 'Our AI has a 97% accuracy rate when given sufficient photos (at least 10-15 of different areas). The more photos you provide — exterior, every room, any problem areas — the more accurate the assessment. Our human experts also review every AI assessment before presenting a final offer to ensure fairness.',
  },
  {
    q: 'How fast can you close?',
    a: 'We can close in as few as 5-7 business days after you accept our offer. However, we also understand that you might need more time. The closing date is entirely up to you — whether that\'s next week or three months from now. We work on YOUR timeline.',
  },
  {
    q: 'Are there any fees or commissions?',
    a: 'Zero. Absolutely no fees, no commissions, no closing costs. The cash offer we present to you is the amount you receive at closing. We cover all closing costs, title fees, and transfer taxes. There are no hidden charges.',
  },
  {
    q: 'What photos should I upload?',
    a: 'For the most accurate assessment, upload photos of: front and back exterior, all bedrooms, bathrooms, kitchen, living areas, garage, basement, and any areas with damage or issues. The AI performs best with clear, well-lit photos. Even phone photos work great!',
  },
  {
    q: 'How is my data protected?',
    a: 'Your photos and personal information are 100% secure. We use bank-level encryption and never share your data with third parties. Photos are only used for your property assessment and are deleted after your transaction is complete or if you request removal.',
  },
  {
    q: 'What if my house has tenants?',
    a: 'We buy houses with tenants in place all the time. Whether you have cooperative tenants, non-paying tenants, or a complicated landlord-tenant situation, we can still purchase your property. Our AI can assess the property from exterior photos and any interior photos you can provide.',
  },
  {
    q: 'How is SmartHome AI different from Zillow estimates?',
    a: 'Zillow estimates (Zestimates) are based on public data and algorithms that don\'t see inside your home. Our AI actually analyzes your property photos to assess real condition. Plus, our estimate isn\'t just a number — it\'s backed by a real cash offer we\'re prepared to make.',
  },
];

export default function FAQPage() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <main className="noise">
      {/* Hero */}
      <section className="pt-24 pb-16 bg-brand-darker grid-pattern relative">
        <div className="absolute top-0 left-1/4 h-64 w-64 rounded-full bg-brand-purple/20 blur-[100px]" />
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 text-center">
          <div className="inline-flex items-center gap-2 rounded-full glass px-4 py-2 mb-6">
            <MessageCircle className="h-4 w-4 text-brand-purple" />
            <span className="text-sm font-semibold text-gray-300">Questions & Answers</span>
          </div>
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-black text-white mb-4">
            Frequently Asked <span className="gradient-text">Questions</span>
          </h1>
          <p className="text-xl text-gray-400 max-w-2xl mx-auto">
            Everything you need to know about our AI-powered property assessment and cash offers.
          </p>
        </div>
      </section>

      {/* FAQ Accordion */}
      <section className="py-20 bg-brand-dark">
        <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
          <div className="space-y-4">
            {faqs.map((faq, i) => (
              <div
                key={i}
                className={`rounded-2xl border transition-all duration-300 ${
                  openIndex === i
                    ? 'border-brand-purple/50 glass glow-purple'
                    : 'border-brand-border bg-brand-card hover:border-brand-purple/30'
                }`}
              >
                <button
                  onClick={() => setOpenIndex(openIndex === i ? null : i)}
                  className="flex w-full items-center justify-between p-6 text-left"
                >
                  <span className="flex items-start gap-3 pr-4">
                    <span className={`shrink-0 flex h-7 w-7 items-center justify-center rounded-full text-xs font-bold ${
                      openIndex === i
                        ? 'bg-gradient-to-r from-brand-purple to-brand-cyan text-white'
                        : 'bg-brand-border text-gray-500'
                    }`}>
                      {i + 1}
                    </span>
                    <span className={`text-base font-bold ${
                      openIndex === i ? 'gradient-text' : 'text-white'
                    }`}>
                      {faq.q}
                    </span>
                  </span>
                  <ChevronDown
                    className={`h-5 w-5 shrink-0 transition-transform duration-300 ${
                      openIndex === i
                        ? 'rotate-180 text-brand-purple'
                        : 'text-gray-500'
                    }`}
                  />
                </button>
                {openIndex === i && (
                  <div className="px-6 pb-6 animate-fade-in">
                    <div className="pl-10">
                      <p className="text-gray-400 leading-relaxed">{faq.a}</p>
                    </div>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* AI Help */}
      <section className="py-20 bg-brand-darker relative">
        <div className="absolute top-0 right-0 h-64 w-64 rounded-full bg-brand-cyan/10 blur-[100px]" />
        <div className="relative mx-auto max-w-4xl px-4 text-center sm:px-6 lg:px-8">
          <div className="glass rounded-3xl p-10 glow-cyan">
            <Brain className="h-12 w-12 text-brand-cyan mx-auto mb-4" />
            <h2 className="text-2xl sm:text-3xl font-black text-white mb-4">
              Still Have Questions?
            </h2>
            <p className="text-lg text-gray-400 mb-8 max-w-xl mx-auto">
              Ask our AI assistant! Click the chat bubble in the bottom right corner to get instant answers, 
              or call our team directly.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <a
                href="tel:+15551234567"
                className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-brand-purple to-brand-cyan px-10 py-5 text-lg font-bold text-white hover:shadow-lg hover:shadow-brand-purple/30 transition-all"
              >
                <Phone className="h-5 w-5" />
                (555) 123-4567
              </a>
              <Link
                to="/assessment"
                className="inline-flex items-center gap-2 rounded-full glass px-10 py-5 text-lg font-bold text-white hover:bg-white/10 transition-all"
              >
                <Upload className="h-5 w-5" />
                Try AI Assessment
                <ArrowRight className="h-5 w-5" />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
