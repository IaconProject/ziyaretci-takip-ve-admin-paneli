import { useState } from 'react';
import { PublicSite } from './components/PublicSite';
import { AdminPanel } from './components/AdminPanel';
import { VisitorTracker } from './components/VisitorTracker';
import { Shield, Eye, Smartphone, HelpCircle } from 'lucide-react';

export default function App() {
  // Navigation View State
  const [currentView, setCurrentView] = useState<'site' | 'admin'>('site');
  
  // Public Site Path State
  const [sitePath, setSitePath] = useState<string>('/');
  const [siteTitle, setSiteTitle] = useState<string>('Ana Sayfa');

  const handleSiteNavigation = (path: string, title: string) => {
    setSitePath(path);
    setSiteTitle(title);
  };

  return (
    <div id="app-container" className="min-h-screen bg-slate-950 text-slate-100 flex flex-col font-sans selection:bg-indigo-500/30">
      
      {/* Real-time Tracking Engine Mount */}
      {currentView === 'site' && (
        <VisitorTracker currentPath={sitePath} pageTitle={siteTitle} />
      )}

      {/* Primary Workspace View Switcher */}
      {currentView === 'site' ? (
        <div className="flex-1 flex flex-col relative">
          
          {/* Main User Public Website View */}
          <PublicSite onNavigate={handleSiteNavigation} currentPath={sitePath} />

          {/* Floater overlay controller toggling Admin Gateway */}
          <div id="admin-floating-portal" className="fixed bottom-6 right-6 z-50">
            <button 
              onClick={() => setCurrentView('admin')}
              className="px-5 py-3.5 bg-indigo-600 hover:bg-indigo-500 active:bg-indigo-700 text-white rounded-2xl shadow-2xl flex items-center gap-2.5 transition transform hover:scale-105 select-none hover:shadow-indigo-600/35 border border-indigo-500 cursor-pointer"
            >
              <Shield className="w-4.5 h-4.5 text-indigo-200 animate-pulse" />
              <div className="text-left leading-none">
                <span className="text-[10px] uppercase font-bold text-indigo-200 block">Yönetici Paneli</span>
                <span className="text-xs font-extrabold mt-0.5 block">Admin Portalı Giriş</span>
              </div>
            </button>
          </div>

        </div>
      ) : (
        // Admin Dashboard view
        <div className="flex-1 flex flex-col min-h-screen">
          <AdminPanel onBackToSite={() => setCurrentView('site')} />
        </div>
      )}

    </div>
  );
}
