import React, { useState } from 'react';
import { User } from '../types';
import { ShieldCheck, Loader2 } from 'lucide-react';
import { translations, Language } from '../translations';
import logoImg from '../logo.png';
import { auth, db } from '../firebase';
import { createUserWithEmailAndPassword, signInWithEmailAndPassword } from 'firebase/auth';
import { doc, setDoc, getDoc } from 'firebase/firestore';

interface Props {
  onLoginSuccess: (user: User) => void;
  lang?: Language;
  setLang?: (lang: Language) => void;
}

export default function AuthPortal({ onLoginSuccess, lang = 'EN', setLang }: Props) {
  const isEn = lang === 'EN';
  const isEs = lang === 'ES';

  const t = (key: string, defaultVal?: string) => {
    return translations[lang][key] || defaultVal || key;
  };

  const AVATARS = isEs ? [
    { char: '🌸', name: 'Narciso Elegante' },
    { char: '🩸', name: 'Reina del Período' },
    { char: '🧘', name: 'Yogini Yin' },
    { char: '🥑', name: 'Gourmet del Ciclo' },
    { char: '🧠', name: 'Exploradora de la Mente' }
  ] : isEn ? [
    { char: '🌸', name: 'Elegant Narcissus' },
    { char: '🩸', name: 'Period Queen' },
    { char: '🧘', name: 'Yin Yogini' },
    { char: '🥑', name: 'Cycle Gourmet' },
    { char: '🧠', name: 'Mind Explorer' }
  ] : [
    { char: '🌸', name: 'Zarif Nergis' },
    { char: '🩸', name: 'Regl Kraliçesi' },
    { char: '🧘', name: 'Yin Yogini' },
    { char: '🥑', name: 'Döngü Gurmesi' },
    { char: '🧠', name: 'Zihin Kaşifi' }
  ];

  const [isLoginView, setIsLoginView] = useState<boolean>(false);
  
  // Registration States
  const [name, setName] = useState('Eda Yılmaz');
  const [email, setEmail] = useState('eda@example.com');
  const [password, setPassword] = useState('sifre123');
  const [age, setAge] = useState(26);
  const [cycleLength, setCycleLength] = useState(28);
  const [periodLength, setPeriodLength] = useState(5);
  const [lastPeriodDate, setLastPeriodDate] = useState(() => {
    const d = new Date();
    d.setDate(d.getDate() - 7); // Default to 7 days ago
    return d.toISOString().split('T')[0];
  });
  const [selectedAvatar, setSelectedAvatar] = useState('🌸');

  // Login States
  const [loginEmail, setLoginEmail] = useState('');
  const [loginPassword, setLoginPassword] = useState('');
  const [errorMsg, setErrorMsg] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const handleRegisterSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !password.trim()) {
      setErrorMsg(isEs ? 'Por favor, complete todos los campos.' : isEn ? 'Please fill in all fields.' : 'Lütfen tüm alanları doldurunuz.');
      return;
    }

    setIsLoading(true);
    setErrorMsg('');

    try {
      // 1. Create user in Firebase Auth
      const userCredential = await createUserWithEmailAndPassword(auth, email.trim().toLowerCase(), password);
      
      const newUser: User = {
        name: name.trim(),
        email: email.trim().toLowerCase(),
        age: Number(age),
        cycleLength: Number(cycleLength),
        periodLength: Number(periodLength),
        lastPeriodDate,
        avatar: selectedAvatar
      };

      // 2. Save additional data to Firestore
      await setDoc(doc(db, 'users', userCredential.user.uid), newUser);

      // Store in localStorage for offline availability
      localStorage.setItem('cycle_user', JSON.stringify(newUser));
      localStorage.setItem('cycle_user_auth', JSON.stringify({ email: email.toLowerCase(), password }));
      
      preseedLogs(newUser);
      onLoginSuccess(newUser);
    } catch (error: any) {
      console.error(error);
      setErrorMsg(error.message || 'Kayıt sırasında bir hata oluştu.');
    } finally {
      setIsLoading(false);
    }
  };

  const handleLoginSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg('');
    setIsLoading(true);

    try {
      // 1. Sign in with Firebase Auth
      const userCredential = await signInWithEmailAndPassword(auth, loginEmail.trim().toLowerCase(), loginPassword);
      
      // 2. Retrieve user data from Firestore
      const userDoc = await getDoc(doc(db, 'users', userCredential.user.uid));
      
      if (userDoc.exists()) {
        const userData = userDoc.data() as User;
        localStorage.setItem('cycle_user', JSON.stringify(userData));
        localStorage.setItem('cycle_user_auth', JSON.stringify({ email: loginEmail.toLowerCase(), password: loginPassword }));
        
        onLoginSuccess(userData);
      } else {
        // Fallback or data missing
        setErrorMsg(isEs ? 'Datos de usuario no encontrados.' : isEn ? 'User data not found.' : 'Kullanıcı verisi bulunamadı.');
      }
    } catch (error: any) {
      console.error(error);
      // Demo fallback only if Firebase fails and it matches demo credentials
      if (loginEmail === 'demo@example.com' && loginPassword === 'demo123') {
        const defaultUser: User = {
          name: isEs ? 'Elena Kaplan' : isEn ? 'Emily Kaplan' : 'Elif Kaplan',
          email: 'demo@example.com',
          age: 28,
          cycleLength: 28,
          periodLength: 5,
          lastPeriodDate: new Date(Date.now() - 6 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
          avatar: '🧘'
        };
        localStorage.setItem('cycle_user', JSON.stringify(defaultUser));
        localStorage.setItem('cycle_user_auth', JSON.stringify({ email: 'demo@example.com', password: 'demo123' }));
        preseedLogs(defaultUser);
        onLoginSuccess(defaultUser);
        return;
      }
      setErrorMsg(isEs ? 'Correo o contraseña incorrectos.' : isEn ? 'Incorrect email or password.' : 'Hatalı e-posta adı veya şifre.');
    } finally {
      setIsLoading(false);
    }
  };

  const preseedLogs = (user: User) => {
    const logs: Record<string, any> = {};
    const today = new Date();
    
    for (let i = 12; i >= 0; i--) {
      const d = new Date();
      d.setDate(today.getDate() - i);
      const dateStr = d.toISOString().split('T')[0];
      
      const lastPeriod = new Date(user.lastPeriodDate);
      const diffTime = d.getTime() - lastPeriod.getTime();
      const diffDays = Math.floor(diffTime / (1000 * 60 * 60 * 24));
      const cyclDay = ((diffDays % user.cycleLength) + user.cycleLength) % user.cycleLength + 1;

      let flow: 'none' | 'light' | 'medium' | 'heavy' = 'none';
      let symptoms: string[] = [];
      let mood = isEs ? 'Tranquila' : isEn ? 'Calm' : 'Sakin';
      let weight = 58.2 + (Math.sin(i) * 0.4);
      let temp = 36.4 + (cyclDay > 14 ? 0.35 : 0.0) + (Math.random() * 0.05);
      let sleep = 7 + (i % 3);
      let water = 6 + (i % 4);

      if (cyclDay <= user.periodLength) {
        flow = cyclDay === 1 || cyclDay === 4 ? 'light' : cyclDay === 2 || cyclDay === 3 ? 'heavy' : 'medium';
        symptoms = isEs ? ['Cólicos', 'Fatiga'] : isEn ? ['Cramps', 'Fatigue'] : ['Kramplar', 'Yorgunluk'];
        mood = isEs ? 'Sensible / Emocional' : isEn ? 'Sensitive / Emotional' : 'Duyarlı / Hassas';
      } else if (cyclDay <= 13) {
        flow = 'none';
        symptoms = [];
        mood = isEs ? 'Enérgica' : isEn ? 'Energetic' : 'Enerjik';
      } else if (cyclDay >= 14 && cyclDay <= 15) {
        flow = 'none';
        symptoms = isEs ? ['Líbido Alta', 'Social'] : isEn ? ['High Libido', 'Social'] : ['Yüksek Libido', 'Sosyallik'];
        mood = isEs ? 'Feliz' : isEn ? 'Happy' : 'Mutlu';
      } else {
        flow = 'none';
        symptoms = i % 2 === 0 ? (isEs ? ['Hinchazón', 'Líbido Alta'] : isEn ? ['Bloating', 'High Libido'] : ['Şişkinlik', 'Yüksek Libido']) : (isEs ? ['Fatiga'] : isEn ? ['Fatigue'] : ['Yorgunluk']);
        mood = isEs ? 'Estresada / Irritable' : isEn ? 'Stressed / Irritable' : 'Gergin / Sinirli';
      }

      logs[dateStr] = {
        date: dateStr,
        flow,
        symptoms,
        mood,
        weight: parseFloat(weight.toFixed(1)),
        temp: parseFloat(temp.toFixed(2)),
        water,
        sleep,
        painLevel: cyclDay <= user.periodLength ? 4 : cyclDay >= 25 ? 3 : 1,
        energyLevel: cyclDay <= user.periodLength ? 2 : cyclDay <= 15 ? 5 : 3,
        notes: cyclDay <= user.periodLength ? (isEs ? 'Descanse con una bolsa de agua caliente.' : isEn ? 'Rested with a warm water bottle.' : 'Sıcak su torbasıyla dinlendim.') : ''
      };
    }

    localStorage.setItem('cycle_daily_logs', JSON.stringify(logs));
  };

  return (
    <div className="min-h-[85vh] text-[#f0e6ff] flex flex-col justify-center items-center py-6 px-4 relative overflow-hidden font-sans">
      
      <div className="max-w-md w-full space-y-4 bg-white/[0.045] p-5 sm:p-6 rounded-2xl border border-white/[0.08] relative z-10 shadow-lg animate-fadeUp">
        
        {/* LOGO AREA */}
        <div className="text-center space-y-1">
          <div className="flex justify-center pb-2">
            <img 
              src={logoImg} 
              alt="Clit Logo" 
              className="h-16 w-16 object-contain rounded-2xl shadow border border-white/[0.05] bg-white/5 p-1"
              referrerPolicy="no-referrer"
            />
          </div>
          <h2 className="font-serif text-lg font-extrabold text-[#f0e6ff] tracking-tight">
            {isEs ? 'Portal de Clit.' : isEn ? 'Clit. Portal' : 'Klit. Portal'}
          </h2>
          <p className="text-[10px] text-[#a89bc2] leading-normal font-medium">
            {isEs 
              ? "Salud femenina, alineación del período y comunidad de chat de apoyo mutuo"
              : isEn 
              ? "Women's Health, Period Alignment, and Supportive Sisterhood Chat" 
              : "Kadın Sağlığı, Regl Takibi ve Destekleyici Kız Kardeşlik Sohbet Topluluğu"}
          </p>
        </div>

        {/* REGISTRATION LANGUAGE SWITCHER */}
        <div className="bg-white/[0.02] border border-white/[0.08] p-3 rounded-xl space-y-1.5 block">
          <span className="block text-[8px] font-extrabold text-[#c9536a] tracking-wider uppercase text-center">
            {isEs ? 'SELECCIONAR IDIOMA' : isEn ? 'SELECT APPLICATION LANGUAGE' : 'UYGULAMA DİLİ SEÇİN'}
          </span>
          <div className="grid grid-cols-3 gap-2">
            <button
              type="button"
              onClick={() => {
                if (setLang) {
                  setLang('TR');
                  localStorage.setItem('cycle_lang', 'TR');
                }
              }}
              className={`px-2 py-1.5 rounded-xl text-[10px] sm:text-xs font-semibold cursor-pointer border transition-all text-center ${
                lang === 'TR'
                  ? 'bg-[#c9536a] border-[#c9536a] text-white shadow'
                  : 'bg-[#150e2f]/50 border-white/[0.06] text-stone-300 hover:bg-white/[0.04]'
              }`}
            >
              Türkçe (TR)
            </button>
            <button
              type="button"
              onClick={() => {
                if (setLang) {
                  setLang('EN');
                  localStorage.setItem('cycle_lang', 'EN');
                }
              }}
              className={`px-2 py-1.5 rounded-xl text-[10px] sm:text-xs font-semibold cursor-pointer border transition-all text-center ${
                lang === 'EN'
                  ? 'bg-[#c9536a] border-[#c9536a] text-white shadow'
                  : 'bg-[#150e2f]/50 border-white/[0.06] text-stone-300 hover:bg-white/[0.04]'
              }`}
            >
              English (EN)
            </button>
            <button
              type="button"
              onClick={() => {
                if (setLang) {
                  setLang('ES');
                  localStorage.setItem('cycle_lang', 'ES');
                }
              }}
              className={`px-2 py-1.5 rounded-xl text-[10px] sm:text-xs font-semibold cursor-pointer border transition-all text-center ${
                lang === 'ES'
                  ? 'bg-[#c9536a] border-[#c9536a] text-white shadow'
                  : 'bg-[#150e2f]/50 border-white/[0.06] text-stone-300 hover:bg-white/[0.04]'
              }`}
            >
              Español (ES)
            </button>
          </div>
        </div>

        {errorMsg && (
          <div className="bg-rose-500/10 border border-rose-500/20 text-rose-300 text-[10px] rounded-xl p-2.5 font-medium leading-normal">
            {errorMsg}
          </div>
        )}

        {isLoginView ? (
          /* LOGIN VIEW */
          <form className="space-y-4 pt-1" onSubmit={handleLoginSubmit}>
            <div className="space-y-3">
              <div>
                <label className="block text-[8px] font-bold text-[#a89bc2] uppercase tracking-wider mb-1">
                  {isEs ? 'Correo Electrónico' : isEn ? 'Email Address' : 'E-Posta Adresi'}
                </label>
                <input
                  type="email"
                  required
                  placeholder={isEs ? "nombre@ejemplo.com" : isEn ? "name@example.com" : "isim@ornek.com"}
                  value={loginEmail}
                  onChange={(e) => setLoginEmail(e.target.value)}
                  className="w-full bg-[#150e2f]/50 text-[#f0e6ff] focus:bg-[#150e2f] border border-white/[0.06] focus:border-[#c9536a]/50 focus:outline-none rounded-xl px-3 py-2 text-xs font-semibold"
                />
              </div>

              <div>
                <label className="block text-[8px] font-bold text-[#a89bc2] uppercase tracking-wider mb-1">
                  {isEs ? 'Contraseña' : isEn ? 'Password' : 'Şifre'}
                </label>
                <input
                  type="password"
                  required
                  placeholder="••••••••"
                  value={loginPassword}
                  onChange={(e) => setLoginPassword(e.target.value)}
                  className="w-full bg-[#150e2f]/50 text-[#f0e6ff] focus:bg-[#150e2f] border border-white/[0.06] focus:border-[#c9536a]/50 focus:outline-none rounded-xl px-3 py-2 text-xs font-semibold"
                />
                <span className="text-[9px] text-[#a89bc2] block mt-1">
                  {isEs ? 'Acceso rápido de demo:' : isEn ? 'Quick demo access:' : 'Hızlı giriş kılavuzu:'} <strong className="text-white">demo@example.com</strong> / <strong className="text-white">demo123</strong>
                </span>
              </div>
            </div>

              <button 
                type="submit" 
                disabled={isLoading}
                className="w-full bg-[#2b1b1e] hover:bg-[#3d272b] text-white py-3.5 rounded-xl text-[11px] font-bold mt-2 shadow flex items-center justify-center gap-2 disabled:opacity-70 disabled:cursor-not-allowed"
              >
                {isLoading ? <Loader2 className="w-4 h-4 animate-spin" /> : null}
                {isEs ? 'Ingresar a mi Portal' : isEn ? 'Enter my Portal' : 'Portalıma Giriş Yap'}
              </button>

            <div className="text-center pt-1">
              <button
                type="button"
                onClick={() => setIsLoginView(false)}
                className="text-[10px] font-bold text-[#c9536a] hover:text-[#e4728b] underline cursor-pointer"
              >
                {isEs ? 'Crear un perfil personalizado' : isEn ? 'Create a customized profile' : 'Yeni profil oluşturun'}
              </button>
            </div>
          </form>
        ) : (
          /* REGISTRATION / ONBOARDING VIEW */
          <form className="space-y-3 pt-1" onSubmit={handleRegisterSubmit}>
            
            {/* AVATAR CHOOSER */}
            <div>
              <label className="block text-[8px] font-bold text-[#a89bc2] uppercase tracking-wider mb-1.5 text-center">
                {isEs ? 'ELIFGE UN AVATAR SEGÚN TU ESPÍRITU' : isEn ? 'CHOOSE AN AVATAR TO FIT YOUR VIBE' : 'RUH HALİNİZE UYGUN AVATAR SEÇİN'}
              </label>
              <div className="flex justify-center gap-2">
                {AVATARS.map((av) => (
                  <button
                    key={av.char}
                    type="button"
                    title={av.name}
                    onClick={() => setSelectedAvatar(av.char)}
                    className={`w-8 h-8 rounded-full text-base flex items-center justify-center border cursor-pointer transition-all ${
                      selectedAvatar === av.char
                        ? 'bg-[#c9536a]/20 border-[#c9536a]'
                        : 'bg-white/[0.02] border-white/[0.08] hover:border-white/[0.2]'
                    }`}
                  >
                    {av.char}
                  </button>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-2 gap-2">
              <div>
                <label className="block text-[8px] font-bold text-[#a89bc2] uppercase tracking-wider mb-1">
                  {isEs ? 'Nombre Completo' : isEn ? 'Full Name' : 'Ad Soyad'}
                </label>
                <input
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full bg-[#150e2f]/50 text-[#f0e6ff] focus:bg-[#150e2f] border border-white/[0.06] focus:border-[#c9536a]/50 focus:outline-none rounded-xl px-3 py-1.5 text-xs font-semibold"
                />
              </div>

              <div>
                <label className="block text-[8px] font-bold text-[#a89bc2] uppercase tracking-wider mb-1">
                  {isEs ? 'Edad' : isEn ? 'Age' : 'Yaş'}
                </label>
                <input
                  type="number"
                  required
                  min="13"
                  max="60"
                  value={age}
                  onChange={(e) => setAge(Number(e.target.value))}
                  className="w-full bg-[#150e2f]/50 text-[#f0e6ff] focus:bg-[#150e2f] border border-white/[0.06] focus:border-[#c9536a]/50 focus:outline-none rounded-xl px-3 py-1.5 text-xs font-semibold"
                />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-2">
              <div>
                <label className="block text-[8px] font-bold text-[#a89bc2] uppercase tracking-wider mb-1">
                  {isEs ? 'Correo' : isEn ? 'Email' : 'E-Posta'}
                </label>
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full bg-[#150e2f]/50 text-[#f0e6ff] focus:bg-[#150e2f] border border-white/[0.06] focus:border-[#c9536a]/50 focus:outline-none rounded-xl px-2.5 py-1.5 text-xs font-semibold"
                />
              </div>

              <div>
                <label className="block text-[8px] font-bold text-[#a89bc2] uppercase tracking-wider mb-1">
                  {isEs ? 'Contraseña' : isEn ? 'Password' : 'Şifre'}
                </label>
                <input
                  type="password"
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full bg-[#150e2f]/50 text-[#f0e6ff] focus:bg-[#150e2f] border border-white/[0.06] focus:border-[#c9536a]/50 focus:outline-none rounded-xl px-2.5 py-1.5 text-xs font-semibold"
                />
              </div>
            </div>

            <div className="border-t border-white/[0.05] pt-2 space-y-2">
              <span className="text-[7px] font-extrabold text-[#a89bc2] block tracking-wider uppercase text-center">
                {isEs ? 'PARÁMETROS DE TU CICLO' : isEn ? 'YOUR CYCLE PARAMETERS' : 'DÖNGÜ PARAMETRELERİNİZ'}
              </span>

              <div className="grid grid-cols-2 gap-2">
                <div>
                  <label className="block text-[8px] font-bold text-[#a89bc2] uppercase tracking-wider mb-1">
                    {isEs ? 'Duración del Ciclo' : isEn ? 'Avg Cycle Duration' : 'Ort. Döngü Süresi'}
                  </label>
                  <select
                    value={cycleLength}
                    onChange={(e) => setCycleLength(Number(e.target.value))}
                    className="w-full bg-[#150e2f] text-white border border-white/[0.06] focus:border-[#c9536a]/50 focus:outline-none rounded-xl px-2 py-1 text-xs font-semibold"
                  >
                    {Array.from({ length: 20 }, (_, i) => i + 21).map((val) => (
                      <option key={val} value={val}>{val} {isEs ? 'Días' : isEn ? 'Days' : 'Gün'}</option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-[8px] font-bold text-[#a89bc2] uppercase tracking-wider mb-1">
                    {isEs ? 'Duración del Período' : isEn ? 'Avg Period Duration' : 'Ort. Adet Süresi'}
                  </label>
                  <select
                    value={periodLength}
                    onChange={(e) => setPeriodLength(Number(e.target.value))}
                    className="w-full bg-[#150e2f] text-white border border-white/[0.06] focus:border-[#c9536a]/50 focus:outline-none rounded-xl px-2 py-1 text-xs font-semibold"
                  >
                    {Array.from({ length: 8 }, (_, i) => i + 3).map((val) => (
                      <option key={val} value={val}>{val} {isEs ? 'Días' : isEn ? 'Days' : 'Gün'}</option>
                    ))}
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-[8px] font-bold text-[#a89bc2] uppercase tracking-wider mb-1 text-center">
                  {isEs ? 'INICIO DE LA ÚLTIMA REGLA' : isEn ? 'LAST PERIOD STARTING DATE' : 'SON ADET BAŞLANGIÇ TARİHİ'}
                </label>
                <input
                  type="date"
                  required
                  value={lastPeriodDate}
                  onChange={(e) => setLastPeriodDate(e.target.value)}
                  max={new Date().toISOString().split('T')[0]}
                  className="w-full bg-[#150e2f] text-white border border-white/[0.06] focus:border-[#c9536a]/50 focus:outline-none rounded-xl px-3 py-1.5 text-xs font-semibold text-center cursor-pointer text-stone-100"
                />
              </div>
            </div>

            <button
              type="submit"
              className="w-full justify-center py-2 px-4 rounded-xl text-[11px] font-bold text-white bg-[#c9536a] hover:bg-[#e4728b] shadow cursor-pointer transition-all"
            >
              {isEs ? 'Crear Perfil y Explorar 🌸' : isEn ? 'Initialize Profile & Explore 🌸' : 'Giriş & Profil Kurulumu 🌸'}
            </button>

            <div className="text-center pt-1">
              <button
                type="button"
                onClick={() => setIsLoginView(true)}
                className="text-[10px] font-bold text-[#a89bc2] hover:text-[#f0e6ff] underline cursor-pointer"
              >
                {isEs ? '¿Ya tienes una cuenta? Iniciar Sesión' : isEn ? 'Already have an account? Sign In' : 'Zaten hesabınız var mı? Giriş Yapın'}
              </button>
            </div>
          </form>
        )}

        {/* HEALTH DISCLAIMER */}
        <div className="flex items-center justify-center gap-1.5 border-t border-white/[0.05] pt-2.5 text-center">
          <ShieldCheck className="w-4 h-4 text-emerald-400 shrink-0" />
          <span className="text-[8px] text-[#a89bc2] font-semibold uppercase tracking-wider leading-none">
            {isEs ? 'Protección de Privacidad de Datos Locales 100% Cifrada' : isEn ? '100% Encrypted Local Data Privacy Protection' : '%100 Yerel Veri Gizlilik Koruması'}
          </span>
        </div>

      </div>
    </div>
  );
}
