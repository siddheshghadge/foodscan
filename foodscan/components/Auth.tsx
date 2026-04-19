import React, { useState } from 'react';
import { authService } from '../services/authService';
import { User } from '../types';

interface AuthProps {
  onLoginSuccess: (user: User) => void;
}

const Auth: React.FC<AuthProps> = ({ onLoginSuccess }) => {
  const [isLogin, setIsLogin] = useState(true);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setLoading(true);

    try {
      // Simulate network request delay
      await new Promise(resolve => setTimeout(resolve, 800));

      let user: User;
      if (isLogin) {
        user = authService.login(email);
      } else {
        if (!name.trim()) throw new Error('Please provide your name.');
        user = authService.signup(name, email);
      }
      
      onLoginSuccess(user);
    } catch (err: any) {
      setError(err.message || 'An unexpected error occurred.');
    } finally {
      setLoading(false);
    }
  };

  const toggleMode = () => {
    setIsLogin(!isLogin);
    setError(null);
    setName('');
    setEmail('');
  };

  return (
    <div className="min-h-[80vh] flex items-center justify-center px-4 py-12">
      <div className="max-w-4xl w-full flex bg-white rounded-[2rem] shadow-2xl overflow-hidden border border-emerald-50">
        
        {/* Left Side: Branding / Promotion */}
        <div className="hidden md:flex md:w-1/2 bg-emerald-600 flex-col justify-between p-12 relative overflow-hidden text-white">
          <div className="absolute top-0 right-0 -mr-16 -mt-16 w-64 h-64 bg-emerald-500 rounded-full mix-blend-multiply opacity-50 blur-2xl"></div>
          <div className="absolute bottom-0 left-0 -ml-16 -mb-16 w-64 h-64 bg-emerald-700 rounded-full mix-blend-multiply opacity-50 blur-2xl"></div>
          
          <div className="relative z-10">
            <div className="flex items-center space-x-2 font-bold text-2xl mb-12">
              <i className="fas fa-leaf"></i>
              <span>FoodScan</span>
            </div>
            <h1 className="text-4xl font-black leading-tight mb-6">
              Your Guide to<br/>Healthier Living.
            </h1>
            <p className="text-emerald-100 text-lg leading-relaxed mb-8">
              Join thousands uncovering the truth behind food labels. Scan ingredients, get personalized scores, and discover better alternatives instantly.
            </p>
            
            <div className="space-y-4">
              <div className="flex items-center text-sm font-semibold">
                <div className="w-8 h-8 rounded-full bg-emerald-500/50 flex items-center justify-center mr-3 hidden sm:flex">
                  <i className="fas fa-check text-emerald-100"></i>
                </div>
                100% Data-Driven Analysis
              </div>
              <div className="flex items-center text-sm font-semibold">
                <div className="w-8 h-8 rounded-full bg-emerald-500/50 flex items-center justify-center mr-3 hidden sm:flex">
                  <i className="fas fa-check text-emerald-100"></i>
                </div>
                WHO Guideline Alignment
              </div>
              <div className="flex items-center text-sm font-semibold">
                <div className="w-8 h-8 rounded-full bg-emerald-500/50 flex items-center justify-center mr-3 hidden sm:flex">
                  <i className="fas fa-check text-emerald-100"></i>
                </div>
                Smart Alternatives Engine
              </div>
            </div>
          </div>
        </div>

        {/* Right Side: Auth Form */}
        <div className="w-full md:w-1/2 p-8 md:p-12 lg:p-16 relative">
          <div className="absolute top-8 right-8">
            <button 
              type="button"
              onClick={toggleMode}
              className="text-sm font-bold text-emerald-600 hover:text-emerald-700 transition-colors"
            >
              {isLogin ? 'Create an account' : 'Sign in instead'}
            </button>
          </div>

          <div className="mt-8 mb-10">
            <h2 className="text-3xl font-black text-gray-900 mb-2">
              {isLogin ? 'Welcome back' : 'Create account'}
            </h2>
            <p className="text-gray-500 font-medium">
              {isLogin ? 'Enter your details to access your dashboard.' : 'Start making healthier choices today.'}
            </p>
          </div>

          {error && (
            <div className="mb-6 p-4 rounded-xl bg-red-50 border border-red-100 text-red-600 flex items-start gap-3 animate-in fade-in slide-in-from-top-2">
              <i className="fas fa-exclamation-circle mt-1"></i>
              <p className="text-sm font-medium leading-relaxed">{error}</p>
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-6">
            {!isLogin && (
              <div>
                <label className="block text-sm font-bold text-gray-700 mb-2">Full Name</label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none text-gray-400">
                    <i className="fas fa-user"></i>
                  </div>
                  <input
                    type="text"
                    required={!isLogin}
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="John Doe"
                    disabled={loading}
                    className="w-full pl-11 pr-4 py-3 rounded-xl border-2 border-gray-100 focus:border-emerald-500 focus:ring-4 focus:ring-emerald-500/10 outline-none transition-all placeholder-gray-300 font-medium text-gray-900"
                  />
                </div>
              </div>
            )}

            <div>
              <label className="block text-sm font-bold text-gray-700 mb-2">Email Address</label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none text-gray-400">
                  <i className="fas fa-envelope"></i>
                </div>
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@example.com"
                  disabled={loading}
                  className="w-full pl-11 pr-4 py-3 rounded-xl border-2 border-gray-100 focus:border-emerald-500 focus:ring-4 focus:ring-emerald-500/10 outline-none transition-all placeholder-gray-300 font-medium text-gray-900"
                />
              </div>
            </div>

            <button
              type="submit"
              disabled={loading || !email}
              className={`w-full py-4 rounded-xl font-bold flex items-center justify-center space-x-2 transition-all mt-8
                ${loading || !email 
                  ? 'bg-gray-100 text-gray-400 cursor-not-allowed' 
                  : 'bg-gray-900 text-white hover:bg-emerald-600 shadow-xl shadow-gray-900/10 hover:shadow-emerald-600/20 active:scale-[0.98]'
                }`}
            >
              {loading ? (
                <>
                  <i className="fas fa-circle-notch fa-spin"></i>
                  <span>Please wait...</span>
                </>
              ) : (
                <span>{isLogin ? 'Sign In' : 'Create Account'}</span>
              )}
            </button>
          </form>
          
          <div className="mt-8 text-center text-sm text-gray-500">
            By continuing, you agree to our <a href="#" className="font-bold text-gray-900 hover:text-emerald-600">Terms of Service</a> & <a href="#" className="font-bold text-gray-900 hover:text-emerald-600">Privacy Policy</a>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Auth;
