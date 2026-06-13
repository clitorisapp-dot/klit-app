import React, { useState, useEffect } from 'react';
import { CyclePhaseType, User, DailyLog, Medication } from './types';
import { CYCLE_PHASES_DATA } from './data';
import { CYCLE_PHASES_DATA_EN } from './data_en';
import { translations, Language } from './translations';
import CycleSimulator from './components/CycleSimulator';
import SymptomReliefCard from './components/SymptomReliefCard';
import PhaseGuide from './components/PhaseGuide';
import AIAssistant from './components/AIAssistant';
import AuthPortal from './components/AuthPortal';
import DailyLogger from './components/DailyLogger';
import ChatRooms from './components/ChatRooms';
import MedicationTracker from './components/MedicationTracker';
import ArticlesList from './components/ArticlesList';
import VitalsAnalytics from './components/VitalsAnalytics';
import WellnessReliefPlayer from './components/WellnessReliefPlayer';
import SubscriptionModal from './components/SubscriptionModal';
import logoImg from './logo.png';

import { 
  Heart, 
  Sparkles, 
  Calendar, 
  BookOpen, 
  User as UserIcon, 
  CheckCircle, 
  Settings, 
  Pill, 
  LogOut, 
  Trash2, 
  FileDown,
  MessageSquare,
  TrendingUp,
  Utensils,
  Crown
} from 'lucide-react';

export default function App() {
  // Navigation Tab State
  const [activeTab, setActiveTab] = useState<string>('home');

  // Language state
  const [lang, setLang] = useState<Language>(() => {
    return (localStorage.getItem('cycle_lang') as Language) || 'TR';
  });

  const t = (key: string, defaultVal?: string) => {
    return translations[lang][key] || defaultVal || key;
  };

  // Authentication State
  const [user, setUser] = useState<User | null>(null);

  // Cycle Parameters State (Controlled inside home view)
  const [activePhase, setActivePhase] = useState<CyclePhaseType>('menstruation');
  const [currentDay, setCurrentDay] = useState<number>(1);
  const [symptomHint, setSymptomHint] = useState<string>('');
  const [externalTriggerPrompt, setExternalTriggerPrompt] = useState<string>('');
  
  // Selected logger date
  const [selectedLoggerDateStr, setSelectedLoggerDateStr] = useState<string>(() => {
    return new Date().toISOString().split('T')[0];
  });

  // Trackers compliance helpers
  const [todayMeds, setTodayMeds] = useState<Medication[]>([]);
  const [dailyLogTrigger, setDailyLogTrigger] = useState<number>(0);

  // Profile configuration states
  const [profileName, setProfileName] = useState('');
  const [profileAge, setProfileAge] = useState(26);
  const [profileCycleLen, setProfileCycleLen] = useState(28);
  const [profilePeriodLen, setProfilePeriodLen] = useState(5);
  const [profileLastDate, setProfileLastDate] = useState('');

  // Safe confirmation systems
  const [showSignOutConfirm, setShowSignOutConfirm] = useState(false);
  const [showResetConfirm, setShowResetConfirm] = useState(false);
  const [showSubscription, setShowSubscription] = useState(false);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => {
      setToastMessage(null);
    }, 3000);
  };

  // Handle Browser/Hardware Back Button
  useEffect(() => {
    // Push a new state if the current tab differs from the history state
    if (!window.history.state || window.history.state.tab !== activeTab) {
      window.history.pushState({ tab: activeTab }, '', `?tab=${activeTab}`);
    }
  }, [activeTab]);

  useEffect(() => {
    const handlePopState = (event: PopStateEvent) => {
      if (event.state && event.state.tab) {
        setActiveTab(event.state.tab);
      } else {
        setActiveTab('home');
      }
    };

    window.addEventListener('popstate', handlePopState);
    
    if (!window.history.state) {
       window.history.replaceState({ tab: activeTab }, '', `?tab=${activeTab}`);
    }

    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  // Load User Configuration on mount
  useEffect(() => {
    const savedUser = localStorage.getItem('cycle_user');
    if (savedUser) {
      try {
        const parsed = JSON.parse(savedUser) as User;
        setUser(parsed);
        calculateAndSetTodayPhase(parsed);
      } catch (err) {
        console.error("User reading error:", err);
      }
    }
  }, []);

  // Fetch today's medications for home dashboard preview
  useEffect(() => {
    if (user) {
      const raw = localStorage.getItem('cycle_medication_list');
      if (raw) {
        try {
          const list = JSON.parse(raw) as Medication[];
          setTodayMeds(list);
        } catch (err) {
          console.error(err);
        }
      }
    }
  }, [user, activeTab, dailyLogTrigger]);

  useEffect(() => {
    if (user) {
      setProfileName(user.name);
      setProfileAge(user.age);
      setProfileCycleLen(user.cycleLength);
      setProfilePeriodLen(user.periodLength);
      setProfileLastDate(user.lastPeriodDate);
    }
  }, [user, activeTab]);

  const calculateAndSetTodayPhase = (u: User) => {
    const today = new Date();
    today.setHours(12, 0, 0, 0);

    const startRegl = new Date(u.lastPeriodDate);
    startRegl.setHours(12, 0, 0, 0);

    const diffTime = today.getTime() - startRegl.getTime();
    const diffDays = Math.floor(diffTime / (1000 * 60 * 60 * 24));

    const cycleDay = ((diffDays % u.cycleLength) + u.cycleLength) % u.cycleLength + 1;
    setCurrentDay(cycleDay);

    let phase: CyclePhaseType = 'menstruation';
    if (cycleDay <= u.periodLength) {
      phase = 'menstruation';
    } else if (cycleDay <= 13) {
      phase = 'follicular';
    } else if (cycleDay === 14) {
      phase = 'ovulatory';
    } else {
      phase = 'luteal';
    }
    setActivePhase(phase);
  };

  const handleLoginSuccess = (newUser: User) => {
    setUser(newUser);
    calculateAndSetTodayPhase(newUser);
    setActiveTab('home');
  };

  const activePhaseData = lang === 'EN' ? CYCLE_PHASES_DATA_EN[activePhase] : CYCLE_PHASES_DATA[activePhase];

  const handlePhaseCalculated = (phase: CyclePhaseType, day: number) => {
    setActivePhase(phase);
    setCurrentDay(day);
  };

  const getPhaseBorderColor = (phase: CyclePhaseType) => {
    if (activePhase === phase) {
      if (phase === 'menstruation') return 'border-rose-400 bg-rose-500/10';
      if (phase === 'follicular') return 'border-pink-400 bg-pink-500/10';
      if (phase === 'ovulatory') return 'border-amber-400 bg-amber-500/10';
      return 'border-indigo-400 bg-indigo-500/10';
    }
    return 'border-white/[0.05] bg-white/[0.01] hover:bg-white/[0.04]';
  };

  // Triggers chatbot message from symptom cards
  const handleSuggestFood = (food: string) => {
    setSymptomHint(food);
    setExternalTriggerPrompt(`Döngü fazım "${activePhaseData.title}" iken yaşadığım şikayetime özel önerdiğin "${food}" zengin besinini/reçetesini bana detaylıca açıklar mısın ve bunu nasıl yemeli, nelere dikkat etmeliyim? Ayrıca bu faza özel yememem gereken diğer gıdaları hatırlatır mısın?`);
  };

  const handleSuggestExercise = (exercise: string) => {
    setExternalTriggerPrompt(`Döngü fazım "${activePhaseData.title}" iken şikayetimi dindirmek için önerdiğin "${exercise}" aktivitesini nasıl yapmalıyım? Dikkat etmem gereken sakıncalı duruş veya egzersizler nelerdir?`);
  };

  const handleOpenLoggerForDay = (dateStr: string) => {
    setSelectedLoggerDateStr(dateStr);
    setActiveTab('logger');
  };

  const handleSaveProfile = (e: React.FormEvent) => {
    e.preventDefault();
    if (!user) return;

    const updatedUser: User = {
      ...user,
      name: profileName,
      age: Number(profileAge),
      cycleLength: Number(profileCycleLen),
      periodLength: Number(profilePeriodLen),
      lastPeriodDate: profileLastDate
    };

    localStorage.setItem('cycle_user', JSON.stringify(updatedUser));
    setUser(updatedUser);
    calculateAndSetTodayPhase(updatedUser);
    showToast(t('profileSaved'));
  };

  const handleSignOut = () => {
    setShowSignOutConfirm(true);
  };

  const handleClearAllStorage = () => {
    setShowResetConfirm(true);
  };

  // Check if today is logged
  const [isTodayLogged, setIsTodayLogged] = useState(false);
  const checkTodayLog = () => {
    const raw = localStorage.getItem('cycle_daily_logs');
    const todayStr = new Date().toISOString().split('T')[0];
    if (raw) {
      try {
        const dict = JSON.parse(raw);
        setIsTodayLogged(!!dict[todayStr]);
      } catch (err) {}
    }
  };
  
  useEffect(() => {
    checkTodayLog();
  }, [user, activeTab, dailyLogTrigger]);

  if (!user) {
    return <AuthPortal onLoginSuccess={handleLoginSuccess} lang={lang} setLang={setLang} />;
  }

  return (
    <div className="min-h-screen w-full bg-[#fcedeb] flex items-center justify-center p-0 md:p-6 selection:bg-[#c9536a]/15 font-sans relative overflow-hidden">
      
      {/* Background is clean and simple */}

      {/* App Container */}
      <div className="w-full h-screen md:h-[840px] md:max-w-[420px] md:rounded-[44px] bg-[#e6dad8] shadow-[0_24px_60px_rgba(43,27,30,0.22)] border-0 md:border-[10px] md:border-[#2b1b1e] relative overflow-hidden flex flex-col z-10">
        
        {/* iOS-Style Mock Status Bar */}
        <div className="hidden md:flex justify-between items-center px-6 pt-3.5 pb-1.5 text-[10px] font-bold text-[#6e585c]/85 select-none bg-transparent z-45 border-b border-black/[0.02]">
          <span>09:41</span>
          <div className="flex items-center gap-1.5">
            <div className="flex items-end gap-0.5 h-2">
              <div className="w-0.5 h-1 bg-[#6e585c]" />
              <div className="w-0.5 h-1.5 bg-[#6e585c]" />
              <div className="w-0.5 h-2 bg-[#6e585c]" />
              <div className="w-0.5 h-2.5 bg-[#6e585c]" />
            </div>
            <span className="text-[8px]">5G</span>
            <div className="w-5.5 h-2.5 border border-[#6e585c]/40 rounded-sm p-0.5 flex items-center">
              <div className="w-full h-full bg-[#6e585c] rounded-2xs" />
            </div>
          </div>
        </div>

        {/* Scrollable Container Wrapper for Mobile Layout */}
        <div className="flex-1 overflow-y-auto overflow-x-hidden relative flex flex-col pb-20 no-scrollbar z-20">
          


          {/* APP HEADER */}
          <header className="bg-transparent border-b border-black/[0.06] z-40">
            <div className="px-4 py-2.5 flex items-center justify-between">
              {/* Logo */}
              <div 
                onClick={() => setActiveTab('home')}
                className="flex items-center gap-2 cursor-pointer"
              >
                <img 
                  src={logoImg} 
                  alt="Clit" 
                  className="h-8 w-8 object-contain rounded-xl shadow border border-white/[0.05] bg-white/5 p-0.5"
                  referrerPolicy="no-referrer"
                />
                <div className="leading-tight">
                  <h1 className="font-serif text-xs font-extrabold tracking-tight">
                    {t('appName')}
                  </h1>
                  <p className="text-[#a89bc2] text-[8px] font-semibold">
                    {t('appSubtitle')}
                  </p>
                </div>
              </div>

              {/* Premium & Profile Widgets */}
              <div className="flex items-center gap-1.5">
                {!user.isPremium && (
                  <button 
                    onClick={() => setShowSubscription(true)}
                    className="bg-gradient-to-br from-amber-200 to-yellow-400 border border-yellow-500/30 p-1.5 rounded-lg flex items-center justify-center cursor-pointer shadow-sm animate-pulse hover:animate-none hover:scale-105 transition-all"
                    title={lang === 'EN' ? 'Upgrade to Premium' : 'Premium\'a Geç'}
                  >
                    <Crown className="w-3.5 h-3.5 text-amber-800" />
                  </button>
                )}
                <div 
                  onClick={() => setActiveTab('profile')}
                  className={`border px-2 py-0.5 rounded-lg flex items-center gap-1 cursor-pointer transition-all ${user.isPremium ? 'bg-gradient-to-r from-amber-100 to-yellow-200 border-yellow-400/50 shadow-sm' : 'bg-[#2b1b1e]/5 border-[#2b1b1e]/10 hover:bg-white/[0.08]'}`}
                >
                  <span className="text-xs select-none">{user.avatar}</span>
                  <span className="text-[9px] font-bold text-[#6e585c] truncate max-w-[65px]">{user.name.split(' ')[0]}</span>
                </div>
              </div>
            </div>
          </header>

          {/* MAIN BODY CONTEXT */}
          <div className="px-4 mt-3 relative z-10 space-y-4">
          
          {/* TAB 1: HOME PAGE DASHBOARD */}
          {activeTab === 'home' && (
            <div className="space-y-4 animate-fadeUp">
              
              {/* WHEEL & INTRO DETAILS PANEL */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 items-start">
                
                {/* Interactive Cycle Wheel */}
                <div className="bg-white/[0.045] border border-white/[0.08] rounded-2xl p-4 flex flex-col items-center justify-center text-center space-y-4">
                  <div>
                    <span className="text-[7px] bg-[#c9536a]/25 text-[#f0e6ff] border border-[#c9536a]/20 font-bold px-1.5 py-0.5 rounded uppercase tracking-wider block w-max mx-auto mb-1">
                      {lang === 'EN' ? 'INTERACTIVE CYCLE WHEEL' : 'ETKİLEŞİMLİ GÜNLÜK ÇARK'}
                    </span>
                    <h3 className="font-serif text-xs font-bold text-[#f0e6ff]">{lang === 'EN' ? 'Your Cycle Wheel' : 'Döngü Grafiğiniz'}</h3>
                  </div>

                  {/* Circular SVG Wheel */}
                  <div className="relative w-40 h-40 select-none">
                    <svg className="w-full h-full transform -rotate-90" viewBox="0 0 100 100">
                      <circle cx="50" cy="50" r="42" fill="transparent" stroke="rgba(255,255,255,0.03)" strokeWidth="6" />
                      
                      {/* Menstruation segment */}
                      <circle 
                        cx="50" cy="50" r="42" fill="transparent" 
                        stroke="#F43F5E" strokeWidth="8" 
                        strokeDasharray={`${((5) / 28) * 263.8} 263.8`} 
                        strokeDashoffset="0"
                        className="cursor-pointer hover:stroke-[10px] transition-all duration-300 opacity-60 hover:opacity-100"
                        onClick={() => handlePhaseCalculated('menstruation', 2)}
                      />

                      {/* Follicular segment */}
                      <circle 
                        cx="50" cy="50" r="42" fill="transparent" 
                        stroke="#EC4899" strokeWidth="8" 
                        strokeDasharray={`${((8) / 28) * 263.8} 263.8`} 
                        strokeDashoffset={`-${((5) / 28) * 263.8}`}
                        className="cursor-pointer hover:stroke-[10px] transition-all duration-300 opacity-60 hover:opacity-100"
                        onClick={() => handlePhaseCalculated('follicular', 8)}
                      />

                      {/* Ovulatory segment */}
                      <circle 
                        cx="50" cy="50" r="42" fill="transparent" 
                        stroke="#F59E0B" strokeWidth="8" 
                        strokeDasharray={`${((2) / 28) * 263.8} 263.8`} 
                        strokeDashoffset={`-${((13) / 28) * 263.8}`}
                        className="cursor-pointer hover:stroke-[10px] transition-all duration-300 opacity-60 hover:opacity-100"
                        onClick={() => handlePhaseCalculated('ovulatory', 14)}
                      />

                      {/* Luteal segment */}
                      <circle 
                        cx="50" cy="50" r="42" fill="transparent" 
                        stroke="#8B5CF6" strokeWidth="8" 
                        strokeDasharray={`${((13) / 28) * 263.8} 263.8`} 
                        strokeDashoffset={`-${((15) / 28) * 263.8}`}
                        className="cursor-pointer hover:stroke-[10px] transition-all duration-300 opacity-60 hover:opacity-100"
                        onClick={() => handlePhaseCalculated('luteal', 21)}
                      />

                      {/* Tracker Pointer */}
                      <circle 
                        cx={50 + 42 * Math.cos(((currentDay - 1) / 28) * 2 * Math.PI - Math.PI / 2)} 
                        cy={50 + 42 * Math.sin(((currentDay - 1) / 28) * 2 * Math.PI - Math.PI / 2)} 
                        r="3.5" 
                        fill="#c9536a" 
                        stroke="#FAF7F2" 
                        strokeWidth="2" 
                      />
                    </svg>

                    <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
                      <span className="text-xl font-extrabold text-[#c9536a] leading-none">{currentDay}</span>
                      <span className="text-[7px] font-extrabold text-[#7A6963] mt-0.5 tracking-wider leading-none">
                        {lang === 'EN' ? 'DAY' : 'GÜN'}
                      </span>
                    </div>
                  </div>

                  {/* 4 Phases select options */}
                  <div className="grid grid-cols-2 gap-1.5 w-full pt-1">
                    <button
                      onClick={() => handlePhaseCalculated('menstruation', 2)}
                      className={`p-2 rounded-xl border text-left text-xxs cursor-pointer transition-all ${getPhaseBorderColor('menstruation')}`}
                    >
                      <div className="flex items-center gap-1 font-bold text-rose-455 mb-0.5 text-[#F43F5E]">
                        <span className="w-1.5 h-1.5 rounded-full bg-rose-500"></span>
                        {lang === 'EN' ? 'Menstruation' : 'Regl (Kış)'}
                      </div>
                      <span className="text-[8px] text-[#a89bc2] block">
                        {lang === 'EN' ? 'Days 1-5' : '1.-5. Günler'}
                      </span>
                    </button>

                    <button
                      onClick={() => handlePhaseCalculated('follicular', 8)}
                      className={`p-2 rounded-xl border text-left text-xxs cursor-pointer transition-all ${getPhaseBorderColor('follicular')}`}
                    >
                      <div className="flex items-center gap-1 font-bold text-pink-455 mb-0.5 text-[#EC4899]">
                        <span className="w-1.5 h-1.5 rounded-full bg-pink-500"></span>
                        {lang === 'EN' ? 'Follicular' : 'Foliküler'}
                      </div>
                      <span className="text-[8px] text-[#a89bc2] block">
                        {lang === 'EN' ? 'Days 6-13' : '6.-13. Günler'}
                      </span>
                    </button>

                    <button
                      onClick={() => handlePhaseCalculated('ovulatory', 14)}
                      className={`p-2 rounded-xl border text-left text-xxs cursor-pointer transition-all ${getPhaseBorderColor('ovulatory')}`}
                    >
                      <div className="flex items-center gap-1 font-bold text-amber-500 mb-0.5 text-[#F59E0B]">
                        <span className="w-1.5 h-1.5 rounded-full bg-amber-500"></span>
                        {lang === 'EN' ? 'Ovulatory' : 'Ovülasyon'}
                      </div>
                      <span className="text-[8px] text-[#a89bc2] block">
                        {lang === 'EN' ? 'Day 14' : '14. Gün'}
                      </span>
                    </button>

                    <button
                      onClick={() => handlePhaseCalculated('luteal', 21)}
                      className={`p-2 rounded-xl border text-left text-xxs cursor-pointer transition-all ${getPhaseBorderColor('luteal')}`}
                    >
                      <div className="flex items-center gap-1 font-bold text-indigo-400 mb-0.5 text-[#8B5CF6]">
                        <span className="w-1.5 h-1.5 rounded-full bg-indigo-500"></span>
                        {lang === 'EN' ? 'Luteal' : 'Luteal (Güz)'}
                      </div>
                      <span className="text-[8px] text-[#a89bc2] block">
                        {lang === 'EN' ? 'Days 15-28' : '15.-28. Gün'}
                      </span>
                    </button>
                  </div>
                </div>

                {/* Predictor summary description */}
                <div className="md:col-span-2 space-y-4">
                  
                  <div className={`p-4 sm:p-5 rounded-2xl border border-white/[0.08] bg-white/[0.02] flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4`}>
                    <div className="space-y-1">
                      <span className="text-[8px] font-extrabold uppercase tracking-wider text-[#a89bc2] block">
                        {lang === 'EN' ? 'ACTIVE PHASE INFORMATION & HORMONES' : 'AKTİF EVRE BİLGİ VE HORMONLAR'}
                      </span>
                      
                      <div className="flex items-center gap-1.5">
                        <h2 className="font-serif text-sm sm:text-base font-extrabold text-white">
                          {activePhaseData.title}
                        </h2>
                        <span className="text-[9px] bg-white/[0.04] border border-white/[0.08] font-bold px-1.5 py-0.5 text-white rounded">
                          {activePhaseData.days}
                        </span>
                      </div>

                      <p className="font-serif font-semibold italic text-[#a89bc2] text-[10px]">
                        "{activePhaseData.subtitle}"
                      </p>

                      <p className="text-[10px] text-[#a89bc2] leading-normal max-w-xl">
                        {activePhaseData.summary}
                      </p>
                    </div>

                    {/* Hormonal level status meter */}
                    <div className="bg-white/[0.02] border border-white/[0.04] p-3 rounded-xl text-left w-full sm:w-44 flex flex-col justify-between shrink-0">
                      <div className="text-[8px] font-bold text-[#a89bc2] uppercase tracking-wide">
                        {lang === 'EN' ? 'ACTIVE PEAK RATIOS' : 'BASINÇ EXTREM PEAK'}
                      </div>
                      <p className="text-[9px] font-bold text-[#f0e6ff] leading-snug mt-0.5 mb-1.5 truncate">
                        {activePhaseData.hormones}
                      </p>
                      <div className="h-1 w-full bg-white/[0.05] rounded-full overflow-hidden flex">
                        {activePhase === 'menstruation' && <div className="bg-rose-500 h-full w-2/12"></div>}
                        {activePhase === 'follicular' && <div className="bg-pink-500 h-full w-8/12"></div>}
                        {activePhase === 'ovulatory' && <div className="bg-amber-500 h-full w-full"></div>}
                        {activePhase === 'luteal' && <div className="bg-indigo-500 h-full w-5/12"></div>}
                      </div>
                    </div>
                  </div>

                </div>
              </div>

              {/* INTEGRATED TODAY LOGGER (REQUEST: "ana sayfada gün kayıt olmaın") */}
              <section className="py-4.5 border-y border-black/[0.08] grid grid-cols-1 md:grid-cols-4 gap-4 items-center">
                <div className="md:col-span-2 space-y-0.5">
                  <span className="text-[8px] font-bold text-[#c9536a] uppercase tracking-wider block">
                    {lang === 'EN' ? "TODAY'S DAILY LOG" : "BUGÜNKÜ GÜNLÜK TAKİP"}
                  </span>
                  <h4 className="font-serif text-xs font-bold text-[#2b1b1e]">
                    {new Date().toLocaleDateString(lang === 'EN' ? 'en-US' : 'tr-TR', { day: 'numeric', month: 'long', year: 'numeric' })} {lang === 'EN' ? 'Journal' : 'Günlüğü'}
                  </h4>
                  <p className="text-[10px] text-[#6e585c] leading-normal">
                    {lang === 'EN' 
                      ? 'Boost your cycle precision by logging water intake, pain thresholds, and physical symptoms daily.'
                      : 'Bugünkü su tüketimi, ağrı eşiği ve fiziksel belirtilerinizi günlüğe yazarak döngü isabetinizi artırın.'
                    }
                  </p>
                </div>

                <div className="md:col-span-1 text-center md:text-left">
                  {isTodayLogged ? (
                    <span className="inline-flex items-center gap-1 bg-emerald-500/10 border border-emerald-500/20 text-emerald-700 text-[9px] font-bold px-2.5 py-1 rounded-full uppercase">
                      <CheckCircle className="w-3.5 h-3.5 text-emerald-600" />
                      <span>{lang === 'EN' ? 'Logged Today' : 'Bugün Kaydedildi'}</span>
                    </span>
                  ) : (
                    <span className="inline-flex items-center gap-1 bg-rose-500/10 border border-rose-500/20 text-rose-700 text-[9px] font-bold px-2.5 py-1 rounded-full uppercase">
                      <span>{lang === 'EN' ? 'No Log Yet' : 'Kayıt Girilmedi'}</span>
                    </span>
                  )}
                </div>

                <div className="md:col-span-1 flex justify-end">
                  <button
                    onClick={() => handleOpenLoggerForDay(new Date().toISOString().split('T')[0])}
                    className="w-full md:w-auto bg-[#c9536a] hover:bg-[#e4728b] text-white text-[10px] font-bold px-3 py-2 rounded-lg flex items-center justify-center gap-1 cursor-pointer transition-all shadow"
                  >
                    <Calendar className="w-3.5 h-3.5 text-white" />
                    <span>{lang === 'EN' ? "Write Today's Log" : "Hemen Günlüğü Yaz"}</span>
                  </button>
                </div>
              </section>



              {/* GENERAL VITALS & TREND ANALYTICS COMPONENT */}
              <section className="pt-4.5 border-t border-black/[0.08] space-y-4">
                <div className="flex items-center justify-between pb-1.5 border-b border-black/[0.05]">
                  <div className="flex items-center gap-2">
                    <TrendingUp className="w-4 h-4 text-[#c9536a]" />
                    <h3 className="font-serif text-xs font-bold text-[#2b1b1e]">
                      {lang === 'EN' ? 'Real-Time Health & Cycle Statistics' : 'Anlık Sağlık & Döngü İstatistikleri'}
                    </h3>
                  </div>
                  <button 
                    onClick={() => setActiveTab('analytics')}
                    className="text-[8px] font-extrabold text-[#c9536a] hover:text-[#e4728b] uppercase tracking-wider underline cursor-pointer"
                  >
                    {lang === 'EN' ? 'Open Detailed Analytics Report →' : 'Detaylı Analiz Raporunu Aç →'}
                  </button>
                </div>
                
                <VitalsAnalytics user={user} trigger={dailyLogTrigger} lang={lang} />
              </section>



            </div>
          )}

          {/* TAB: YEMEK VE EGZERSİZ (WELLNESS) */}
          {activeTab === 'wellness' && (
            <div className="space-y-4 animate-fadeUp">
              
              {/* Header card */}
              <div className="bg-white/[0.045] p-5 rounded-2xl border border-white/[0.08] relative overflow-hidden">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-[#70c1b3]/10 text-[#70c1b3] border border-[#70c1b3]/20 rounded-xl flex items-center justify-center text-lg shadow">
                    🥑
                  </div>
                  <div>
                    <h3 className="font-serif text-sm sm:text-base font-bold text-white">
                      {lang === 'EN' ? 'Nutrition & Exercise Planner' : 'Yemek & Egzersiz Planlayıcısı'}
                    </h3>
                    <p className="text-[10px] text-[#a89bc2] leading-relaxed max-w-xl text-left">
                      {lang === 'EN'
                        ? 'Your ideal nutrition and fitness guide specifically curated for your active cycle phase with natural cramps relief dishes & herbal tea recipes.'
                        : 'Doğal adet sancısı giderici yemek & bitki çayı reçeteleri ile aktif döngü evrenize özel kurgulanmış ideal beslenme ve egzersiz rehberiniz.'
                      }
                    </p>
                  </div>
                </div>
              </div>
              
              {/* INTERACTIVE RELIEF PLAYER & AUDIO SYNTHESIZER (Frame 11 inspired) */}
              <section className="bg-white/[0.025] p-4 border border-white/[0.07] rounded-2xl space-y-3">
                <div className="flex items-center gap-2 pb-1.5 border-b border-white/[0.06]">
                  <Sparkles className="w-4 h-4 text-[#74b2e6]" />
                  <h3 className="font-serif text-xs font-bold text-[#ecf5f2]">
                    {lang === 'EN' ? 'Interactive Relief Player & Sound Therapy' : 'İnteraktif Sancı Giderici & Ses Terapisi Seansı'}
                  </h3>
                </div>
                <WellnessReliefPlayer lang={lang} />
              </section>

              {/* Two Column Layout on Desktop */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 items-start">
                
                {/* Symptom relief recipes card */}
                <div className="md:col-span-1 space-y-4">
                  <SymptomReliefCard 
                    lang={lang}
                    onSuggestFood={(food) => {
                      handleSuggestFood(food);
                      setActiveTab('oris'); // switch to AI coaching seamlessly
                    }} 
                    onSuggestExercise={(exercise) => {
                      handleSuggestExercise(exercise);
                      setActiveTab('oris'); // switch to AI coaching seamlessly
                    }} 
                  />
                </div>

                {/* Sub-guided phase-specific databases */}
                <div className="md:col-span-2">
                  <PhaseGuide data={activePhaseData} lang={lang} />
                </div>

              </div>

            </div>
          )}

          {/* TAB 2: DAILY SYMPTOMS LOGGER */}
          {activeTab === 'logger' && (
            <div className="space-y-4 animate-fadeUp">
              <DailyLogger 
                user={user} 
                lang={lang}
                onLogSaved={() => {
                  checkTodayLog();
                  setDailyLogTrigger(prev => prev + 1);
                }} 
                selectedDateStr={selectedLoggerDateStr}
                onSetSelectedDateStr={setSelectedLoggerDateStr}
              />
            </div>
          )}

          {/* TAB 3: AI ASSISTANT ORIS */}
          {activeTab === 'oris' && (
            <div className="max-w-4xl mx-auto space-y-4 animate-fadeUp">
              {!user.isPremium ? (
                <div className="flex flex-col items-center justify-center text-center p-8 bg-white rounded-2xl border border-[#c9536a]/20 shadow-sm mt-10">
                  <div className="w-16 h-16 bg-amber-100 text-amber-600 rounded-full flex items-center justify-center mb-4">
                    <Crown className="w-8 h-8" />
                  </div>
                  <h3 className="font-serif text-lg font-bold text-[#2b1b1e] mb-2">
                    {lang === 'EN' ? 'Premium Feature' : lang === 'ES' ? 'Función Premium' : 'Premium Özellik'}
                  </h3>
                  <p className="text-xs text-[#6e585c] mb-6">
                    {lang === 'EN' 
                      ? 'Upgrade to Premium to access Oris, your intelligent AI cycle assistant.' 
                      : lang === 'ES' 
                      ? 'Actualiza a Premium para acceder a Oris, tu asistente de ciclo de IA.' 
                      : 'Akıllı döngü asistanınız Oris ile tanışmak için Premium\'a geçmelisiniz.'}
                  </p>
                  <button 
                    onClick={() => setShowSubscription(true)}
                    className="bg-gradient-to-r from-amber-400 to-yellow-500 text-white font-bold py-2.5 px-6 rounded-xl shadow-md hover:scale-105 transition-transform cursor-pointer"
                  >
                    {lang === 'EN' ? 'Upgrade Now' : lang === 'ES' ? 'Actualizar ahora' : 'Şimdi Yükselt'}
                  </button>
                </div>
              ) : (
                <>
                  <div className="bg-white p-4 rounded-2xl border border-[#c9536a]/10 shadow-sm">
                    <div className="flex items-center gap-2.5">
                      <span className="text-xl">✨</span>
                      <div>
                        <h3 className="font-serif text-sm font-bold text-[#2b1b1e]">
                          {lang === 'ES' 
                            ? 'Tu Asistente de Salud con IA: Oris' 
                            : lang === 'EN' 
                            ? 'Your AI Health Coach: Oris' 
                            : 'Yapay Zeka Sağlık Koçunuz: Oris'}
                        </h3>
                        <p className="text-[10px] text-[#6e585c] leading-relaxed mt-0.5">
                          {lang === 'ES'
                            ? 'Oris es un asistente inteligente impulsado por Gemini que analiza las fases de tu calendario y síntomas. Sugiere nutrición y ejercicios personalizados con datos médicos precisos.'
                            : lang === 'EN'
                            ? 'Oris is an intelligent assistant powered by Gemini that analyzes your calendar stages and symptoms. It suggests personalized nutrition and exercises with accurate medical data.'
                            : 'Oris, takvim ve belirti aşamalarını analiz eden akıllı Gemini model desteğidir. Her sorunuzda birebir tıbbi verilerle beslenme/egzersiz önerir.'
                          }
                        </p>
                      </div>
                    </div>
                  </div>

                  <div className="grid grid-cols-1">
                    <AIAssistant 
                      activePhase={activePhase} 
                      selectedSymptomHint={symptomHint}
                      externalTriggerPrompt={externalTriggerPrompt}
                      clearExternalTrigger={() => setExternalTriggerPrompt('')}
                      lang={lang}
                    />
                  </div>
                </>
              )}
            </div>
          )}

          {/* TAB 4: CHAT ROOMS */}
          {activeTab === 'chat' && (
            <div className="space-y-4 animate-fadeUp">
              {!user.isPremium ? (
                <div className="flex flex-col items-center justify-center text-center p-8 bg-white rounded-2xl border border-[#c9536a]/20 shadow-sm mt-10">
                  <div className="w-16 h-16 bg-amber-100 text-amber-600 rounded-full flex items-center justify-center mb-4">
                    <Crown className="w-8 h-8" />
                  </div>
                  <h3 className="font-serif text-lg font-bold text-[#2b1b1e] mb-2">
                    {lang === 'EN' ? 'Premium Feature' : lang === 'ES' ? 'Función Premium' : 'Premium Özellik'}
                  </h3>
                  <p className="text-xs text-[#6e585c] mb-6">
                    {lang === 'EN' 
                      ? 'Upgrade to Premium to access the community chat rooms and connect with others.' 
                      : lang === 'ES' 
                      ? 'Actualiza a Premium para acceder a las salas de chat y conectar con otras mujeres.' 
                      : 'Diğer kadınlarla güvenle sohbet edebileceğiniz odalara erişmek için Premium\'a geçmelisiniz.'}
                  </p>
                  <button 
                    onClick={() => setShowSubscription(true)}
                    className="bg-gradient-to-r from-amber-400 to-yellow-500 text-white font-bold py-2.5 px-6 rounded-xl shadow-md hover:scale-105 transition-transform"
                  >
                    {lang === 'EN' ? 'Upgrade Now' : lang === 'ES' ? 'Actualizar ahora' : 'Şimdi Yükselt'}
                  </button>
                </div>
              ) : (
                <ChatRooms user={user} lang={lang} />
              )}
            </div>
          )}

          {/* TAB 5: ARTICLES CLINICAL LIBRARY */}
          {activeTab === 'articles' && (
            <div className="space-y-4 animate-fadeUp">
              <ArticlesList lang={lang} />
            </div>
          )}

          {/* TAB 6: MEDICAL STATS AND GRAPHS */}
          {activeTab === 'analytics' && (
            <div className="space-y-4 animate-fadeUp">
              <VitalsAnalytics user={user} trigger={dailyLogTrigger} lang={lang} />
            </div>
          )}

          {/* TAB 7: PROFILE AND USER SETUP PANEL */}
          {activeTab === 'profile' && user && (
            <div className="max-w-2xl mx-auto bg-white/[0.045] rounded-2xl p-4 sm:p-5 border border-white/[0.08] space-y-4 animate-fadeUp">
              
              <div className="flex items-center justify-between pb-2 border-b border-white/[0.06]">
                <div className="flex items-center gap-2">
                  <Settings className="w-4 h-4 text-[#c9536a]" />
                  <h3 className="font-serif text-xs font-bold text-white">
                    {t('profileSettings')}
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={handleSignOut}
                  className="text-[8px] font-bold text-rose-350 hover:text-rose-400 uppercase tracking-widest flex items-center gap-1 cursor-pointer bg-white/[0.03] px-2 py-1 rounded border border-white/[0.06] transition-colors"
                >
                  <LogOut className="w-3 h-3" />
                  <span>{t('signOut')}</span>
                </button>
              </div>

              {/* Summary of Bio values */}
              <div className="bg-white/[0.01] p-3.5 rounded-xl border border-white/[0.04] flex items-center gap-3">
                <span className="text-2xl select-none">{user.avatar}</span>
                <div className="space-y-0.5">
                  <h4 className="font-serif text-xs font-bold text-white">{user.name}</h4>
                  <p className="text-[9px] text-[#2b1b1e] uppercase tracking-wider font-extrabold flex items-center gap-1.5 flex-wrap">
                    <span className="text-stone-300">{user.email}</span>
                    <span className="text-stone-400">•</span>
                    <span className="text-stone-300">{t('age')}: {user.age}</span>
                    <span className="text-stone-400">•</span>
                    <span className="text-stone-300">{t('cycle')}: {user.cycleLength} {t('days')}</span>
                    <span className="text-stone-400">•</span>
                    <span className="text-stone-300">{t('period')}: {user.periodLength} {t('days')}</span>
                  </p>
                </div>
              </div>

              {/* LANGUAGE SELECTION CONTROL */}
              <div className="bg-white/[0.02] border border-white/[0.08] p-3.5 rounded-xl space-y-2 block">
                <span className="block text-[8px] font-extrabold text-[#c9536a] tracking-wider uppercase">
                  {t('languageSupport')}
                </span>
                <div className="grid grid-cols-3 gap-2">
                  <button
                    type="button"
                    onClick={() => {
                      setLang('TR');
                      localStorage.setItem('cycle_lang', 'TR');
                    }}
                    className={`px-2 py-2 rounded-xl text-[10px] sm:text-xs font-semibold cursor-pointer border transition-all text-center ${
                      lang === 'TR'
                        ? 'bg-[#c9536a] border-[#c9536a] text-white shadow'
                        : 'bg-[#120a2c] border-white/[0.06] text-stone-300 hover:bg-white/[0.04]'
                    }`}
                  >
                    Türkçe (TR)
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setLang('EN');
                      localStorage.setItem('cycle_lang', 'EN');
                    }}
                    className={`px-2 py-2 rounded-xl text-[10px] sm:text-xs font-semibold cursor-pointer border transition-all text-center ${
                      lang === 'EN'
                        ? 'bg-[#c9536a] border-[#c9536a] text-white shadow'
                        : 'bg-[#120a2c] border-white/[0.06] text-stone-300 hover:bg-white/[0.04]'
                    }`}
                  >
                    English (EN)
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setLang('ES');
                      localStorage.setItem('cycle_lang', 'ES');
                    }}
                    className={`px-2 py-2 rounded-xl text-[10px] sm:text-xs font-semibold cursor-pointer border transition-all text-center ${
                      lang === 'ES'
                        ? 'bg-[#c9536a] border-[#c9536a] text-white shadow'
                        : 'bg-[#120a2c] border-white/[0.06] text-stone-300 hover:bg-white/[0.04]'
                    }`}
                  >
                    Español (ES)
                  </button>
                </div>
              </div>

              {/* Updates profile form */}
              <form onSubmit={handleSaveProfile} className="space-y-3 pt-1">
                
                <div>
                  <label className="block text-[8px] font-bold text-[#a89bc2] uppercase tracking-wider mb-1">
                    {t('fullName')}
                  </label>
                  <input
                    type="text"
                    required
                    value={profileName}
                    onChange={(e) => setProfileName(e.target.value)}
                    className="w-full bg-[#120a2c] text-[#f0e6ff] border border-white/[0.06] focus:border-[#c9536a]/50 focus:outline-none rounded-xl px-3 py-1.5 text-xs font-semibold"
                  />
                </div>

                <div className="grid grid-cols-2 gap-2">
                  <div>
                    <label className="block text-[8px] font-bold text-[#a89bc2] uppercase tracking-wider mb-0.5">
                      {t('userAge')}
                    </label>
                    <input
                      type="number"
                      required
                      min="13"
                      max="60"
                      value={profileAge}
                      onChange={(e) => setProfileAge(Number(e.target.value))}
                      className="w-full bg-[#120a2c] text-[#f0e6ff] border border-white/[0.06] focus:border-[#c9536a]/50 focus:outline-none rounded-xl px-3 py-1.5 text-xs font-semibold"
                    />
                  </div>

                  <div>
                    <label className="block text-[8px] font-bold text-[#a89bc2] uppercase tracking-wider mb-0.5">
                      {t('lastPeriodDate')}
                    </label>
                    <input
                      type="date"
                      required
                      value={profileLastDate}
                      onChange={(e) => setProfileLastDate(e.target.value)}
                      className="w-full bg-[#120a2c] text-[#f0e6ff] border border-white/[0.06] focus:border-[#c9536a]/50 focus:outline-none rounded-xl px-2 py-1 text-xs font-semibold cursor-pointer text-stone-100"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-2">
                  <div>
                    <label className="block text-[8px] font-bold text-[#a89bc2] uppercase tracking-wider mb-0.5">
                      {t('averageCycle')}
                    </label>
                    <select
                      value={profileCycleLen}
                      onChange={(e) => setProfileCycleLen(Number(e.target.value))}
                      className="w-full bg-[#120a2c] text-white border border-white/[0.06] focus:outline-none rounded-xl px-2 py-1 text-xs font-semibold"
                    >
                      {Array.from({ length: 20 }, (_, i) => i + 21).map((val) => (
                        <option className="text-black" key={val} value={val}>{val} {t('days')}</option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label className="block text-[8px] font-bold text-[#a89bc2] uppercase tracking-wider mb-0.5">
                      {t('averagePeriod')}
                    </label>
                    <select
                      value={profilePeriodLen}
                      onChange={(e) => setProfilePeriodLen(Number(e.target.value))}
                      className="w-full bg-[#120a2c] text-white border border-white/[0.06] focus:outline-none rounded-xl px-2 py-1 text-xs font-semibold"
                    >
                      {Array.from({ length: 8 }, (_, i) => i + 3).map((val) => (
                        <option className="text-black" key={val} value={val}>{val} {t('days')}</option>
                      ))}
                    </select>
                  </div>
                </div>

                {/* SUBMIT BUTTON */}
                <button
                  type="submit"
                  className="w-full bg-[#c9536a] hover:bg-[#e4728b] text-white text-[10px] font-bold py-2 px-4 rounded-xl cursor-pointer hover:scale-[1.01] transition-all flex items-center justify-center gap-1.5 shadow"
                >
                  {t('saveProfile')}
                </button>

              </form>

              {/* DATA MANAGEMENT AND BACKUPS */}
              <div className="border-t border-white/[0.06] pt-3.5 space-y-2.5">
                <span className="text-[7px] font-extrabold text-[#c9536a] tracking-wider uppercase block">{t('dataManagement')}</span>
                
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  <button
                    onClick={() => {
                      const data: Record<string, any> = {
                        user,
                        logs: JSON.parse(localStorage.getItem('cycle_daily_logs') || '{}'),
                        meds: JSON.parse(localStorage.getItem('cycle_medication_list') || '[]'),
                        chats: JSON.parse(localStorage.getItem('cycle_chat_logs') || '{}')
                      };
                      const dataStr = "data:text/json;charset=utf-8," + encodeURIComponent(JSON.stringify(data, null, 2));
                      const dlAnchorElem = document.createElement('a');
                      dlAnchorElem.setAttribute("href",     dataStr     );
                      dlAnchorElem.setAttribute("download", `dongusel_yasam_yedek_${new Date().toISOString().split('T')[0]}.json`);
                      dlAnchorElem.click();
                    }}
                    className="p-2.5 bg-[#6e585c]/10 hover:bg-[#6e585c]/15 border border-[#6e585c]/20 text-[#2b1b1e] text-[9px] font-bold rounded-xl flex items-center justify-center gap-1.5 cursor-pointer transition-all"
                  >
                    <FileDown className="w-3.5 h-3.5" />
                    <span>{t('downloadBackup')}</span>
                  </button>

                  <button
                    onClick={handleClearAllStorage}
                    className="p-2.5 bg-rose-500/10 hover:bg-rose-500/20 border border-rose-500/25 text-rose-300 text-[9px] font-bold rounded-xl flex items-center justify-center gap-1.5 cursor-pointer transition-all"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                    <span>{t('resetAllData')}</span>
                  </button>
                </div>
              </div>

            </div>
          )}

        </div>

      </div>

        {/* MOBILE BOTTOM NAVIGATION TAB BAR (Anchored inside the phone frame) */}
        <footer className="absolute bottom-0 left-0 right-0 bg-[#f9f6f6]/95 backdrop-blur-md justify-between border-t border-black/[0.1] py-2 px-2 flex items-center z-50 shadow-[0_-4px_12px_rgba(0,0,0,0.06)] select-none">
          {[
            { id: 'home', label: t('tabHome'), icon: Heart },
            { id: 'logger', label: t('tabLogger'), icon: Calendar },
            { id: 'wellness', label: t('tabWellness'), icon: Utensils },
            { id: 'analytics', label: t('tabAnalytics'), icon: TrendingUp },
            { id: 'oris', label: t('tabOris'), icon: Sparkles },
            { id: 'articles', label: t('tabArticles'), icon: BookOpen },
            { id: 'chat', label: t('tabChat'), icon: MessageSquare }
          ].map((tab) => {
            const TabIcon = tab.icon;
            const isSelected = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`flex flex-col items-center justify-center flex-1 py-1 cursor-pointer transition-all ${
                  isSelected 
                    ? tab.id === 'wellness'
                      ? 'text-[#468e82] font-semibold scale-105'
                      : 'text-[#c9536a] font-semibold scale-105'
                    : 'text-[#6e585c] hover:text-[#c9536a]'
                }`}
              >
                <TabIcon className="w-4 h-4" />
                <span className="text-[8px] mt-1 tracking-tight leading-none text-center block max-w-[50px] truncate">{tab.label}</span>
              </button>
            );
          })}
        </footer>

        {/* iOS-style slide home bar indicator */}
        <div className="hidden md:block absolute bottom-1 left-0 right-0 py-0.5 bg-transparent select-none z-55 pointer-events-none">
          <div className="w-28 h-1 bg-[#6e585c]/25 rounded-full mx-auto" />
        </div>

      </div>

      {/* Custom alert toast notifications */}
      {toastMessage && (
        <div className="fixed bottom-20 left-1/2 -translate-x-1/2 md:bottom-6 md:left-auto md:right-6 md:translate-x-0 bg-[#2a171c]/95 backdrop-blur border border-[#c9536a]/30 text-white px-4 py-2.5 rounded-xl shadow-2xl z-[9999] flex items-center gap-2 animate-fadeUp">
          <div className="w-5 h-5 rounded-full bg-emerald-500/15 flex items-center justify-center text-xs">
            <CheckCircle className="w-3.5 h-3.5 text-emerald-400" />
          </div>
          <span className="text-xs font-bold font-sans tracking-wide">{toastMessage}</span>
        </div>
      )}

      {/* Custom signout confirmation dialog (Iframe compliant) */}
      {showSignOutConfirm && (
        <div className="fixed inset-0 bg-[#2b1b1e]/60 backdrop-blur-sm flex items-center justify-center p-4 z-[9999] animate-fadeIn">
          <div className="bg-white border border-[#c9536a]/20 p-6 rounded-[24px] max-w-sm w-full space-y-4 shadow-2xl text-center">
            <div className="w-14 h-14 bg-rose-50 text-[#c9536a] rounded-full flex items-center justify-center mx-auto text-xl shadow-inner border border-rose-100">
              <LogOut className="w-6 h-6" />
            </div>
            <div className="space-y-1.5">
              <h4 className="font-serif text-lg font-bold text-[#2b1b1e]">
                {lang === 'EN' ? 'Sign Out' : lang === 'ES' ? 'Cerrar sesión' : 'Hesaptan Çıkış Yap'}
              </h4>
              <p className="text-xs text-[#6e585c]">
                {lang === 'EN' ? 'Are you sure you want to sign out? Your offline local data will remain saved.' : lang === 'ES' ? '¿Estás seguro de que deseas salir?' : 'Çıkış yapmak istediğinizden emin misiniz? Yerel çevrimdışı verileriniz silinmez.'}
              </p>
            </div>
            <div className="grid grid-cols-2 gap-3 pt-3">
              <button
                onClick={() => setShowSignOutConfirm(false)}
                className="py-3 rounded-xl border border-[#2b1b1e]/10 bg-white hover:bg-[#fdfaf8] text-[#2b1b1e] text-sm font-bold cursor-pointer transition-all shadow-sm"
              >
                {lang === 'EN' ? 'Cancel' : lang === 'ES' ? 'Cancelar' : 'İptal'}
              </button>
              <button
                onClick={() => {
                  setShowSignOutConfirm(false);
                  localStorage.removeItem('cycle_user');
                  setUser(null);
                }}
                className="py-3 rounded-xl bg-[#c9536a] hover:bg-[#b04359] text-white text-sm font-bold cursor-pointer transition-all shadow-md active:scale-95"
              >
                {lang === 'EN' ? 'Sign Out' : lang === 'ES' ? 'Salir' : 'Çıkış Yap'}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Subscription Modal */}
      {showSubscription && (
        <SubscriptionModal 
          user={user} 
          onClose={() => setShowSubscription(false)} 
          lang={lang} 
        />
      )}

      {/* Custom reset confirmation dialog (Iframe compliant) */}
      {showResetConfirm && (
        <div className="fixed inset-0 bg-[#2b1b1e]/60 backdrop-blur-sm flex items-center justify-center p-4 z-[9999] animate-fadeIn">
          <div className="bg-white border border-red-500/20 p-6 rounded-[24px] max-w-sm w-full space-y-4 shadow-2xl text-center">
            <div className="w-14 h-14 bg-red-50 text-red-500 rounded-full flex items-center justify-center mx-auto text-xl shadow-inner border border-red-100">
              <Trash2 className="w-6 h-6 animate-pulse" />
            </div>
            <div className="space-y-1.5">
              <h4 className="font-serif text-lg font-bold text-red-600 leading-snug">
                {lang === 'EN' ? 'Reset All Data' : lang === 'ES' ? 'Restablecer datos' : 'Tüm Verileri Sıfırla'}
              </h4>
              <p className="text-xs text-[#6e585c] leading-relaxed">
                {t('confirmReset')}
              </p>
            </div>
            <div className="grid grid-cols-2 gap-3 pt-3">
              <button
                type="button"
                onClick={() => setShowResetConfirm(false)}
                className="py-3 rounded-xl border border-[#2b1b1e]/10 bg-white hover:bg-[#fdfaf8] text-[#2b1b1e] text-sm font-bold cursor-pointer transition-all shadow-sm"
              >
                {lang === 'EN' ? 'Cancel' : lang === 'ES' ? 'Cancelar' : 'İptal'}
              </button>
              <button
                type="button"
                onClick={() => {
                  setShowResetConfirm(false);
                  localStorage.clear();
                  setUser(null);
                  showToast(t('allDataCleared'));
                }}
                className="py-3 rounded-xl bg-red-500 hover:bg-red-600 text-white text-sm font-bold cursor-pointer transition-all shadow-md active:scale-95"
              >
                {lang === 'EN' ? 'Reset Entirely' : lang === 'ES' ? 'Restablecer' : 'Evet, Sıfırla'}
              </button>
            </div>
          </div>
        </div>
      )}

    </div>
  );
}
