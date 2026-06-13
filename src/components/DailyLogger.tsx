import React, { useState, useEffect } from 'react';
import { DailyLog, User } from '../types';
import MedicationTracker from './MedicationTracker';
import { 
  Calendar as CalIcon, 
  Droplet, 
  Smile, 
  Activity, 
  Plus, 
  Minus, 
  Trash2, 
  Save, 
  Check, 
  ChevronLeft, 
  ChevronRight
} from 'lucide-react';

interface Props {
  user: User;
  onLogSaved: () => void;
  selectedDateStr?: string;
  onSetSelectedDateStr?: (dateStr: string) => void;
  lang?: 'TR' | 'EN' | 'ES';
}

const ALL_SYMPTOMS = [
  { name: 'Kramplar', icon: '⚡' },
  { name: 'Şişkinlik', icon: '🎈' },
  { name: 'Sırt Ağrısı', icon: '🩹' },
  { name: 'Baş Ağrısı', icon: '🤕' },
  { name: 'Göğüs Has.', icon: '🍒' },
  { name: 'Akne', icon: '😶' },
  { name: 'Yorgunluk', icon: '😴' },
  { name: 'Sindirim S.', icon: '🥬' },
  { name: 'Yüksek Libido', icon: '🔥' },
  { name: 'Sosyallik', icon: '👥' }
];

const ALL_MOODS = [
  { name: 'Mutlu', icon: '😊' },
  { name: 'Enerjik', icon: '🏃‍♀️' },
  { name: 'Sakin', icon: '🧘‍♀️' },
  { name: 'Duyarlı / Hassas', icon: '🥺' },
  { name: 'Halsiz / Yorgun', icon: '😴' },
  { name: 'Gergin / Sinirli', icon: '⚡' },
  { name: 'Mutsuz / Hüzünlü', icon: '😢' }
];

export const SYMPTOM_TRANSLATIONS: Record<'TR' | 'EN' | 'ES', Record<string, string>> = {
  TR: {
    'Kramplar': 'Kramplar',
    'Şişkinlik': 'Şişkinlik',
    'Sırt Ağrısı': 'Sırt Ağrısı',
    'Baş Ağrısı': 'Baş Ağrısı',
    'Göğüs Has.': 'Göğüs Has.',
    'Akne': 'Akne',
    'Yorgunluk': 'Yorgunluk',
    'Sindirim S.': 'Sindirim S.',
    'Yüksek Libido': 'Yüksek Libido',
    'Sosyallik': 'Sosyallik'
  },
  EN: {
    'Kramplar': 'Cramps',
    'Şişkinlik': 'Bloating',
    'Sırt Ağrısı': 'Back Pain',
    'Baş Ağrısı': 'Headache',
    'Göğüs Has.': 'Breast Tenderness',
    'Akne': 'Acne',
    'Yorgunluk': 'Fatigue',
    'Sindirim S.': 'Digestive Issues',
    'Yüksek Libido': 'High Libido',
    'Sosyallik': 'Sociability'
  },
  ES: {
    'Kramplar': 'Cólicos',
    'Şişkinlik': 'Hinchazón',
    'Sırt Ağrısı': 'Dolor de Espalda',
    'Baş Ağrısı': 'Dolor de Cabeza',
    'Göğüs Has.': 'Sensibilidad Mamaria',
    'Akne': 'Acné',
    'Yorgunluk': 'Fatiga',
    'Sindirim S.': 'Problemas Digestivos',
    'Yüksek Libido': 'Libido Alta',
    'Sosyallik': 'Sociabilidad'
  }
};

export const MOOD_TRANSLATIONS: Record<'TR' | 'EN' | 'ES', Record<string, string>> = {
  TR: {
    'Mutlu': 'Mutlu',
    'Enerjik': 'Enerjik',
    'Sakin': 'Sakin',
    'Duyarlı / Hassas': 'Duyarlı / Hassas',
    'Halsiz / Yorgun': 'Halsiz / Yorgun',
    'Gergin / Sinirli': 'Gergin / Sinirli',
    'Mutsuz / Hüzünlü': 'Mutsuz / Hüzünlü'
  },
  EN: {
    'Mutlu': 'Happy',
    'Enerjik': 'Energetic',
    'Sakin': 'Calm',
    'Duyarlı / Hassas': 'Sensitive / Tender',
    'Halsiz / Yorgun': 'Fatigued / Tired',
    'Gergin / Sinirli': 'Anxious / Irritable',
    'Mutsuz / Hüzünlü': 'Sad / Gloomy'
  },
  ES: {
    'Mutlu': 'Feliz',
    'Enerjik': 'Enérgico/a',
    'Sakin': 'Tranquilo/a',
    'Duyarlı / Hassas': 'Sensible',
    'Halsiz / Yorgun': 'Cansado/a',
    'Gergin / Sinirli': 'Ansioso/a',
    'Mutsuz / Hüzünlü': 'Triste'
  }
};

export default function DailyLogger({ user, onLogSaved, selectedDateStr, onSetSelectedDateStr, lang = 'TR' }: Props) {
  const isEn = lang === 'EN';
  const isEs = lang === 'ES';
  const [currentDate, setCurrentDate] = useState<string>(() => {
    return selectedDateStr || new Date().toISOString().split('T')[0];
  });

  // Calendar states
  const [calendarYear, setCalendarYear] = useState<number>(new Date().getFullYear());
  const [calendarMonth, setCalendarMonth] = useState<number>(new Date().getMonth()); // 0-11

  // Logging states
  const [flow, setFlow] = useState<'none' | 'light' | 'medium' | 'heavy'>('none');
  const [selectedSymptoms, setSelectedSymptoms] = useState<string[]>([]);
  const [selectedMood, setSelectedMood] = useState<string>('Sakin');
  const [weight, setWeight] = useState<number>(58.0);
  const [temp, setTemp] = useState<number>(36.5);
  const [water, setWater] = useState<number>(6);
  const [sleep, setSleep] = useState<number>(8);
  const [painLevel, setPainLevel] = useState<number>(1);
  const [energyLevel, setEnergyLevel] = useState<number>(3);
  const [notes, setNotes] = useState<string>('');

  const [savedLogs, setSavedLogs] = useState<Record<string, DailyLog>>({});
  const [isSavedNotify, setIsSavedNotify] = useState(false);
  const [showClearConfirm, setShowClearConfirm] = useState(false);

  // Load logs dictionary on mount/update
  const loadLogsFromLS = () => {
    const raw = localStorage.getItem('cycle_daily_logs');
    if (raw) {
      try {
        setSavedLogs(JSON.parse(raw));
      } catch (err) {
        console.error(err);
      }
    }
  };

  useEffect(() => {
    loadLogsFromLS();
  }, [isSavedNotify]);

  useEffect(() => {
    if (selectedDateStr) {
      setCurrentDate(selectedDateStr);
    }
  }, [selectedDateStr]);

  // Read logs for actual date fields
  useEffect(() => {
    const log = savedLogs[currentDate];
    if (log) {
      setFlow(log.flow || 'none');
      setSelectedSymptoms(log.symptoms || []);
      setSelectedMood(log.mood || 'Sakin');
      setWeight(log.weight || 58.0);
      setTemp(log.temp || 36.5);
      setWater(log.water || 6);
      setSleep(log.sleep || 8);
      setPainLevel(log.painLevel || 1);
      setEnergyLevel(log.energyLevel || 3);
      setNotes(log.notes || '');
    } else {
      // Default blank values
      setFlow('none');
      setSelectedSymptoms([]);
      setSelectedMood('Sakin');
      
      // Auto prefill from closest log if possible, otherwise reasonable defaults
      const sortedDates = Object.keys(savedLogs).sort();
      if (sortedDates.length > 0) {
        const lastLog = savedLogs[sortedDates[sortedDates.length - 1]];
        setWeight(lastLog.weight || 58.0);
        setTemp(36.5);
      } else {
        setWeight(58.0);
        setTemp(36.5);
      }
      setWater(6);
      setSleep(8);
      setPainLevel(1);
      setEnergyLevel(3);
      setNotes('');
    }
  }, [currentDate, savedLogs]);

  // Save specific day's records
  const handleSaveLog = (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    
    const record: DailyLog = {
      date: currentDate,
      flow,
      symptoms: selectedSymptoms,
      mood: selectedMood,
      weight: Number(weight),
      temp: Number(temp),
      water: Number(water),
      sleep: Number(sleep),
      painLevel: Number(painLevel),
      energyLevel: Number(energyLevel),
      notes: notes.trim()
    };

    const updated = { ...savedLogs, [currentDate]: record };
    localStorage.setItem('cycle_daily_logs', JSON.stringify(updated));
    setSavedLogs(updated);

    onLogSaved();

    setIsSavedNotify(true);
    setTimeout(() => setIsSavedNotify(false), 2000);
  };

  const handleClearLog = () => {
    const updated = { ...savedLogs };
    delete updated[currentDate];
    localStorage.setItem('cycle_daily_logs', JSON.stringify(updated));
    setSavedLogs(updated);
    onLogSaved();
    setShowClearConfirm(false);
  };

  // Toggle Symptom Pills
  const toggleSymptom = (sName: string) => {
    setSelectedSymptoms(prev => 
      prev.includes(sName) ? prev.filter(x => x !== sName) : [...prev, sName]
    );
  };

  // CALENDAR CALCULATION UTILS
  const monthsTr = [
    'Ocak', 'Şubat', 'Mart', 'Nisan', 'Mayıs', 'Haziran', 
    'Temmuz', 'Ağustos', 'Eylül', 'Ekim', 'Kasım', 'Aralık'
  ];

  const daysOfWeekTr = ['Pt', 'Sa', 'Ça', 'Pe', 'Cu', 'Ct', 'Pa'];

  const getDaysInMonth = (year: number, month: number) => {
    return new Date(year, month + 1, 0).getDate();
  };

  const getFirstDayIndex = (year: number, month: number) => {
    const rawIndex = new Date(year, month, 1).getDay(); // Sunday is 0, Monday-Saturday is 1-6
    return rawIndex === 0 ? 6 : rawIndex - 1; // Align so Monday is 0
  };

  const shiftMonth = (direction: number) => {
    let nextMonth = calendarMonth + direction;
    let nextYear = calendarYear;

    if (nextMonth < 0) {
      nextMonth = 11;
      nextYear -= 1;
    } else if (nextMonth > 11) {
      nextMonth = 0;
      nextYear += 1;
    }

    setCalendarMonth(nextMonth);
    setCalendarYear(nextYear);
  };

  // Check biological status
  const getDayBiologicalState = (year: number, month: number, day: number) => {
    const d = new Date(year, month, day);
    d.setHours(12, 0, 0, 0);

    const startRegl = new Date(user.lastPeriodDate);
    startRegl.setHours(12, 0, 0, 0);

    const diffTime = d.getTime() - startRegl.getTime();
    const diffDays = Math.floor(diffTime / (1000 * 60 * 60 * 24));

    // Support cyclical calculation
    const cycleDay = ((diffDays % user.cycleLength) + user.cycleLength) % user.cycleLength + 1;

    let isPeriod = false;
    let isOvulation = false;
    let isFertile = false;

    if (cycleDay <= user.periodLength) {
      isPeriod = true;
    }

    const ovulatoryDay = Math.round(user.cycleLength / 2); // e.g., Day 14 for 28 days

    if (cycleDay === ovulatoryDay) {
      isOvulation = true;
    } else if (cycleDay >= ovulatoryDay - 4 && cycleDay < ovulatoryDay) {
      isFertile = true; // High fertile window
    } else if (cycleDay > ovulatoryDay && cycleDay <= ovulatoryDay + 1) {
      isFertile = true;
    }

    const isoString = `${year}-${String(month + 1).padStart(2, '0')}-${String(day).padStart(2, '0')}`;
    const hasLog = !!savedLogs[isoString];

    return { isPeriod, isOvulation, isFertile, hasLog, cycleDay };
  };

  const handleCalendarDayClick = (day: number) => {
    const formattedDate = `${calendarYear}-${String(calendarMonth + 1).padStart(2, '0')}-${String(day).padStart(2, '0')}`;
    setCurrentDate(formattedDate);
    if (onSetSelectedDateStr) onSetSelectedDateStr(formattedDate);
  };

  // Render Calendar Matrix
  const daysInMonth = getDaysInMonth(calendarYear, calendarMonth);
  const firstDayIdx = getFirstDayIndex(calendarYear, calendarMonth);
  const totalSlots = Math.ceil((daysInMonth + firstDayIdx) / 7) * 7;

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 items-start">
      
      {/* COLUMN 1: REGL TAKVİMİ */}
      <div className="bg-white/[0.045] rounded-2xl p-4 border border-white/[0.08] space-y-3.5">
        
        {/* Calendar Controller Header */}
        <div className="flex items-center justify-between pb-1.5 border-b border-white/[0.06]">
          <div className="flex items-center gap-1.5">
            <CalIcon className="w-4 h-4 text-[#c9536a] animate-pulse" />
            <h3 className="font-serif text-xs font-semibold text-[#f0e6ff]">
              {monthsTr[calendarMonth]} {calendarYear}
            </h3>
          </div>
          <div className="flex gap-1">
            <button
              onClick={() => shiftMonth(-1)}
              className="p-1 hover:bg-white/[0.05] rounded-lg cursor-pointer border border-white/[0.08] text-[#a89bc2]"
            >
              <ChevronLeft className="w-3.5 h-3.5" />
            </button>
            <button
              onClick={() => {
                const today = new Date();
                setCalendarMonth(today.getMonth());
                setCalendarYear(today.getFullYear());
                const str = today.toISOString().split('T')[0];
                setCurrentDate(str);
                if (onSetSelectedDateStr) onSetSelectedDateStr(str);
              }}
              className="text-[10px] font-bold px-1.5 py-0.5 hover:bg-white/[0.05] rounded-lg cursor-pointer border border-white/[0.08] text-[#f0e6ff]"
            >
              Bugün
            </button>
            <button
              onClick={() => shiftMonth(1)}
              className="p-1 hover:bg-white/[0.05] rounded-lg cursor-pointer border border-white/[0.08] text-[#a89bc2]"
            >
              <ChevronRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>

        {/* Days of week header */}
        <div className="grid grid-cols-7 text-center">
          {daysOfWeekTr.map((d) => (
            <span key={d} className="text-[9px] font-extrabold text-[#a89bc2] uppercase py-1 block">
              {d}
            </span>
          ))}
        </div>

        {/* Calendar Matrix grid */}
        <div className="grid grid-cols-7 gap-1 text-center font-sans">
          {/* Empty pre-offset days */}
          {Array.from({ length: firstDayIdx }).map((_, idx) => (
            <div key={`empty-${idx}`} className="aspect-square opacity-10 bg-white/[0.02] rounded-lg"></div>
          ))}

          {/* Actual days */}
          {Array.from({ length: daysInMonth }).map((_, idx) => {
            const dayNum = idx + 1;
            const formattedMonthStr = String(calendarMonth + 1).padStart(2, '0');
            const formattedDayStr = String(dayNum).padStart(2, '0');
            const dateStr = `${calendarYear}-${formattedMonthStr}-${formattedDayStr}`;
            const isSelected = dateStr === currentDate;
            const isToday = dateStr === new Date().toISOString().split('T')[0];

            const bio = getDayBiologicalState(calendarYear, calendarMonth, dayNum);

            let dayClasses = "aspect-square flex flex-col items-center justify-between p-1 rounded-lg text-xxs font-semibold cursor-pointer relative border transition-all duration-150 ";
            
            // Apply biology colors
            if (bio.isPeriod) {
              dayClasses += "bg-rose-500/15 border-rose-500/30 text-rose-300 hover:bg-rose-500/25 ";
            } else if (bio.isOvulation) {
              dayClasses += "bg-amber-500/15 border-amber-500/30 text-amber-300 hover:bg-amber-500/25 ";
            } else if (bio.isFertile) {
              dayClasses += "bg-pink-500/15 border-pink-500/30 text-pink-300 hover:bg-pink-500/25 ";
            } else {
              dayClasses += "bg-transparent border-transparent text-[#a89bc2] hover:bg-white/[0.03] ";
            }

            if (isSelected) {
              dayClasses += " ring-1 ring-[#c9536a] border-[#c9536a] font-bold z-10 scale-[1.04] ";
            }

            return (
              <div 
                key={dayNum} 
                onClick={() => handleCalendarDayClick(dayNum)}
                className={dayClasses}
              >
                <span className="text-[8px] leading-none select-none block min-h-[8px]">
                  {bio.isOvulation ? '⭐' : ''}
                </span>

                <span className={`text-[11px] leading-none flex items-center justify-center ${isToday ? 'bg-[#c9536a] text-white rounded-full w-4 h-4' : ''}`}>
                  {dayNum}
                </span>

                {/* Bottom line dots (Log indicators) */}
                <div className="flex justify-center h-1 w-full gap-0.5">
                  {bio.hasLog && (
                    <span className="w-1 h-1 rounded-full bg-emerald-400"></span>
                  )}
                  {bio.isPeriod && !bio.hasLog && (
                    <span className="w-1 h-1 rounded-full bg-rose-400"></span>
                  )}
                </div>
              </div>
            );
          })}

          {/* Post offset padding empty grids */}
          {Array.from({ length: totalSlots - (daysInMonth + firstDayIdx) }).map((_, idx) => (
            <div key={`empty-post-${idx}`} className="aspect-square opacity-10 bg-white/[0.02] rounded-lg"></div>
          ))}
        </div>

        {/* Legend color codes indicators */}
        <div className="border-t border-white/[0.06] pt-2 flex flex-wrap gap-2 text-[9px] text-[#a89bc2] justify-between">
          <div className="flex items-center gap-1">
            <span className="w-2 h-2 rounded bg-rose-550/30 border border-rose-500/40"></span>
            <span>{isEs ? 'Periodo' : isEn ? 'Period' : 'Regl'}</span>
          </div>
          <div className="flex items-center gap-1">
            <span className="w-2 h-2 rounded bg-pink-550/30 border border-pink-500/40"></span>
            <span>{isEs ? 'Fértil' : isEn ? 'Fertile' : 'Doğurgan'}</span>
          </div>
          <div className="flex items-center gap-1">
            <span className="w-2 h-2 rounded bg-amber-550/30 border border-amber-500/40"></span>
            <span>{isEs ? 'Ovulación' : isEn ? 'Ovulation' : 'Yumurtlama'}</span>
          </div>
          <div className="flex items-center gap-1">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-400"></span>
            <span>{isEs ? 'Registrado' : isEn ? 'Logged' : 'Girilmiş'}</span>
          </div>
        </div>

        {/* Selected date state card */}
        <div className="bg-white/[0.02] rounded-xl p-2.5 border border-white/[0.04] text-[10px] space-y-0.5">
          <span className="text-[7px] text-[#a89bc2] font-bold uppercase tracking-wider block">
            {isEs ? 'FECHA SELECCIONADA' : isEn ? 'SELECTED DATE' : 'SEÇİLEN GÜN'}
          </span>
          <p className="text-[#f0e6ff] font-medium">
            {new Date(currentDate).toLocaleDateString(isEs ? 'es-ES' : isEn ? 'en-US' : 'tr-TR', { day: 'numeric', month: 'long', year: 'numeric' })}
          </p>
          <p className="text-[#a89bc2] text-[9px]">
            {isEs ? (
              <>
                Registros del <span className="text-white font-bold">día {getDayBiologicalState(Number(currentDate.split('-')[0]), Number(currentDate.split('-')[1]) - 1, Number(currentDate.split('-')[2])).cycleDay}</span> de tu ciclo.
              </>
            ) : isEn ? (
              <>
                All records custom to <span className="text-white font-bold">day {getDayBiologicalState(Number(currentDate.split('-')[0]), Number(currentDate.split('-')[1]) - 1, Number(currentDate.split('-')[2])).cycleDay}</span> of your cycle.
              </>
            ) : (
              <>
                Döngünüzün <span className="text-white font-bold">{getDayBiologicalState(Number(currentDate.split('-')[0]), Number(currentDate.split('-')[1]) - 1, Number(currentDate.split('-')[2])).cycleDay}. gününe</span> özel tüm kayıtlar burada.
              </>
            )}
          </p>
        </div>

      </div>

      {/* COLUMN 2: GÜNLÜK DURUM REÇETESİ */}
      <div className="bg-white/[0.045] rounded-2xl p-4 border border-white/[0.08]">
        
        <form onSubmit={handleSaveLog} className="space-y-3.5">
          
          {/* Section banner */}
          <div className="flex items-center justify-between pb-1.5 border-b border-white/[0.06]">
            <div>
              <span className="text-[8px] font-bold text-[#c9536a] uppercase tracking-wider block">
                {isEs ? 'FORMULARIO DE ESTADO DIARIO' : isEn ? 'DAILY STATUS FORM' : 'GÜNLÜK TAKİP FORMU'}
              </span>
              <h3 className="font-serif text-[11px] font-bold text-[#f0e6ff] truncate">
                {isEs 
                  ? `Registro del ${new Date(currentDate).toLocaleDateString('es-ES', { day: 'numeric', month: 'long' })}`
                  : isEn 
                  ? `${new Date(currentDate).toLocaleDateString('en-US', { day: 'numeric', month: 'long' })} Log`
                  : `${new Date(currentDate).toLocaleDateString('tr-TR', { day: 'numeric', month: 'long' })} Günlüğü`
                }
              </h3>
            </div>
            
            {savedLogs[currentDate] && (
              <div className="flex items-center gap-1.5 shrink-0">
                {showClearConfirm ? (
                  <div className="flex items-center gap-1 bg-black/40 border border-white/15 px-1.5 py-0.5 rounded-lg">
                    <span className="text-[7.5px] text-rose-300 font-bold uppercase tracking-wider">
                      {isEn ? 'Sure?' : isEs ? '¿Seguro?' : 'Emin misiniz?'}
                    </span>
                    <button
                      type="button"
                      onClick={handleClearLog}
                      className="text-[7.5px] bg-rose-600 hover:bg-rose-700 text-white font-bold px-1 py-0.5 rounded cursor-pointer leading-tight"
                    >
                      {isEn ? 'Yes' : isEs ? 'Sí' : 'Evet'}
                    </button>
                    <button
                      type="button"
                      onClick={() => setShowClearConfirm(false)}
                      className="text-[7.5px] bg-white/10 hover:bg-white/15 text-stone-300 font-bold px-1 py-0.5 rounded cursor-pointer leading-tight"
                    >
                      {isEn ? 'No' : isEs ? 'No' : 'Hayır'}
                    </button>
                  </div>
                ) : (
                  <button
                    type="button"
                    onClick={() => setShowClearConfirm(true)}
                    title={isEs ? 'Borrar Registro' : isEn ? 'Clear Log' : 'Kaydı Temizle'}
                    className="p-1 border border-white/[0.08] hover:bg-white/[0.05] rounded-lg text-rose-450 hover:text-rose-400 cursor-pointer transition-colors"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                )}
              </div>
            )}
          </div>

          {/* 1. FLOW INTENSITY */}
          <div>
            <label className="block text-[8px] font-bold text-[#a89bc2] uppercase tracking-wider mb-1">
              {isEs ? 'INTENSIDAD DE FLUJO' : isEn ? 'PERIOD FLOW INTENSITY' : 'REGL AKIŞ ŞİDDETİ'}
            </label>
            <div className="grid grid-cols-4 gap-1.5">
              {[
                { id: 'none', label: isEs ? 'Ninguno' : isEn ? 'None' : 'Yok', icon: '⚪' },
                { id: 'light', label: isEs ? 'Ligero' : isEn ? 'Light' : 'Hafif', icon: '💧' },
                { id: 'medium', label: isEs ? 'Moderado' : isEn ? 'Medium' : 'Orta', icon: '🩸' },
                { id: 'heavy', label: isEs ? 'Abundante' : isEn ? 'Heavy' : 'Yoğun', icon: '🩸🩸' }
              ].map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setFlow(item.id as any)}
                  className={`py-2 rounded-xl text-center flex flex-col items-center justify-center gap-0.5 border cursor-pointer select-none transition-all duration-150 ${
                    flow === item.id 
                      ? 'bg-[#c9536a] border-[#c9536a] text-white font-bold' 
                      : 'bg-white/[0.02] border-white/[0.05] hover:bg-white/[0.04] text-[#a89bc2]'
                  }`}
                >
                  <span className="text-xs select-none">{item.icon}</span>
                  <span className="text-[8px] leading-tight">{item.label}</span>
                </button>
              ))}
            </div>
          </div>

          {/* 2. PHYSICAL SYMPTOMS Checkbox pills */}
          <div>
            <label className="block text-[8px] font-bold text-[#a89bc2] uppercase tracking-wider mb-1">
              {isEs ? 'SÍNTOMAS FÍSICOS (Seleccionar)' : isEn ? 'PHYSICAL SYMPTOMS (Select)' : 'HİSSEDİLEN BELİRTİLER (Tıklayın)'}
            </label>
            <div className="flex flex-wrap gap-1 max-h-24 overflow-y-auto pr-1">
              {ALL_SYMPTOMS.map((sym) => {
                const isSelected = selectedSymptoms.includes(sym.name);
                const symNameDisplay = isEs ? (SYMPTOM_TRANSLATIONS.ES[sym.name] || sym.name) : isEn ? (SYMPTOM_TRANSLATIONS.EN[sym.name] || sym.name) : sym.name;
                return (
                  <button
                    key={sym.name}
                    type="button"
                    onClick={() => toggleSymptom(sym.name)}
                    className={`px-2 py-1 rounded-lg text-[9px] font-medium cursor-pointer transition-all flex items-center gap-1 ${
                      isSelected 
                        ? 'bg-[#c9536a] text-white border-none' 
                        : 'bg-white/[0.04] text-[#a89bc2] border border-white/[0.05] hover:bg-white/[0.08]'
                    }`}
                  >
                    <span className="select-none text-[10px]">{sym.icon}</span>
                    <span>{symNameDisplay}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* 3. EMOTIONAL MOOD */}
          <div>
            <label className="block text-[8px] font-bold text-[#a89bc2] uppercase tracking-wider mb-1">
              {isEs ? 'ESTADO EMOCIONAL' : isEn ? 'EMOTIONAL MOOD' : 'DUYGU DURUMU'}
            </label>
            <div className="flex flex-wrap gap-1 max-h-20 overflow-y-auto pr-1">
              {ALL_MOODS.map((md) => {
                const isSelected = selectedMood === md.name;
                const moodNameDisplay = isEs ? (MOOD_TRANSLATIONS.ES[md.name] || md.name) : isEn ? (MOOD_TRANSLATIONS.EN[md.name] || md.name) : md.name;
                return (
                  <button
                    key={md.name}
                    type="button"
                    onClick={() => setSelectedMood(md.name)}
                    className={`px-2 py-1 rounded-lg text-[9px] font-medium cursor-pointer transition-all flex items-center gap-1 ${
                      isSelected 
                        ? 'bg-[#9d4edd] text-white border-none' 
                        : 'bg-white/[0.04] text-[#a89bc2] border border-white/[0.05] hover:bg-white/[0.08]'
                    }`}
                  >
                    <span className="select-none text-[10px]">{md.icon}</span>
                    <span>{moodNameDisplay}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* 4. VITALS METRICS NUMBERS */}
          <div className="grid grid-cols-2 gap-2 pb-1 border-t border-white/[0.05] pt-2">
            <div>
              <label className="block text-[8px] font-bold text-[#a89bc2] uppercase tracking-wider mb-0.5">
                {isEs ? 'PESO (KG)' : isEn ? 'WEIGHT (KG)' : 'KİLO (KG)'}
              </label>
              <input
                type="number"
                step="0.1"
                min="30"
                max="150"
                value={weight}
                onChange={(e) => setWeight(parseFloat(e.target.value) || 58.0)}
                className="w-full bg-white/[0.03] text-[#f0e6ff] border border-white/[0.06] focus:border-[#c9536a]/50 focus:outline-none rounded-lg px-2 py-1 text-[11px] font-semibold"
              />
            </div>

            <div>
              <label className="block text-[8px] font-bold text-[#a89bc2] uppercase tracking-wider mb-0.5">
                {isEs ? 'TEMPERATURA (°C)' : isEn ? 'TEMPERATURE (°C)' : 'Sıcaklık (°C)'}
              </label>
              <input
                type="number"
                step="0.05"
                min="35"
                max="39"
                value={temp}
                onChange={(e) => setTemp(parseFloat(e.target.value) || 36.5)}
                className="w-full bg-white/[0.03] text-[#f0e6ff] border border-white/[0.06] focus:border-[#c9536a]/50 focus:outline-none rounded-lg px-2 py-1 text-[11px] font-semibold"
              />
            </div>
          </div>

          {/* 5. WATER AND SLEEP COUNTERS */}
          <div className="grid grid-cols-2 gap-2 text-[10px]">
            {/* Water intake */}
            <div className="bg-white/[0.01] p-1.5 rounded-lg border border-white/[0.04] flex items-center justify-between">
              <div>
                <span className="text-[7px] font-bold text-[#a89bc2] uppercase">{isEs ? 'AGUA' : isEn ? 'WATER' : 'SU'}</span>
                <span className="text-[10px] font-bold text-[#f0e6ff] block">💧 {water} {isEs ? 'Vasos' : isEn ? 'Glasses' : 'Bardak'}</span>
              </div>
              <div className="flex gap-0.5">
                <button
                  type="button"
                  onClick={() => setWater(Math.max(0, water - 1))}
                  className="w-5 h-5 rounded border border-white/[0.1] bg-white/[0.02] flex items-center justify-center cursor-pointer text-[#a89bc2]"
                >
                  <Minus className="w-2.5 h-2.5" />
                </button>
                <button
                  type="button"
                  onClick={() => setWater(water + 1)}
                  className="w-5 h-5 rounded border border-white/[0.1] bg-white/[0.02] flex items-center justify-center cursor-pointer text-[#a89bc2]"
                >
                  <Plus className="w-2.5 h-2.5" />
                </button>
              </div>
            </div>

            {/* Sleep duration */}
            <div className="bg-white/[0.01] p-1.5 rounded-lg border border-white/[0.04] flex items-center justify-between">
              <div>
                <span className="text-[7px] font-bold text-[#a89bc2] uppercase">{isEs ? 'SUEÑO' : isEn ? 'SLEEP' : 'UYKU'}</span>
                <span className="text-[10px] font-bold text-[#f0e6ff] block">😴 {sleep} {isEs ? 'Horas' : isEn ? 'Hours' : 'Saat'}</span>
              </div>
              <div className="flex gap-0.5">
                <button
                  type="button"
                  onClick={() => setSleep(Math.max(0, sleep - 1))}
                  className="w-5 h-5 rounded border border-white/[0.1] bg-white/[0.02] flex items-center justify-center cursor-pointer text-[#a89bc2]"
                >
                  <Minus className="w-2.5 h-2.5" />
                </button>
                <button
                  type="button"
                  onClick={() => setSleep(sleep + 1)}
                  className="w-5 h-5 rounded border border-white/[0.1] bg-white/[0.02] flex items-center justify-center cursor-pointer text-[#a89bc2]"
                >
                  <Plus className="w-2.5 h-2.5" />
                </button>
              </div>
            </div>
          </div>

          {/* 6. SLIDERS FOR SENSITIVITY OR PAIN AND ENERGY*/}
          <div className="grid grid-cols-2 gap-2 text-[10px] pt-1">
            <div>
              <div className="flex justify-between text-[8px] text-[#a89bc2] font-bold uppercase">
                <span>{isEs ? 'DOLOR DE CÓLICOS' : isEn ? 'CRAMP PAIN' : 'SANCI AĞRI'}</span>
                <span className="text-[#a89bc2]">{painLevel}/5</span>
              </div>
              <input
                type="range"
                min="1"
                max="5"
                value={painLevel}
                onChange={(e) => setPainLevel(parseInt(e.target.value))}
                className="w-full accent-rose-500 h-1 bg-white/[0.08] rounded-lg cursor-pointer"
              />
            </div>

            <div>
              <div className="flex justify-between text-[8px] text-[#a89bc2] font-bold uppercase">
                <span>{isEs ? 'ENERGÍA' : isEn ? 'ENERGY' : 'ENERJİ'}</span>
                <span className="text-[#a89bc2]">{energyLevel}/5</span>
              </div>
              <input
                type="range"
                min="1"
                max="5"
                value={energyLevel}
                onChange={(e) => setEnergyLevel(parseInt(e.target.value))}
                className="w-full accent-emerald-500 h-1 bg-white/[0.08] rounded-lg cursor-pointer"
              />
            </div>
          </div>

          {/* 7. GENERAL JOURNAL NOTES */}
          <div>
            <textarea
              rows={1}
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              placeholder={isEs ? 'Añadir notas diarias privadas...' : isEn ? 'Add private daily notes...' : 'Not ekleyin...'}
              className="w-full bg-white/[0.03] text-[#f0e6ff] focus:bg-[#150e2f] border border-white/[0.06] focus:border-[#c9536a]/50 focus:outline-none rounded-xl px-2.5 py-1.5 text-[#f0e6ff] text-xxs font-semibold leading-relaxed"
            />
          </div>

          {/* SUBMIT */}
          <div className="flex items-center justify-between pt-1">
            {isSavedNotify ? (
              <span className="text-[9px] font-semibold text-emerald-400 bg-emerald-500/10 border border-emerald-500/20 px-2 py-1 rounded-lg flex items-center gap-1 animate-pulse">
                <Check className="w-3.5 h-3.5" />
                <span>{isEs ? 'Guardado con éxito' : isEn ? 'Saved successfully' : 'Kaydedildi'}</span>
              </span>
            ) : (
              <span className="text-none"></span> // Spacer
            )}

            <button
              type="submit"
              className="bg-[#c9536a] hover:bg-[#e4728b] text-white text-[10px] font-bold px-4 py-2 rounded-xl cursor-pointer hover:scale-[1.01] transition-all flex items-center gap-1.5 shadow"
            >
              <Save className="w-3.5 h-3.5" />
              <span>{isEs ? 'Guardar' : isEn ? 'Save' : 'Kaydet'}</span>
            </button>
          </div>

        </form>

      </div>

    </div>

    <div className="border-t border-white/[0.08] pt-6">
      <MedicationTracker 
        user={user} 
        activeDateStr={currentDate}
        onTrackerUpdated={onLogSaved}
        lang={lang}
      />
    </div>

  </div>
  );
}
