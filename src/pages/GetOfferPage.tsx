import { useState, type FormEvent } from 'react';
import { Link } from 'react-router-dom';
import {
  CheckCircle,
  Shield,
  Clock,
  DollarSign,
  Star,
  ArrowRight,
  Calculator,
  Phone,
} from 'lucide-react';

export default function GetOfferPage() {
  const [formSubmitted, setFormSubmitted] = useState(false);
  const [agreed, setAgreed] = useState(false);

  // Calculator state
  const [homeValue, setHomeValue] = useState<number>(200000);
  const [condition, setCondition] = useState<string>('fair');

  const conditionMultipliers: Record<string, { label: string; repairPct: number }> = {
    excellent: { label: 'Excellent (0-5% repairs)', repairPct: 0.025 },
    good: { label: 'Good (5-10% repairs)', repairPct: 0.075 },
    fair: { label: 'Fair (10-20% repairs)', repairPct: 0.15 },
    poor: { label: 'Poor (20-35% repairs)', repairPct: 0.275 },
    damaged: { label: 'Fire/Water Damage (30-50%)', repairPct: 0.4 },
  };

  const repairCost = Math.round(homeValue * conditionMultipliers[condition].repairPct);
  const estimatedOffer = Math.round(homeValue * 0.7 - repairCost);
  const estimatedOfferLow = Math.round(estimatedOffer * 0.9);
  const estimatedOfferHigh = Math.round(estimatedOffer * 1.1);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!agreed) {
      alert('Please agree to receive communications before submitting.');
      return;
    }
    setFormSubmitted(true);
  };

  if (formSubmitted) {
    return (
      <main className="pt-20 lg:pt-24 min-h-screen flex items-center justify-center bg-brand-gray">
        <div className="mx-auto max-w-lg px-4 text-center py-20">
          <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-green-100 mb-6">
            <CheckCircle className="h-10 w-10 text-green-600" />
          </div>
          <h1 className="text-3xl font-extrabold text-brand-navy mb-4">
            Thank You!
          </h1>
          <p className="text-lg text-gray-500 mb-6">
            Your information has been received. Our team will review your property details and 
            contact you within 24 hours with a fair cash offer.
          </p>
          <p className="text-sm text-gray-400 mb-8">
            Need immediate assistance? Call us at{' '}
            <a href="tel:+15551234567" className="text-brand-red font-bold">(555) 123-4567</a>
          </p>
          <Link
            to="/"
            className="inline-flex items-center gap-2 rounded-lg bg-brand-red px-8 py-3 font-bold text-white hover:bg-brand-red-dark transition-colors"
          >
            Back to Home
          </Link>
        </div>
      </main>
    );
  }

  return (
    <main className="pt-20 lg:pt-24">
      {/* Hero */}
      <section className="bg-brand-navy py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white mb-4">
            Get Your Fair Cash Offer
          </h1>
          <p className="text-xl text-gray-300 max-w-2xl mx-auto mb-4">
            It's free, there's no obligation, and we'll respond within 24 hours.
          </p>
          <div className="flex flex-wrap justify-center gap-6 text-sm text-gray-300">
            <div className="flex items-center gap-2">
              <Shield className="h-4 w-4 text-brand-green" />
              <span>100% Free</span>
            </div>
            <div className="flex items-center gap-2">
              <Clock className="h-4 w-4 text-brand-green" />
              <span>Respond in 24 Hours</span>
            </div>
            <div className="flex items-center gap-2">
              <DollarSign className="h-4 w-4 text-brand-green" />
              <span>No Hidden Fees</span>
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 bg-brand-gray">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
            {/* Form */}
            <div className="lg:col-span-2">
              <div className="bg-white rounded-2xl shadow-xl p-8 md:p-10">
                <h2 className="text-2xl font-extrabold text-brand-navy mb-2">
                  Tell Us About Your Property
                </h2>
                <p className="text-gray-500 mb-8">
                  Fill out the form below and we'll call you within 24 hours with a competitive cash offer.
                </p>

                <form onSubmit={handleSubmit} className="space-y-6">
                  {/* Name & Email Row */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-semibold text-brand-navy mb-1.5">
                        Full Name <span className="text-brand-red">*</span>
                      </label>
                      <input
                        type="text"
                        required
                        placeholder="John & Jane Smith"
                        className="w-full rounded-lg border border-gray-300 px-4 py-3 text-sm focus:border-brand-red focus:ring-2 focus:ring-brand-red/20 outline-none transition-all"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-semibold text-brand-navy mb-1.5">
                        Email Address <span className="text-brand-red">*</span>
                      </label>
                      <input
                        type="email"
                        required
                        placeholder="you@email.com"
                        className="w-full rounded-lg border border-gray-300 px-4 py-3 text-sm focus:border-brand-red focus:ring-2 focus:ring-brand-red/20 outline-none transition-all"
                      />
                    </div>
                  </div>

                  {/* Phone */}
                  <div>
                    <label className="block text-sm font-semibold text-brand-navy mb-1.5">
                      Phone Number <span className="text-brand-red">*</span>
                    </label>
                    <input
                      type="tel"
                      required
                      placeholder="(555) 000-0000"
                      className="w-full rounded-lg border border-gray-300 px-4 py-3 text-sm focus:border-brand-red focus:ring-2 focus:ring-brand-red/20 outline-none transition-all"
                    />
                  </div>

                  {/* Property Address */}
                  <div>
                    <label className="block text-sm font-semibold text-brand-navy mb-1.5">
                      Property Address <span className="text-brand-red">*</span>
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="123 Main St"
                      className="w-full rounded-lg border border-gray-300 px-4 py-3 text-sm focus:border-brand-red focus:ring-2 focus:ring-brand-red/20 outline-none transition-all"
                    />
                  </div>

                  {/* City, State, Zip */}
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <div>
                      <label className="block text-sm font-semibold text-brand-navy mb-1.5">
                        City <span className="text-brand-red">*</span>
                      </label>
                      <input
                        type="text"
                        required
                        placeholder="Dallas"
                        className="w-full rounded-lg border border-gray-300 px-4 py-3 text-sm focus:border-brand-red focus:ring-2 focus:ring-brand-red/20 outline-none transition-all"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-semibold text-brand-navy mb-1.5">
                        State <span className="text-brand-red">*</span>
                      </label>
                      <input
                        type="text"
                        required
                        placeholder="TX"
                        className="w-full rounded-lg border border-gray-300 px-4 py-3 text-sm focus:border-brand-red focus:ring-2 focus:ring-brand-red/20 outline-none transition-all"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-semibold text-brand-navy mb-1.5">
                        Zip Code <span className="text-brand-red">*</span>
                      </label>
                      <input
                        type="text"
                        required
                        placeholder="75001"
                        className="w-full rounded-lg border border-gray-300 px-4 py-3 text-sm focus:border-brand-red focus:ring-2 focus:ring-brand-red/20 outline-none transition-all"
                      />
                    </div>
                  </div>

                  {/* Condition & Timeline */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-semibold text-brand-navy mb-1.5">
                        Property Condition <span className="text-brand-red">*</span>
                      </label>
                      <select
                        required
                        className="w-full rounded-lg border border-gray-300 px-4 py-3 text-sm focus:border-brand-red focus:ring-2 focus:ring-brand-red/20 outline-none transition-all bg-white"
                      >
                        <option value="">Select condition...</option>
                        <option value="excellent">Excellent</option>
                        <option value="good">Good</option>
                        <option value="fair">Fair</option>
                        <option value="poor">Poor</option>
                        <option value="damaged">Fire/Water Damage</option>
                      </select>
                    </div>
                    <div>
                      <label className="block text-sm font-semibold text-brand-navy mb-1.5">
                        When Do You Need to Sell? <span className="text-brand-red">*</span>
                      </label>
                      <select
                        required
                        className="w-full rounded-lg border border-gray-300 px-4 py-3 text-sm focus:border-brand-red focus:ring-2 focus:ring-brand-red/20 outline-none transition-all bg-white"
                      >
                        <option value="">Select timeline...</option>
                        <option value="asap">ASAP – As fast as possible</option>
                        <option value="1-3months">1-3 Months</option>
                        <option value="exploring">Just Exploring Options</option>
                      </select>
                    </div>
                  </div>

                  {/* Approx Value */}
                  <div>
                    <label className="block text-sm font-semibold text-brand-navy mb-1.5">
                      Approximate Home Value (optional)
                    </label>
                    <input
                      type="text"
                      placeholder="$200,000"
                      className="w-full rounded-lg border border-gray-300 px-4 py-3 text-sm focus:border-brand-red focus:ring-2 focus:ring-brand-red/20 outline-none transition-all"
                    />
                  </div>

                  {/* Comments */}
                  <div>
                    <label className="block text-sm font-semibold text-brand-navy mb-1.5">
                      Additional Comments
                    </label>
                    <textarea
                      rows={4}
                      placeholder="Tell us more about your situation — why you're selling, any issues with the property, etc."
                      className="w-full rounded-lg border border-gray-300 px-4 py-3 text-sm focus:border-brand-red focus:ring-2 focus:ring-brand-red/20 outline-none transition-all resize-none"
                    />
                  </div>

                  {/* Agreement */}
                  <div className="flex items-start gap-3">
                    <input
                      type="checkbox"
                      id="agree"
                      checked={agreed}
                      onChange={(e) => setAgreed(e.target.checked)}
                      className="mt-1 h-4 w-4 rounded border-gray-300 text-brand-red focus:ring-brand-red"
                    />
                    <label htmlFor="agree" className="text-sm text-gray-500">
                      I agree to receive communications from HomeVest Solutions regarding my property. 
                      I understand that my information is secure and will not be shared with third parties.
                    </label>
                  </div>

                  {/* reCAPTCHA Placeholder */}
                  <div className="rounded-lg border border-gray-200 bg-gray-50 p-4 flex items-center gap-3">
                    <div className="h-8 w-8 rounded border border-gray-300 bg-white flex items-center justify-center">
                      <CheckCircle className="h-5 w-5 text-gray-300" />
                    </div>
                    <span className="text-sm text-gray-400">reCAPTCHA verification placeholder</span>
                  </div>

                  {/* Submit */}
                  <button
                    type="submit"
                    className="w-full rounded-lg bg-brand-red px-8 py-4 text-lg font-bold text-white transition-all hover:bg-brand-red-dark hover:shadow-xl hover:-translate-y-0.5"
                  >
                    Send Me My Cash Offer →
                  </button>

                  <p className="text-xs text-center text-gray-400">
                    🔒 Your information is 100% secure. We respect your privacy.
                  </p>
                </form>
              </div>
            </div>

            {/* Sidebar */}
            <div className="space-y-8">
              {/* Calculator */}
              <div className="bg-white rounded-2xl shadow-xl p-6 border-t-4 border-brand-red">
                <div className="flex items-center gap-2 mb-4">
                  <Calculator className="h-5 w-5 text-brand-red" />
                  <h3 className="text-lg font-bold text-brand-navy">Cash Offer Calculator</h3>
                </div>
                <p className="text-sm text-gray-500 mb-4">
                  Get a rough estimate of your potential cash offer:
                </p>

                <div className="space-y-4">
                  <div>
                    <label className="block text-xs font-semibold text-brand-navy mb-1">
                      Estimated Market Value
                    </label>
                    <div className="relative">
                      <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 text-sm">$</span>
                      <input
                        type="number"
                        value={homeValue}
                        onChange={(e) => setHomeValue(Number(e.target.value) || 0)}
                        className="w-full rounded-lg border border-gray-300 pl-7 pr-4 py-2.5 text-sm focus:border-brand-red focus:ring-2 focus:ring-brand-red/20 outline-none"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-brand-navy mb-1">
                      Property Condition
                    </label>
                    <select
                      value={condition}
                      onChange={(e) => setCondition(e.target.value)}
                      className="w-full rounded-lg border border-gray-300 px-3 py-2.5 text-sm focus:border-brand-red focus:ring-2 focus:ring-brand-red/20 outline-none bg-white"
                    >
                      {Object.entries(conditionMultipliers).map(([key, val]) => (
                        <option key={key} value={key}>
                          {val.label}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div className="bg-brand-gray rounded-xl p-4 space-y-2">
                    <div className="flex justify-between text-xs text-gray-500">
                      <span>Market Value:</span>
                      <span className="font-semibold">${homeValue.toLocaleString()}</span>
                    </div>
                    <div className="flex justify-between text-xs text-gray-500">
                      <span>× 70% (Our Formula):</span>
                      <span className="font-semibold">${Math.round(homeValue * 0.7).toLocaleString()}</span>
                    </div>
                    <div className="flex justify-between text-xs text-gray-500">
                      <span>− Est. Repair Costs:</span>
                      <span className="font-semibold text-brand-red">-${repairCost.toLocaleString()}</span>
                    </div>
                    <hr className="border-gray-200" />
                    <div className="flex justify-between text-sm font-bold text-brand-navy">
                      <span>Estimated Range:</span>
                      <span className="text-brand-green">
                        ${estimatedOfferLow > 0 ? estimatedOfferLow.toLocaleString() : '0'} – $
                        {estimatedOfferHigh > 0 ? estimatedOfferHigh.toLocaleString() : '0'}
                      </span>
                    </div>
                  </div>

                  <p className="text-xs text-gray-400 italic">
                    ⚠️ This is a rough estimate. Final offer will be determined after property evaluation.
                  </p>
                </div>
              </div>

              {/* Testimonial */}
              <div className="bg-white rounded-2xl shadow-md p-6">
                <div className="flex text-brand-gold mb-3">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="h-4 w-4 fill-current" />
                  ))}
                </div>
                <p className="text-sm text-gray-600 italic mb-4">
                  "I filled out the form on a Monday and had a cash offer by Tuesday afternoon. 
                  We closed two weeks later. It couldn't have been easier!"
                </p>
                <div className="flex items-center gap-3">
                  <img
                    src="/images/testimonial-2.jpg"
                    alt="Sandra K."
                    className="h-10 w-10 rounded-full object-cover"
                  />
                  <div>
                    <p className="text-sm font-bold text-brand-navy">Sandra K.</p>
                    <p className="text-xs text-gray-400">Fort Worth, TX</p>
                  </div>
                </div>
              </div>

              {/* Why Us */}
              <div className="bg-white rounded-2xl shadow-md p-6">
                <h3 className="font-bold text-brand-navy mb-4">Why Sell to Us?</h3>
                <div className="space-y-3">
                  {[
                    { icon: Clock, text: 'Close in as few as 5 days' },
                    { icon: DollarSign, text: 'No fees, no commissions' },
                    { icon: Shield, text: 'No repairs or cleaning needed' },
                    { icon: CheckCircle, text: 'No obligation cash offer' },
                  ].map((item, i) => (
                    <div key={i} className="flex items-center gap-3">
                      <item.icon className="h-4 w-4 text-brand-green shrink-0" />
                      <span className="text-sm text-gray-600">{item.text}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Phone CTA */}
              <div className="bg-brand-navy rounded-2xl p-6 text-center">
                <Phone className="h-8 w-8 text-brand-red-light mx-auto mb-3" />
                <p className="text-white font-bold mb-1">Prefer to Call?</p>
                <a
                  href="tel:+15551234567"
                  className="text-2xl font-extrabold text-brand-red-light hover:text-white transition-colors"
                >
                  (555) 123-4567
                </a>
                <p className="text-gray-400 text-xs mt-2">Available 7 days a week</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Bottom CTA */}
      <section className="py-16 bg-white">
        <div className="mx-auto max-w-4xl px-4 text-center sm:px-6 lg:px-8">
          <h2 className="text-3xl font-extrabold text-brand-navy mb-4">
            Still Not Sure? Give Us a Call.
          </h2>
          <p className="text-lg text-gray-500 mb-8 max-w-xl mx-auto">
            We're happy to answer any questions. There's no pressure and no obligation — just honest answers.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <a
              href="tel:+15551234567"
              className="inline-flex items-center gap-2 rounded-lg bg-brand-red px-8 py-4 text-lg font-bold text-white hover:bg-brand-red-dark transition-colors"
            >
              <Phone className="h-5 w-5" />
              (555) 123-4567
            </a>
            <Link
              to="/how-it-works"
              className="inline-flex items-center gap-2 text-brand-red font-bold text-lg hover:gap-3 transition-all"
            >
              See How It Works
              <ArrowRight className="h-5 w-5" />
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
