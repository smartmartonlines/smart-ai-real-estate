import { Link } from 'react-router-dom';
import {
  ArrowRight,
  Shield,
  Star,
  Award,
  Users,
  Target,
  Zap,
  Heart,
  Eye,
  CheckCircle,
  Brain,
  Sparkles,
  Upload,
} from 'lucide-react';

const values = [
  {
    icon: Eye,
    title: 'Transparency',
    desc: 'Our AI shows you exactly how we calculate offers. No hidden formulas, no surprises.',
  },
  {
    icon: Target,
    title: 'Fairness',
    desc: 'AI-powered accuracy means fair valuations based on real data, not guesswork.',
  },
  {
    icon: Zap,
    title: 'Speed',
    desc: 'AI assessment in minutes, not days. Close in as few as 5 days.',
  },
  {
    icon: Heart,
    title: 'Community',
    desc: "We invest in neighborhoods. Every home we buy improves the community.",
  },
];

const stats = [
  { number: '500+', label: 'Homes Purchased' },
  { number: '97%', label: 'AI Accuracy' },
  { number: '7', label: 'Day Avg. Close' },
  { number: '$50M+', label: 'Cash Paid Out' },
];

export default function AboutPage() {
  return (
    <main className="noise">
      {/* Hero */}
      <section className="pt-24 pb-16 bg-brand-darker grid-pattern relative">
        <div className="absolute top-0 left-0 h-96 w-96 rounded-full bg-brand-purple/20 blur-[150px]" />
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 text-center">
          <div className="inline-flex items-center gap-2 rounded-full glass px-4 py-2 mb-6">
            <Users className="h-4 w-4 text-brand-purple" />
            <span className="text-sm font-semibold text-gray-300">About Us</span>
          </div>
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-black text-white mb-4">
            We're Building the{' '}
            <span className="gradient-text">Future of Real Estate</span>
          </h1>
          <p className="text-xl text-gray-400 max-w-2xl mx-auto">
            SmartHome AI combines cutting-edge artificial intelligence with human expertise 
            to revolutionize how homeowners sell their properties.
          </p>
        </div>
      </section>

      {/* Story */}
      <section className="py-20 bg-brand-dark">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div>
              <img
                src="/images/team-handshake.jpg"
                alt="SmartHome AI team"
                className="rounded-3xl w-full border border-brand-border"
              />
            </div>
            <div>
              <div className="inline-flex items-center gap-2 rounded-full glass px-4 py-2 mb-4">
                <Sparkles className="h-4 w-4 text-brand-cyan" />
                <span className="text-sm font-semibold text-gray-300">Our Story</span>
              </div>
              <h2 className="text-3xl font-black text-white mb-6">
                From Vision to <span className="gradient-text">Revolution</span>
              </h2>
              <div className="space-y-4 text-gray-400 leading-relaxed">
                <p>
                  SmartHome AI was founded in 2020 by a team of real estate investors and AI engineers 
                  who saw a problem: selling a house was slow, stressful, and full of uncertainty.
                </p>
                <p>
                  We asked: What if AI could analyze a property in seconds? What if homeowners could 
                  upload photos and get a fair cash offer without weeks of showings and negotiations?
                </p>
                <p>
                  <span className="font-bold text-white">
                    Today, our AI has analyzed over 500,000 properties and helped 500+ homeowners 
                    sell fast for fair cash.
                  </span>{' '}
                  We're just getting started.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="py-16 bg-gradient-to-r from-brand-purple to-brand-cyan">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat, i) => (
              <div key={i} className="text-center">
                <p className="text-4xl md:text-5xl font-black text-white mb-2">{stat.number}</p>
                <p className="text-sm text-white/70 font-semibold uppercase tracking-wider">
                  {stat.label}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-20 bg-brand-darker grid-pattern relative">
        <div className="absolute bottom-0 right-0 h-96 w-96 rounded-full bg-brand-cyan/10 blur-[150px]" />
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <div className="inline-flex items-center gap-2 rounded-full glass px-4 py-2 mb-4">
              <Brain className="h-4 w-4 text-brand-purple" />
              <span className="text-sm font-semibold text-gray-300">What Drives Us</span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-black text-white mb-4">
              Our Core <span className="gradient-text">Values</span>
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {values.map((v, i) => (
              <div
                key={i}
                className="glass rounded-3xl p-8 text-center hover:glow-purple transition-all duration-500 group"
              >
                <div className="mx-auto mb-5 flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br from-brand-purple/20 to-brand-cyan/20 border border-brand-border group-hover:from-brand-purple group-hover:to-brand-cyan transition-all duration-500">
                  <v.icon className="h-8 w-8 text-brand-purple group-hover:text-white transition-colors" />
                </div>
                <h3 className="text-lg font-bold text-white mb-3">{v.title}</h3>
                <p className="text-sm text-gray-400 leading-relaxed">{v.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Trust Badges */}
      <section className="py-16 bg-brand-dark">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-2xl font-black text-white mb-4">
              Trusted & Verified
            </h2>
          </div>
          <div className="flex flex-wrap items-center justify-center gap-6">
            {[
              { icon: Shield, label: 'BBB A+ Rated', sub: 'Accredited Business', color: 'text-brand-green' },
              { icon: Star, label: '4.9/5 Google', sub: '147 Reviews', color: 'text-brand-gold' },
              { icon: Award, label: 'Chamber Member', sub: 'Dallas, TX', color: 'text-brand-cyan' },
              { icon: Brain, label: '97% AI Accuracy', sub: 'Verified Results', color: 'text-brand-purple' },
            ].map((badge, i) => (
              <div key={i} className="flex flex-col items-center gap-2 p-6 rounded-2xl glass">
                <badge.icon className={`h-10 w-10 ${badge.color}`} />
                <span className="text-sm font-bold text-white">{badge.label}</span>
                <span className="text-xs text-gray-500">{badge.sub}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Work With Us */}
      <section className="py-20 bg-brand-darker">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-black text-white mb-4">
              Why Choose <span className="gradient-text">SmartHome AI?</span>
            </h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {[
              'AI assessment in minutes, not days',
              'Close in as few as 5 days',
              'We pay ALL closing costs',
              'No repairs or cleaning needed',
              'No agents, no commissions',
              'Fair, data-driven offers',
              'Your photos stay private',
              '500+ happy homeowners',
            ].map((item, i) => (
              <div key={i} className="flex items-center gap-3 glass rounded-xl p-4">
                <CheckCircle className="h-5 w-5 text-brand-green shrink-0" />
                <span className="text-gray-300 font-medium">{item}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-brand-dark relative overflow-hidden">
        <div className="absolute inset-0">
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 h-[600px] w-[600px] rounded-full bg-gradient-to-r from-brand-purple/30 to-brand-cyan/30 blur-[150px]" />
        </div>
        <div className="relative mx-auto max-w-4xl px-4 text-center sm:px-6 lg:px-8">
          <Sparkles className="h-10 w-10 text-brand-gold mx-auto mb-4" />
          <h2 className="text-3xl sm:text-4xl font-black text-white mb-6">
            Ready to Work With Us?
          </h2>
          <p className="text-xl text-gray-400 mb-8 max-w-2xl mx-auto">
            Experience the future of selling your home. Upload photos and get your 
            AI-powered cash offer today.
          </p>
          <Link
            to="/assessment"
            className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-brand-purple to-brand-cyan px-10 py-5 text-lg font-bold text-white hover:shadow-2xl hover:shadow-brand-purple/40 transition-all hover:-translate-y-0.5"
          >
            <Upload className="h-5 w-5" />
            Get Your AI Assessment
            <ArrowRight className="h-5 w-5" />
          </Link>
        </div>
      </section>
    </main>
  );
}
