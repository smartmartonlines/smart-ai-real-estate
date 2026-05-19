import { Link, Navigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import {
  Home,
  Upload,
  Clock,
  CheckCircle,
  XCircle,
  DollarSign,
  MessageCircle,
  Plus,
  TrendingUp,
  AlertCircle,
  Sparkles,
  Brain,
  User,
} from 'lucide-react';

const statusConfig: Record<string, { label: string; color: string; icon: any }> = {
  pending: { label: 'Pending Review', color: 'text-yellow-400 bg-yellow-400/10', icon: Clock },
  ai_reviewed: { label: 'AI Reviewed', color: 'text-purple-400 bg-purple-400/10', icon: Brain },
  human_reviewed: { label: 'Expert Reviewed', color: 'text-cyan-400 bg-cyan-400/10', icon: User },
  offer_sent: { label: 'Offer Sent', color: 'text-blue-400 bg-blue-400/10', icon: DollarSign },
  negotiating: { label: 'Negotiating', color: 'text-orange-400 bg-orange-400/10', icon: MessageCircle },
  accepted: { label: 'Accepted', color: 'text-green-400 bg-green-400/10', icon: CheckCircle },
  rejected: { label: 'Rejected', color: 'text-red-400 bg-red-400/10', icon: XCircle },
  closed: { label: 'Closed', color: 'text-brand-green bg-brand-green/10', icon: CheckCircle },
};

export default function ClientDashboard() {
  const { user, getClientSubmissions, logout } = useAuth();

  if (!user || user.role !== 'client') {
    return <Navigate to="/login" replace />;
  }

  const submissions = getClientSubmissions(user.id);

  return (
    <main className="pt-20 lg:pt-24 min-h-screen bg-brand-darker grid-pattern">
      <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 mb-8">
          <div>
            <h1 className="text-2xl sm:text-3xl font-black text-white mb-1">
              Welcome back, <span className="gradient-text">{user.name.split(' ')[0]}!</span>
            </h1>
            <p className="text-gray-400">Track your property assessments and offers</p>
          </div>
          <div className="flex items-center gap-3">
            <Link
              to="/assessment"
              className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-brand-purple to-brand-cyan px-6 py-3 font-bold text-white hover:shadow-lg hover:shadow-brand-purple/30 transition-all"
            >
              <Plus className="h-4 w-4" />
              New Assessment
            </Link>
            <button
              onClick={logout}
              className="px-4 py-3 rounded-full bg-brand-card border border-brand-border text-gray-400 hover:text-white transition-colors"
            >
              Logout
            </button>
          </div>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
          {[
            { label: 'Properties', value: submissions.length, icon: Home, color: 'text-brand-purple' },
            { label: 'Pending', value: submissions.filter(s => ['pending', 'ai_reviewed'].includes(s.status)).length, icon: Clock, color: 'text-yellow-400' },
            { label: 'Offers Received', value: submissions.filter(s => s.humanOffer).length, icon: DollarSign, color: 'text-brand-green' },
            { label: 'Avg. AI Confidence', value: submissions.length ? Math.round(submissions.reduce((a, s) => a + s.aiEstimate.confidence, 0) / submissions.length) + '%' : 'N/A', icon: Brain, color: 'text-brand-cyan' },
          ].map((stat, i) => (
            <div key={i} className="glass rounded-2xl p-4">
              <div className="flex items-center justify-between mb-2">
                <stat.icon className={`h-5 w-5 ${stat.color}`} />
                <span className="text-2xl font-black text-white">{stat.value}</span>
              </div>
              <p className="text-xs text-gray-400">{stat.label}</p>
            </div>
          ))}
        </div>

        {/* How It Works Reminder */}
        <div className="glass rounded-2xl p-6 mb-8 border border-brand-purple/30">
          <div className="flex items-start gap-4">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-brand-purple/20">
              <Sparkles className="h-5 w-5 text-brand-purple" />
            </div>
            <div>
              <h3 className="font-bold text-white mb-1">How Our Assessment Works</h3>
              <p className="text-sm text-gray-400">
                <strong className="text-brand-purple">AI Analysis</strong> gives you a preliminary estimate based on your photos and market data. 
                Then our <strong className="text-brand-cyan">Human Experts</strong> review everything and calculate a final, negotiable cash offer. 
                You'll see both prices below — the AI estimate and the final human offer (when available).
              </p>
            </div>
          </div>
        </div>

        {/* Properties List */}
        <div className="space-y-4">
          <h2 className="text-xl font-bold text-white">Your Properties</h2>

          {submissions.length === 0 ? (
            <div className="glass rounded-2xl p-12 text-center">
              <Home className="h-12 w-12 text-gray-600 mx-auto mb-4" />
              <h3 className="text-lg font-bold text-white mb-2">No Properties Yet</h3>
              <p className="text-gray-400 mb-6">
                Start by uploading photos of your property for an AI assessment.
              </p>
              <Link
                to="/assessment"
                className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-brand-purple to-brand-cyan px-8 py-3 font-bold text-white"
              >
                <Upload className="h-4 w-4" />
                Start AI Assessment
              </Link>
            </div>
          ) : (
            submissions.map((sub) => {
              const statusInfo = statusConfig[sub.status];
              return (
                <div key={sub.id} className="glass rounded-2xl p-6 hover:glow-purple transition-all">
                  <div className="flex flex-col lg:flex-row lg:items-center gap-4">
                    {/* Photo Preview */}
                    <div className="flex gap-2 shrink-0">
                      {sub.photos.slice(0, 3).map((photo, i) => (
                        <img
                          key={i}
                          src={photo}
                          alt={`Property ${i + 1}`}
                          className="h-16 w-16 rounded-lg object-cover border border-brand-border"
                        />
                      ))}
                      {sub.photos.length > 3 && (
                        <div className="h-16 w-16 rounded-lg bg-brand-card border border-brand-border flex items-center justify-center">
                          <span className="text-xs text-gray-400">+{sub.photos.length - 3}</span>
                        </div>
                      )}
                    </div>

                    {/* Details */}
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-1">
                        <h3 className="font-bold text-white">{sub.address}</h3>
                        <span className={`inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-xs font-semibold ${statusInfo.color}`}>
                          <statusInfo.icon className="h-3 w-3" />
                          {statusInfo.label}
                        </span>
                      </div>
                      <p className="text-sm text-gray-400 mb-2">
                        {sub.city}, {sub.state} {sub.zip} • {sub.beds} bed, {sub.baths} bath, {sub.sqft} sqft
                      </p>
                      <p className="text-xs text-gray-500">
                        Submitted: {new Date(sub.createdAt).toLocaleDateString()}
                      </p>
                    </div>

                    {/* Pricing */}
                    <div className="flex flex-col sm:flex-row gap-4 lg:gap-8 shrink-0">
                      {/* AI Estimate */}
                      <div className="text-center p-4 rounded-xl bg-brand-purple/10 border border-brand-purple/30">
                        <div className="flex items-center justify-center gap-1 mb-1">
                          <Brain className="h-4 w-4 text-brand-purple" />
                          <span className="text-xs text-brand-purple font-semibold">AI Estimate</span>
                        </div>
                        <p className="text-lg font-black gradient-text">
                          ${sub.aiEstimate.low.toLocaleString()} - ${sub.aiEstimate.high.toLocaleString()}
                        </p>
                        <p className="text-xs text-gray-500">{sub.aiEstimate.confidence}% confidence</p>
                      </div>

                      {/* Human Offer */}
                      <div className={`text-center p-4 rounded-xl ${sub.humanOffer ? 'bg-brand-green/10 border border-brand-green/30' : 'bg-brand-card border border-brand-border'}`}>
                        <div className="flex items-center justify-center gap-1 mb-1">
                          <User className="h-4 w-4 text-brand-cyan" />
                          <span className="text-xs text-brand-cyan font-semibold">Final Offer</span>
                        </div>
                        {sub.humanOffer ? (
                          <>
                            <p className="text-lg font-black text-brand-green">
                              ${sub.humanOffer.toLocaleString()}
                            </p>
                            <p className="text-xs text-gray-500">Negotiable</p>
                          </>
                        ) : (
                          <>
                            <p className="text-lg font-bold text-gray-500">Pending</p>
                            <p className="text-xs text-gray-600">Expert review in progress</p>
                          </>
                        )}
                      </div>
                    </div>
                  </div>

                  {/* Notes from Admin */}
                  {sub.notes.length > 0 && (
                    <div className="mt-4 pt-4 border-t border-brand-border">
                      <p className="text-xs text-gray-400 mb-2">Latest Update:</p>
                      <p className="text-sm text-gray-300 bg-brand-card rounded-lg p-3">
                        {sub.notes[sub.notes.length - 1]}
                      </p>
                    </div>
                  )}

                  {/* Actions */}
                  {sub.humanOffer && sub.status === 'offer_sent' && (
                    <div className="mt-4 pt-4 border-t border-brand-border flex flex-wrap gap-3">
                      <button className="flex-1 sm:flex-none inline-flex items-center justify-center gap-2 rounded-full bg-brand-green px-6 py-2 text-sm font-bold text-white hover:bg-brand-green/80 transition-colors">
                        <CheckCircle className="h-4 w-4" />
                        Accept Offer
                      </button>
                      <button className="flex-1 sm:flex-none inline-flex items-center justify-center gap-2 rounded-full bg-brand-card border border-brand-border px-6 py-2 text-sm font-bold text-white hover:bg-brand-card-hover transition-colors">
                        <MessageCircle className="h-4 w-4" />
                        Negotiate
                      </button>
                      <button className="flex-1 sm:flex-none inline-flex items-center justify-center gap-2 rounded-full bg-brand-card border border-brand-border px-6 py-2 text-sm font-bold text-gray-400 hover:text-white hover:bg-brand-card-hover transition-colors">
                        <XCircle className="h-4 w-4" />
                        Decline
                      </button>
                    </div>
                  )}
                </div>
              );
            })
          )}
        </div>

        {/* Engagement Section */}
        <div className="mt-12 grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="glass rounded-2xl p-6">
            <TrendingUp className="h-8 w-8 text-brand-green mb-4" />
            <h3 className="text-lg font-bold text-white mb-2">Market Insights</h3>
            <p className="text-sm text-gray-400 mb-4">
              Dallas-Fort Worth home prices are up 8% this year. It's a great time to sell!
            </p>
            <Link
              to="/how-it-works"
              className="text-brand-purple font-semibold text-sm hover:text-brand-cyan transition-colors"
            >
              Learn about our process →
            </Link>
          </div>
          <div className="glass rounded-2xl p-6">
            <AlertCircle className="h-8 w-8 text-brand-gold mb-4" />
            <h3 className="text-lg font-bold text-white mb-2">Need Help?</h3>
            <p className="text-sm text-gray-400 mb-4">
              Our team is available 7 days a week. Ask our AI chatbot or call us directly.
            </p>
            <a
              href="tel:+15551234567"
              className="text-brand-cyan font-semibold text-sm hover:text-brand-purple transition-colors"
            >
              Call (555) 123-4567 →
            </a>
          </div>
        </div>
      </div>
    </main>
  );
}
