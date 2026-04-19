import React, { useState, useEffect } from 'react';
import Layout from './components/Layout';
import Home from './components/Home';
import Analyzer from './components/Analyzer';
import ResultCard from './components/ResultCard';
import AlternativesExplorer from './components/AlternativesExplorer';
import Auth from './components/Auth';
import { analyzeIngredients } from './services/geminiService';
import { authService } from './services/authService';
import { AnalysisResult, AppView, User } from './types';

const App: React.FC = () => {
  const [user, setUser] = useState<User | null>(() => authService.getCurrentUser());
  const [view, setView] = useState<AppView>(authService.getCurrentUser() ? 'home' : 'auth');
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<AnalysisResult | null>(null);
  const [error, setError] = useState<string | null>(null);

  // Global navigation helper for components that aren't direct children
  useEffect(() => {
    (window as any).navigateToAnalyze = () => setView('analyze');
  }, []);

  const handleLoginSuccess = (user: User) => {
    setUser(user);
    setView('home');
  };

  const handleLogout = () => {
    authService.logout();
    setUser(null);
    setView('auth');
    setResult(null);
  };

  const handleStartAnalysis = () => {
    setView('analyze');
    setError(null);
  };

  const handlePerformAnalysis = async (name: string, ingredients: string) => {
    setLoading(true);
    setError(null);
    try {
      const data = await analyzeIngredients(ingredients, name);
      setResult(data);
      setView('results');
    } catch (err: any) {
      console.error(err);
      setError("Failed to analyze ingredients. Please try again later.");
    } finally {
      setLoading(false);
    }
  };

  const handleReset = () => {
    setResult(null);
    setView('analyze');
    setError(null);
  };

  const navigateTo = (newView: AppView) => {
    // Auth Guard
    if (!user && newView !== 'auth') {
      setView('auth');
      return;
    }
    setView(newView);
    if (newView !== 'results') {
      setResult(null);
    }
  };

  return (
    <Layout onNavigate={navigateTo} user={user} onLogout={handleLogout}>
      {view === 'auth' && <Auth onLoginSuccess={handleLoginSuccess} />}
      
      {view === 'home' && <Home onStart={handleStartAnalysis} />}
      
      {view === 'alternatives' && <AlternativesExplorer />}

      {view === 'analyze' && (
        <div className="animate-in fade-in slide-in-from-bottom-4 duration-500">
          <Analyzer onAnalyze={handlePerformAnalysis} isLoading={loading} />
          {error && (
            <div className="max-w-2xl mx-auto mt-4 p-4 bg-red-50 border border-red-200 text-red-700 rounded-xl flex items-center gap-3">
              <i className="fas fa-exclamation-circle"></i>
              {error}
            </div>
          )}
        </div>
      )}

      {view === 'results' && result && (
        <div className="animate-in fade-in zoom-in-95 duration-700">
          <ResultCard result={result} onReset={handleReset} />
        </div>
      )}
    </Layout>
  );
};

export default App;
