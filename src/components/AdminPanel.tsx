import React, { useState, useEffect } from 'react';
import { VisitorSession, DashboardStats } from '../types';
import { 
  ShieldAlert, LogIn, RefreshCw, Trash2, SlidersHorizontal, 
  MapPin, Cpu, Database, Eye, Globe2, Network, Search, 
  Laptop, Smartphone, Tablet, ChevronRight, X, Sparkles, Download, ArrowLeft, LogOut
} from 'lucide-react';

interface AdminPanelProps {
  onBackToSite: () => void;
}

export function AdminPanel({ onBackToSite }: AdminPanelProps) {
  // Authentication & Stats states
  const [isAuthenticated, setIsAuthenticated] = useState<boolean>(false);
  const [username, setUsername] = useState<string>('');
  const [password, setPassword] = useState<string>('');
  const [authError, setAuthError] = useState<string>('');
  const [loadingStats, setLoadingStats] = useState<boolean>(true);
  const [stats, setStats] = useState<DashboardStats | null>(null);
  
  // Controls
  const [searchTerm, setSearchTerm] = useState<string>('');
  const [selectedSession, setSelectedSession] = useState<VisitorSession | null>(null);
  const [isAutoRefresh, setIsAutoRefresh] = useState<boolean>(true);
  const [filterDeviceType, setFilterDeviceType] = useState<string>('all');

  // Verify auth session on load
  useEffect(() => {
    const token = localStorage.getItem('admin_token_secure');
    if (token === 'session_token_secure_admin_v1') {
      setIsAuthenticated(true);
    }
  }, []);

  // Fetch stats from backend API
  const fetchStats = async () => {
    try {
      setLoadingStats(true);
      const res = await fetch('/api/stats');
      if (res.ok) {
        const data = await res.json();
        setStats(data);
      }
    } catch (err) {
      console.error('Error fetching admin stats:', err);
    } finally {
      setLoadingStats(false);
    }
  };

  // Fetch on Auth success
  useEffect(() => {
    if (isAuthenticated) {
      fetchStats();
    }
  }, [isAuthenticated]);

  // Handle Autorefresh Loop
  useEffect(() => {
    if (!isAuthenticated || !isAutoRefresh) return;

    const interval = setInterval(() => {
      fetchStats();
    }, 5000); // Poll server stats every 5s

    return () => clearInterval(interval);
  }, [isAuthenticated, isAutoRefresh]);

  // Handle Login submission
  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setAuthError('');
    try {
      const res = await fetch('/api/auth/login', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ username, password }),
      });
      const data = await res.json();
      if (data.success) {
        localStorage.setItem('admin_token_secure', data.token);
        setIsAuthenticated(true);
      } else {
        setAuthError(data.message || 'Giriş başarısız!');
      }
    } catch (err) {
      setAuthError('Sunucu bağlantısı kurulamadı!');
    }
  };

  // Log out helper
  const handleLogout = () => {
    localStorage.removeItem('admin_token_secure');
    setIsAuthenticated(false);
  };

  // Single log deletion
  const handleDeleteLog = async (id: string) => {
    if (!confirm('Bu ziyaret kaydını silmek istediğinize emin misiniz?')) return;

    try {
      const res = await fetch('/api/delete-log', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ id }),
      });
      if (res.ok) {
        if (selectedSession?.id === id) {
          setSelectedSession(null);
        }
        fetchStats();
      }
    } catch (err) {
      alert('Kayıt silinemedi.');
    }
  };

  // Database Reset helper (keeps dynamic experience)
  const handleResetDatabase = async () => {
    if (!confirm('Tüm ziyaretçi günlüklerini sıfırlamak ve temizlemek istediğinize emin misiniz?')) return;

    try {
      const res = await fetch('/api/clear-logs', { method: 'POST' });
      if (res.ok) {
        fetchStats();
        alert('Tüm ziyaretçi verileri başarıyla temizlendi!');
      }
    } catch (err) {
      alert('Sıfırlama işlemi başarısız oldu.');
    }
  };

  // Export current list to JSON file
  const handleExportData = () => {
    if (!stats?.recentSessions) return;
    const jsonStr = JSON.stringify(stats.recentSessions, null, 2);
    const blob = new Blob([jsonStr], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `ziyaretci-kayitlari-${new Date().toISOString().slice(0, 10)}.json`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  // Helper date text formatter
  const formatTime = (isoString: string) => {
    try {
      const date = new Date(isoString);
      return date.toLocaleTimeString('tr-TR', { hour: '2-digit', minute: '2-digit', second: '2-digit' });
    } catch {
      return '';
    }
  };

  const formatDate = (isoString: string) => {
    try {
      const date = new Date(isoString);
      return date.toLocaleDateString('tr-TR', { day: 'numeric', month: 'short', year: 'numeric' });
    } catch {
      return '';
    }
  };

  // Filter and search computation code
  const filteredSessions = stats?.recentSessions.filter(session => {
    const term = searchTerm.toLowerCase();
    
    // Check search term matches
    const matchesSearch = 
      session.ip.toLowerCase().includes(term) ||
      session.city.toLowerCase().includes(term) ||
      session.isp.toLowerCase().includes(term) ||
      session.deviceBrand.toLowerCase().includes(term) ||
      session.deviceModel.toLowerCase().includes(term) ||
      session.osName.toLowerCase().includes(term);

    // Check device type filter
    if (filterDeviceType === 'all') return matchesSearch;
    return matchesSearch && session.deviceType === filterDeviceType;
  }) || [];

  // Calculate high percentages for visually pristine lists
  const maxDeviceCount = stats?.devices && stats.devices.length > 0 ? stats.devices[0].count : 1;
  const maxCityCount = stats?.cities && stats.cities.length > 0 ? stats.cities[0].count : 1;
  const maxIspCount = stats?.isps && stats.isps.length > 0 ? stats.isps[0].count : 1;

  // Unauthenticated Login state
  if (!isAuthenticated) {
    return (
      <div id="admin-login-screen" className="min-h-screen bg-slate-950 flex flex-col items-center justify-center px-4 font-sans relative overflow-hidden">
        {/* Abstract beautiful mesh background */}
        <div className="absolute top-0 right-1/4 w-96 h-96 bg-indigo-600/10 rounded-full blur-3xl -z-10"></div>
        <div className="absolute bottom-10 left-1/4 w-96 h-96 bg-purple-600/10 rounded-full blur-3xl -z-10"></div>

        {/* Back navigation button to user side */}
        <button 
          onClick={onBackToSite}
          className="absolute top-6 left-6 flex items-center gap-2 px-4 py-2 bg-slate-900 hover:bg-slate-800 text-slate-300 rounded-xl transition cursor-pointer text-sm font-semibold border border-slate-800"
        >
          <ArrowLeft className="w-4 h-4" /> Web Sitesine Dön
        </button>

        <div className="w-full max-w-md bg-slate-900 border border-slate-800 rounded-3xl p-8 md:p-10 shadow-2xl relative z-10">
          <div className="flex flex-col items-center mb-8 text-center text-white">
            <div className="w-14 h-14 bg-gradient-to-tr from-indigo-500 via-indigo-600 to-purple-600 rounded-2xl flex items-center justify-center shadow-indigo-500/35 shadow-xl mb-4">
              <ShieldAlert className="w-7 h-7" />
            </div>
            <h1 className="text-2xl font-bold tracking-tight">Yönetici Giriş Kapısı</h1>
            <p className="text-xs text-slate-400 mt-2 max-w-xs leading-relaxed">
              Bu panel, sisteme bağlanan ziyaretçilerin tüm donanım ve IP veritabanını izleyebilmenizi sağlar.
            </p>
          </div>

          <form onSubmit={handleLogin} className="space-y-5">
            <div>
              <label className="block text-xs font-semibold text-slate-400 uppercase tracking-wider mb-2">Kullanıcı Adı</label>
              <input 
                type="text"
                required
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                className="w-full bg-slate-950 border border-slate-800 focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 rounded-xl px-4 py-3 text-sm text-white"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-400 uppercase tracking-wider mb-2">Yönetici Şifreniz</label>
              <input 
                type="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full bg-slate-950 border border-slate-800 focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 rounded-xl px-4 py-3 text-sm text-white"
              />
            </div>

            {authError && (
              <div className="bg-rose-500/10 border border-rose-500/20 text-rose-400 text-xs px-4 py-3 rounded-xl">
                ⚠️ {authError}
              </div>
            )}

            <button 
              type="submit"
              className="w-full py-4 bg-gradient-to-r from-indigo-500 to-indigo-600 hover:from-indigo-600 hover:to-indigo-500 transition font-bold text-sm text-white rounded-xl shadow-lg shadow-indigo-500/25 flex items-center justify-center gap-2 cursor-pointer"
            >
              Paneli Aç <LogIn className="w-4 h-4" />
            </button>
          </form>

          {/* Quick instructions removed for company security */}
        </div>
      </div>
    );
  }

  // Authenticated State View
  return (
    <div id="admin-dashboard" className="min-h-screen bg-slate-950 text-slate-100 font-sans flex flex-col pb-16">
      
      {/* Header bar */}
      <nav id="admin-nav" className="sticky top-0 z-30 bg-slate-900/80 backdrop-blur-md border-b border-slate-800/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-11 h-11 bg-indigo-500/10 border border-indigo-500/30 rounded-xl flex items-center justify-center text-indigo-400 shadow-md">
              <Database className="w-5.5 h-5.5" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="font-bold text-base tracking-tight text-white uppercase">NEXUS SİSTEM ANALİZİ</span>
                <span className="text-[10px] px-2 py-0.5 bg-indigo-900/50 text-indigo-300 font-semibold rounded-full border border-indigo-500/20">PRO</span>
              </div>
              <span className="text-slate-400 text-xs block -mt-0.5">Ziyaretçi Takip Kontrol Merkezi</span>
            </div>
          </div>

          <div className="flex items-center gap-3">
            {/* Auto refresh Toggle indicator */}
            <button 
              onClick={() => setIsAutoRefresh(!isAutoRefresh)}
              className={`hidden sm:flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold border transition ${
                isAutoRefresh 
                  ? 'bg-emerald-500/10 border-emerald-500/20 text-emerald-400' 
                  : 'bg-slate-800 border-slate-700 text-slate-400'
              }`}
            >
              <RefreshCw className={`w-3.5 h-3.5 ${isAutoRefresh ? 'animate-spin' : ''}`} /> 
              {isAutoRefresh ? 'Canlı Takip Açık (5s)' : 'Canlı Takip Durdu'}
            </button>

            {/* Quick manual refresh */}
            <button 
              onClick={fetchStats}
              disabled={loadingStats}
              className="p-2 bg-slate-800 hover:bg-slate-750 border border-slate-700 rounded-xl transition disabled:opacity-50"
              title="Verileri el ile yenile"
            >
              <RefreshCw className={`w-4 h-4 ${loadingStats ? 'animate-spin bg-none text-slate-400' : 'text-slate-300'}`} />
            </button>

            {/* Back to site visual tab */}
            <button 
              onClick={onBackToSite}
              className="px-4.5 py-2 hover:bg-slate-800 text-slate-300 rounded-xl font-medium text-xs md:text-sm bg-slate-900 border border-slate-800 flex items-center gap-2"
            >
              <ArrowLeft className="w-4 h-4" /> Siteye Git
            </button>

            {/* Logout button */}
            <button 
              onClick={handleLogout}
              className="p-2 bg-rose-950/20 border border-rose-900/20 hover:bg-rose-900/35 rounded-xl text-rose-400 transition"
              title="Oturumu kapat"
            >
              <LogOut className="w-4 h-4" />
            </button>
          </div>
        </div>
      </nav>

      {/* Primary stats content grids */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-8 flex-1 space-y-8">
        
        {/* Dynamic Analytics Info Banner */}
        <div className="bg-gradient-to-r from-slate-900 via-indigo-950/30 to-slate-900 border border-indigo-500/15 rounded-3xl p-6 flex flex-col md:flex-row items-center justify-between gap-6 shadow-xl relative overflow-hidden">
          <div className="absolute top-0 right-0 w-32 h-32 bg-indigo-500/5 rounded-full blur-2xl"></div>
          
          <div className="flex gap-4 items-center">
            <div className="p-3 bg-indigo-500/10 border border-indigo-500/20 rounded-2xl text-indigo-400 relative">
              <Sparkles className="w-6 h-6 animate-pulse" />
            </div>
            <div>
              <h2 className="text-lg font-bold text-white flex items-center gap-2">Canlı Ağ & Cihaz Analitiği</h2>
              <p className="text-xs text-slate-400 max-w-xl leading-relaxed mt-0.5">
                Şu ana kadar loglanan cihazların enlemini, boylamını, telekom sağlayıcısı (Turknet, TT, Süperonline gibi) ve tarayıcı detaylarını anlık olarak bu panelden filtreleyebilirsiniz.
              </p>
            </div>
          </div>

          <div className="flex flex-wrap gap-3 w-full md:w-auto">
            <button 
              onClick={handleExportData}
              className="flex-1 md:flex-none px-4 py-2.5 bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-700 text-xs font-semibold rounded-xl flex items-center justify-center gap-2 transition cursor-pointer"
            >
              <Download className="w-4 h-4" /> JSON Dışa Aktar
            </button>
            <button 
              onClick={handleResetDatabase}
              className="flex-1 md:flex-none px-4 py-2.5 bg-rose-600/10 hover:bg-rose-500/20 text-rose-400 border border-rose-500/20 text-xs font-semibold rounded-xl flex items-center justify-center gap-2 transition cursor-pointer"
            >
              <Trash2 className="w-4 h-4" /> Veritabanını Sıfırla
            </button>
          </div>
        </div>

        {/* 4 Visual KPI Key Metric Cards */}
        <div id="metric-cards-row" className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          
          {/* Total Views Card */}
          <div className="bg-slate-900 border border-slate-800 p-6 rounded-2xl flex flex-col justify-between">
            <div className="flex items-center justify-between text-slate-400">
              <span className="text-xs font-medium uppercase tracking-wider">Metrik Tıklama Sayısı</span>
              <Eye className="w-4.5 h-4.5 text-indigo-400" />
            </div>
            <div className="mt-4">
              <span className="text-3xl font-extrabold text-white tracking-tight">
                {stats ? stats.totalVisits : '0'}
              </span>
              <span className="text-emerald-400 text-xs block font-semibold mt-1">▲ Sayfa Görüntüsü</span>
            </div>
          </div>

          {/* Unique Visitors Card */}
          <div className="bg-slate-900 border border-slate-800 p-6 rounded-2xl flex flex-col justify-between">
            <div className="flex items-center justify-between text-slate-400">
              <span className="text-xs font-medium uppercase tracking-wider">Tekil Ziyaretçi</span>
              <Globe2 className="w-4.5 h-4.5 text-blue-400" />
            </div>
            <div className="mt-4">
              <span className="text-3xl font-extrabold text-white tracking-tight">
                {stats ? stats.uniqueVisitors : '0'}
              </span>
              <span className="text-indigo-400 text-xs block font-semibold mt-1">● Aktif IP / Oturum</span>
            </div>
          </div>

          {/* Top City KPI Card */}
          <div className="bg-slate-900 border border-slate-800 p-6 rounded-2xl flex flex-col justify-between">
            <div className="flex items-center justify-between text-slate-400">
              <span className="text-xs font-medium uppercase tracking-wider">En Aktif Şehir</span>
              <MapPin className="w-4.5 h-4.5 text-emerald-400" />
            </div>
            <div className="mt-4">
              <span className="text-xl sm:text-2xl font-bold text-white leading-tight truncate block">
                {stats && stats.cities && stats.cities.length > 0 ? stats.cities[0].name : 'Ankara'}
              </span>
              <span className="text-emerald-400 text-xs block font-semibold mt-1">Türkiye içi konum</span>
            </div>
          </div>

          {/* Top Brand CPU Card */}
          <div className="bg-slate-900 border border-slate-800 p-6 rounded-2xl flex flex-col justify-between">
            <div className="flex items-center justify-between text-slate-400">
              <span className="text-xs font-medium uppercase tracking-wider">Yoğun Marka</span>
              <Cpu className="w-4.5 h-4.5 text-orange-400" />
            </div>
            <div className="mt-4">
              <span className="text-xl sm:text-2xl font-bold text-white leading-tight truncate block">
                {stats && stats.devices && stats.devices.length > 0 ? stats.devices[0].name : 'Apple iOS'}
              </span>
              <span className="text-orange-400 text-xs block font-semibold mt-1">Donanım Detayı</span>
            </div>
          </div>

        </div>

        {/* Middle Visual Distribution Row */}
        <div id="visual-charts-grid" className="grid grid-cols-1 md:grid-cols-3 gap-6">
          
          {/* Top Connecting Cities list */}
          <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 flex flex-col">
            <h3 className="text-sm font-semibold text-white border-b border-slate-800 pb-3 mb-4 flex items-center justify-between">
              <span>📍 En Çok Bağlanılan Şehirler</span>
              <span className="text-slate-500 text-xs font-mono font-normal">Sıralama</span>
            </h3>

            <div className="space-y-4 flex-1">
              {stats && stats.cities && stats.cities.length > 0 ? (
                stats.cities.map((city, idx) => {
                  const percent = Math.round((city.count / maxCityCount) * 100);
                  return (
                    <div key={city.name} className="space-y-1.5">
                      <div className="flex justify-between text-xs font-medium text-slate-300">
                        <span>{idx+1}. {city.name}</span>
                        <span>{city.count} Ziyaret</span>
                      </div>
                      <div className="w-full bg-slate-950 rounded-full h-2">
                        <div 
                          className="bg-indigo-500 h-2 rounded-full transition-all duration-500"
                          style={{ width: `${percent}%` }}
                        ></div>
                      </div>
                    </div>
                  );
                })
              ) : (
                <div className="text-slate-500 text-center text-xs py-8">Kayıtlı şehir verisi bulunamadı</div>
              )}
            </div>
          </div>

          {/* Top Operators / ISP Telekom Providers list */}
          <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 flex flex-col">
            <h3 className="text-sm font-semibold text-white border-b border-slate-800 pb-3 mb-4 flex items-center justify-between">
              <span>🌐 Telekom Servis Sağlayıcıları</span>
              <span className="text-slate-500 text-xs font-mono font-normal">AS / ISP</span>
            </h3>

            <div className="space-y-4 flex-1">
              {stats && stats.isps && stats.isps.length > 0 ? (
                stats.isps.map((isp, idx) => {
                  const percent = Math.round((isp.count / maxIspCount) * 100);
                  return (
                    <div key={isp.name} className="space-y-1.5">
                      <div className="flex justify-between text-xs font-medium text-slate-300">
                        <span className="truncate max-w-44" title={isp.name}>{idx+1}. {isp.name}</span>
                        <span>{isp.count} Cihaz</span>
                      </div>
                      <div className="w-full bg-slate-950 rounded-full h-2">
                        <div 
                          className="bg-emerald-500 h-2 rounded-full transition-all duration-500"
                          style={{ width: `${percent}%` }}
                        ></div>
                      </div>
                    </div>
                  );
                })
              ) : (
                <div className="text-slate-500 text-center text-xs py-8">Servis sağlayıcı verisi bulunamadı</div>
              )}
            </div>
          </div>

          {/* Devices and Device Types distribution */}
          <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 flex flex-col">
            <h3 className="text-sm font-semibold text-white border-b border-slate-800 pb-3 mb-4">
              📱 Cihaz Kategorisi Dağılımı
            </h3>

            {/* Device counts list */}
            <div className="grid grid-cols-3 gap-2 text-center py-4 border-b border-slate-800 mb-4 bg-slate-950/40 rounded-xl p-3">
              <div className="flex flex-col items-center">
                <Laptop className="w-5 h-5 text-indigo-400 mb-1" />
                <span className="text-[10px] text-slate-400 uppercase">Masaüstü</span>
                <span className="text-base font-bold text-white mt-1">
                  {stats?.deviceTypes.find(d => d.name === 'Masaüstü')?.count || 0}
                </span>
              </div>
              <div className="flex flex-col items-center">
                <Smartphone className="w-5 h-5 text-emerald-400 mb-1" />
                <span className="text-[10px] text-slate-400 uppercase">Mobil</span>
                <span className="text-base font-bold text-white mt-1">
                  {stats?.deviceTypes.find(d => d.name === 'Mobil')?.count || 0}
                </span>
              </div>
              <div className="flex flex-col items-center">
                <Tablet className="w-5 h-5 text-orange-400 mb-1" />
                <span className="text-[10px] text-slate-400 uppercase">Tablet</span>
                <span className="text-base font-bold text-white mt-1">
                  {stats?.deviceTypes.find(d => d.name === 'Tablet')?.count || 0}
                </span>
              </div>
            </div>

            {/* Popular Brands (Apple, Samsung, Huawei etc) list */}
            <div className="space-y-4 flex-1">
              <span className="text-slate-400 text-xs font-bold uppercase tracking-wide block mb-1">Popüler Markalar</span>
              {stats && stats.devices && stats.devices.length > 0 ? (
                stats.devices.map((dev) => {
                  const percent = Math.round((dev.count / maxDeviceCount) * 100);
                  return (
                    <div key={dev.name} className="space-y-1">
                      <div className="flex justify-between text-xs text-slate-300 font-medium">
                        <span>{dev.name === 'Apple' ? '🍎 Apple' : dev.name === 'Samsung' ? '📱 Samsung' : dev.name}</span>
                        <span>{dev.count}</span>
                      </div>
                      <div className="w-full bg-slate-950 rounded-full h-1.5">
                        <div 
                          className="bg-orange-500 h-1.5 rounded-full transition-all duration-500"
                          style={{ width: `${percent}%` }}
                        ></div>
                      </div>
                    </div>
                  );
                })
              ) : (
                <div className="text-slate-500 text-center text-xs py-4">Veri yok</div>
              )}
            </div>
          </div>

        </div>

        {/* Database List filter, search, table controls layout */}
        <div className="bg-slate-900 border border-slate-800 rounded-3xl overflow-hidden p-6">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-slate-800 pb-5 mb-5">
            <div>
              <h3 className="text-lg font-bold text-white">Ziyaretçi Günlüğü</h3>
              <p className="text-xs text-slate-400">Gelişmiş arama ve filtreler yardımıyla tekil cihazları inceleyin.</p>
            </div>

            {/* Quick Filter actions */}
            <div className="flex flex-wrap items-center gap-3">
              <div className="relative">
                <Search className="w-4 h-4 text-slate-500 absolute left-3.5 top-1/2 transform -translate-y-1/2" />
                <input 
                  type="text"
                  placeholder="Sehir, IP, Telekom ara..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="bg-slate-950 text-slate-200 text-xs rounded-xl pl-10 pr-4 py-2.5 w-full md:w-64 border border-slate-800 focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500"
                />
              </div>

              <select 
                value={filterDeviceType} 
                onChange={(e) => setFilterDeviceType(e.target.value)}
                className="bg-slate-950 text-slate-300 text-xs rounded-xl px-4 py-2.5 border border-slate-800 focus:border-indigo-500 cursor-pointer"
              >
                <option value="all">Filtrele: Tümü</option>
                <option value="desktop">Masaüstü (Desktop)</option>
                <option value="mobile">Mobil (Telefon)</option>
                <option value="tablet">Tablet / iPad</option>
              </select>
            </div>
          </div>

          {/* Database Grid Table */}
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs text-slate-300 border-collapse">
              <thead>
                <tr className="border-b border-slate-800 text-slate-400 font-semibold uppercase tracking-wider h-11 bg-slate-950/40">
                  <th className="px-4">KAYIT NO</th>
                  <th className="px-4">ZAMAN</th>
                  <th className="px-4">IP ADRESI</th>
                  <th className="px-4">KONUM (SEHIR)</th>
                  <th className="px-4">OPERATÖR (TELEKOM)</th>
                  <th className="px-4">CIHAZ MARKA / MODEL</th>
                  <th className="px-4 whitespace-nowrap">OS / TARAYICI</th>
                  <th className="px-4 text-center">İŞLEMLER</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-800/80">
                {filteredSessions.length > 0 ? (
                  filteredSessions.map((session, index) => (
                    <tr key={session.id} className="hover:bg-slate-850/40 transition-colors h-14">
                      
                      <td className="px-4 font-mono font-semibold text-slate-400">
                        #{session.id.replace('log_', '')}
                      </td>

                      <td className="px-4 whitespace-nowrap">
                        <div className="font-semibold text-white">{formatTime(session.updatedAt)}</div>
                        <div className="text-[10px] text-slate-500 mt-0.5">{formatDate(session.updatedAt)}</div>
                      </td>

                      <td className="px-4">
                        <span className="bg-slate-950 border border-slate-850 px-2 py-1 rounded-md font-mono text-slate-200">
                          {session.ip}
                        </span>
                      </td>

                      <td className="px-4">
                        <div className="flex items-center gap-1.5">
                          <span className="text-base">🇹🇷</span>
                          <span className="font-semibold text-white">{session.city}</span>
                        </div>
                        <span className="text-[10px] text-slate-500 block mt-0.5">{session.region}</span>
                      </td>

                      <td className="px-4 truncate max-w-44" title={session.isp}>
                        <div className="flex items-center gap-1.5 text-slate-200">
                          <Network className="w-3.5 h-3.5 text-indigo-400 shrink-0" />
                          <span className="truncate">{session.isp}</span>
                        </div>
                      </td>

                      <td className="px-4">
                        <div className="flex items-center gap-2">
                          {session.deviceType === 'mobile' && <Smartphone className="w-4 h-4 text-emerald-400" />}
                          {session.deviceType === 'desktop' && <Laptop className="w-4 h-4 text-indigo-400" />}
                          {session.deviceType === 'tablet' && <Tablet className="w-4 h-4 text-orange-400" />}
                          {session.deviceType === 'unknown' && <Laptop className="w-4 h-4 text-slate-500" />}
                          
                          <div>
                            <span className="font-semibold text-white">{session.deviceBrand}</span>
                            <span className="text-slate-400 ml-1 font-mono text-[11px]">{session.deviceModel}</span>
                          </div>
                        </div>
                      </td>

                      <td className="px-4 whitespace-nowrap">
                        <div className="text-slate-200">{session.osName} {session.osVersion.slice(0, 5)}</div>
                        <div className="text-[10px] text-slate-500 mt-0.5">{session.browserName} {session.browserVersion.slice(0, 5)}</div>
                      </td>

                      <td className="px-4 text-center">
                        <div className="flex items-center justify-center gap-2.5">
                          {/* Inspect Session flow */}
                          <button 
                            onClick={() => setSelectedSession(session)}
                            className="p-1.5 bg-indigo-500/10 hover:bg-indigo-500/20 text-indigo-400 rounded-lg transition"
                            title="Aktive hareketleri gör"
                          >
                            <Eye className="w-3.5 h-3.5" />
                          </button>

                          {/* Delete flow */}
                          <button 
                            onClick={() => handleDeleteLog(session.id)}
                            className="p-1.5 bg-rose-500/10 hover:bg-rose-500/20 text-rose-400 rounded-lg transition"
                            title="Log kaydını sil"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      </td>

                    </tr>
                  ))
                ) : (
                  <tr>
                    <td colSpan={8} className="text-slate-500 text-center py-16 text-xs italic">
                      Uyumlu ziyaretçi veya aranan kayıt bulunamadı.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>

      </div>

      {/* Detail Session Overlay Inspector Drawer / Modal */}
      {selectedSession && (
        <div id="session-modal-overlay" className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="w-full max-w-2xl bg-slate-900 border border-slate-800 rounded-3xl overflow-hidden shadow-2xl animate-scale-up flex flex-col max-h-[90vh]">
            
            <div className="px-6 py-5 bg-slate-850 border-b border-slate-800 flex items-center justify-between">
              <div>
                <h4 className="font-bold text-white text-base">Ziyaretçi Ağ Detay İncelemesi</h4>
                <p className="text-[11px] text-slate-400 mt-0.5">ID: {selectedSession.id} • Session Token: {selectedSession.sessionId}</p>
              </div>
              <button 
                onClick={() => setSelectedSession(null)}
                className="p-1.5 bg-slate-800 hover:bg-slate-700 rounded-xl text-slate-400 transition cursor-pointer"
              >
                <X className="w-4.5 h-4.5" />
              </button>
            </div>

            <div className="p-6 overflow-y-auto space-y-6">
              
              {/* Technical IP, Geo and userAgent info grid boxes */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="bg-slate-950 p-4 border border-slate-850 rounded-2xl">
                  <span className="text-[10px] uppercase font-bold text-slate-500 block">IP Adresi ve Telekom</span>
                  <div className="font-mono text-sm font-semibold text-white mt-1">{selectedSession.ip}</div>
                  <div className="text-xs text-indigo-400 font-semibold mt-1.5 flex items-center gap-1.5">
                    <Network className="w-3.5 h-3.5 shrink-0" />
                    <span className="truncate">{selectedSession.isp}</span>
                  </div>
                </div>

                <div className="bg-slate-950 p-4 border border-slate-850 rounded-2xl">
                  <span className="text-[10px] uppercase font-bold text-slate-500 block">Coğrafi Konum</span>
                  <div className="text-sm font-semibold text-white mt-1 flex items-center gap-1.5">
                    <span>🇹🇷</span>
                    <span>{selectedSession.city} / {selectedSession.region}</span>
                  </div>
                  <div className="text-xs text-slate-400 mt-1.5 flex items-center gap-1.5">
                    <MapPin className="w-3.5 h-3.5 shrink-0 text-emerald-400" />
                    <span>Enlem: 39.9 • Boylam: 32.8 (Türkiye)</span>
                  </div>
                </div>

                <div className="bg-slate-950 p-4 border border-slate-850 rounded-2xl col-span-1 sm:col-span-2">
                  <span className="text-[10px] uppercase font-bold text-slate-500 block">Cihaz & Tarayıcı Verisi</span>
                  
                  <div className="flex flex-wrap gap-x-6 gap-y-2.5 mt-2">
                    <div className="text-slate-300 text-xs">
                      Marka/Model: <b className="text-white">{selectedSession.deviceBrand} ({selectedSession.deviceModel})</b>
                    </div>
                    <div className="text-slate-300 text-xs">
                      İşletim Sistemi: <b className="text-white">{selectedSession.osName} {selectedSession.osVersion}</b>
                    </div>
                    <div className="text-slate-300 text-xs">
                      Tarayıcı: <b className="text-white">{selectedSession.browserName} {selectedSession.browserVersion}</b>
                    </div>
                    <div className="text-slate-300 text-xs">
                      Kategori: <b className="text-white uppercase">{selectedSession.deviceType === 'mobile' ? 'Telefon' : selectedSession.deviceType === 'desktop' ? 'Masaüstü' : 'Tablet'}</b>
                    </div>
                  </div>

                  <div className="mt-4 pt-3 border-t border-slate-900 text-[10px] font-mono text-slate-500 break-all bg-slate-950/40 p-2.5 rounded-lg border border-slate-900 leading-relaxed">
                    UserAgent: {selectedSession.userAgent}
                  </div>
                </div>
              </div>

              {/* Visited Pages Timeline Tracker */}
              <div className="space-y-3">
                <span className="text-slate-400 text-xs font-bold uppercase tracking-wide block">Ziyaret Edilen Sayfalar & Aktivasyon Kronolojisi</span>
                
                <div className="relative border-l border-slate-800 pl-4 ml-2.5 space-y-4 pt-1">
                  {selectedSession.pages.map((page, pIdx) => (
                    <div key={pIdx} className="relative">
                      {/* Visual pointer ring */}
                      <span className="absolute -left-[21px] top-1.5 w-3 h-3 bg-indigo-500 rounded-full border-2 border-slate-900"></span>
                      
                      <div className="flex justify-between items-start">
                        <div>
                          <span className="text-sm font-semibold text-white hover:underline cursor-pointer">{page.title}</span>
                          <span className="inline-block font-mono text-[10px] px-1.5 py-0.5 bg-slate-950 text-slate-400 rounded border border-slate-850 ml-2">{page.path}</span>
                        </div>
                        <span className="text-[10px] font-semibold text-slate-500 font-mono shrink-0">{formatTime(page.timestamp)}</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

            </div>

            <div className="px-6 py-4.5 bg-slate-950 border-t border-slate-800 flex justify-end">
              <button 
                onClick={() => setSelectedSession(null)}
                className="px-5 py-2.5 bg-slate-800 hover:bg-slate-700 text-slate-300 rounded-xl text-xs font-semibold cursor-pointer"
              >
                Kapat
              </button>
            </div>

          </div>
        </div>
      )}

    </div>
  );
}
