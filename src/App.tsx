import React, { useState, useMemo } from 'react';
import { 
  motion, 
  AnimatePresence 
} from 'motion/react';
import { 
  Droplet, 
  Sun, 
  Sprout, 
  TrendingUp, 
  Gauge, 
  Zap, 
  ShieldCheck, 
  Mail, 
  Phone, 
  MapPin, 
  User, 
  ChevronRight, 
  CheckCircle2, 
  DollarSign, 
  Clock, 
  Layers, 
  Award, 
  FileText, 
  X, 
  Menu, 
  Globe,
  Settings,
  HelpCircle,
  AlertCircle,
  Lock
} from 'lucide-react';
import { translations, Translation } from './translations';

// Subtle Watermarked Image Component to protect intellectual property
interface WatermarkImageProps {
  src: string;
  alt: string;
  className?: string;
}

const WatermarkImage: React.FC<WatermarkImageProps> = ({ src, alt, className = "" }) => {
  return (
    <div className={`relative overflow-hidden rounded-xl shadow-lg group ${className}`}>
      {/* Prime image */}
      <img 
        src={src} 
        alt={alt} 
        referrerPolicy="no-referrer"
        className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" 
      />
      
      {/* Translucent overlay matching brand colors */}
      <div className="absolute inset-0 bg-gradient-to-t from-brand-dark/40 via-transparent to-transparent pointer-events-none" />

      {/* Subtle watermark overlay to prevent replication and protect IP */}
      <div className="absolute inset-0 flex flex-col justify-between p-4 pointer-events-none select-none">
        <div className="self-end bg-brand-dark/60 backdrop-blur-xs text-[10px] text-brand-cream font-mono tracking-wider px-2 py-1 rounded-sm border border-brand-cream/10">
          PROPRIETARY TECH • BHT AGROSMART
        </div>
        <div className="self-start opacity-25 origin-bottom-left -rotate-12 translate-y-2">
          <p className="text-xs font-bold text-white tracking-widest font-serif">BHT AGROSMART ©</p>
        </div>
      </div>
    </div>
  );
};

export default function App() {
  const [lang, setLang] = useState<'en' | 'sw'>('en');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  
  // Interactive Calculator State
  const [cropType, setCropType] = useState<'tomato' | 'okra' | 'maize'>('tomato');
  const [farmAcres, setFarmAcres] = useState<number>(5);

  // Form State
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    serviceType: 'installation',
    acres: 5,
    crop: 'tomato',
    message: ''
  });
  const [formSubmitted, setFormDataSubmitted] = useState(false);
  const [submittedInquiries, setSubmittedInquiries] = useState<any[]>(() => {
    try {
      const stored = localStorage.getItem('bht_inquiries');
      return stored ? JSON.parse(stored) : [];
    } catch {
      return [];
    }
  });

  // Client Portal Simulation states (Interactive marketing element)
  const [simActiveZone, setSimActiveZone] = useState<number>(1);
  const [simMoisture, setSimMoisture] = useState<Record<number, number>>({
    1: 72,
    2: 45,
    3: 81
  });
  const [simValve, setSimValve] = useState<Record<number, boolean>>({
    1: true,
    2: false,
    3: true
  });

  // Fetch current translations
  const t: Translation = translations[lang];

  // Calculated benefits based on user inputs
  const calculatedSavings = useMemo(() => {
    let waterPerAcreFactor = 150000; // Litres saved annually per acre
    let yieldFactorKg = 2500; // Kg increase per acre
    let laborHours = 96; // Hours saved annually per acre
    let baseRevenueIncreaseValue = 1800; // USD value per acre

    if (cropType === 'okra') {
      waterPerAcreFactor = 120000;
      yieldFactorKg = 1800;
      baseRevenueIncreaseValue = 1400;
    } else if (cropType === 'maize') {
      waterPerAcreFactor = 180000;
      yieldFactorKg = 1200;
      baseRevenueIncreaseValue = 900;
    }

    const waterSaved = waterPerAcreFactor * farmAcres;
    const yieldIncrease = yieldFactorKg * farmAcres;
    const laborSaved = laborHours * farmAcres;
    const revenueUsd = baseRevenueIncreaseValue * farmAcres;
    const revenueTzs = revenueUsd * 2600; // Approximate TZS conversion factor for realism

    return {
      waterSaved: waterSaved.toLocaleString(),
      yieldIncrease: yieldIncrease.toLocaleString(),
      laborSaved: laborSaved.toLocaleString(),
      revenueUsd: revenueUsd.toLocaleString(),
      revenueTzs: revenueTzs.toLocaleString(),
    };
  }, [cropType, farmAcres]);

  // Handle inquiry submissions
  const handleFormChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.phone) {
      alert(lang === 'en' ? 'Please fill out your Name and Phone Number.' : 'Tafadhali jaza Jina lako na Namba ya Simu.');
      return;
    }

    const newInquiry = {
      ...formData,
      id: Date.now(),
      dateString: new Date().toLocaleDateString(lang === 'en' ? 'en-US' : 'sw-TZ'),
    };

    const updated = [newInquiry, ...submittedInquiries];
    setSubmittedInquiries(updated);
    localStorage.setItem('bht_inquiries', JSON.stringify(updated));

    setFormDataSubmitted(true);
    setFormData({
      name: '',
      email: '',
      phone: '',
      serviceType: 'installation',
      acres: 5,
      crop: 'tomato',
      message: ''
    });
  };

  const clearSubmissions = () => {
    if (confirm(lang === 'en' ? 'Are you sure you want to clear your local inquiries history?' : 'Je, una uhakika unataka kufuta rekodi yako ya maombi?')) {
      setSubmittedInquiries([]);
      localStorage.removeItem('bht_inquiries');
    }
  };

  // Modify simulated moisture parameter for client interactive dashboard
  const handleSimTrigger = (zoneId: number) => {
    setSimValve(prev => {
      const current = prev[zoneId];
      const nextMoisture = current ? 48 : 82; // simulate water effect
      setSimMoisture(m => ({ ...m, [zoneId]: nextMoisture }));
      return { ...prev, [zoneId]: !current };
    });
  };

  return (
    <div className="font-sans antialiased text-brand-text bg-brand-cream min-h-screen">
      
      {/* 24-HOUR STICKY TOP BRANDING HEADER */}
      <nav id="nav-container" className="fixed top-0 left-0 right-0 z-50 bg-brand-cream/90 backdrop-blur-md border-b border-brand-green/10 shadow-xs h-20 transition-all duration-300">
        <div className="max-w-7xl mx-auto h-full px-4 sm:px-6 lg:px-8 flex items-center justify-between">
          
          {/* Logo with East-African Touch */}
          <a href="#" className="flex items-center gap-2 group">
            <span className="font-serif text-2xl font-black tracking-tight text-brand-green flex items-center">
              {t.navLogo}
              <span className="text-brand-amber font-sans font-medium text-lg ml-0.5 group-hover:text-brand-green transition-colors duration-200">
                {t.navLogoSpan}
              </span>
            </span>
            <div className="hidden sm:flex flex-col border-l border-brand-green/20 pl-2 leading-none">
              <span className="text-[10px] font-bold tracking-widest text-brand-amber uppercase">East Africa</span>
              <span className="text-[8px] font-mono text-brand-muted">Tarime Hub</span>
            </div>
          </a>

          {/* Desktop Navigation Links */}
          <div className="hidden md:flex items-center gap-8">
            <ul className="flex items-center gap-6">
              <li><a href="#benefits" className="text-sm font-medium text-brand-muted hover:text-brand-green transition-colors duration-150">{t.navLinks.benefits}</a></li>
              <li><a href="#services" className="text-sm font-medium text-brand-muted hover:text-brand-green transition-colors duration-150">{t.navLinks.services}</a></li>
              <li><a href="#results" className="text-sm font-medium text-brand-muted hover:text-brand-green transition-colors duration-150">{t.navLinks.results}</a></li>
              <li><a href="#why-us" className="text-sm font-medium text-brand-muted hover:text-brand-green transition-colors duration-150">{t.navLinks.whyUs}</a></li>
              <li><a href="#contact" className="text-sm font-medium text-brand-muted hover:text-brand-green transition-colors duration-150">{t.navLinks.contact}</a></li>
            </ul>

            {/* Bilingual Flag/Language Controller */}
            <div className="h-6 w-px bg-brand-green/20" />
            
            <button 
              onClick={() => setLang(prev => prev === 'en' ? 'sw' : 'en')}
              className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-brand-green-light/80 hover:bg-brand-green-light border border-brand-green/10 text-xs font-semibold text-brand-green cursor-pointer select-none transition-all duration-150"
              title="Change Language / Badili Lugha"
            >
              <Globe className="w-3.5 h-3.5" />
              <span>{lang === 'en' ? 'SW' : 'EN'}</span>
            </button>

            <a 
              href="#contact" 
              className="px-5 py-2.5 bg-brand-green hover:bg-brand-green-mid text-brand-cream text-xs font-bold rounded-lg tracking-wide uppercase transition-all duration-150 shadow-xs hover:shadow-md grow-0"
            >
              {t.navCta}
            </a>
          </div>

          {/* Mobile Actions Container */}
          <div className="md:hidden flex items-center gap-3">
            <button 
              onClick={() => setLang(prev => prev === 'en' ? 'sw' : 'en')}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-brand-green-light text-xs font-bold text-brand-green border border-brand-green/10"
            >
              <Globe className="w-3 h-3" />
              <span>{lang === 'en' ? 'SW' : 'EN'}</span>
            </button>

            {/* Menu Trigger */}
            <button 
              onClick={() => setMobileMenuOpen(prev => !prev)}
              className="p-2 text-brand-green bg-brand-green-light/50 hover:bg-brand-green-light rounded-lg transition-colors duration-150"
              aria-label="Toggle Menu"
            >
              <Menu className="w-6 h-6" />
            </button>
          </div>
        </div>

        {/* Mobile Dropdown Menu with Animations */}
        <AnimatePresence>
          {mobileMenuOpen && (
            <motion.div 
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.2 }}
              className="md:hidden absolute top-20 left-0 right-0 bg-brand-cream border-b border-brand-green/20 shadow-xl overflow-hidden py-6 px-4 z-45 flex flex-col gap-4"
            >
              <ul className="flex flex-col gap-3">
                <li><a onClick={() => setMobileMenuOpen(false)} href="#benefits" className="block py-2 text-sm font-semibold text-brand-text/80">{t.navLinks.benefits}</a></li>
                <li><a onClick={() => setMobileMenuOpen(false)} href="#services" className="block py-2 text-sm font-semibold text-brand-text/80">{t.navLinks.services}</a></li>
                <li><a onClick={() => setMobileMenuOpen(false)} href="#results" className="block py-2 text-sm font-semibold text-brand-text/80">{t.navLinks.results}</a></li>
                <li><a onClick={() => setMobileMenuOpen(false)} href="#why-us" className="block py-2 text-sm font-semibold text-brand-text/80">{t.navLinks.whyUs}</a></li>
                <li><a onClick={() => setMobileMenuOpen(false)} href="#contact" className="block py-2 text-sm font-semibold text-brand-text/80">{t.navLinks.contact}</a></li>
              </ul>
              <div className="h-px bg-brand-green/10 w-full my-1" />
              <a 
                onClick={() => setMobileMenuOpen(false)}
                href="#contact" 
                className="w-full text-center py-3 bg-brand-green text-brand-cream font-bold rounded-lg text-sm block"
              >
                {t.navCta}
              </a>
            </motion.div>
          )}
        </AnimatePresence>
      </nav>

      {/* spacer to make room for sticky header */}
      <div className="h-20" />

      {/* HERO SECTION - RESTRUCTURED AND MARKETING ORIENTED */}
      <section className="relative overflow-hidden py-12 md:py-24 bg-linear-to-b from-brand-cream to-brand-green-light/20">
        
        {/* Subtle agricultural grid accents */}
        <div className="absolute inset-0 opacity-[0.03] bg-[radial-gradient(#0F6E56_1.5px,transparent_1.5px)] [background-size:24px_24px] pointer-events-none" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
            
            {/* Business Value Text Copy */}
            <motion.div 
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
              className="flex flex-col"
            >
              <div className="inline-flex items-center gap-2 bg-brand-green-light text-brand-green border border-brand-green/20 px-3 py-1.5 rounded-full text-xs font-bold tracking-wide mb-6 max-w-max">
                <span className="w-2 h-2 rounded-full bg-brand-green-mid animate-ping" />
                {t.hero.badge}
              </div>

              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-serif font-black tracking-tight text-brand-dark mb-6 leading-[1.1]">
                {t.hero.titleFirst} <br />
                <span className="text-brand-green italic font-medium">{t.hero.titleEm}</span> <br />
                <span className="text-brand-amber font-sans tracking-wide uppercase text-3xl sm:text-4xl lg:text-5xl block mt-2 font-extrabold">{t.hero.titleLast}</span>
              </h1>

              <p className="text-base sm:text-lg text-brand-muted leading-relaxed mb-8 max-w-xl">
                {t.hero.subheadline}
              </p>

              {/* Commercial CTAs */}
              <div className="flex flex-wrap gap-4 mb-10">
                <a 
                  href="#contact" 
                  className="px-8 py-3.5 bg-brand-green hover:bg-brand-green-mid text-brand-cream font-bold rounded-lg transition-transform duration-100 active:scale-95 shadow-md flex items-center gap-2 hover:shadow-lg"
                >
                  <span>{t.hero.ctaPrimary}</span>
                  <ChevronRight className="w-4 h-4" />
                </a>
                <a 
                  href="#results" 
                  className="px-8 py-3.5 border-2 border-brand-green hover:bg-brand-green-light/50 text-brand-green font-bold rounded-lg transition-all duration-100"
                >
                  {t.hero.ctaSecondary}
                </a>
              </div>

              {/* Verified Business Stats (Switches dynamically based on current language) */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-6 pt-8 border-t border-brand-green/10">
                <div>
                  <h4 className="text-2xl font-serif font-black text-brand-green">60%</h4>
                  <p className="text-xs text-brand-muted font-bold font-sans mt-1">{t.hero.statWater}</p>
                </div>
                <div>
                  <h4 className="text-2xl font-serif font-black text-brand-green">35%</h4>
                  <p className="text-xs text-brand-muted font-bold font-sans mt-1">{t.hero.statYield}</p>
                </div>
                <div>
                  <h4 className="text-2xl font-serif font-black text-brand-green">24/7</h4>
                  <p className="text-xs text-brand-muted font-bold font-sans mt-1">{t.hero.statActive}</p>
                </div>
                <div>
                  <h4 className="text-base font-serif font-bold text-brand-amber">Tarime Senta</h4>
                  <p className="text-xs text-brand-muted font-bold font-sans mt-2">{t.hero.statLocation}</p>
                </div>
              </div>
            </motion.div>

            {/* HIGH-END SIMULATION COMPONENT FOR MARKETING VALUE PROOF */}
            <motion.div 
              initial={{ opacity: 0, x: 30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="relative"
            >
              {/* Backglow decoration */}
              <div className="absolute -inset-2 bg-gradient-to-tr from-brand-amber/10 to-brand-green/20 rounded-3xl blur-2xl pointer-events-none" />

              <div className="relative bg-brand-dark p-6 rounded-2xl shadow-2xl border-t border-brand-green/30 text-white select-none overflow-hidden">
                <div className="absolute top-0 right-0 w-32 h-32 bg-brand-green-mid/10 rounded-full blur-xl pointer-events-none" />

                <div className="flex items-center justify-between pb-4 mb-6 border-b border-brand-cream/10">
                  <div>
                    <h3 className="text-sm font-extrabold text-brand-cream tracking-wide font-serif">{t.dashboard.title}</h3>
                    <p className="text-[10px] text-brand-green-mid font-mono tracking-wider font-bold mt-1 uppercase flex items-center gap-1.5">
                      <span className="w-1.5 h-1.5 rounded-full bg-brand-green-mid inline-block animate-pulse" />
                      {t.dashboard.active}
                    </p>
                  </div>
                  <div className="bg-brand-cream/10 hover:bg-brand-cream/20 text-brand-cream text-[10px] uppercase tracking-widest font-mono p-1.5 rounded-md flex items-center gap-1">
                    <Settings className="w-3.5 h-3.5 text-brand-amber" />
                    <span>Live Simulator</span>
                  </div>
                </div>

                {/* Simulated Zones list */}
                <div className="space-y-4">
                  
                  {/* ZONE 1 */}
                  <div className="bg-brand-cream/5 p-3 rounded-lg border border-brand-cream/5 hover:border-brand-green/20 transition-all duration-150">
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-xs font-semibold text-brand-cream">{t.dashboard.tomato}</span>
                      <span className={`text-[10px] font-bold px-2 py-0.5 rounded-md ${simValve[1] ? 'bg-brand-green/30 text-brand-green-mid' : 'bg-red-500/20 text-red-400'}`}>
                        {simValve[1] ? t.dashboard.valveOn : t.dashboard.valveOff}
                      </span>
                    </div>
                    <div className="flex items-center gap-3">
                      <span className="text-[10px] text-brand-muted min-w-[70px]">{t.dashboard.currentMoisture}</span>
                      <div className="flex-1 bg-brand-cream/10 h-2 rounded-full overflow-hidden">
                        <div className="bg-brand-green-mid h-full rounded-full transition-all duration-500" style={{ width: `${simMoisture[1]}%` }} />
                      </div>
                      <span className="text-xs font-bold font-mono text-brand-green-mid w-8 text-right">{simMoisture[1]}%</span>
                      <button 
                        onClick={() => handleSimTrigger(1)}
                        className="text-[10px] bg-brand-green hover:bg-brand-green-mid text-brand-cream px-2.5 py-1 rounded-sm cursor-pointer"
                      >
                        {simValve[1] ? 'Force Valve Stop' : 'Turn Valve On'}
                      </button>
                    </div>
                  </div>

                  {/* ZONE 2 */}
                  <div className="bg-brand-cream/5 p-3 rounded-lg border border-brand-cream/5 hover:border-brand-green/20 transition-all duration-150">
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-xs font-semibold text-brand-cream">{t.dashboard.okra}</span>
                      <span className={`text-[10px] font-bold px-2 py-0.5 rounded-md ${simValve[2] ? 'bg-brand-green/30 text-brand-green-mid' : 'bg-red-500/20 text-red-500'}`}>
                        {simValve[2] ? t.dashboard.valveOn : t.dashboard.valveOff}
                      </span>
                    </div>
                    <div className="flex items-center gap-3">
                      <span className="text-[10px] text-brand-muted min-w-[70px]">{t.dashboard.currentMoisture}</span>
                      <div className="flex-1 bg-brand-cream/10 h-2 rounded-full overflow-hidden">
                        <div className="bg-brand-amber h-full rounded-full transition-all duration-500" style={{ width: `${simMoisture[2]}%` }} />
                      </div>
                      <span className="text-xs font-bold font-mono text-brand-amber w-8 text-right">{simMoisture[2]}%</span>
                      <button 
                        onClick={() => handleSimTrigger(2)}
                        className="text-[10px] bg-brand-green hover:bg-brand-green-mid text-brand-cream px-2.5 py-1 rounded-sm cursor-pointer"
                      >
                        {simValve[2] ? 'Force Valve Stop' : 'Turn Valve On'}
                      </button>
                    </div>
                  </div>

                  {/* ZONE 3 */}
                  <div className="bg-brand-cream/5 p-3 rounded-lg border border-brand-cream/5 hover:border-brand-green/20 transition-all duration-150">
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-xs font-semibold text-brand-cream">{t.dashboard.maize}</span>
                      <span className={`text-[10px] font-bold px-2 py-0.5 rounded-md ${simValve[3] ? 'bg-brand-green/30 text-brand-green-mid' : 'bg-red-500/20 text-red-400'}`}>
                        {simValve[3] ? t.dashboard.valveOn : t.dashboard.valveOff}
                      </span>
                    </div>
                    <div className="flex items-center gap-3">
                      <span className="text-[10px] text-brand-muted min-w-[70px]">{t.dashboard.currentMoisture}</span>
                      <div className="flex-1 bg-brand-cream/10 h-2 rounded-full overflow-hidden">
                        <div className="bg-brand-green-mid h-full rounded-full transition-all duration-500" style={{ width: `${simMoisture[3]}%` }} />
                      </div>
                      <span className="text-xs font-bold font-mono text-brand-green-mid w-8 text-right">{simMoisture[3]}%</span>
                      <button 
                        onClick={() => handleSimTrigger(3)}
                        className="text-[10px] bg-brand-green hover:bg-brand-green-mid text-brand-cream px-2.5 py-1 rounded-sm cursor-pointer"
                      >
                        {simValve[3] ? 'Force Valve Stop' : 'Turn Valve On'}
                      </button>
                    </div>
                  </div>

                </div>

                {/* Climatic details block */}
                <div className="grid grid-cols-3 gap-3 mt-4 pt-4 border-t border-brand-cream/10 bg-brand-cream/[0.02] p-2 rounded-lg">
                  <div className="text-center">
                    <div className="text-[10px] text-brand-muted uppercase tracking-wider">{t.dashboard.temp}</div>
                    <div className="text-sm font-bold text-brand-cream font-mono mt-0.5">28.5 °C</div>
                  </div>
                  <div className="text-center">
                    <div className="text-[10px] text-brand-muted uppercase tracking-wider">{t.dashboard.humidity}</div>
                    <div className="text-sm font-bold text-brand-cream font-mono mt-0.5">72% RH</div>
                  </div>
                  <div className="text-center">
                    <div className="text-[10px] text-brand-muted uppercase tracking-wider">{t.dashboard.solarPower}</div>
                    <div className="text-sm font-bold text-brand-amber font-mono mt-0.5">12.8V (OK)</div>
                  </div>
                </div>

                <div className="mt-4 pt-3 flex items-center justify-between text-[11px] text-brand-green-light/80">
                  <span>{t.dashboard.modeAuto}</span>
                  <span className="font-bold underline text-brand-amber animate-pulse">{t.dashboard.viewOutcome}</span>
                </div>
              </div>
            </motion.div>

          </div>
        </div>
      </section>

      {/* BENEFITS SECTION - SHIFTED TO BUSINESS VALUE (SW AND EN CORRESPONDING) */}
      <section id="benefits" className="py-20 md:py-28 bg-white selection:bg-brand-green-light">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="text-center max-w-3xl mx-auto mb-16">
            <span className="text-brand-green font-extrabold text-xs uppercase tracking-widest">{t.benefits.label}</span>
            <h2 className="text-3xl sm:text-4xl font-serif font-black text-brand-dark mt-2 mb-4 leading-tight">
              {t.benefits.title}
            </h2>
            <p className="text-base text-brand-muted font-medium">
              {t.benefits.subheadline}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            
            {/* Benefit: Water Saving */}
            <div className="p-8 rounded-xl border border-brand-green/10 bg-brand-cream/10 hover:bg-brand-cream/30 hover:border-brand-green/30 transition-all duration-200">
              <div className="w-12 h-12 rounded-lg bg-brand-green-light flex items-center justify-center text-brand-green mb-6">
                <Droplet className="w-6 h-6" />
              </div>
              <h3 className="text-lg font-bold text-brand-dark mb-3 leading-tight">{t.benefits.items.water.title}</h3>
              <p className="text-sm text-brand-muted leading-relaxed">{t.benefits.items.water.desc}</p>
            </div>

            {/* Benefit: Increased Yield */}
            <div className="p-8 rounded-xl border border-brand-green/10 bg-brand-cream/10 hover:bg-brand-cream/30 hover:border-brand-green/30 transition-all duration-200">
              <div className="w-12 h-12 rounded-lg bg-brand-green-light flex items-center justify-center text-brand-green mb-6">
                <Sprout className="w-6 h-6" />
              </div>
              <h3 className="text-lg font-bold text-brand-dark mb-3 leading-tight">{t.benefits.items.yield.title}</h3>
              <p className="text-sm text-brand-muted leading-relaxed">{t.benefits.items.yield.desc}</p>
            </div>

            {/* Benefit: Reduced Labor Costs */}
            <div className="p-8 rounded-xl border border-brand-green/10 bg-brand-cream/10 hover:bg-brand-cream/30 hover:border-brand-green/30 transition-all duration-200">
              <div className="w-12 h-12 rounded-lg bg-brand-green-light flex items-center justify-center text-brand-green mb-6">
                <Clock className="w-6 h-6" />
              </div>
              <h3 className="text-lg font-bold text-brand-dark mb-3 leading-tight">{t.benefits.items.labor.title}</h3>
              <p className="text-sm text-brand-muted leading-relaxed">{t.benefits.items.labor.desc}</p>
            </div>

            {/* Benefit: Crop Health */}
            <div className="p-8 rounded-xl border border-brand-green/10 bg-brand-cream/10 hover:bg-brand-cream/30 hover:border-brand-green/30 transition-all duration-200">
              <div className="w-12 h-12 rounded-lg bg-brand-green-light flex items-center justify-center text-brand-green mb-6">
                <CheckCircle2 className="w-6 h-6" />
              </div>
              <h3 className="text-lg font-bold text-brand-dark mb-3 leading-tight">{t.benefits.items.health.title}</h3>
              <p className="text-sm text-brand-muted leading-relaxed">{t.benefits.items.health.desc}</p>
            </div>

            {/* Benefit: Automations */}
            <div className="p-8 rounded-xl border border-brand-green/10 bg-brand-cream/10 hover:bg-brand-cream/30 hover:border-brand-green/30 transition-all duration-200">
              <div className="w-12 h-12 rounded-lg bg-brand-green-light flex items-center justify-center text-brand-green mb-6">
                <Layers className="w-6 h-6" />
              </div>
              <h3 className="text-lg font-bold text-brand-dark mb-3 leading-tight">{t.benefits.items.automation.title}</h3>
              <p className="text-sm text-brand-muted leading-relaxed">{t.benefits.items.automation.desc}</p>
            </div>

            {/* Benefit: 24/7 Diagnostics */}
            <div className="p-8 rounded-xl border border-brand-green/10 bg-brand-cream/10 hover:bg-brand-cream/30 hover:border-brand-green/30 transition-all duration-200">
              <div className="w-12 h-12 rounded-lg bg-brand-green-light flex items-center justify-center text-brand-green mb-6">
                <Gauge className="w-6 h-6" />
              </div>
              <h3 className="text-lg font-bold text-brand-dark mb-3 leading-tight">{t.benefits.items.monitoring.title}</h3>
              <p className="text-sm text-brand-muted leading-relaxed">{t.benefits.items.monitoring.desc}</p>
            </div>

          </div>
        </div>
      </section>

      {/* SERVICES SECTION */}
      <section id="services" className="py-20 md:py-28 bg-brand-cream/40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="text-center max-w-3xl mx-auto mb-16">
            <span className="text-brand-green font-extrabold text-xs uppercase tracking-widest">{t.services.label}</span>
            <h2 className="text-3xl sm:text-4xl font-serif font-black text-brand-dark mt-2 mb-4 leading-tight">
              {t.services.title}
            </h2>
            <p className="text-base text-brand-muted font-medium">
              {t.services.subheadline}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            
            {/* Service 1 */}
            <div className="bg-white p-8 rounded-xl border border-brand-green/5 shadow-xs hover:shadow-md transition-all duration-150">
              <div className="w-10 h-10 rounded-full bg-brand-green text-brand-cream flex items-center justify-center font-bold text-sm mb-6">
                1
              </div>
              <h3 className="text-lg font-bold text-brand-dark mb-3 leading-tight">{t.services.items.installation.title}</h3>
              <p className="text-sm text-brand-muted leading-relaxed">{t.services.items.installation.desc}</p>
            </div>

            {/* Service 2 */}
            <div className="bg-white p-8 rounded-xl border border-brand-green/5 shadow-xs hover:shadow-md transition-all duration-150">
              <div className="w-10 h-10 rounded-full bg-brand-green text-brand-cream flex items-center justify-center font-bold text-sm mb-6">
                2
              </div>
              <h3 className="text-lg font-bold text-brand-dark mb-3 leading-tight">{t.services.items.consultation.title}</h3>
              <p className="text-sm text-brand-muted leading-relaxed">{t.services.items.consultation.desc}</p>
            </div>

            {/* Service 3 */}
            <div className="bg-white p-8 rounded-xl border border-brand-green/5 shadow-xs hover:shadow-md transition-all duration-150">
              <div className="w-10 h-10 rounded-full bg-brand-green text-brand-cream flex items-center justify-center font-bold text-sm mb-6">
                3
              </div>
              <h3 className="text-lg font-bold text-brand-dark mb-3 leading-tight">{t.services.items.maintenance.title}</h3>
              <p className="text-sm text-brand-muted leading-relaxed">{t.services.items.maintenance.desc}</p>
            </div>

            {/* Service 4 */}
            <div className="bg-white p-8 rounded-xl border border-brand-green/5 shadow-xs hover:shadow-md transition-all duration-150">
              <div className="w-10 h-10 rounded-full bg-brand-green text-brand-cream flex items-center justify-center font-bold text-sm mb-6">
                4
              </div>
              <h3 className="text-lg font-bold text-brand-dark mb-3 leading-tight">{t.services.items.tech.title}</h3>
              <p className="text-sm text-brand-muted leading-relaxed">{t.services.items.tech.desc}</p>
            </div>

            {/* Service 5 */}
            <div className="bg-white p-8 rounded-xl border border-brand-green/5 shadow-xs hover:shadow-md transition-all duration-150">
              <div className="w-10 h-10 rounded-full bg-brand-green text-brand-cream flex items-center justify-center font-bold text-sm mb-6">
                5
              </div>
              <h3 className="text-lg font-bold text-brand-dark mb-3 leading-tight">{t.services.items.automation.title}</h3>
              <p className="text-sm text-brand-muted leading-relaxed">{t.services.items.automation.desc}</p>
            </div>

            {/* Service 6 */}
            <div className="bg-white p-8 rounded-xl border border-brand-green/5 shadow-xs hover:shadow-md transition-all duration-150">
              <div className="w-10 h-10 rounded-full bg-brand-green text-brand-cream flex items-center justify-center font-bold text-sm mb-6">
                6
              </div>
              <h3 className="text-lg font-bold text-brand-dark mb-3 leading-tight">{t.services.items.turnkey.title}</h3>
              <p className="text-sm text-brand-muted leading-relaxed">{t.services.items.turnkey.desc}</p>
            </div>

          </div>
        </div>
      </section>

      {/* INTERACTIVE PROVEN RESULTS SECTION WITH VALUE ESTIMATOR */}
      <section id="results" className="py-20 md:py-28 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="text-center max-w-3xl mx-auto mb-16">
            <span className="text-brand-green font-extrabold text-xs uppercase tracking-widest">{t.results.label}</span>
            <h2 className="text-3xl sm:text-4xl font-serif font-black text-brand-dark mt-2 mb-4 leading-tight">
              {t.results.title}
            </h2>
            <p className="text-base text-brand-muted font-medium">
              {t.results.subheadline}
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start mb-20">
            
            {/* Interactive Calculator Box */}
            <div className="lg:col-span-7 bg-brand-cream/40 p-6 sm:p-8 rounded-2xl border border-brand-green/10">
              <div className="flex items-center gap-2 mb-6">
                <TrendingUp className="text-brand-amber w-5 h-5" />
                <h3 className="text-lg font-extrabold text-brand-dark font-serif">{t.results.interactiveLabel}</h3>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mb-8">
                {/* Sliders and radio selectors */}
                <div>
                  <label className="block text-xs font-bold text-brand-text uppercase tracking-wider mb-2">
                    {t.results.calcCropLabel}
                  </label>
                  <div className="flex flex-col gap-2.5">
                    
                    <button 
                      onClick={() => setCropType('tomato')}
                      className={`flex items-center gap-3 px-4 py-3 rounded-lg border text-left transition-all duration-150 cursor-pointer ${cropType === 'tomato' ? 'bg-brand-green text-brand-cream border-brand-green shadow-xs' : 'bg-white text-brand-text border-brand-green/10'}`}
                    >
                      <span className="text-xl">🍅</span>
                      <span className="text-xs font-bold">{t.results.calcTomato}</span>
                    </button>
                    
                    <button 
                      onClick={() => setCropType('okra')}
                      className={`flex items-center gap-3 px-4 py-3 rounded-lg border text-left transition-all duration-150 cursor-pointer ${cropType === 'okra' ? 'bg-brand-green text-brand-cream border-brand-green shadow-xs' : 'bg-white text-brand-text border-brand-green/10'}`}
                    >
                      <span className="text-xl">🌿</span>
                      <span className="text-xs font-bold">{t.results.calcOkra}</span>
                    </button>
                    
                    <button 
                      onClick={() => setCropType('maize')}
                      className={`flex items-center gap-3 px-4 py-3 rounded-lg border text-left transition-all duration-150 cursor-pointer ${cropType === 'maize' ? 'bg-brand-green text-brand-cream border-brand-green shadow-xs' : 'bg-white text-brand-text border-brand-green/10'}`}
                    >
                      <span className="text-xl">🌽</span>
                      <span className="text-xs font-bold">{t.results.calcMaize}</span>
                    </button>

                  </div>
                </div>

                {/* Acres Selector */}
                <div className="flex flex-col justify-center">
                  <div className="flex justify-between items-center mb-2">
                    <label className="text-xs font-bold text-brand-text uppercase tracking-wider">
                      {t.results.calcAcreLabel}
                    </label>
                    <span className="text-lg font-black text-brand-green font-mono">{farmAcres} Acres</span>
                  </div>
                  <input 
                    type="range" 
                    min="1" 
                    max="50" 
                    value={farmAcres} 
                    onChange={(e) => setFarmAcres(parseInt(e.target.value))}
                    className="w-full h-2 bg-brand-green-light rounded-lg appearance-none cursor-pointer accent-brand-green"
                  />
                  <div className="flex justify-between text-[10px] text-brand-muted mt-2">
                    <span>1 Acre</span>
                    <span>25 Acres</span>
                    <span>50 Acres</span>
                  </div>

                  <div className="mt-6 p-4 rounded-lg bg-white border border-brand-green/10 flex items-start gap-2.5">
                    <AlertCircle className="w-5 h-5 text-brand-amber shrink-0" />
                    <p className="text-[11px] text-brand-muted leading-relaxed">
                      {lang === 'en' 
                        ? 'Estimates are based on consistent field output from East African smart-monitored agricultural zones in the Mara Region.'
                        : 'Makadirio yanatokana na matokeo halisi ya kilimo hapa Afrika Mashariki katika kanda ya Mkoa wa Mara.'
                      }
                    </p>
                  </div>
                </div>
              </div>

              {/* Dynamic Benefits calculated live */}
              <div className="border-t border-brand-green/10 pt-6">
                <h4 className="text-xs font-bold text-brand-dark uppercase tracking-wider mb-4">{t.results.calcResultsTitle}</h4>
                
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="bg-white p-4 rounded-lg border border-brand-green/15">
                    <div className="text-[10px] uppercase font-bold text-brand-muted">{t.results.estWaterSaved}</div>
                    <div className="text-xl font-black text-brand-green font-mono mt-1">{calculatedSavings.waterSaved} L</div>
                  </div>
                  <div className="bg-white p-4 rounded-lg border border-brand-green/15">
                    <div className="text-[10px] uppercase font-bold text-brand-muted">{t.results.estYieldIncrease}</div>
                    <div className="text-xl font-black text-brand-green font-mono mt-1">+{calculatedSavings.yieldIncrease} Kg</div>
                  </div>
                  <div className="bg-white p-4 rounded-lg border border-brand-green/15">
                    <div className="text-[10px] uppercase font-bold text-brand-muted">{t.results.estLaborReduction}</div>
                    <div className="text-xl font-black text-brand-green font-mono mt-1">{calculatedSavings.laborSaved} Hours</div>
                  </div>
                  <div className="bg-brand-green-light p-4 rounded-lg border border-brand-green/20">
                    <div className="text-[10px] uppercase font-bold text-brand-green">{t.results.revenueBoost}</div>
                    <div className="text-xl font-black text-brand-amber font-mono mt-1">
                      {lang === 'en' ? `$${calculatedSavings.revenueUsd}` : `TZS ${calculatedSavings.revenueTzs}`}
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Display list of proven outcomes */}
            <div className="lg:col-span-5 flex flex-col gap-6">
              
              <div className="flex gap-4">
                <div className="w-8 h-8 rounded-full bg-brand-green-light flex items-center justify-center shrink-0">
                  <CheckCircle2 className="w-5 h-5 text-brand-green" />
                </div>
                <div>
                  <h3 className="text-base font-bold text-brand-dark mb-1">{t.results.items.health.title}</h3>
                  <p className="text-sm text-brand-muted leading-relaxed">{t.results.items.health.desc}</p>
                </div>
              </div>

              <div className="flex gap-4">
                <div className="w-8 h-8 rounded-full bg-brand-green-light flex items-center justify-center shrink-0">
                  <CheckCircle2 className="w-5 h-5 text-brand-green" />
                </div>
                <div>
                  <h3 className="text-base font-bold text-brand-dark mb-1">{t.results.items.productivity.title}</h3>
                  <p className="text-sm text-brand-muted leading-relaxed">{t.results.items.productivity.desc}</p>
                </div>
              </div>

              <div className="flex gap-4">
                <div className="w-8 h-8 rounded-full bg-brand-green-light flex items-center justify-center shrink-0">
                  <CheckCircle2 className="w-5 h-5 text-brand-green" />
                </div>
                <div>
                  <h3 className="text-base font-bold text-brand-dark mb-1">{t.results.items.usage.title}</h3>
                  <p className="text-sm text-brand-muted leading-relaxed">{t.results.items.usage.desc}</p>
                </div>
              </div>

              <div className="flex gap-4">
                <div className="w-8 h-8 rounded-full bg-brand-green-light flex items-center justify-center shrink-0">
                  <CheckCircle2 className="w-5 h-5 text-brand-green" />
                </div>
                <div>
                  <h3 className="text-base font-bold text-brand-dark mb-1">{t.results.items.management.title}</h3>
                  <p className="text-sm text-brand-muted leading-relaxed">{t.results.items.management.desc}</p>
                </div>
              </div>

            </div>

          </div>

          {/* Premium Watermarked Images showcase of African farming */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            <WatermarkImage 
              src="https://images.unsplash.com/photo-1592417817098-8f3d6eb19675?auto=format&fit=crop&q=80&w=800" 
              alt="Drip pipe irrigation" 
              className="h-64"
            />
            <WatermarkImage 
              src="https://images.unsplash.com/photo-1592841200221-a6898f307bac?auto=format&fit=crop&q=80&w=800" 
              alt="Healthy yield tomatoes" 
              className="h-64"
            />
            <WatermarkImage 
              src="https://images.unsplash.com/photo-1530595467537-0b5996c41f2d?auto=format&fit=crop&q=80&w=800" 
              alt="Maize field sprinkler" 
              className="h-64"
            />
          </div>

        </div>
      </section>

      {/* WHY CHOOSE BHT AGROSMART SECTION */}
      <section id="why-us" className="py-20 md:py-28 bg-brand-cream/30 border-t border-b border-brand-green/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="text-center max-w-3xl mx-auto mb-16">
            <span className="text-brand-green font-extrabold text-xs uppercase tracking-widest">{t.whyUs.label}</span>
            <h2 className="text-3xl sm:text-4xl font-serif font-black text-brand-dark mt-2 mb-4 leading-tight">
              {t.whyUs.title}
            </h2>
            <p className="text-base text-brand-muted font-medium">
              {t.whyUs.subheadline}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            
            {/* Why Point 1 */}
            <div className="bg-white p-8 rounded-xl border border-brand-green/10 shadow-xs">
              <div className="flex items-center gap-3 mb-4">
                <div className="p-2 rounded-lg bg-brand-green-light text-brand-green">
                  <Award className="w-5 h-5" />
                </div>
                <h3 className="font-bold text-brand-dark leading-tight">{t.whyUs.items.installation.title}</h3>
              </div>
              <p className="text-xs sm:text-sm text-brand-muted leading-relaxed">{t.whyUs.items.installation.desc}</p>
            </div>

            {/* Why Point 2 */}
            <div className="bg-white p-8 rounded-xl border border-brand-green/10 shadow-xs">
              <div className="flex items-center gap-3 mb-4">
                <div className="p-2 rounded-lg bg-brand-green-light text-brand-green">
                  <Settings className="w-5 h-5 animate-spin-slow" />
                </div>
                <h3 className="font-bold text-brand-dark leading-tight">{t.whyUs.items.solutions.title}</h3>
              </div>
              <p className="text-xs sm:text-sm text-brand-muted leading-relaxed">{t.whyUs.items.solutions.desc}</p>
            </div>

            {/* Why Point 3 */}
            <div className="bg-white p-8 rounded-xl border border-brand-green/10 shadow-xs">
              <div className="flex items-center gap-3 mb-4">
                <div className="p-2 rounded-lg bg-brand-green-light text-brand-green">
                  <HelpCircle className="w-5 h-5" />
                </div>
                <h3 className="font-bold text-brand-dark leading-tight">{t.whyUs.items.support.title}</h3>
              </div>
              <p className="text-xs sm:text-sm text-brand-muted leading-relaxed">{t.whyUs.items.support.desc}</p>
            </div>

            {/* Why Point 4 */}
            <div className="bg-white p-8 rounded-xl border border-brand-green/10 shadow-xs">
              <div className="flex items-center gap-3 mb-4">
                <div className="p-2 rounded-lg bg-brand-green-light text-brand-green">
                  <ShieldCheck className="w-5 h-5" />
                </div>
                <h3 className="font-bold text-brand-dark leading-tight">{t.whyUs.items.reliability.title}</h3>
              </div>
              <p className="text-xs sm:text-sm text-brand-muted leading-relaxed">{t.whyUs.items.reliability.desc}</p>
            </div>

            {/* Why Point 5 */}
            <div className="bg-white p-8 rounded-xl border border-brand-green/10 shadow-xs">
              <div className="flex items-center gap-3 mb-4">
                <div className="p-2 rounded-lg bg-brand-green-light text-brand-green">
                  <Globe className="w-5 h-5" />
                </div>
                <h3 className="font-bold text-brand-dark leading-tight">{t.whyUs.items.expertise.title}</h3>
              </div>
              <p className="text-xs sm:text-sm text-brand-muted leading-relaxed">{t.whyUs.items.expertise.desc}</p>
            </div>

            {/* Professionalism Certification Box */}
            <div className="bg-brand-dark p-8 rounded-xl relative overflow-hidden flex flex-col justify-between">
              <div className="absolute top-0 right-0 w-24 h-24 bg-brand-amber/10 rounded-full blur-xl pointer-events-none" />
              <div>
                <h4 className="text-brand-cream text-lg font-serif font-black mb-2">BHT AgroSmart</h4>
                <p className="text-brand-cream/80 text-xs leading-relaxed">
                  {lang === 'en' 
                    ? 'Engineered locally in Kitongoji cha Matamankwe Senta, Kata ya Susuni, Tarime, Mara region, Tanzania.'
                    : 'Kazi zetu zinathibitishwa na kukidhi viwango vyote vya ubunifu wa miradi ya kisasa ya kilimo.'
                  }
                </p>
              </div>
              <div className="mt-6 flex items-center justify-between text-brand-amber text-xs font-bold font-mono">
                <span>INTELLECTUAL PROPERTY PROTECTED</span>
                <Lock className="w-4 h-4" />
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* SALES ORIENTED CALL TO ACTION (Switches dynamically) */}
      <section className="relative overflow-hidden py-16 md:py-24 bg-brand-dark text-white text-center">
        
        {/* Subtle decorative crop silhouette */}
        <div className="absolute inset-0 bg-[radial-gradient(#FAF6EF_1.2px,transparent_1.2px)] opacity-[0.05] [background-size:32px_32px] pointer-events-none" />
        
        <div className="relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-serif font-black tracking-tight text-brand-cream mb-6">
            {t.cta.headline}
          </h2>
          <p className="text-base sm:text-lg text-brand-cream/85 leading-relaxed max-w-2xl mx-auto mb-10">
            {t.cta.subheadline}
          </p>

          <div className="flex flex-wrap justify-center gap-4">
            <a 
              href="#contact" 
              className="px-8 py-4 bg-brand-green hover:bg-brand-green-mid text-brand-cream font-bold rounded-lg transition-transform active:scale-95 shadow-md"
            >
              {t.cta.contactBtn}
            </a>
            <a 
              href="#contact" 
              className="px-8 py-4 bg-brand-amber hover:bg-amber-600 text-brand-cream font-bold rounded-lg transition-transform active:scale-95 shadow-md"
            >
              {t.cta.quoteBtn}
            </a>
            <a 
              href="#contact" 
              className="px-8 py-4 border border-brand-cream/30 hover:bg-white/10 text-brand-cream rounded-lg transition-colors"
            >
              {t.cta.bookBtn}
            </a>
          </div>
        </div>
      </section>

      {/* HIGHLY VISIBLE CONTACT SECTION WITH REAL PERSISTED RECORD DATA */}
      <section id="contact" className="py-20 md:py-28 bg-brand-cream/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="text-center max-w-3xl mx-auto mb-16">
            <span className="text-brand-green font-extrabold text-xs uppercase tracking-widest">{t.contact.label}</span>
            <h2 className="text-3xl sm:text-4xl font-serif font-black text-brand-dark mt-2 mb-4 leading-tight">
              {t.contact.title}
            </h2>
            <p className="text-base text-brand-muted font-medium">
              {t.contact.subheadline}
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            
            {/* Contact details Card Layout */}
            <div className="lg:col-span-5 space-y-6">
              <div className="bg-white p-6 rounded-xl border border-brand-green/10 shadow-xs space-y-5">
                
                {/* Contact info items */}
                <div className="flex items-start gap-4">
                  <div className="p-2.5 rounded-lg bg-brand-green-light text-brand-green shrink-0">
                    <User className="w-5 h-5" />
                  </div>
                  <div>
                    <label className="text-[10px] text-brand-muted uppercase font-bold tracking-wider">{t.contact.nameLabel}</label>
                    <div className="text-sm font-bold text-brand-dark">Bahati Hassan</div>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="p-2.5 rounded-lg bg-brand-green-light text-brand-green shrink-0">
                    <FileText className="w-5 h-5" />
                  </div>
                  <div>
                    <label className="text-[10px] text-brand-muted uppercase font-bold tracking-wider">{t.contact.orgLabel}</label>
                    <div className="text-sm font-bold text-brand-dark">BHT AgroSmart Ltd</div>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="p-2.5 rounded-lg bg-brand-green-light text-brand-green shrink-0">
                    <MapPin className="w-5 h-5" />
                  </div>
                  <div>
                    <label className="text-[10px] text-brand-muted uppercase font-bold tracking-wider">{t.contact.locationLabel}</label>
                    <div className="text-xs sm:text-sm font-bold text-brand-dark">Kitongoji cha Matamankwe Senta, Kata ya Susuni, Tarime, Mkoa wa Mara, Tanzania 🇹🇿</div>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="p-2.5 rounded-lg bg-brand-green-light text-brand-green shrink-0">
                    <Mail className="w-5 h-5" />
                  </div>
                  <div>
                    <label className="text-[10px] text-brand-muted uppercase font-bold tracking-wider">{t.contact.emailLabel}</label>
                    <div className="text-sm font-bold text-brand-dark select-all">bahatihassan29@gmail.com</div>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="p-2.5 rounded-lg bg-brand-green-light text-brand-green shrink-0">
                    <Globe className="w-5 h-5" />
                  </div>
                  <div>
                    <label className="text-[10px] text-brand-muted uppercase font-bold tracking-wider">{t.contact.territoryLabel}</label>
                    <div className="text-xs sm:text-sm font-bold text-brand-dark">Tanzania / East Africa Regional Delivery</div>
                  </div>
                </div>

              </div>

              {/* Watermarked Imagery illustrative box */}
              <WatermarkImage 
                src="https://images.unsplash.com/photo-1589923188900-85dae523342b?auto=format&fit=crop&q=80&w=800" 
                alt="Agritech Professional examination" 
                className="h-56"
              />

              {/* Submitted Inquiries List (Persisted State Area - Premium feature) */}
              {submittedInquiries.length > 0 && (
                <div className="bg-white p-6 rounded-lg border border-brand-green/20 shadow-sm mt-6">
                  <div className="flex items-center justify-between pb-3 mb-4 border-b border-brand-green/10">
                    <h4 className="text-xs font-bold text-brand-dark uppercase tracking-wider">
                      {lang === 'en' ? 'My Requested Quotes' : 'Maombi Yangu yaliyotumwa'} ({submittedInquiries.length})
                    </h4>
                    <button 
                      onClick={clearSubmissions}
                      className="text-[10px] text-red-600 hover:text-red-800 font-bold border border-red-200 hover:border-red-400 px-2 py-0.5 rounded-sm"
                    >
                      {lang === 'en' ? 'Clear History' : 'Futa'}
                    </button>
                  </div>
                  
                  <div className="max-h-48 overflow-y-auto space-y-3 pr-2 scrollbar-thin">
                    {submittedInquiries.map((inq) => (
                      <div key={inq.id} className="text-xs bg-brand-cream/30 p-2.5 rounded border border-brand-green/5 space-y-1">
                        <div className="flex justify-between font-bold text-brand-dark">
                          <span>{inq.name}</span>
                          <span className="text-[9px] text-brand-amber text-right font-mono bg-brand-amber-light px-1 rounded">{inq.serviceType}</span>
                        </div>
                        <p className="text-brand-muted">Phone: {inq.phone} | Size: {inq.acres} Acres</p>
                        <p className="text-brand-muted italic mt-1 font-mono text-[10px]">Date: {inq.dateString}</p>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* Interactive Request Form, completely non-tech, purely benefits & sales oriented */}
            <div className="lg:col-span-7 bg-white p-8 rounded-2xl border border-brand-green/10 shadow-md">
              <h3 className="text-xl font-bold text-brand-dark font-serif mb-2">{t.contact.formTitle}</h3>
              <p className="text-xs text-brand-muted mb-6">
                {lang === 'en' 
                  ? 'Request custom water distribution layouts or pricing models. Our agricultural planners compile customized proposals aligned direct to your output targets.'
                  : 'Omba usakinishaji wa mfumo wa umwagiliaji au makadirio thabiti ya bei kwa rasilimali na ukubwa wa shamba lako.'
                }
              </p>

              {formSubmitted ? (
                <motion.div 
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="bg-brand-green-light border border-brand-green/20 p-6 rounded-lg text-center my-8"
                >
                  <CheckCircle2 className="w-12 h-12 text-brand-green mx-auto mb-4" />
                  <h4 className="text-lg font-bold text-brand-dark mb-2">
                    {lang === 'en' ? 'Submission Received!' : 'Maombi Yamerekodiwa Kazi!'}
                  </h4>
                  <p className="text-xs leading-relaxed text-brand-muted max-w-md mx-auto mb-6">
                    {t.contact.successAlert}
                  </p>
                  <button 
                    onClick={() => setFormDataSubmitted(false)}
                    className="px-4 py-2 bg-brand-green text-brand-cream text-xs font-bold rounded-lg"
                  >
                    {lang === 'en' ? 'Send Another Inquiry' : 'Tuma Ombi Jingine'}
                  </button>
                </motion.div>
              ) : (
                <form onSubmit={handleFormSubmit} className="space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    
                    <div>
                      <label className="block text-[10px] font-bold text-brand-text uppercase tracking-wider mb-1.5">{t.contact.fieldName} *</label>
                      <input 
                        type="text" 
                        name="name"
                        value={formData.name}
                        onChange={handleFormChange}
                        required
                        placeholder="John Doe / Matamankwe Farm Ltd"
                        className="w-full bg-brand-cream/30 border border-brand-green/20 rounded-lg p-2.5 text-xs text-brand-text placeholder-brand-muted/50 focus:outline-none focus:border-brand-green transition-colors"
                      />
                    </div>

                    <div>
                      <label className="block text-[10px] font-bold text-brand-text uppercase tracking-wider mb-1.5">{t.contact.fieldEmail}</label>
                      <input 
                        type="email" 
                        name="email"
                        value={formData.email}
                        onChange={handleFormChange}
                        placeholder="yourname@gmail.com"
                        className="w-full bg-brand-cream/30 border border-brand-green/20 rounded-lg p-2.5 text-xs text-brand-text placeholder-brand-muted/50 focus:outline-none focus:border-brand-green transition-colors"
                      />
                    </div>

                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    
                    <div>
                      <label className="block text-[10px] font-bold text-brand-text uppercase tracking-wider mb-1.5">{t.contact.fieldPhone} *</label>
                      <input 
                        type="tel" 
                        name="phone"
                        value={formData.phone}
                        onChange={handleFormChange}
                        required
                        placeholder="+255 7XX XXX XXX"
                        className="w-full bg-brand-cream/30 border border-brand-green/20 rounded-lg p-2.5 text-xs text-brand-text placeholder-brand-muted/50 focus:outline-none focus:border-brand-green transition-colors"
                      />
                    </div>

                    <div>
                      <label className="block text-[10px] font-bold text-brand-text uppercase tracking-wider mb-1.5">{t.contact.fieldServiceType}</label>
                      <select 
                        name="serviceType"
                        value={formData.serviceType}
                        onChange={handleFormChange}
                        className="w-full bg-brand-cream/30 border border-brand-green/20 rounded-lg p-2.5 text-xs text-brand-text focus:outline-none focus:border-brand-green transition-colors"
                      >
                        <option value="installation">{t.contact.srvInstallation}</option>
                        <option value="quotation">{t.contact.srvQuotation}</option>
                        <option value="assessment">{t.contact.srvAssessment}</option>
                        <option value="customized">{t.contact.srvCustomized}</option>
                      </select>
                    </div>

                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    
                    <div>
                      <label className="block text-[10px] font-bold text-brand-text uppercase tracking-wider mb-1.5">{t.contact.fieldFarmSize}</label>
                      <input 
                        type="number" 
                        name="acres"
                        value={formData.acres}
                        onChange={handleFormChange}
                        min="1"
                        max="1000"
                        className="w-full bg-brand-cream/30 border border-brand-green/20 rounded-lg p-2.5 text-xs text-brand-text focus:outline-none focus:border-brand-green transition-colors"
                      />
                    </div>

                    <div>
                      <label className="block text-[10px] font-bold text-brand-text uppercase tracking-wider mb-1.5">{t.contact.fieldCropType}</label>
                      <input 
                        type="text" 
                        name="crop"
                        value={formData.crop}
                        onChange={handleFormChange}
                        placeholder={lang === 'en' ? 'Tomatoes, Maize, Okra...' : 'Nyanya, Bamia, Mahindi...'}
                        className="w-full bg-brand-cream/30 border border-brand-green/20 rounded-lg p-2.5 text-xs text-brand-text placeholder-brand-muted/50 focus:outline-none focus:border-brand-green transition-colors"
                      />
                    </div>

                  </div>

                  <div>
                    <label className="block text-[10px] font-bold text-brand-text uppercase tracking-wider mb-1.5">{t.contact.fieldMessage}</label>
                    <textarea 
                      name="message"
                      value={formData.message}
                      onChange={handleFormChange}
                      rows={3}
                      placeholder={lang === 'en' ? 'Write any queries here...' : 'Fafanua mahitaji yako hapa...'}
                      className="w-full bg-brand-cream/30 border border-brand-green/20 rounded-lg p-2.5 text-xs text-brand-text placeholder-brand-muted/50 focus:outline-none focus:border-brand-green transition-colors resize-none"
                    />
                  </div>

                  <button 
                    type="submit" 
                    className="w-full text-center py-3 bg-brand-green hover:bg-brand-green-mid text-brand-cream text-xs font-black uppercase tracking-wider rounded-lg shadow-sm hover:shadow-md cursor-pointer transition-shadow"
                  >
                    {t.contact.btnSubmit}
                  </button>
                </form>
              )}

            </div>

          </div>
        </div>
      </section>

      {/* PERSISTENT BRAND FOOTER */}
      <footer className="bg-brand-dark text-white pt-16 pb-8 border-t border-brand-green/20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 pb-12 mb-8 border-b border-white/10">
            
            {/* Branding detail */}
            <div className="space-y-4">
              <span className="font-serif text-2xl font-black text-brand-cream flex items-center">
                {t.navLogo}
                <span className="text-brand-amber font-sans font-medium text-lg ml-0.5">
                  {t.navLogoSpan}
                </span>
              </span>
              <p className="text-xs text-brand-cream/70 leading-relaxed">
                {t.footer.subtext}
              </p>
              <div className="text-[10px] uppercase font-mono tracking-widest text-brand-amber/80 font-bold">
                EAST AFRICA REGION
              </div>
            </div>

            {/* Links Block 1 */}
            <div>
              <h4 className="text-xs uppercase font-extrabold text-brand-cream/90 tracking-wider mb-4">{t.footer.navHead}</h4>
              <ul className="space-y-2">
                <li><a href="#benefits" className="text-xs text-brand-cream/70 hover:text-brand-amber transition-colors">{t.navLinks.benefits}</a></li>
                <li><a href="#services" className="text-xs text-brand-cream/70 hover:text-brand-amber transition-colors">{t.navLinks.services}</a></li>
                <li><a href="#results" className="text-xs text-brand-cream/70 hover:text-brand-amber transition-colors">{t.navLinks.results}</a></li>
                <li><a href="#why-us" className="text-xs text-brand-cream/70 hover:text-brand-amber transition-colors">{t.navLinks.whyUs}</a></li>
                <li><a href="#contact" className="text-xs text-brand-cream/70 hover:text-brand-amber transition-colors">{t.navLinks.contact}</a></li>
              </ul>
            </div>

            {/* Links Block 2 */}
            <div>
              <h4 className="text-xs uppercase font-extrabold text-brand-cream/90 tracking-wider mb-4">{t.footer.cropsHead}</h4>
              <ul className="space-y-2">
                <li><span className="text-xs text-brand-cream/70 block">Tomatoes Tomato Systems</span></li>
                <li><span className="text-xs text-brand-cream/70 block">Bamia/Okra Crop Hydration</span></li>
                <li><span className="text-xs text-brand-cream/70 block">Maize Agriculture Watering</span></li>
                <li><span className="text-xs text-brand-cream/70 block">Multi-Zone Dynamic Setup</span></li>
              </ul>
            </div>

            {/* Principal Location Office info */}
            <div>
              <h4 className="text-xs uppercase font-extrabold text-brand-cream/90 tracking-wider mb-4">{lang === 'en' ? 'Direct Contact' : 'Njia za Simu'}</h4>
              <p className="text-xs text-brand-cream/70 leading-relaxed mb-3">
                bahatihassan29@gmail.com
              </p>
              <p className="text-xs text-brand-cream/70 leading-relaxed">
                Kitongoji cha Matamankwe Senta, Kata ya Susuni, Tarime, Mkoa wa Mara, Tanzania.
              </p>
            </div>

          </div>

          <div className="flex flex-col sm:flex-row justify-between items-center text-[10px] text-brand-cream/50 gap-4">
            <span>{t.footer.rights}</span>
            <span className="font-mono">Tarime, Mara, Tanzania 🇹🇿</span>
          </div>

        </div>
      </footer>

    </div>
  );
}
