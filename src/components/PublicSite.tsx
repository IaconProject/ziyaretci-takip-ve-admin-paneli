import React, { useState } from 'react';
import { trackPage } from './VisitorTracker';
import { 
  Smartphone, Monitor, Cpu, Server, Send, 
  CheckCircle2, ArrowRight, ShieldCheck, Mail, MapPin, 
  PhoneCall, Zap, Award, Users, RefreshCw
} from 'lucide-react';

interface PublicSiteProps {
  onNavigate: (path: string, title: string) => void;
  currentPath: string;
}

export function PublicSite({ onNavigate, currentPath }: PublicSiteProps) {
  // Mock Contact Form state
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [formSubmitted, setFormSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  const handlePageClick = (path: string, title: string) => {
    onNavigate(path, title);
  };

  const handleContactSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.message) return;

    setLoading(true);
    // Simulate API form submission delay
    setTimeout(async () => {
      setLoading(false);
      setFormSubmitted(true);
      // Track the submit event on the backend!
      await trackPage('/iletisim/form-gonderildi', `Form Gönderimi: ${formData.name}`);
      setFormData({ name: '', email: '', message: '' });
      setTimeout(() => setFormSubmitted(false), 5000);
    }, 1000);
  };

  return (
    <div id="public-site-root" className="min-h-screen bg-slate-900 text-slate-100 flex flex-col font-sans">
      
      {/* Dynamic Educational Demo Banner */}
      <div id="demo-guide-banner" className="bg-gradient-to-r from-violet-600 via-indigo-600 to-blue-600 px-4 py-2.5 text-center text-xs md:text-sm font-medium text-white shadow-md flex items-center justify-center gap-2 relative z-50">
        <span className="inline-flex h-2 w-2 animate-ping rounded-full bg-emerald-400 opacity-75"></span>
        <span>⚡ <strong>Canlı Takip Aktif:</strong> Bu sekmede gezindiğiniz her an; IP adresiniz, lokasyonunuz, tarayıcınız ve yaptığınız tıklamalar anında sistem tarafından kaydedilmektedir!</span>
      </div>

      {/* Website Navigation Header */}
      <header id="site-header" className="sticky top-0 z-40 bg-slate-900/90 backdrop-blur-md border-b border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-18 flex items-center justify-between">
          <div className="flex items-center gap-2.5 cursor-pointer" onClick={() => handlePageClick('/', 'Ana Sayfa')}>
            <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-indigo-500 to-purple-600 flex items-center justify-center shadow-lg shadow-indigo-500/20">
              <Zap className="w-5 h-5 text-white" />
            </div>
            <div>
              <span className="font-bold text-lg tracking-tight bg-gradient-to-r from-white to-slate-200 bg-clip-text text-transparent">NEXUS</span>
              <span className="text-indigo-400 font-semibold text-xs block -mt-1">DİJİTAL SİSTEMLER</span>
            </div>
          </div>

          <nav className="hidden md:flex items-center gap-8 text-sm font-medium text-slate-300">
            <button 
              onClick={() => handlePageClick('/', 'Ana Sayfa')} 
              className={`hover:text-white transition ${currentPath === '/' ? 'text-indigo-400 border-b-2 border-indigo-500 pb-1 mt-0.5' : ''}`}
            >
              Ana Sayfa
            </button>
            <button 
              onClick={() => handlePageClick('/urunler', 'Ürünlerimiz')} 
              className={`hover:text-white transition ${currentPath === '/urunler' ? 'text-indigo-400 border-b-2 border-indigo-500 pb-1 mt-0.5' : ''}`}
            >
              Hizmetler & Ürünler
            </button>
            <button 
              onClick={() => handlePageClick('/hakkimizda', 'Hakkımızda')} 
              className={`hover:text-white transition ${currentPath === '/hakkimizda' ? 'text-indigo-400 border-b-2 border-indigo-500 pb-1 mt-0.5' : ''}`}
            >
              Hakkımızda
            </button>
            <button 
              onClick={() => handlePageClick('/iletisim', 'İletişim')} 
              className={`hover:text-white transition ${currentPath === '/iletisim' ? 'text-indigo-400 border-b-2 border-indigo-500 pb-1 mt-0.5' : ''}`}
            >
              İletişim
            </button>
          </nav>

          <div className="flex items-center gap-4">
            <button 
              onClick={() => handlePageClick('/iletisim', 'İletişim - Hızlı Teklif')} 
              className="px-4 py-2 text-xs md:text-sm font-semibold text-white bg-indigo-600 hover:bg-indigo-500 active:indigo-700 transition rounded-xl shadow-lg shadow-indigo-600/25 flex items-center gap-2"
            >
              Teklif Al <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </header>

      {/* Main Interactive Screen Content according to Path */}
      <main id="site-main" className="flex-1">
        {currentPath === '/' && (
          <div id="page-home" className="animate-fade-in">
            {/* Hero Banner Section */}
            <div className="relative overflow-hidden py-20 lg:py-32 border-b border-slate-800">
              <div className="absolute inset-x-0 -top-40 -z-10 transform-gpu overflow-hidden blur-3xl sm:-top-80">
                <div className="relative left-[calc(50%-11rem)] aspect-1155/678 w-[36rem] -translate-x-1/2 rotate-[30deg] bg-gradient-to-tr from-[#ff80b5] to-[#9089fc] opacity-10 sm:left-[calc(50%-30rem)] sm:w-[72rem]"></div>
              </div>

              <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-indigo-500/10 border border-indigo-500/20 text-indigo-300 text-xs font-semibold mb-6">
                  <ShieldCheck className="w-3.5 h-3.5" /> %100 Güvenli Kurumsal Teknoloji Altyapısı
                </div>
                <h1 className="text-4xl sm:text-6xl font-extrabold tracking-tight text-white mb-6 leading-tight max-w-4xl mx-auto">
                  Dijital Geleceğinizi <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 to-purple-500">Mükemmel Altyapı</span> ile Kurun
                </h1>
                <p className="text-lg text-slate-400 max-w-2xl mx-auto mb-10 leading-relaxed">
                  Şirketinizin dijital dönüşümünü hızlandırıyoruz. Güvenli bulut mimarileri, yüksek performanslı sunucular ve telekomünikasyon altyapıları tek çatı altında.
                </p>

                <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                  <button 
                    onClick={() => handlePageClick('/urunler', 'Ürünlerimiz - Hero CTA')} 
                    className="w-full sm:w-auto px-8 py-4 bg-white text-slate-900 font-bold rounded-xl shadow-xl hover:bg-slate-100 transition flex items-center justify-center gap-2"
                  >
                    Hizmetleri İncele
                  </button>
                  <button 
                    onClick={() => handlePageClick('/iletisim', 'İletişim - Hero CTA')} 
                    className="w-full sm:w-auto px-8 py-4 bg-slate-800 text-white font-bold rounded-xl hover:bg-slate-700 transition border border-slate-700 flex items-center justify-center gap-2"
                  >
                    Bize Ulaşın
                  </button>
                </div>

                {/* Tracking Hint Showcase */}
                <div className="mt-14 max-w-3xl mx-auto bg-slate-800/40 border border-slate-700/60 rounded-2xl p-5 text-left flex flex-col md:flex-row items-center gap-4">
                  <div className="p-3 bg-indigo-500/15 rounded-xl text-indigo-400 shrink-0">
                    <Smartphone className="w-6 h-6 animate-bounce" />
                  </div>
                  <div className="text-xs md:text-sm text-slate-300">
                    <p className="font-semibold text-slate-100 mb-0.5">💡 Bu Sayfayı Ziyaret Ettiniz!</p>
                    Şu anki ziyaretiniz sunucu genelindeki <span className="text-indigo-400 font-bold">Ziyaret Veritabanına</span> eklendi. Admin paneline geçiş yaparak IP adresinizi, tarayıcı sürümünüzü ve bağlandığınız Türk Telekom/Süperonline gibi telekom operatörünü anında görebilirsiniz.
                  </div>
                </div>
              </div>
            </div>

            {/* Core Features Grid */}
            <div className="py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <div className="text-center max-w-3xl mx-auto mb-16">
                <h2 className="text-3xl font-bold text-white mb-4">Sizler İçin Ne Yapıyoruz?</h2>
                <p className="text-slate-400">Tüm cihazlarla uyumlu, yüksek erişilebilirlikli servislerimizle yanınızdayız.</p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                <div 
                  onClick={() => handlePageClick('/urunler/mobil-servisler', 'Detay: Mobil Servisler')}
                  className="bg-slate-800/50 border border-slate-700/50 hover:border-slate-600 rounded-2xl p-8 hover:-translate-y-1 transition duration-300 cursor-pointer group"
                >
                  <div className="w-12 h-12 rounded-xl bg-orange-500/10 text-orange-400 flex items-center justify-center mb-6 border border-orange-500/20">
                    <Smartphone className="w-6 h-6" />
                  </div>
                  <h3 className="text-xl font-bold text-slate-100 mb-3 group-hover:text-orange-400 transition">Mobil Entegrasyonlar</h3>
                  <p className="text-sm text-slate-400 leading-relaxed mb-4">
                    iOS, Android ve tablet cihazlar için özel optimize edilmiş uçtan uca ağ ve veri transfer protokolleri.
                  </p>
                  <span className="text-indigo-400 text-xs font-semibold inline-flex items-center gap-1 group-hover:underline">Detayları ve Logla <ArrowRight className="w-3.5 h-3.5" /></span>
                </div>

                <div 
                  onClick={() => handlePageClick('/urunler/bulut-cozumleri', 'Detay: Bulut Çözümleri')}
                  className="bg-slate-800/50 border border-slate-700/50 hover:border-slate-600 rounded-2xl p-8 hover:-translate-y-1 transition duration-300 cursor-pointer group"
                >
                  <div className="w-12 h-12 rounded-xl bg-indigo-500/10 text-indigo-400 flex items-center justify-center mb-6 border border-indigo-500/20">
                    <Server className="w-6 h-6" />
                  </div>
                  <h3 className="text-xl font-bold text-slate-100 mb-3 group-hover:text-indigo-400 transition">Ultra Hızlı Dağıtık Ağlar</h3>
                  <p className="text-sm text-slate-400 leading-relaxed mb-4">
                    Kullanıcıların en yakın veri merkezinden bağlanmasını sağlayan akıllı CDN ve özel yönlendirme altyapısı.
                  </p>
                  <span className="text-indigo-400 text-xs font-semibold inline-flex items-center gap-1 group-hover:underline">Detayları ve Logla <ArrowRight className="w-3.5 h-3.5" /></span>
                </div>

                <div 
                  onClick={() => handlePageClick('/urunler/cihaz-tanima', 'Detay: Cihaz Tanıma')}
                  className="bg-slate-800/50 border border-slate-700/50 hover:border-slate-600 rounded-2xl p-8 hover:-translate-y-1 transition duration-300 cursor-pointer group"
                >
                  <div className="w-12 h-12 rounded-xl bg-emerald-500/10 text-emerald-400 flex items-center justify-center mb-6 border border-emerald-500/20">
                    <Cpu className="w-6 h-6" />
                  </div>
                  <h3 className="text-xl font-bold text-slate-100 mb-3 group-hover:text-emerald-400 transition">Uç Birim Donanım Analizi</h3>
                  <p className="text-sm text-slate-400 leading-relaxed mb-4">
                    Saniyeler içinde telefon marka-model ve donanım yeteneklerini analiz edebilen gelişmiş algılama kütüphaneleri.
                  </p>
                  <span className="text-indigo-400 text-xs font-semibold inline-flex items-center gap-1 group-hover:underline">Detayları ve Logla <ArrowRight className="w-3.5 h-3.5" /></span>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Services & Products Screen */}
        {currentPath.startsWith('/urunler') && (
          <div id="page-products" className="py-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 animate-fade-in">
            <div className="mb-12">
              <h1 className="text-3xl sm:text-5xl font-extrabold text-white mb-4">Ürün ve Paketlerimiz</h1>
              <p className="text-slate-400 max-w-2xl">Firmanızın ihtiyaç duyduğu tüm cihaz ve ağ analiz yeteneklerini sunan lisans paketlerini seçin.</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {/* Product 1 */}
              <div className="bg-slate-800/60 rounded-3xl p-8 border border-slate-700 flex flex-col hover:border-indigo-500/50 transition">
                <span className="text-indigo-400 text-xs font-bold uppercase tracking-wider mb-2 block">Başlangıç Paketi</span>
                <h3 className="text-2xl font-bold text-white mb-2">Nexus Basic</h3>
                <p className="text-slate-400 text-sm mb-6">Yalnızca temel IP analizi ve şehir konumu tespiti gerektiren küçük web siteleri için geliştirildi.</p>
                <div className="text-3xl font-extrabold text-white mb-6">₺990 <span className="text-sm text-slate-400 font-normal">/ ay</span></div>
                
                <ul className="space-y-3.5 text-slate-300 text-sm mb-8 flex-1">
                  <li className="flex items-center gap-2">✓ IP Adresi Yakalama</li>
                  <li className="flex items-center gap-2">✓ Şehir ve Lokasyon Tespiti</li>
                  <li className="flex items-center gap-2 text-slate-500">✗ Telekom ISP Tespiti</li>
                  <li className="flex items-center gap-2 text-slate-500">✗ Telefon Marka Model Çözümleme</li>
                </ul>

                <button 
                  onClick={() => handlePageClick('/urunler/lisans-satin-al-basic', 'Satın Alma Denemesi: Basic')}
                  className="w-full py-3 bg-slate-700 hover:bg-slate-650 transition font-bold rounded-xl text-sm"
                >
                  Satın Alımı Dene & Logla
                </button>
              </div>

              {/* Product 2 */}
              <div className="bg-slate-800/60 rounded-3xl p-8 border-2 border-indigo-500 flex flex-col relative">
                <div className="absolute top-0 right-6 transform -translate-y-1/2 bg-indigo-500 text-white text-xs font-bold px-3 py-1 rounded-full">POPÜLER</div>
                <span className="text-indigo-400 text-xs font-bold uppercase tracking-wider mb-2 block">Tam Profesyonel Altyapı</span>
                <h3 className="text-2xl font-bold text-white mb-2">Nexus Pro Analytics</h3>
                <p className="text-slate-400 text-sm mb-6">Operatör/ISP, telefon model bilgisi dahil olmak üzere ziyaretçilerini anlık tanımak isteyen kurumsal altyapılar.</p>
                <div className="text-3xl font-extrabold text-white mb-6">₺2.490 <span className="text-sm text-slate-400 font-normal">/ ay</span></div>
                
                <ul className="space-y-3.5 text-slate-300 text-sm mb-8 flex-1">
                  <li className="flex items-center gap-2 text-indigo-300">✓ IP Adresi Tespiti</li>
                  <li className="flex items-center gap-2 text-indigo-300">✓ Şehir, Enlem & Boylam Tespiti</li>
                  <li className="flex items-center gap-2 text-indigo-300">✓ Telekom Servis Sağlayıcı Analizi</li>
                  <li className="flex items-center gap-2 text-indigo-300">✓ Telefon ve Cihaz Detay Analizi</li>
                </ul>

                <button 
                  onClick={() => handlePageClick('/urunler/lisans-satin-al-pro', 'Satın Alma Denemesi: Pro')}
                  className="w-full py-3 bg-indigo-600 hover:bg-indigo-500 transition font-bold rounded-xl text-sm text-white"
                >
                  Satın Alımı Dene & Logla
                </button>
              </div>

              {/* Product 3 */}
              <div className="bg-slate-800/60 rounded-3xl p-8 border border-slate-700 flex flex-col hover:border-indigo-500/50 transition">
                <span className="text-indigo-400 text-xs font-bold uppercase tracking-wider mb-2 block">Özel Altyapı</span>
                <h3 className="text-2xl font-bold text-white mb-2">Nexus Enterprise</h3>
                <p className="text-slate-400 text-sm mb-6">Sınırsız trafik, yüksek güvenlik, anlık SMS bildirimleri ve webhook veri aktarımı gerektiren holdingler.</p>
                <div className="text-3xl font-extrabold text-white mb-6">₺5.990 <span className="text-sm text-slate-400 font-normal">/ ay</span></div>
                
                <ul className="space-y-3.5 text-slate-300 text-sm mb-8 flex-1">
                  <li className="flex items-center gap-2">✓ Pro Sürümdeki Tüm Özellikler</li>
                  <li className="flex items-center gap-2">✓ Özel Veri Tabanı Web API Entegrasyonu</li>
                  <li className="flex items-center gap-2">✓ 7/24 Kesintisiz Çağrı Desteği</li>
                  <li className="flex items-center gap-2">✓ Sınırsız Raporlama ve Dışa Aktarma</li>
                </ul>

                <button 
                  onClick={() => handlePageClick('/urunler/lisans-satin-al-enterprise', 'Satın Alma Denemesi: Enterprise')}
                  className="w-full py-3 bg-slate-700 hover:bg-slate-650 transition font-bold rounded-xl text-sm"
                >
                  Satın Alımı Dene & Logla
                </button>
              </div>
            </div>
          </div>
        )}

        {/* About Screen */}
        {currentPath === '/hakkimizda' && (
          <div id="page-about" className="py-16 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 animate-fade-in">
            <h1 className="text-3xl sm:text-5xl font-extrabold text-white mb-6">Hakkımızda</h1>
            <p className="text-lg text-slate-300 leading-relaxed mb-8">
              Nexus Dijital Sistemler, 2018 yılında kurulmuş olup, web tabanlı veri toplama sistemleri, ağ çözümleri ve donanım algılama yazılımları geliştirmektedir. 
              Amacımız, sunucunuza gelen trafiğin kimliğini en ince ayrıntısına kadar anlayarak, kullanıcı deneyimini ve operasyonel kararları doğru verilerle beslemektir.
            </p>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
              <div className="bg-slate-800/50 p-6 rounded-2xl border border-slate-700">
                <div className="text-indigo-400 mb-2 font-mono text-xl"><Users className="w-6 h-6 inline mr-2" /> Misyonumuz</div>
                <p className="text-slate-400 text-sm">Ziyaretçilerden gelen cihaz bilgilerini ve IP verilerini en güvenli ve hızlı şekilde anlamlandırmak.</p>
              </div>
              <div className="bg-slate-800/50 p-6 rounded-2xl border border-slate-700">
                <div className="text-indigo-400 mb-2 font-mono text-xl"><Award className="w-6 h-6 inline mr-2" /> Kalitemiz</div>
                <p className="text-slate-400 text-sm">Dünya standartlarında doğrulanmış geo-bulucu sunucuları, hatasız cihaz-model eşleştirme algoritmaları.</p>
              </div>
              <div className="bg-slate-800/50 p-6 rounded-2xl border border-slate-700">
                <div className="text-indigo-400 mb-2 font-mono text-xl"><Zap className="w-6 h-6 inline mr-2" /> Teknolojimiz</div>
                <p className="text-slate-400 text-sm">Milli ağ geçitlerine uygun özel telekom algılama teknolojileri ve optimize JSON veritabanları.</p>
              </div>
            </div>

            <div className="bg-indigo-950/20 border border-indigo-500/20 p-8 rounded-3xl text-center">
              <h3 className="text-lg font-bold text-white mb-2">Kurucu Mesajı</h3>
              <p className="text-slate-400 text-sm max-w-2xl mx-auto">
                "Doğru analiz edilmeyen trafik, kör uçuşu yapmaktan farksızdır. Biz, kurduğumuz bu ziyaretçi veri toplama altyapısı ile web sitenizin tüm verilerini şeffaflaştırıyoruz."
              </p>
            </div>
          </div>
        )}

        {/* Contact Screen with form and interactive logging submission */}
        {currentPath === '/iletisim' && (
          <div id="page-contact" className="py-16 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 animate-fade-in">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
              
              {/* Context Column */}
              <div>
                <h1 className="text-3xl sm:text-5xl font-extrabold text-white mb-4">Bizimle İletişime Geçin</h1>
                <p className="text-slate-400 mb-8">Hizmetlerimiz hakkında ayrıntılı bilgi veya destek almak için aşağıdaki formu doldurabilirsiniz. Temsilcimiz en kısa zamanda dönüş yapacaktır.</p>

                <div className="space-y-6 text-slate-300">
                  <div className="flex items-center gap-4">
                    <div className="w-11 h-11 bg-slate-800 rounded-xl flex items-center justify-center text-indigo-400 shrink-0">
                      <PhoneCall className="w-5 h-5" />
                    </div>
                    <div>
                      <div className="text-xs text-slate-400">Telefon Numaramız</div>
                      <div className="text-sm font-semibold">+90 (212) 345 6789</div>
                    </div>
                  </div>

                  <div className="flex items-center gap-4">
                    <div className="w-11 h-11 bg-slate-800 rounded-xl flex items-center justify-center text-indigo-400 shrink-0">
                      <Mail className="w-5 h-5" />
                    </div>
                    <div>
                      <div className="text-xs text-slate-400">E-Posta Adresimiz</div>
                      <div className="text-sm font-semibold">destek@nexusdijital.com</div>
                    </div>
                  </div>

                  <div className="flex items-center gap-4">
                    <div className="w-11 h-11 bg-slate-800 rounded-xl flex items-center justify-center text-indigo-400 shrink-0">
                      <MapPin className="w-5 h-5" />
                    </div>
                    <div>
                      <div className="text-xs text-slate-400">Adresimiz</div>
                      <div className="text-sm font-semibold">Levent Maslak Plaza No:45 Kat:12 Şişli / İstanbul</div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Form Column */}
              <div className="bg-slate-800/50 border border-slate-700 p-8 rounded-3xl relative">
                {formSubmitted ? (
                  <div className="flex flex-col items-center justify-center text-center py-12 animate-scale-up">
                    <CheckCircle2 className="w-16 h-16 text-emerald-400 mb-4 animate-bounce" />
                    <h3 className="text-2xl font-bold text-white mb-2">Mesajınız Alındı!</h3>
                    <p className="text-slate-400 text-sm max-w-xs mb-4">
                      Adınız ve e-posta adresiniz başarıyla sunucuda saklandı. Bu form gönderme eylemi cihaz bilgilerinizle beraber başarıyla veritabanına loglandı!
                    </p>
                    <button 
                      onClick={() => setFormSubmitted(false)}
                      className="px-4 py-2 bg-indigo-600 hover:bg-indigo-500 rounded-xl text-xs font-semibold"
                    >
                      Yeni Mesaj Gönder
                    </button>
                  </div>
                ) : (
                  <form onSubmit={handleContactSubmit} className="space-y-5">
                    <h3 className="text-lg font-bold text-white border-b border-slate-700 pb-2 mb-4">İletişim Formu</h3>
                    
                    <div>
                      <label className="block text-xs text-slate-400 font-semibold mb-1.5 uppercase">Adınız Soyadınız</label>
                      <input 
                        type="text" 
                        required
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        placeholder="Örn: Ahmet Yılmaz" 
                        className="w-full bg-slate-900 border border-slate-700 focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 rounded-xl px-4 py-3 text-sm text-white"
                      />
                    </div>

                    <div>
                      <label className="block text-xs text-slate-400 font-semibold mb-1.5 uppercase">E-Posta Adresiniz</label>
                      <input 
                        type="email" 
                        required
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        placeholder="Örn: ahmet@gmail.com" 
                        className="w-full bg-slate-900 border border-slate-700 focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 rounded-xl px-4 py-3 text-sm text-white"
                      />
                    </div>

                    <div>
                      <label className="block text-xs text-slate-400 font-semibold mb-1.5 uppercase">Mesajınız</label>
                      <textarea 
                        rows={4}
                        required
                        value={formData.message}
                        onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                        placeholder="Teknoloji taleplerinize ilişkin detayları yazın..." 
                        className="w-full bg-slate-900 border border-slate-700 focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 rounded-xl px-4 py-3 text-sm text-white resize-none"
                      />
                    </div>

                    <button 
                      type="submit" 
                      disabled={loading}
                      className="w-full py-3.5 bg-indigo-600 hover:bg-indigo-500 disabled:opacity-50 transition font-bold rounded-xl text-sm flex items-center justify-center gap-2 text-white"
                    >
                      {loading ? 'Gönderiliyor...' : 'Mesajı Gönder (Hareketi Logla)'} <Send className="w-4 h-4" />
                    </button>
                  </form>
                )}
              </div>

            </div>
          </div>
        )}
      </main>

      {/* Footer info showing standard credentials */}
      <footer id="site-footer" className="bg-slate-950 border-t border-slate-800 text-slate-500 text-xs py-8 mt-auto">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center flex flex-col md:flex-row items-center justify-between gap-4">
          <div>
            © 2026 Nexus Dijital Sistemler A.Ş. Tüm hakları saklıdır.
          </div>
          <div className="flex gap-4">
            <span className="hover:text-slate-400 cursor-pointer">Gizlilik Sözleşmesi</span>
            <span>•</span>
            <span className="hover:text-slate-400 cursor-pointer">Kullanım Koşulları</span>
            <span>•</span>
            <span className="hover:text-slate-400 cursor-pointer">KVKK Bilgilendirmesi</span>
          </div>
        </div>
      </footer>
    </div>
  );
}
