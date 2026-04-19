
import React from 'react';
import { AppView, User } from '../types';

interface LayoutProps {
  children: React.ReactNode;
  onNavigate: (view: AppView) => void;
  user?: User | null;
  onLogout?: () => void;
}

const Layout: React.FC<LayoutProps> = ({ children, onNavigate, user, onLogout }) => {
  return (
    <div className="min-h-screen flex flex-col bg-emerald-50/30">
      <header className="bg-white border-b border-emerald-100 sticky top-0 z-50">
        <div className="max-w-5xl mx-auto px-4 h-16 flex items-center justify-between">
          <button 
            onClick={() => onNavigate('home')}
            className="flex items-center space-x-2 text-emerald-600 font-bold text-xl group"
          >
            <i className="fas fa-leaf transition-transform group-hover:rotate-12"></i>
            <span>FoodScan</span>
          </button>
          
          <nav className="flex items-center space-x-6">
            {!user ? (
              <div className="flex items-center space-x-4">
                <span className="text-sm font-medium text-gray-500">Discover healthier choices</span>
              </div>
            ) : (
              <>
                <button 
                  onClick={() => onNavigate('home')}
                  className="hidden sm:block text-gray-600 hover:text-emerald-600 font-medium transition-colors"
                >
                  Home
                </button>
                <button 
                  onClick={() => onNavigate('alternatives')}
                  className="text-gray-600 hover:text-emerald-600 font-medium transition-colors"
                >
                  Healthy Swaps
                </button>
                <button 
                  onClick={() => onNavigate('analyze')}
                  className="hidden md:inline-block bg-emerald-600 text-white px-4 py-2 rounded-full font-semibold hover:bg-emerald-700 transition-all shadow-sm active:scale-95"
                >
                  Analyze Product
                </button>
                <div className="h-6 w-px bg-gray-200 hidden sm:block"></div>
                
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 bg-emerald-100 text-emerald-700 rounded-full flex items-center justify-center font-bold text-sm border border-emerald-200">
                    {user.name.charAt(0).toUpperCase()}
                  </div>
                  <span className="text-sm font-bold text-gray-700 hidden sm:block">{user.name.split(' ')[0]}</span>
                  <button 
                    onClick={onLogout}
                    title="Logout"
                    className="text-gray-400 hover:text-red-500 transition-colors"
                  >
                    <i className="fas fa-sign-out-alt"></i>
                  </button>
                </div>
              </>
            )}
          </nav>
        </div>
      </header>

      <main className="flex-grow">
        {children}
      </main>

      <footer className="bg-white border-t border-emerald-100 py-12">
        <div className="max-w-5xl mx-auto px-4 text-center">
          <p className="text-emerald-800 font-bold text-lg mb-2">FoodScan</p>
          <p className="text-gray-500 text-sm italic">Scan. Analyze. Choose Healthy.</p>
          <div className="mt-8 flex justify-center gap-6 text-gray-400">
            <a href="#" className="hover:text-emerald-600"><i className="fab fa-twitter"></i></a>
            <a href="#" className="hover:text-emerald-600"><i className="fab fa-instagram"></i></a>
            <a href="#" className="hover:text-emerald-600"><i className="fab fa-facebook"></i></a>
          </div>
          <div className="mt-8 text-gray-400 text-xs">
            &copy; {new Date().getFullYear()} FoodScan App. All rights reserved.
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Layout;
