import { useState, useEffect } from 'react';
import { CyclePhaseType } from '../types';
import { Calendar, HelpCircle, ArrowRight, RotateCcw } from 'lucide-react';

interface Props {
  onPhaseSelected: (phase: CyclePhaseType, day: number) => void;
  currentActivePhase: CyclePhaseType;
}

export default function CycleSimulator({ onPhaseSelected, currentActivePhase }: Props) {
  const [lastPeriodDate, setLastPeriodDate] = useState<string>('');
  const [cycleLength, setCycleLength] = useState<number>(28);
  const [periodLength, setPeriodLength] = useState<number>(5);

  const [simulatedDay, setSimulatedDay] = useState<number | null>(null);
  const [simulatedPhase, setSimulatedPhase] = useState<CyclePhaseType | null>(null);
  const [daysRemaining, setDaysRemaining] = useState<number | null>(null);
  const [daysToNextOvulation, setDaysToNextOvulation] = useState<number | null>(null);

  // Initialize with a recent date (e.g., 7 days ago) to show instant beautiful results
  useEffect(() => {
    const today = new Date();
    const sevenDaysAgo = new Date();
    sevenDaysAgo.setDate(today.getDate() - 7);
    setLastPeriodDate(sevenDaysAgo.toISOString().split('T')[0]);
  }, []);

  // Recalculate whenever inputs change
  useEffect(() => {
    if (!lastPeriodDate) return;

    const today = new Date();
    today.setHours(0, 0, 0, 0);
    
    const lastPeriod = new Date(lastPeriodDate);
    lastPeriod.setHours(0, 0, 0, 0);

    const diffTime = today.getTime() - lastPeriod.getTime();
    const diffDays = Math.floor(diffTime / (1000 * 60 * 60 * 24));

    if (diffDays < 0) {
      // Future date fallback
      setSimulatedDay(null);
      setSimulatedPhase(null);
      return;
    }

    // Get exact current position within the cyclical wave
    const currentDay = (diffDays % cycleLength) + 1;
    setSimulatedDay(currentDay);

    // Determine the exact physiological stage
    let phase: CyclePhaseType = 'menstruation';
    const ovulatoryDay = Math.round(cycleLength / 2); // e.g., Day 14 in a 28-day cycle

    if (currentDay <= periodLength) {
      phase = 'menstruation';
    } else if (currentDay < ovulatoryDay - 1) {
      phase = 'follicular';
    } else if (currentDay >= ovulatoryDay - 1 && currentDay <= ovulatoryDay + 1) {
      phase = 'ovulatory';
    } else {
      phase = 'luteal';
    }

    setSimulatedPhase(phase);

    // Forecast metrics
    const remainingToNext = cycleLength - currentDay + 1;
    setDaysRemaining(remainingToNext);

    let toOvulation = ovulatoryDay - currentDay;
    if (toOvulation < -1) {
      toOvulation = cycleLength - currentDay + ovulatoryDay;
    }
    setDaysToNextOvulation(toOvulation);

    // Emit back to parent sync state to focus recommendations automatically!
    onPhaseSelected(phase, currentDay);

  }, [lastPeriodDate, cycleLength, periodLength]);

  const phaseTranslations: Record<CyclePhaseType, string> = {
    menstruation: 'Kış: Regl Fazı 🩸',
    follicular: 'İlkbahar: Foliküler Faz 🌸',
    ovulatory: 'Yaz: Yumurtlama Fazı 🌞',
    luteal: 'Sonbahar: Luteal Faz 🍂'
  };

  const getPhaseTextColor = (phase: CyclePhaseType) => {
    if (phase === 'menstruation') return 'text-rose-500';
    if (phase === 'follicular') return 'text-pink-500';
    if (phase === 'ovulatory') return 'text-amber-600';
    return 'text-indigo-600';
  };

  const handleReset = () => {
    const today = new Date();
    const sevenDaysAgo = new Date();
    sevenDaysAgo.setDate(today.getDate() - 7);
    setLastPeriodDate(sevenDaysAgo.toISOString().split('T')[0]);
    setCycleLength(28);
    setPeriodLength(5);
  };

  return (
    <div id="cycle-simulator" className="bg-white/[0.045] border border-white/[0.08] rounded-2xl p-4 transition-all duration-300">
      <div className="flex items-center justify-between mb-3">
        <div className="flex items-center gap-2">
          <div className="p-1.5 bg-white/[0.05] text-[#f0e6ff] rounded-lg">
            <Calendar className="w-4 h-4 animate-pulse" />
          </div>
          <div>
            <h3 className="font-serif text-sm font-semibold text-[#f0e6ff]">Döngü Planlayıcı</h3>
            <p className="text-[10px] text-[#a89bc2]">Tarihlerinize özel egzersiz & beslenme zamanlamaları.</p>
          </div>
        </div>
        <button
          onClick={handleReset}
          title="Sıfırla"
          className="text-[#a89bc2] hover:text-[#f0e6ff] p-1.5 hover:bg-white/[0.05] rounded-xl cursor-pointer transition-colors"
        >
          <RotateCcw className="w-3.5 h-3.5" />
        </button>
      </div>

      <div className="grid grid-cols-1 gap-3 mb-4">
        {/* Date choice */}
        <div>
          <label className="block text-[9px] font-bold text-[#a89bc2] uppercase tracking-wider mb-1">
            SON REGL BAŞLANGICI
          </label>
          <input
            type="date"
            value={lastPeriodDate}
            onChange={(e) => setLastPeriodDate(e.target.value)}
            max={new Date().toISOString().split('T')[0]}
            className="w-full bg-white/[0.04] focus:bg-[#150e2f] text-[#f0e6ff] border border-white/[0.08] focus:border-[#c9536a]/50 focus:outline-none rounded-xl px-3 py-1.5 text-xs font-semibold cursor-pointer text-stone-100"
          />
        </div>

        {/* Cycle Length */}
        <div>
          <div className="flex justify-between items-center mb-1">
            <label className="block text-[9px] font-bold text-[#a89bc2] uppercase tracking-wider">
              DÖNGÜ SÜRESİ
            </label>
            <span className="text-[10px] font-bold text-[#f0e6ff] bg-white/[0.05] px-1.5 py-0.5 rounded">{cycleLength} Gün</span>
          </div>
          <div className="flex items-center gap-2">
            <input
              type="range"
              min="21"
              max="40"
              value={cycleLength}
              onChange={(e) => setCycleLength(parseInt(e.target.value))}
              className="flex-1 accent-[#c9536a] cursor-pointer h-1.5 bg-white/[0.08] rounded-lg"
            />
          </div>
        </div>

        {/* Bleeding Length */}
        <div>
          <div className="flex justify-between items-center mb-1">
            <label className="block text-[9px] font-bold text-[#a89bc2] uppercase tracking-wider">
              KANAMA SÜRESİ
            </label>
            <span className="text-[10px] font-bold text-[#f0e6ff] bg-white/[0.05] px-1.5 py-0.5 rounded">{periodLength} Gün</span>
          </div>
          <div className="flex items-center gap-2">
            <input
              type="range"
              min="3"
              max="10"
              value={periodLength}
              onChange={(e) => setPeriodLength(parseInt(e.target.value))}
              className="flex-1 accent-[#c9536a] cursor-pointer h-1.5 bg-white/[0.08] rounded-lg"
            />
          </div>
        </div>
      </div>

      {/* Result Card */}
      {simulatedDay && simulatedPhase ? (
        <div className="bg-white/[0.02] p-3 text-left rounded-xl border border-white/[0.06] flex flex-col items-start gap-2.5 animate-fadeUp">
          <div className="flex items-center gap-3 w-full">
            <div className="w-12 h-12 rounded-full bg-gradient-to-tr from-[#c9536a] to-[#9d4edd] text-white flex flex-col items-center justify-center shrink-0">
              <span className="text-[7px] font-bold tracking-tighter text-[#f0e6ff]/70" style={{ lineHeight: 1 }}>DÖNGÜ</span>
              <span className="text-sm font-extrabold leading-tight">{simulatedDay}. GÜN</span>
            </div>
            <div>
              <span className="text-[9px] font-bold text-[#a89bc2] block tracking-wider uppercase">HESAPLANAN MEVCUT EVRE</span>
              <h4 className="font-serif text-[13px] font-extrabold leading-tight text-[#f0e6ff]">
                {phaseTranslations[simulatedPhase]}
              </h4>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-2 w-full pt-2 border-t border-white/[0.05]">
            <div className="p-2 bg-white/[0.02] border border-white/[0.04] rounded-lg text-center">
              <span className="text-[7px] font-bold text-[#a89bc2] block uppercase tracking-wider">REGL FORECAST</span>
              <span className="text-[11px] font-bold text-[#f43f5e] block">{daysRemaining} Gün Kaldı</span>
            </div>
            <div className="p-2 bg-white/[0.02] border border-white/[0.04] rounded-lg text-center">
              <span className="text-[7px] font-bold text-[#a89bc2] block uppercase tracking-wider">YUMURTLAMA</span>
              <span className="text-[11px] font-bold text-[#fbbf24] block">
                {daysToNextOvulation && daysToNextOvulation <= 0 
                  ? 'Şu an 🌟' 
                  : `${daysToNextOvulation} Gün`}
              </span>
            </div>
          </div>
        </div>
      ) : (
        <div className="bg-amber-500/10 p-3 rounded-xl border border-amber-500/20 text-center text-[10px] text-amber-300">
          Lütfen geçerli bir son adet tarihi seçin.
        </div>
      )}
    </div>
  );
}
