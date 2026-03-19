import { Outlet, Link, useLocation } from 'react-router-dom';
import { Building2, Sparkles } from 'lucide-react';

export default function Layout() {
  const location = useLocation();
  
  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 font-sans">
      <header className="bg-white border-b border-slate-200 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between h-16 items-center">
            <Link to="/" className="flex items-center gap-2">
              <Building2 className="w-8 h-8 text-indigo-600" />
              <span className="font-bold text-xl tracking-tight">PropMarket Hub</span>
            </Link>
            <nav className="flex gap-6">
              <Link 
                to="/" 
                className={`text-sm font-medium transition-colors ${location.pathname === '/' ? 'text-indigo-600' : 'text-slate-600 hover:text-indigo-600'}`}
              >
                Artikel
              </Link>
              <Link 
                to="/ai-tools" 
                className={`text-sm font-medium transition-colors flex items-center gap-1 ${location.pathname === '/ai-tools' ? 'text-indigo-600' : 'text-slate-600 hover:text-indigo-600'}`}
              >
                <Sparkles className="w-4 h-4" />
                AI Tools
              </Link>
            </nav>
          </div>
        </div>
      </header>
      <main>
        <Outlet />
      </main>
      <footer className="bg-slate-900 text-slate-400 py-12 mt-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="flex justify-center items-center gap-2 mb-4">
            <Building2 className="w-6 h-6 text-slate-500" />
            <span className="font-bold text-lg text-slate-300">PropMarket Hub</span>
          </div>
          <p>&copy; {new Date().getFullYear()} PropMarket Hub. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
}
