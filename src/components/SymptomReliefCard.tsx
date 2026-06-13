import { useState } from 'react';
import { SYMPTOMS_RELIEF_DATA } from '../data';
import { SYMPTOMS_RELIEF_DATA_EN } from '../data_en';
import { SymptomType } from '../types';
import { Sparkles, HeartPulse, Apple } from 'lucide-react';

interface Props {
  onSuggestFood?: (food: string) => void;
  onSuggestExercise?: (exercise: string) => void;
  lang?: 'TR' | 'EN' | 'ES';
}

export default function SymptomReliefCard({ onSuggestFood, onSuggestExercise, lang = 'TR' }: Props) {
  const [activeSymptom, setActiveSymptom] = useState<SymptomType>('cramps');
  const isEn = lang === 'EN' || lang === 'ES';
  const dataset = isEn ? SYMPTOMS_RELIEF_DATA_EN : SYMPTOMS_RELIEF_DATA;

  const currentSymptomData = dataset.find(s => s.id === activeSymptom) || dataset[0];

  return (
    <div id="symptom-relief-card" className="bg-white/[0.04] border border-white/[0.08] rounded-2xl p-4 transition-all duration-300">
      <div className="flex items-center gap-2 mb-3">
        <div className="p-1.5 bg-[#70c1b3]/10 text-[#70c1b3] border border-[#70c1b3]/20 rounded-lg">
          <Sparkles className="w-4 h-4" />
        </div>
        <div>
          <h3 className="font-serif text-sm font-bold text-[#f0e6ff]">
            {isEn ? 'Instant Symptom Relief' : 'Anlık Semptom Şifacısı'}
          </h3>
          <p className="text-[10px] text-[#a89bc2]">
            {isEn ? "How are you feeling today? Discover personalized remedies:" : "Bugün kendinizde ne hissediyorsunuz? Doğal çözümü bulun:"}
          </p>
        </div>
      </div>

      {/* Symptom selector buttons */}
      <div className="flex flex-wrap gap-1.5 mb-4">
        {dataset.map((s) => {
          const isSelected = s.id === activeSymptom;
          return (
            <button
              key={s.id}
              onClick={() => setActiveSymptom(s.id)}
              className={`flex items-center gap-1 px-2.5 py-1.5 rounded-lg text-[10px] font-bold cursor-pointer transition-all duration-200 ${
                isSelected
                  ? 'bg-[#c9536a] text-white font-bold shadow-md'
                  : 'bg-white/[0.03] hover:bg-white/[0.08] border border-white/[0.06] text-[#a89bc2] hover:text-[#f0e6ff]'
              }`}
            >
              <span className="text-[11px]">{s.icon}</span>
              <span>{s.name}</span>
            </button>
          );
        })}
      </div>

      {/* Result Panel */}
      <div className="bg-white/[0.02] rounded-xl p-3 border border-white/[0.06] shadow-sm">
        <div className="flex items-start gap-2.5 mb-3">
          <span className="text-xl p-1.5 bg-white/[0.04] rounded-xl border border-white/[0.08] shrink-0 shadow-xs">
            {currentSymptomData.icon}
          </span>
          <div className="flex-1 min-w-0">
            <span className="text-[7px] font-extrabold uppercase tracking-wider text-[#a89bc2]">
              {isEn ? 'WHY DOES IT OCCUR?' : 'NEDEN OLUŞUR?'}
            </span>
            <h4 className="font-bold text-white text-xs mb-0.5">{currentSymptomData.name}</h4>
            <p className="text-[10px] text-[#a89bc2] leading-normal">{currentSymptomData.explanation}</p>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-2.5 mt-2">
          {/* Exercise action */}
          <div className="bg-white/[0.01] p-3 rounded-lg border border-white/[0.05] hover:border-[#c9536a]/30 transition-colors group">
            <div className="flex items-center gap-1.5 mb-1.5">
              <div className="p-1 bg-[#c9536a]/10 text-[#e07a90] rounded">
                <HeartPulse className="w-3 h-3" />
              </div>
              <span className="text-[8px] font-extrabold text-[#e07a90] uppercase tracking-wide">
                {isEn ? 'EXERCISE HEALING' : 'EGZERSİZ ŞİFASI'}
              </span>
            </div>
            <h5 className="font-bold text-[#f0e6ff] text-[11px] mb-0.5">
              {currentSymptomData.exerciseRelief.name}
            </h5>
            <p className="text-[10px] text-[#a89bc2] leading-relaxed mb-2">
              {currentSymptomData.exerciseRelief.description}
            </p>
            {onSuggestExercise && (
              <button
                onClick={() => onSuggestExercise(currentSymptomData.exerciseRelief.name)}
                className="text-[10px] font-bold text-[#e07a90] hover:text-white hover:underline flex items-center gap-1 cursor-pointer"
              >
                {isEn ? 'Show Me How To Do It →' : 'Nasıl Yapacağımı Göster →'}
              </button>
            )}
          </div>

          {/* Nutrition action */}
          <div className="bg-white/[0.01] p-3 rounded-lg border border-white/[0.05] hover:border-[#70c1b3]/30 transition-colors group">
            <div className="flex items-center gap-1.5 mb-1.5">
              <div className="p-1 bg-[#70c1b3]/10 text-[#70c1b3] rounded">
                <Apple className="w-3 h-3" />
              </div>
              <span className="text-[8px] font-extrabold text-[#70c1b3] uppercase tracking-wide">
                {isEn ? 'NUTRITION HEALING' : 'BESLENME ŞİFASI'}
              </span>
            </div>
            <h5 className="font-bold text-[#f0e6ff] text-[11px] mb-0.5">
              {currentSymptomData.nutritionRelief.name}
            </h5>
            <p className="text-[10px] text-[#a89bc2] leading-relaxed mb-2">
              {currentSymptomData.nutritionRelief.description}
            </p>
            {onSuggestFood && (
              <button
                onClick={() => onSuggestFood(currentSymptomData.nutritionRelief.name)}
                className="text-[10px] font-bold text-[#70c1b3] hover:text-white hover:underline flex items-center gap-1 cursor-pointer"
              >
                {isEn ? 'Ask Coach for Recipe 💬' : 'Reçeteyi Koçuma Sor 💬'}
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
