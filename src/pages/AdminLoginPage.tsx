import { useState, type FormEvent } from 'react';
import { Link, Navigate, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { Shield, Mail, Lock, AlertCircle, ArrowRight, Sparkles } from 'lucide-react';

export default function AdminLoginPage() {
  const { user, login } = useAuth();
  const navigate = useNavigate();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  if (user && user.role === 'admin') {
    return <Navigate to="/admin" replace />;
  }

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    const success = await login(email, password);
    
    if (success) {
      navigate('/admin');
    } else {
      setError('Invalid admin credentials.');
    }
    
    setLoading(false);
  };

  return (
    <main className="pt-20 lg:pt-24 min-h-screen bg-brand-darker grid-pattern flex items-center justify-center">
      <div className="absolute top-20 left-1/2 -translate-x-1/2 h-96 w-96 rounded-full bg-brand-purple/30 blur-[150px]" />

      <div className="relative w-full max-w-md px-4 py-12">
        <div className="glass rounded-3xl p-8 md:p-10 border border-brand-purple/30">
          {/* Logo */}
          <div className="text-center mb-8">
            <div className="inline-flex items-center justify-center h-16 w-16 rounded-2xl bg-gradient-to-br from-brand-purple to-brand-cyan mb-4">
              <Shield className="h-8 w-8 text-white" />
            </div>
            <h1 className="text-2xl font-black text-white mb-2">Admin Portal</h1>
            <p className="text-gray-400">SmartHome AI Management System</p>
          </div>

          {/* Demo Credentials */}
          <div className="mb-6 rounded-xl bg-brand-purple/10 border border-brand-purple/30 p-4">
            <p className="text-xs text-brand-purple font-semibold mb-2 flex items-center gap-1">
              <Sparkles className="h-3 w-3" />
              Demo Admin Credentials
            </p>
            <p className="text-sm text-gray-300">
              Email: <code className="text-brand-cyan">admin@smarthome.ai</code>
            </p>
            <p className="text-sm text-gray-300">
              Password: <code className="text-brand-cyan">admin123</code>
            </p>
          </div>

          {/* Error */}
          {error && (
            <div className="mb-6 flex items-center gap-2 rounded-xl bg-brand-red/10 border border-brand-red/30 px-4 py-3 text-sm text-brand-red">
              <AlertCircle className="h-4 w-4 shrink-0" />
              {error}
            </div>
          )}

          {/* Form */}
          <form onSubmit={handleSubmit} className="space-y-5">
            <div>
              <label className="block text-sm font-semibold text-gray-300 mb-1.5">Admin Email</label>
              <div className="relative">
                <Mail className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-gray-500" />
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="admin@smarthome.ai"
                  className="w-full rounded-xl bg-brand-card border border-brand-border pl-10 pr-4 py-3 text-white placeholder-gray-500 focus:border-brand-purple focus:ring-1 focus:ring-brand-purple/50 outline-none transition-all"
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-semibold text-gray-300 mb-1.5">Password</label>
              <div className="relative">
                <Lock className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-gray-500" />
                <input
                  type="password"
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  className="w-full rounded-xl bg-brand-card border border-brand-border pl-10 pr-4 py-3 text-white placeholder-gray-500 focus:border-brand-purple focus:ring-1 focus:ring-brand-purple/50 outline-none transition-all"
                />
              </div>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full rounded-xl bg-gradient-to-r from-brand-purple to-brand-cyan px-6 py-4 font-bold text-white transition-all hover:shadow-lg hover:shadow-brand-purple/30 disabled:opacity-50 flex items-center justify-center gap-2"
            >
              {loading ? (
                <span className="animate-spin h-5 w-5 border-2 border-white border-t-transparent rounded-full" />
              ) : (
                <>
                  Access Admin Panel
                  <ArrowRight className="h-4 w-4" />
                </>
              )}
            </button>
          </form>

          {/* Back Link */}
          <div className="mt-6 text-center">
            <Link to="/login" className="text-gray-400 hover:text-white text-sm transition-colors">
              ← Back to Client Login
            </Link>
          </div>
        </div>
      </div>
    </main>
  );
}
