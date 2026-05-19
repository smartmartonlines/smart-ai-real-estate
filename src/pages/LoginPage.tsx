import { useState, type FormEvent } from 'react';
import { Link, Navigate, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { Zap, Mail, Lock, AlertCircle, Sparkles, ArrowRight } from 'lucide-react';

export default function LoginPage() {
  const { user, login } = useAuth();
  const navigate = useNavigate();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  if (user && user.role === 'client') {
    return <Navigate to="/dashboard" replace />;
  }

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    const success = await login(email, password);
    
    if (success) {
      navigate('/dashboard');
    } else {
      setError('Invalid email or password. Please try again.');
    }
    
    setLoading(false);
  };

  return (
    <main className="pt-20 lg:pt-24 min-h-screen bg-brand-darker grid-pattern flex items-center justify-center">
      <div className="absolute top-20 left-10 h-96 w-96 rounded-full bg-brand-purple/20 blur-[150px]" />
      <div className="absolute bottom-20 right-10 h-96 w-96 rounded-full bg-brand-cyan/20 blur-[150px]" />

      <div className="relative w-full max-w-md px-4 py-12">
        <div className="glass rounded-3xl p-8 md:p-10">
          {/* Logo */}
          <div className="text-center mb-8">
            <Link to="/" className="inline-flex items-center gap-2 mb-4">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-brand-purple to-brand-cyan">
                <Zap className="h-6 w-6 text-white" />
              </div>
            </Link>
            <h1 className="text-2xl font-black text-white mb-2">Welcome Back</h1>
            <p className="text-gray-400">Sign in to your SmartHome AI account</p>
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
              <label className="block text-sm font-semibold text-gray-300 mb-1.5">Email Address</label>
              <div className="relative">
                <Mail className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-gray-500" />
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@email.com"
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
                  Sign In
                  <ArrowRight className="h-4 w-4" />
                </>
              )}
            </button>
          </form>

          {/* Signup Link */}
          <div className="mt-6 text-center">
            <p className="text-gray-400 text-sm">
              Don't have an account?{' '}
              <Link to="/signup" className="text-brand-purple hover:text-brand-cyan font-semibold transition-colors">
                Sign up free
              </Link>
            </p>
          </div>

          {/* Divider */}
          <div className="my-6 flex items-center gap-4">
            <div className="flex-1 h-px bg-brand-border" />
            <span className="text-xs text-gray-500">OR</span>
            <div className="flex-1 h-px bg-brand-border" />
          </div>

          {/* Admin Login Link */}
          <Link
            to="/admin-login"
            className="w-full flex items-center justify-center gap-2 rounded-xl bg-brand-card border border-brand-border px-6 py-3 text-sm font-semibold text-gray-400 hover:text-white hover:border-brand-purple transition-all"
          >
            <Sparkles className="h-4 w-4" />
            Admin Login
          </Link>
        </div>

        {/* Benefits */}
        <div className="mt-8 text-center">
          <p className="text-xs text-gray-500 mb-3">Why create an account?</p>
          <div className="flex flex-wrap justify-center gap-3 text-xs text-gray-400">
            <span className="px-3 py-1 rounded-full bg-brand-card">🔒 Secure data</span>
            <span className="px-3 py-1 rounded-full bg-brand-card">📊 Track offers</span>
            <span className="px-3 py-1 rounded-full bg-brand-card">💬 Direct chat</span>
          </div>
        </div>
      </div>
    </main>
  );
}
