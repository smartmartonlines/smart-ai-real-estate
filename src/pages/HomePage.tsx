import { Link } from 'react-router-dom';
import {
  Phone,
  Upload,
  Sparkles,
  Brain,
  Zap,
  Star,
  CheckCircle,
  ArrowRight,
  Shield,
  Clock,
  DollarSign,
  Award,
  Camera,
  Bot,
  TrendingUp,
  Calculator,
  MapPin,
  Wrench,
  Truck,
} from 'lucide-react';

const steps = [
  {
    icon: Camera,
    title: 'Upload Property Photos',
    desc: 'Take photos of your home (inside & outside) and upload them to our AI system. The more photos, the more accurate your assessment.',
  },
  {
    icon: Brain,
    title: 'AI Analyzes Your Property',
    desc: 'Our advanced AI evaluates condition, estimates repairs, and calculates fair market value using millions of data points.',
  },
  {
    icon: Zap,
    title: 'Get Instant Cash Offer',
    desc: 'Receive your personalized cash offer within minutes. Our team reviews and contacts you to finalize the deal.',
  },
];

const testimonials = [
  {
    name: 'Robert & Lisa M.',
    location: 'Dallas, TX',
    image: '/images/testimonial-1.jpg',
    text: 'The AI assessment was incredibly accurate! We uploaded photos and had a cash offer within hours. Closed in 7 days. Amazing technology!',
    rating: 5,
  },
  {
    name: 'Sandra K.',
    location: 'Fort Worth, TX',
    image: '/images/testimonial-2.jpg',
    text: 'I was skeptical about the AI, but it gave me a fair estimate. The team was professional and we closed in 10 days. Best decision ever!',
    rating: 5,
  },
  {
    name: 'James T.',
    location: 'Arlington, TX',
    image: '/images/testimonial-3.jpg',
    text: 'Facing foreclosure with no time. SmartHome AI gave me an instant assessment. They saved my credit and gave me peace of mind.',
    rating: 5,
  },
];

const soldProperties = [
  {
    beforeImg: '/images/house-before-1.jpg',
    afterImg: '/images/house-after-1.jpg',
    address: '1423 Oak Street, Dallas',
    bought: '$120,000',
    sold: '$210,000',
    aiAccuracy: '97%',
  },
  {
    beforeImg: '/images/house-before-1.jpg',
    afterImg: '/images/house-after-1.jpg',
    address: '892 Elm Avenue, Fort Worth',
    bought: '$85,000',
    sold: '$165,000',
    aiAccuracy: '95%',
  },
  {
    beforeImg: '/images/house-before-1.jpg',
    afterImg: '/images/house-after-1.jpg',
    address: '3100 Pine Road, Arlington',
    bought: '$145,000',
    sold: '$255,000',
    aiAccuracy: '98%',
  },
];

export default function HomePage() {
  return (
    <main className="noise">
      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center overflow-hidden bg-brand-darker grid-pattern">
        {/* Gradient Orbs */}
        <div className="absolute top-20 left-10 h-96 w-96 rounded-full bg-brand-purple/20 blur-[120px]" />
        <div className="absolute bottom-20 right-10 h-96 w-96 rounded-full bg-brand-cyan/20 blur-[120px]" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 h-[600px] w-[600px] rounded-full bg-brand-pink/10 blur-[150px]" />

        <div className="relative mx-auto max-w-7xl px-4 py-32 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div className="animate-fade-in-up">
              {/* Badge */}
              <div className="inline-flex items-center gap-2 rounded-full glass px-4 py-2 mb-8">
                <span className="flex h-2 w-2 rounded-full bg-brand-green animate-pulse" />
                <span className="text-sm font-medium text-gray-300">AI-Powered Property Assessment</span>
                <Sparkles className="h-3.5 w-3.5 text-brand-gold" />
              </div>

              {/* Headline */}
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black leading-tight mb-6">
                <span className="text-white">Sell Your House</span>
                <br />
                <span className="gradient-text">In The Future</span>
                <br />
                <span className="text-white">Today.</span>
              </h1>

              <p className="text-xl text-gray-400 mb-4 max-w-lg leading-relaxed">
                Upload photos of your property. Our AI analyzes condition, estimates value, and delivers a{' '}
                <span className="text-white font-semibold">fair cash offer in minutes</span> — not days.
              </p>

              <p className="text-gray-500 mb-8 max-w-lg">
                No repairs • No commissions • No fees • Close on your timeline
              </p>

              {/* CTAs */}
              <div className="flex flex-col sm:flex-row gap-4 mb-10">
                <Link
                  to="/assessment"
                  className="group inline-flex items-center justify-center gap-2 rounded-full bg-gradient-to-r from-brand-purple to-brand-cyan px-8 py-4 text-lg font-bold text-white transition-all hover:shadow-2xl hover:shadow-brand-purple/40 hover:-translate-y-1"
                >
                  <Upload className="h-5 w-5 group-hover:animate-bounce" />
                  Upload Photos & Get Offer
                  <ArrowRight className="h-5 w-5 group-hover:translate-x-1 transition-transform" />
                </Link>
                <a
                  href="tel:+15551234567"
                  className="inline-flex items-center justify-center gap-2 rounded-full glass px-8 py-4 text-lg font-bold text-white transition-all hover:bg-white/10"
                >
                  <Phone className="h-5 w-5" />
                  (555) 123-4567
                </a>
              </div>

              {/* Trust Indicators */}
              <div className="flex flex-wrap items-center gap-6 text-sm text-gray-400">
                <div className="flex items-center gap-2">
                  <CheckCircle className="h-5 w-5 text-brand-green" />
                  <span>Close in 5 Days</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle className="h-5 w-5 text-brand-green" />
                  <span>Zero Fees</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle className="h-5 w-5 text-brand-green" />
                  <span>97% AI Accuracy</span>
                </div>
              </div>
            </div>

            {/* Hero Visual */}
            <div className="relative hidden lg:block">
              <div className="relative animate-float">
                {/* Main Card */}
                <div className="glass rounded-3xl p-8 glow-purple">
                  <div className="flex items-center gap-3 mb-6">
                    <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-brand-purple to-brand-cyan">
                      <Bot className="h-6 w-6 text-white" />
                    </div>
                    <div>
                      <p className="text-white font-bold">SmartHome AI</p>
                      <p className="text-xs text-gray-400">Analyzing property...</p>
                    </div>
                  </div>

                  {/* Fake Analysis */}
                  <div className="space-y-4 mb-6">
                    <div>
                      <div className="flex justify-between text-sm mb-1">
                        <span className="text-gray-400">Exterior Condition</span>
                        <span className="text-brand-green">Good</span>
                      </div>
                      <div className="h-2 bg-brand-card rounded-full overflow-hidden">
                        <div className="h-full w-[75%] bg-gradient-to-r from-brand-purple to-brand-cyan rounded-full" />
                      </div>
                    </div>
                    <div>
                      <div className="flex justify-between text-sm mb-1">
                        <span className="text-gray-400">Interior Quality</span>
                        <span className="text-brand-cyan">Fair</span>
                      </div>
                      <div className="h-2 bg-brand-card rounded-full overflow-hidden">
                        <div className="h-full w-[60%] bg-gradient-to-r from-brand-cyan to-brand-pink rounded-full" />
                      </div>
                    </div>
                    <div>
                      <div className="flex justify-between text-sm mb-1">
                        <span className="text-gray-400">Market Analysis</span>
                        <span className="text-brand-gold">Complete</span>
                      </div>
                      <div className="h-2 bg-brand-card rounded-full overflow-hidden">
                        <div className="h-full w-[100%] bg-gradient-to-r from-brand-gold to-brand-pink rounded-full" />
                      </div>
                    </div>
                  </div>

                  {/* Estimated Value */}
                  <div className="bg-brand-card rounded-2xl p-4 text-center">
                    <p className="text-xs text-gray-400 uppercase tracking-wider mb-1">AI Estimated Value</p>
                    <p className="text-3xl font-black gradient-text">$245,000 - $265,000</p>
                    <p className="text-xs text-gray-500 mt-1">Based on 2,847 comparable sales</p>
                  </div>
                </div>

                {/* Floating Elements */}
                <div className="absolute -top-6 -right-6 glass rounded-xl p-3 animate-pulse-glow">
                  <div className="flex items-center gap-2">
                    <TrendingUp className="h-5 w-5 text-brand-green" />
                    <span className="text-sm font-bold text-white">+12% Market</span>
                  </div>
                </div>

                <div className="absolute -bottom-4 -left-4 glass rounded-xl p-3">
                  <div className="flex items-center gap-2">
                    <Sparkles className="h-5 w-5 text-brand-gold" />
                    <span className="text-sm font-bold text-white">AI Verified</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Trust Bar */}
      <section className="bg-brand-dark border-y border-brand-border py-8">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <p className="text-center text-xs font-semibold uppercase tracking-wider text-gray-500 mb-6">
            Trusted Technology • Verified Results
          </p>
          <div className="flex flex-wrap items-center justify-center gap-6">
            <div className="flex items-center gap-2 rounded-full glass px-4 py-2">
              <Shield className="h-4 w-4 text-brand-green" />
              <span className="text-xs font-semibold text-gray-300">BBB A+ Rated</span>
            </div>
            <div className="flex items-center gap-2 rounded-full glass px-4 py-2">
              <Star className="h-4 w-4 text-brand-gold fill-brand-gold" />
              <span className="text-xs font-semibold text-gray-300">4.9 Google Rating</span>
            </div>
            <div className="flex items-center gap-2 rounded-full glass px-4 py-2">
              <Brain className="h-4 w-4 text-brand-purple" />
              <span className="text-xs font-semibold text-gray-300">97% AI Accuracy</span>
            </div>
            <div className="flex items-center gap-2 rounded-full glass px-4 py-2">
              <Award className="h-4 w-4 text-brand-cyan" />
              <span className="text-xs font-semibold text-gray-300">500+ Homes Bought</span>
            </div>
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="py-24 bg-brand-darker grid-pattern relative">
        <div className="absolute top-0 right-0 h-96 w-96 rounded-full bg-brand-purple/10 blur-[150px]" />
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <div className="inline-flex items-center gap-2 rounded-full glass px-4 py-2 mb-4">
              <Sparkles className="h-4 w-4 text-brand-purple" />
              <span className="text-sm font-semibold text-gray-300">How SmartHome AI Works</span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-black text-white mb-4">
              Three Steps to Your <span className="gradient-text">Cash Offer</span>
            </h2>
            <p className="text-lg text-gray-400 max-w-2xl mx-auto">
              Our AI-powered process makes selling your home faster and easier than ever before.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {steps.map((step, i) => (
              <div
                key={i}
                className="relative text-center p-8 rounded-3xl glass hover:glow-purple transition-all duration-500 group"
              >
                <div className="absolute -top-4 left-1/2 -translate-x-1/2">
                  <span className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-gradient-to-r from-brand-purple to-brand-cyan text-white text-sm font-bold shadow-lg">
                    {i + 1}
                  </span>
                </div>
                <div className="mx-auto mb-6 flex h-20 w-20 items-center justify-center rounded-2xl bg-gradient-to-br from-brand-purple/20 to-brand-cyan/20 border border-brand-border group-hover:from-brand-purple group-hover:to-brand-cyan transition-all duration-500">
                  <step.icon className="h-10 w-10 text-brand-purple group-hover:text-white transition-colors" />
                </div>
                <h3 className="text-xl font-bold text-white mb-3">{step.title}</h3>
                <p className="text-gray-400 leading-relaxed">{step.desc}</p>
              </div>
            ))}
          </div>

          <div className="text-center mt-12">
            <Link
              to="/how-it-works"
              className="inline-flex items-center gap-2 text-brand-purple font-bold hover:gap-3 transition-all"
            >
              Learn more about our AI technology
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-24 bg-brand-dark">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div>
              <div className="inline-flex items-center gap-2 rounded-full glass px-4 py-2 mb-4">
                <Zap className="h-4 w-4 text-brand-cyan" />
                <span className="text-sm font-semibold text-gray-300">Why SmartHome AI?</span>
              </div>
              <h2 className="text-3xl sm:text-4xl font-black text-white mb-6">
                The Future of Selling <span className="gradient-text">Your Home</span>
              </h2>
              <p className="text-gray-400 mb-8 leading-relaxed">
                We combine cutting-edge AI technology with real estate expertise to give you the fastest, 
                fairest, and most transparent home selling experience.
              </p>

              <div className="space-y-5">
                {[
                  { icon: Clock, title: 'Close in 5 Days', desc: 'AI speeds up the entire process. Choose your closing date.' },
                  { icon: DollarSign, title: 'Zero Fees', desc: 'No agent commissions. No closing costs. What we offer is what you get.' },
                  { icon: Shield, title: 'Sell As-Is', desc: 'No repairs needed. AI assesses your home in current condition.' },
                  { icon: Brain, title: '97% AI Accuracy', desc: 'Our AI analyzes millions of data points for fair valuations.' },
                ].map((item, i) => (
                  <div key={i} className="flex items-start gap-4 group">
                    <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-brand-purple/20 to-brand-cyan/20 border border-brand-border group-hover:from-brand-purple group-hover:to-brand-cyan transition-all">
                      <item.icon className="h-6 w-6 text-brand-purple group-hover:text-white transition-colors" />
                    </div>
                    <div>
                      <h3 className="font-bold text-white mb-1">{item.title}</h3>
                      <p className="text-sm text-gray-400">{item.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="relative">
              <img
                src="/images/team-handshake.jpg"
                alt="SmartHome team"
                className="rounded-3xl w-full border border-brand-border"
              />
              <div className="absolute inset-0 rounded-3xl bg-gradient-to-t from-brand-dark/80 via-transparent to-transparent" />
              
              {/* Stats Overlay */}
              <div className="absolute bottom-6 left-6 right-6 glass rounded-2xl p-4 grid grid-cols-3 gap-4">
                <div className="text-center">
                  <p className="text-2xl font-black gradient-text">500+</p>
                  <p className="text-xs text-gray-400">Homes Bought</p>
                </div>
                <div className="text-center border-x border-brand-border">
                  <p className="text-2xl font-black gradient-text">7 Days</p>
                  <p className="text-xs text-gray-400">Avg. Close</p>
                </div>
                <div className="text-center">
                  <p className="text-2xl font-black gradient-text">$50M+</p>
                  <p className="text-xs text-gray-400">Cash Paid</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-24 bg-brand-darker grid-pattern relative">
        <div className="absolute bottom-0 left-0 h-96 w-96 rounded-full bg-brand-cyan/10 blur-[150px]" />
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <div className="inline-flex items-center gap-2 rounded-full glass px-4 py-2 mb-4">
              <Star className="h-4 w-4 text-brand-gold fill-brand-gold" />
              <span className="text-sm font-semibold text-gray-300">What Our Clients Say</span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-black text-white mb-4">
              Real Results from <span className="gradient-text">Real People</span>
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {testimonials.map((t, i) => (
              <div
                key={i}
                className="rounded-3xl glass p-8 hover:glow-purple transition-all duration-500"
              >
                <div className="flex text-brand-gold mb-4">
                  {[...Array(t.rating)].map((_, j) => (
                    <Star key={j} className="h-5 w-5 fill-current" />
                  ))}
                </div>
                <p className="text-gray-300 leading-relaxed mb-6">"{t.text}"</p>
                <div className="flex items-center gap-3">
                  <img
                    src={t.image}
                    alt={t.name}
                    className="h-12 w-12 rounded-full object-cover border-2 border-brand-purple"
                  />
                  <div>
                    <p className="font-bold text-white text-sm">{t.name}</p>
                    <p className="text-xs text-gray-500">{t.location}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Recently Bought */}
      <section className="py-24 bg-brand-dark">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <div className="inline-flex items-center gap-2 rounded-full glass px-4 py-2 mb-4">
              <TrendingUp className="h-4 w-4 text-brand-green" />
              <span className="text-sm font-semibold text-gray-300">Recently Purchased</span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-black text-white mb-4">
              AI-Assessed <span className="gradient-text">Properties</span>
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {soldProperties.map((prop, i) => (
              <div
                key={i}
                className="glass rounded-3xl overflow-hidden hover:glow-cyan transition-all duration-500 group"
              >
                <div className="relative">
                  <div className="grid grid-cols-2 h-48">
                    <div className="relative overflow-hidden">
                      <img src={prop.beforeImg} alt="Before" className="h-full w-full object-cover" />
                      <span className="absolute bottom-2 left-2 rounded-full bg-brand-red/90 px-2 py-0.5 text-xs font-bold text-white">
                        BEFORE
                      </span>
                    </div>
                    <div className="relative overflow-hidden">
                      <img src={prop.afterImg} alt="After" className="h-full w-full object-cover" />
                      <span className="absolute bottom-2 right-2 rounded-full bg-brand-green/90 px-2 py-0.5 text-xs font-bold text-white">
                        AFTER
                      </span>
                    </div>
                  </div>
                  <div className="absolute top-3 right-3 glass rounded-full px-3 py-1 text-xs font-bold text-white flex items-center gap-1">
                    <Brain className="h-3 w-3 text-brand-purple" />
                    {prop.aiAccuracy} AI Match
                  </div>
                </div>
                <div className="p-6">
                  <h3 className="font-bold text-white mb-3 text-sm">{prop.address}</h3>
                  <div className="grid grid-cols-2 gap-2">
                    <div className="rounded-xl bg-brand-card p-3 text-center">
                      <p className="text-xs text-gray-500 mb-0.5">Bought</p>
                      <p className="font-bold text-brand-cyan">{prop.bought}</p>
                    </div>
                    <div className="rounded-xl bg-brand-card p-3 text-center">
                      <p className="text-xs text-gray-500 mb-0.5">Sold</p>
                      <p className="font-bold text-brand-green">{prop.sold}</p>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Smart Tools Section */}
      <section className="py-24 bg-brand-dark">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <div className="inline-flex items-center gap-2 rounded-full glass px-4 py-2 mb-4">
              <Calculator className="h-4 w-4 text-brand-pink" />
              <span className="text-sm font-semibold text-gray-300">Interactive Tools</span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-black text-white mb-4">
              Free <span className="gradient-text">Smart Tools</span>
            </h2>
            <p className="text-lg text-gray-400 max-w-2xl mx-auto">
              No typing needed! Use our visual tools to explore property values, neighborhoods, and more.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { icon: Calculator, title: 'Value Estimator', desc: 'Slide to estimate your home value', color: 'from-brand-purple to-brand-cyan' },
              { icon: MapPin, title: 'Neighborhood Analyzer', desc: 'Explore area stats & scores', color: 'from-brand-cyan to-brand-pink' },
              { icon: Wrench, title: 'Repair Calculator', desc: 'Click issues, see costs', color: 'from-brand-gold to-brand-red' },
              { icon: Truck, title: 'Moving Cost', desc: 'Plan your relocation budget', color: 'from-brand-green to-brand-cyan' },
            ].map((tool, i) => (
              <Link
                key={i}
                to="/tools"
                className="glass rounded-2xl p-6 text-center hover:glow-purple transition-all duration-500 group cursor-pointer"
              >
                <div className={`mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-xl bg-gradient-to-br ${tool.color} shadow-lg`}>
                  <tool.icon className="h-7 w-7 text-white" />
                </div>
                <h3 className="font-bold text-white mb-2">{tool.title}</h3>
                <p className="text-sm text-gray-400">{tool.desc}</p>
                <span className="mt-3 inline-flex items-center gap-1 text-xs font-semibold text-brand-purple group-hover:text-brand-cyan transition-colors">
                  Try Now <ArrowRight className="h-3 w-3" />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 bg-brand-darker relative overflow-hidden">
        <div className="absolute inset-0">
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 h-[600px] w-[600px] rounded-full bg-gradient-to-r from-brand-purple/30 to-brand-cyan/30 blur-[150px]" />
        </div>
        <div className="relative mx-auto max-w-4xl px-4 text-center sm:px-6 lg:px-8">
          <div className="inline-flex items-center gap-2 rounded-full glass px-4 py-2 mb-6">
            <Sparkles className="h-4 w-4 text-brand-gold" />
            <span className="text-sm font-semibold text-gray-300">Start Your AI Assessment</span>
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-white mb-6">
            Ready to See What Your Home is <span className="gradient-text">Really Worth?</span>
          </h2>
          <p className="text-xl text-gray-400 mb-8 max-w-2xl mx-auto">
            Upload photos, let our AI analyze, and get your fair cash offer in minutes.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link
              to="/assessment"
              className="group inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-brand-purple to-brand-cyan px-10 py-5 text-lg font-bold text-white transition-all hover:shadow-2xl hover:shadow-brand-purple/40 hover:-translate-y-1"
            >
              <Upload className="h-5 w-5 group-hover:animate-bounce" />
              Upload Photos Now
              <ArrowRight className="h-5 w-5 group-hover:translate-x-1 transition-transform" />
            </Link>
            <a
              href="tel:+15551234567"
              className="inline-flex items-center gap-2 rounded-full glass px-10 py-5 text-lg font-bold text-white transition-all hover:bg-white/10"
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
