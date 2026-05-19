import { useState, type FormEvent } from 'react';
import { Phone, Mail, MapPin, Clock, CheckCircle, MessageSquare, Bot } from 'lucide-react';

export default function ContactPage() {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <main className="noise">
      {/* Hero */}
      <section className="pt-24 pb-16 bg-brand-darker grid-pattern relative">
        <div className="absolute top-0 right-1/4 h-64 w-64 rounded-full bg-brand-cyan/20 blur-[100px]" />
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 text-center">
          <div className="inline-flex items-center gap-2 rounded-full glass px-4 py-2 mb-6">
            <MessageSquare className="h-4 w-4 text-brand-cyan" />
            <span className="text-sm font-semibold text-gray-300">Get In Touch</span>
          </div>
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-black text-white mb-4">
            Let's Talk About <span className="gradient-text">Your Property</span>
          </h1>
          <p className="text-xl text-gray-400 max-w-2xl mx-auto">
            Have questions? Need help with AI assessment? Our team is here 7 days a week.
          </p>
        </div>
      </section>

      {/* Contact Content */}
      <section className="py-20 bg-brand-dark">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {/* Contact Form */}
            <div className="glass rounded-3xl p-8 md:p-10">
              {submitted ? (
                <div className="text-center py-16">
                  <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-brand-green/20 border border-brand-green/30 mb-6">
                    <CheckCircle className="h-8 w-8 text-brand-green" />
                  </div>
                  <h2 className="text-2xl font-black text-white mb-3">Message Sent!</h2>
                  <p className="text-gray-400">
                    We'll get back to you within 24 hours.
                  </p>
                </div>
              ) : (
                <>
                  <div className="flex items-center gap-3 mb-6">
                    <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-brand-purple to-brand-cyan">
                      <MessageSquare className="h-5 w-5 text-white" />
                    </div>
                    <h2 className="text-2xl font-black text-white">Send a Message</h2>
                  </div>
                  <p className="text-gray-400 mb-8">
                    Fill out the form and we'll respond within 24 hours.
                  </p>

                  <form onSubmit={handleSubmit} className="space-y-5">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <input
                        type="text"
                        placeholder="Your Name *"
                        required
                        className="w-full rounded-xl bg-brand-card border border-brand-border px-4 py-3 text-white placeholder-gray-500 focus:border-brand-purple focus:ring-1 focus:ring-brand-purple/50 outline-none"
                      />
                      <input
                        type="tel"
                        placeholder="Phone Number *"
                        required
                        className="w-full rounded-xl bg-brand-card border border-brand-border px-4 py-3 text-white placeholder-gray-500 focus:border-brand-purple focus:ring-1 focus:ring-brand-purple/50 outline-none"
                      />
                    </div>

                    <input
                      type="email"
                      placeholder="Email Address *"
                      required
                      className="w-full rounded-xl bg-brand-card border border-brand-border px-4 py-3 text-white placeholder-gray-500 focus:border-brand-purple focus:ring-1 focus:ring-brand-purple/50 outline-none"
                    />

                    <textarea
                      rows={5}
                      placeholder="Your Message *"
                      required
                      className="w-full rounded-xl bg-brand-card border border-brand-border px-4 py-3 text-white placeholder-gray-500 focus:border-brand-purple focus:ring-1 focus:ring-brand-purple/50 outline-none resize-none"
                    />

                    <button
                      type="submit"
                      className="w-full rounded-full bg-gradient-to-r from-brand-purple to-brand-cyan px-8 py-4 text-lg font-bold text-white hover:shadow-lg hover:shadow-brand-purple/30 transition-all"
                    >
                      Send Message →
                    </button>

                    <p className="text-xs text-center text-gray-500">
                      🔒 Your information is secure and will never be shared.
                    </p>
                  </form>
                </>
              )}
            </div>

            {/* Contact Info */}
            <div className="space-y-8">
              {/* Direct Contact */}
              <div className="glass rounded-3xl p-8">
                <h3 className="text-xl font-bold text-white mb-6">Contact Information</h3>
                <div className="space-y-6">
                  <div className="flex items-start gap-4">
                    <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-brand-purple/20 to-brand-cyan/20 border border-brand-border">
                      <Phone className="h-6 w-6 text-brand-purple" />
                    </div>
                    <div>
                      <p className="font-bold text-white mb-1">Call Us Anytime</p>
                      <a
                        href="tel:+15551234567"
                        className="text-2xl font-black gradient-text hover:opacity-80 transition-opacity"
                      >
                        (555) 123-4567
                      </a>
                      <p className="text-sm text-gray-500 mt-1">Available 7 days a week</p>
                    </div>
                  </div>

                  <div className="flex items-start gap-4">
                    <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-brand-purple/20 to-brand-cyan/20 border border-brand-border">
                      <Mail className="h-6 w-6 text-brand-cyan" />
                    </div>
                    <div>
                      <p className="font-bold text-white mb-1">Email Us</p>
                      <a
                        href="mailto:hello@smarthome.ai"
                        className="text-brand-cyan hover:text-white transition-colors font-semibold"
                      >
                        hello@smarthome.ai
                      </a>
                      <p className="text-sm text-gray-500 mt-1">Response within 24 hours</p>
                    </div>
                  </div>

                  <div className="flex items-start gap-4">
                    <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-brand-purple/20 to-brand-cyan/20 border border-brand-border">
                      <MapPin className="h-6 w-6 text-brand-pink" />
                    </div>
                    <div>
                      <p className="font-bold text-white mb-1">Location</p>
                      <p className="text-gray-400">Dallas, TX</p>
                      <p className="text-sm text-gray-500 mt-1">Serving all of DFW</p>
                    </div>
                  </div>

                  <div className="flex items-start gap-4">
                    <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-brand-purple/20 to-brand-cyan/20 border border-brand-border">
                      <Clock className="h-6 w-6 text-brand-gold" />
                    </div>
                    <div>
                      <p className="font-bold text-white mb-1">Hours</p>
                      <p className="text-gray-400">Mon – Sun: 8am – 8pm</p>
                      <p className="text-sm text-gray-500 mt-1">AI chat available 24/7</p>
                    </div>
                  </div>
                </div>
              </div>

              {/* AI Chat CTA */}
              <div className="glass rounded-3xl p-8 text-center glow-cyan">
                <Bot className="h-12 w-12 text-brand-cyan mx-auto mb-4" />
                <h3 className="text-xl font-bold text-white mb-2">
                  Get Instant AI Help
                </h3>
                <p className="text-gray-400 mb-4">
                  Click the chat bubble in the bottom right for instant answers from our AI assistant.
                </p>
                <div className="flex items-center justify-center gap-2 text-sm text-brand-cyan">
                  <span className="flex h-2 w-2 rounded-full bg-brand-green animate-pulse" />
                  <span>AI is online now</span>
                </div>
              </div>

              {/* Map Placeholder */}
              <div className="glass rounded-3xl overflow-hidden">
                <div className="h-48 flex items-center justify-center relative bg-gradient-to-br from-brand-purple/5 to-brand-cyan/5">
                  <div className="absolute inset-0 opacity-20">
                    <div className="h-full w-full" style={{
                      backgroundImage: `repeating-linear-gradient(0deg, transparent, transparent 30px, rgba(139,92,246,0.1) 30px, rgba(139,92,246,0.1) 31px),
                                         repeating-linear-gradient(90deg, transparent, transparent 30px, rgba(139,92,246,0.1) 30px, rgba(139,92,246,0.1) 31px)`,
                    }} />
                  </div>
                  <div className="relative text-center">
                    <div className="flex h-12 w-12 items-center justify-center rounded-full bg-gradient-to-r from-brand-purple to-brand-cyan mx-auto mb-2">
                      <MapPin className="h-6 w-6 text-white" />
                    </div>
                    <p className="text-sm font-bold text-white">Dallas–Fort Worth</p>
                    <p className="text-xs text-gray-500 mt-1">
                      Serving the entire Metroplex
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
