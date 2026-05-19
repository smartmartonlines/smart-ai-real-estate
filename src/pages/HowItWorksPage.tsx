import { Link } from 'react-router-dom';
import {
  Phone,
  Camera,
  Brain,
  Zap,
  FileCheck,
  CalendarCheck,
  ArrowRight,
  CheckCircle,
  Clock,
  DollarSign,
  Shield,
  Sparkles,
  ArrowDown,
  Upload,
} from 'lucide-react';

const steps = [
  {
    icon: Camera,
    number: '01',
    title: 'Upload Property Photos',
    desc: 'Take photos of your home — exterior, interior, every room. Upload them to our secure AI system. The more photos you provide, the more accurate our assessment will be.',
    details: [
      'Takes about 5 minutes',
      'Photos stay 100% private',
      'Mobile or desktop upload',
    ],
  },
  {
    icon: Brain,
    number: '02',
    title: 'AI Analyzes Everything',
    desc: 'Our advanced AI scans your photos, identifies the condition of each area, estimates repair costs, and compares against millions of recent sales in your area.',
    details: [
      'Analysis in under 60 seconds',
      '97% accuracy rate',
      'Trained on 10M+ properties',
    ],
  },
  {
    icon: FileCheck,
    number: '03',
    title: 'Receive AI Assessment',
    desc: 'Get an instant AI-powered cash offer range based on your photos and market data. Our team reviews and calls you within 24 hours to present the final offer.',
    details: [
      'Instant preliminary estimate',
      'Human review for accuracy',
      'No-obligation offer',
    ],
  },
  {
    icon: CalendarCheck,
    number: '04',
    title: 'Close & Get Paid',
    desc: "Accept the offer and YOU choose the closing date — whether that's 5 days or 5 months from now. We handle all paperwork, pay closing costs, and wire cash directly to you.",
    details: [
      'Close in as few as 5 days',
      'We pay ALL closing costs',
      'Cash wired to your account',
    ],
  },
];

const comparisons = [
  { feature: 'Timeline', us: 'Close in 5-14 days', traditional: '60-120+ days' },
  { feature: 'Assessment', us: 'AI + Expert in 24 hours', traditional: 'Multiple showings over weeks' },
  { feature: 'Repairs', us: 'None needed, sell as-is', traditional: 'Must fix everything' },
  { feature: 'Commissions', us: '$0 — we\'re direct buyers', traditional: '5-6% agent commissions' },
  { feature: 'Closing Costs', us: 'We cover them', traditional: 'Seller pays ~2-4%' },
  { feature: 'Certainty', us: 'Guaranteed cash close', traditional: 'Buyer financing may fall through' },
];

export default function HowItWorksPage() {
  return (
    <main className="noise">
      {/* Hero */}
      <section className="pt-24 pb-16 bg-brand-darker grid-pattern relative">
        <div className="absolute top-0 right-0 h-96 w-96 rounded-full bg-brand-purple/20 blur-[150px]" />
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 text-center">
          <div className="inline-flex items-center gap-2 rounded-full glass px-4 py-2 mb-6">
            <Brain className="h-4 w-4 text-brand-purple" />
            <span className="text-sm font-semibold text-gray-300">AI-Powered Process</span>
          </div>
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-black text-white mb-4">
            How <span className="gradient-text">SmartHome AI</span> Works
          </h1>
          <p className="text-xl text-gray-400 max-w-2xl mx-auto">
            From photo upload to cash in hand — our AI-powered process makes selling your home 
            faster and easier than ever before.
          </p>
        </div>
      </section>

      {/* Steps Timeline */}
      <section className="py-20 bg-brand-dark">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <div className="space-y-12">
            {steps.map((step, i) => (
              <div key={i}>
                <div className={`flex flex-col md:flex-row gap-8 items-start ${i % 2 === 1 ? 'md:flex-row-reverse' : ''}`}>
                  <div className="shrink-0 flex flex-col items-center">
                    <div className="flex h-20 w-20 items-center justify-center rounded-2xl bg-gradient-to-br from-brand-purple to-brand-cyan shadow-lg shadow-brand-purple/30">
                      <step.icon className="h-10 w-10 text-white" />
                    </div>
                    <span className="mt-2 text-sm font-bold gradient-text">{step.number}</span>
                  </div>

                  <div className="flex-1 glass rounded-3xl p-8">
                    <h3 className="text-2xl font-black text-white mb-3">{step.title}</h3>
                    <p className="text-gray-400 leading-relaxed mb-5">{step.desc}</p>
                    <ul className="space-y-2">
                      {step.details.map((detail, j) => (
                        <li key={j} className="flex items-center gap-2 text-sm text-gray-300">
                          <CheckCircle className="h-4 w-4 text-brand-green shrink-0" />
                          {detail}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                {i < steps.length - 1 && (
                  <div className="flex justify-center my-6">
                    <ArrowDown className="h-6 w-6 text-brand-purple animate-bounce" />
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Comparison */}
      <section className="py-20 bg-brand-darker grid-pattern relative">
        <div className="absolute bottom-0 left-0 h-96 w-96 rounded-full bg-brand-cyan/10 blur-[150px]" />
        <div className="relative mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <div className="inline-flex items-center gap-2 rounded-full glass px-4 py-2 mb-4">
              <Zap className="h-4 w-4 text-brand-cyan" />
              <span className="text-sm font-semibold text-gray-300">Compare Your Options</span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-black text-white mb-4">
              SmartHome AI vs <span className="gradient-text">Traditional</span>
            </h2>
          </div>

          <div className="glass rounded-3xl overflow-hidden">
            <div className="grid grid-cols-3 bg-gradient-to-r from-brand-purple to-brand-cyan text-white text-sm font-bold">
              <div className="p-4 text-center">Feature</div>
              <div className="p-4 text-center bg-white/10">SmartHome AI</div>
              <div className="p-4 text-center">Traditional</div>
            </div>
            {comparisons.map((row, i) => (
              <div
                key={i}
                className={`grid grid-cols-3 text-sm ${i % 2 === 0 ? 'bg-brand-card' : 'bg-brand-card/50'} border-t border-brand-border`}
              >
                <div className="p-4 font-semibold text-white">{row.feature}</div>
                <div className="p-4 text-center text-brand-green font-semibold flex items-center justify-center gap-1">
                  <CheckCircle className="h-4 w-4 shrink-0 hidden sm:block" />
                  <span>{row.us}</span>
                </div>
                <div className="p-4 text-center text-gray-500">{row.traditional}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Situations */}
      <section className="py-20 bg-brand-dark">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl sm:text-4xl font-black text-white mb-4">
              We Help With <span className="gradient-text">Any Situation</span>
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { icon: Clock, title: 'Facing Foreclosure', desc: 'Close fast and protect your credit.' },
              { icon: Shield, title: 'Inherited Property', desc: "Don't want to deal with it? We'll buy as-is." },
              { icon: DollarSign, title: 'Behind on Payments', desc: 'Get cash and get back on track.' },
              { icon: Zap, title: 'Need to Relocate', desc: 'Sell fast so you can move fast.' },
            ].map((item, i) => (
              <div key={i} className="text-center p-6 rounded-3xl glass hover:glow-purple transition-all duration-500 group">
                <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-xl bg-gradient-to-br from-brand-purple/20 to-brand-cyan/20 border border-brand-border group-hover:from-brand-purple group-hover:to-brand-cyan transition-all">
                  <item.icon className="h-7 w-7 text-brand-purple group-hover:text-white transition-colors" />
                </div>
                <h3 className="font-bold text-white mb-2">{item.title}</h3>
                <p className="text-sm text-gray-400">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-brand-darker relative overflow-hidden">
        <div className="absolute inset-0">
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 h-[600px] w-[600px] rounded-full bg-gradient-to-r from-brand-purple/30 to-brand-cyan/30 blur-[150px]" />
        </div>
        <div className="relative mx-auto max-w-4xl px-4 text-center sm:px-6 lg:px-8">
          <Sparkles className="h-10 w-10 text-brand-gold mx-auto mb-4" />
          <h2 className="text-3xl sm:text-4xl font-black text-white mb-6">
            Ready to Get Started?
          </h2>
          <p className="text-xl text-gray-400 mb-8 max-w-2xl mx-auto">
            Upload your property photos now and get your AI-powered cash offer in minutes.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link
              to="/assessment"
              className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-brand-purple to-brand-cyan px-10 py-5 text-lg font-bold text-white hover:shadow-2xl hover:shadow-brand-purple/40 transition-all hover:-translate-y-0.5"
            >
              <Upload className="h-5 w-5" />
              Upload Photos Now
              <ArrowRight className="h-5 w-5" />
            </Link>
            <a
              href="tel:+15551234567"
              className="inline-flex items-center gap-2 rounded-full glass px-10 py-5 text-lg font-bold text-white hover:bg-white/10 transition-all"
            >
              <Phone className="h-5 w-5" />
              (555) 123-4567
            </a>
          </div>
        </div>
      </section>
    </main>
  );
}
