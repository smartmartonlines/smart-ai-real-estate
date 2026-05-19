import { useState } from 'react';
import { Navigate } from 'react-router-dom';
import { useAuth, type PropertySubmission } from '../context/AuthContext';
import {
  Home,
  DollarSign,
  Clock,
  CheckCircle,
  Brain,
  User,
  Send,
  Filter,
  Search,
  ChevronDown,
  Sparkles,
  Eye,
  Edit,
  X,
} from 'lucide-react';

const statusOptions = [
  { value: 'pending', label: 'Pending Review' },
  { value: 'ai_reviewed', label: 'AI Reviewed' },
  { value: 'human_reviewed', label: 'Expert Reviewed' },
  { value: 'offer_sent', label: 'Offer Sent' },
  { value: 'negotiating', label: 'Negotiating' },
  { value: 'accepted', label: 'Accepted' },
  { value: 'rejected', label: 'Rejected' },
  { value: 'closed', label: 'Closed' },
];

const statusColors: Record<string, string> = {
  pending: 'bg-yellow-400/10 text-yellow-400',
  ai_reviewed: 'bg-purple-400/10 text-purple-400',
  human_reviewed: 'bg-cyan-400/10 text-cyan-400',
  offer_sent: 'bg-blue-400/10 text-blue-400',
  negotiating: 'bg-orange-400/10 text-orange-400',
  accepted: 'bg-green-400/10 text-green-400',
  rejected: 'bg-red-400/10 text-red-400',
  closed: 'bg-brand-green/10 text-brand-green',
};

export default function AdminDashboard() {
  const { user, getAllSubmissions, updateSubmission, logout } = useAuth();
  const [selectedSubmission, setSelectedSubmission] = useState<PropertySubmission | null>(null);
  const [filterStatus, setFilterStatus] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [humanOffer, setHumanOffer] = useState('');
  const [newNote, setNewNote] = useState('');
  const [newStatus, setNewStatus] = useState('');

  if (!user || user.role !== 'admin') {
    return <Navigate to="/admin-login" replace />;
  }

  const allSubmissions = getAllSubmissions();
  
  // Filter submissions
  const filteredSubmissions = allSubmissions.filter((sub) => {
    const matchesStatus = filterStatus === 'all' || sub.status === filterStatus;
    const matchesSearch = 
      sub.address.toLowerCase().includes(searchQuery.toLowerCase()) ||
      sub.clientName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      sub.clientEmail.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesStatus && matchesSearch;
  });

  // Stats
  const stats = {
    total: allSubmissions.length,
    pending: allSubmissions.filter(s => ['pending', 'ai_reviewed'].includes(s.status)).length,
    offersOut: allSubmissions.filter(s => ['offer_sent', 'negotiating'].includes(s.status)).length,
    closed: allSubmissions.filter(s => s.status === 'closed').length,
    totalValue: allSubmissions.reduce((a, s) => a + (s.humanOffer || 0), 0),
  };

  const handleUpdateSubmission = () => {
    if (!selectedSubmission) return;

    const updates: Partial<PropertySubmission> = {};
    
    if (humanOffer && !isNaN(Number(humanOffer))) {
      updates.humanOffer = Number(humanOffer);
    }
    
    if (newStatus) {
      updates.status = newStatus as PropertySubmission['status'];
    }
    
    if (newNote.trim()) {
      updates.notes = [...selectedSubmission.notes, `[${new Date().toLocaleDateString()}] ${newNote.trim()}`];
    }

    if (Object.keys(updates).length > 0) {
      updateSubmission(selectedSubmission.id, updates);
      setSelectedSubmission({ ...selectedSubmission, ...updates, notes: updates.notes || selectedSubmission.notes });
      setHumanOffer('');
      setNewNote('');
      setNewStatus('');
    }
  };

  return (
    <main className="pt-20 lg:pt-24 min-h-screen bg-brand-darker">
      <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 mb-8">
          <div>
            <div className="flex items-center gap-2 mb-1">
              <Sparkles className="h-6 w-6 text-brand-purple" />
              <h1 className="text-2xl sm:text-3xl font-black text-white">Admin Dashboard</h1>
            </div>
            <p className="text-gray-400">Manage property assessments and client offers</p>
          </div>
          <button
            onClick={logout}
            className="px-4 py-2 rounded-full bg-brand-card border border-brand-border text-gray-400 hover:text-white transition-colors"
          >
            Logout
          </button>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 md:grid-cols-5 gap-4 mb-8">
          {[
            { label: 'Total Properties', value: stats.total, icon: Home, color: 'text-brand-purple' },
            { label: 'Pending Review', value: stats.pending, icon: Clock, color: 'text-yellow-400' },
            { label: 'Offers Out', value: stats.offersOut, icon: Send, color: 'text-blue-400' },
            { label: 'Closed Deals', value: stats.closed, icon: CheckCircle, color: 'text-brand-green' },
            { label: 'Total Offers', value: `$${(stats.totalValue / 1000).toFixed(0)}K`, icon: DollarSign, color: 'text-brand-cyan' },
          ].map((stat, i) => (
            <div key={i} className="glass rounded-2xl p-4">
              <div className="flex items-center justify-between mb-2">
                <stat.icon className={`h-5 w-5 ${stat.color}`} />
                <span className="text-xl font-black text-white">{stat.value}</span>
              </div>
              <p className="text-xs text-gray-400">{stat.label}</p>
            </div>
          ))}
        </div>

        {/* Filters */}
        <div className="flex flex-col sm:flex-row gap-4 mb-6">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-500" />
            <input
              type="text"
              placeholder="Search by address, name, or email..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full rounded-xl bg-brand-card border border-brand-border pl-10 pr-4 py-3 text-white placeholder-gray-500 focus:border-brand-purple outline-none"
            />
          </div>
          <div className="relative">
            <Filter className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-500" />
            <select
              value={filterStatus}
              onChange={(e) => setFilterStatus(e.target.value)}
              className="appearance-none rounded-xl bg-brand-card border border-brand-border pl-10 pr-10 py-3 text-white focus:border-brand-purple outline-none"
            >
              <option value="all">All Status</option>
              {statusOptions.map((opt) => (
                <option key={opt.value} value={opt.value}>{opt.label}</option>
              ))}
            </select>
            <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-500 pointer-events-none" />
          </div>
        </div>

        {/* Two Column Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Submissions List */}
          <div className="lg:col-span-2 space-y-4">
            {filteredSubmissions.length === 0 ? (
              <div className="glass rounded-2xl p-12 text-center">
                <Home className="h-12 w-12 text-gray-600 mx-auto mb-4" />
                <h3 className="text-lg font-bold text-white mb-2">No Submissions Yet</h3>
                <p className="text-gray-400">Client submissions will appear here.</p>
              </div>
            ) : (
              filteredSubmissions.map((sub) => (
                <div
                  key={sub.id}
                  onClick={() => {
                    setSelectedSubmission(sub);
                    setNewStatus(sub.status);
                  }}
                  className={`glass rounded-2xl p-4 cursor-pointer transition-all hover:glow-purple ${
                    selectedSubmission?.id === sub.id ? 'ring-2 ring-brand-purple' : ''
                  }`}
                >
                  <div className="flex items-start gap-4">
                    {/* Photo */}
                    {sub.photos[0] && (
                      <img
                        src={sub.photos[0]}
                        alt="Property"
                        className="h-16 w-16 rounded-lg object-cover border border-brand-border shrink-0"
                      />
                    )}

                    {/* Info */}
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2 mb-1">
                        <h3 className="font-bold text-white truncate">{sub.address}</h3>
                        <span className={`shrink-0 rounded-full px-2 py-0.5 text-xs font-semibold ${statusColors[sub.status]}`}>
                          {statusOptions.find(o => o.value === sub.status)?.label}
                        </span>
                      </div>
                      <p className="text-sm text-gray-400 mb-1">
                        {sub.clientName} • {sub.clientEmail}
                      </p>
                      <div className="flex items-center gap-4 text-xs text-gray-500">
                        <span className="flex items-center gap-1">
                          <Brain className="h-3 w-3 text-brand-purple" />
                          AI: ${sub.aiEstimate.low.toLocaleString()}-${sub.aiEstimate.high.toLocaleString()}
                        </span>
                        {sub.humanOffer && (
                          <span className="flex items-center gap-1 text-brand-green">
                            <User className="h-3 w-3" />
                            Offer: ${sub.humanOffer.toLocaleString()}
                          </span>
                        )}
                      </div>
                    </div>

                    <Eye className="h-4 w-4 text-gray-500 shrink-0" />
                  </div>
                </div>
              ))
            )}
          </div>

          {/* Detail Panel */}
          <div className="lg:col-span-1">
            {selectedSubmission ? (
              <div className="glass rounded-2xl p-6 sticky top-24">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="font-bold text-white">Property Details</h3>
                  <button
                    onClick={() => setSelectedSubmission(null)}
                    className="p-1 text-gray-400 hover:text-white"
                  >
                    <X className="h-4 w-4" />
                  </button>
                </div>

                {/* Photos Grid */}
                <div className="grid grid-cols-3 gap-2 mb-4">
                  {selectedSubmission.photos.slice(0, 6).map((photo, i) => (
                    <img
                      key={i}
                      src={photo}
                      alt={`Photo ${i + 1}`}
                      className="aspect-square rounded-lg object-cover border border-brand-border"
                    />
                  ))}
                </div>

                {/* Property Info */}
                <div className="space-y-3 mb-6 text-sm">
                  <div className="flex justify-between">
                    <span className="text-gray-400">Address</span>
                    <span className="text-white text-right">{selectedSubmission.address}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-400">Location</span>
                    <span className="text-white">{selectedSubmission.city}, {selectedSubmission.state}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-400">Size</span>
                    <span className="text-white">{selectedSubmission.beds}bd / {selectedSubmission.baths}ba / {selectedSubmission.sqft}sqft</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-400">Condition</span>
                    <span className="text-white capitalize">{selectedSubmission.condition}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-400">Timeline</span>
                    <span className="text-white">{selectedSubmission.timeline}</span>
                  </div>
                </div>

                {/* Client Info */}
                <div className="bg-brand-card rounded-xl p-4 mb-4">
                  <p className="text-xs text-gray-400 mb-2">Client Information</p>
                  <p className="text-white font-semibold">{selectedSubmission.clientName}</p>
                  <p className="text-sm text-gray-400">{selectedSubmission.clientEmail}</p>
                  <p className="text-sm text-gray-400">{selectedSubmission.clientPhone}</p>
                </div>

                {/* AI Estimate */}
                <div className="bg-brand-purple/10 border border-brand-purple/30 rounded-xl p-4 mb-4">
                  <div className="flex items-center gap-2 mb-2">
                    <Brain className="h-4 w-4 text-brand-purple" />
                    <span className="text-sm font-semibold text-brand-purple">AI Estimate</span>
                  </div>
                  <p className="text-xl font-black gradient-text">
                    ${selectedSubmission.aiEstimate.low.toLocaleString()} - ${selectedSubmission.aiEstimate.high.toLocaleString()}
                  </p>
                  <p className="text-xs text-gray-400">{selectedSubmission.aiEstimate.confidence}% confidence</p>
                </div>

                {/* Human Offer Input */}
                <div className="space-y-4">
                  <div>
                    <label className="block text-xs text-gray-400 mb-1">Final Offer ($)</label>
                    <input
                      type="number"
                      value={humanOffer}
                      onChange={(e) => setHumanOffer(e.target.value)}
                      placeholder={selectedSubmission.humanOffer?.toString() || 'Enter offer amount'}
                      className="w-full rounded-lg bg-brand-card border border-brand-border px-3 py-2 text-white placeholder-gray-500 focus:border-brand-green outline-none"
                    />
                  </div>

                  <div>
                    <label className="block text-xs text-gray-400 mb-1">Status</label>
                    <select
                      value={newStatus}
                      onChange={(e) => setNewStatus(e.target.value)}
                      className="w-full rounded-lg bg-brand-card border border-brand-border px-3 py-2 text-white focus:border-brand-purple outline-none"
                    >
                      {statusOptions.map((opt) => (
                        <option key={opt.value} value={opt.value}>{opt.label}</option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label className="block text-xs text-gray-400 mb-1">Add Note (visible to client)</label>
                    <textarea
                      value={newNote}
                      onChange={(e) => setNewNote(e.target.value)}
                      placeholder="Add a note for the client..."
                      rows={2}
                      className="w-full rounded-lg bg-brand-card border border-brand-border px-3 py-2 text-white placeholder-gray-500 focus:border-brand-purple outline-none resize-none"
                    />
                  </div>

                  <button
                    onClick={handleUpdateSubmission}
                    className="w-full rounded-lg bg-gradient-to-r from-brand-purple to-brand-cyan px-4 py-3 font-bold text-white hover:shadow-lg hover:shadow-brand-purple/30 transition-all"
                  >
                    Update & Notify Client
                  </button>
                </div>

                {/* Notes History */}
                {selectedSubmission.notes.length > 0 && (
                  <div className="mt-4 pt-4 border-t border-brand-border">
                    <p className="text-xs text-gray-400 mb-2">Notes History</p>
                    <div className="space-y-2 max-h-32 overflow-y-auto">
                      {selectedSubmission.notes.map((note, i) => (
                        <p key={i} className="text-xs text-gray-300 bg-brand-card rounded p-2">
                          {note}
                        </p>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            ) : (
              <div className="glass rounded-2xl p-12 text-center">
                <Edit className="h-8 w-8 text-gray-600 mx-auto mb-3" />
                <p className="text-gray-400 text-sm">
                  Select a property to view details and make an offer
                </p>
              </div>
            )}
          </div>
        </div>

        {/* Future AI APIs Note */}
        <div className="mt-12 glass rounded-2xl p-6">
          <h3 className="text-lg font-bold text-white mb-4 flex items-center gap-2">
            <Sparkles className="h-5 w-5 text-brand-gold" />
            Future AI Integrations (Roadmap)
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm">
            <div className="bg-brand-card rounded-xl p-4">
              <p className="font-semibold text-brand-purple mb-1">Google Vision AI</p>
              <p className="text-gray-400">Auto-detect property features, damage, renovations from photos</p>
            </div>
            <div className="bg-brand-card rounded-xl p-4">
              <p className="font-semibold text-brand-cyan mb-1">Zillow/Redfin API</p>
              <p className="text-gray-400">Real-time comparable sales data and market trends</p>
            </div>
            <div className="bg-brand-card rounded-xl p-4">
              <p className="font-semibold text-brand-pink mb-1">AWS Rekognition</p>
              <p className="text-gray-400">Advanced image analysis for condition assessment</p>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
