import React, { useState, useEffect } from 'react';
import { Medication, User } from '../types';
import { Pill, Plus, Clock, AlertCircle, CheckCircle, Trash2 } from 'lucide-react';

interface Props {
  user: User;
  onTrackerUpdated?: () => void;
  activeDateStr?: string;
  lang?: 'TR' | 'EN' | 'ES';
}

const DEFAULT_MEDS: Medication[] = [
  {
    id: 'med_1',
    name: 'Miyoinositol Şase',
    type: 'Vitamin',
    dosage: '1 Şase (4000mg)',
    time: '08:30',
    frequency: 'Hergün',
    color: 'emerald',
    active: true,
    takenDates: []
  },
  {
    id: 'med_2',
    name: 'Magnezyum Bisglisinat',
    type: 'Vitamin',
    dosage: '1 Tablet (200mg)',
    time: '21:30',
    frequency: 'Hergün',
    color: 'indigo',
    active: true,
    takenDates: []
  },
  {
    id: 'med_3',
    name: 'Zencefil Çayı',
    type: 'Diğer',
    dosage: '1 Bardak Demleme',
    time: '13:00',
    frequency: 'Regl Döneminde',
    color: 'rose',
    active: true,
    takenDates: []
  }
];

const DEFAULT_MEDS_EN: Medication[] = [
  {
    id: 'med_1',
    name: 'Myo-Inositol Sachet',
    type: 'Vitamin',
    dosage: '1 Sachet (4000mg)',
    time: '08:30',
    frequency: 'Hergün',
    color: 'emerald',
    active: true,
    takenDates: []
  },
  {
    id: 'med_2',
    name: 'Magnesium Bisglycinate',
    type: 'Vitamin',
    dosage: '1 Tablet (200mg)',
    time: '21:35',
    frequency: 'Hergün',
    color: 'indigo',
    active: true,
    takenDates: []
  },
  {
    id: 'med_3',
    name: 'Ginger Tea',
    type: 'Diğer',
    dosage: '1 Brewed Cup',
    time: '13:00',
    frequency: 'Regl Döneminde',
    color: 'rose',
    active: true,
    takenDates: []
  }
];

export const TYPE_TRANSLATIONS: Record<'TR' | 'EN' | 'ES', Record<string, string>> = {
  TR: {
    'Vitamin': 'Vitamin / Destek',
    'Doğum Kontrol Hapı': 'Doğum Kontrol',
    'Ağrı Kesici': 'Ağrı Kesici',
    'Hap': 'Hap / Kapsül',
    'Diğer': 'Diğer / Çay'
  },
  EN: {
    'Vitamin': 'Vitamin / Supl.',
    'Doğum Kontrol Hapı': 'Birth Control Pill',
    'Ağrı Kesici': 'Painkiller',
    'Hap': 'Pill / Capsule',
    'Diğer': 'Other / Tea'
  },
  ES: {
    'Vitamin': 'Vitamina / Suplemento',
    'Doğum Kontrol Hapı': 'Píldora Anticonceptiva',
    'Ağrı Kesici': 'Analgésico',
    'Hap': 'Píldora / Cápsula',
    'Diğer': 'Otro / Té'
  }
};

export const FREQUENCY_TRANSLATIONS: Record<'TR' | 'EN' | 'ES', Record<string, string>> = {
  TR: {
    'Hergün': 'Her Gün',
    'Regl Döneminde': 'Yalnızca Regl',
    'Haftada Bir': 'Haftada Bir'
  },
  EN: {
    'Hergün': 'Everyday',
    'Regl Döneminde': 'During Period',
    'Haftada Bir': 'Weekly'
  },
  ES: {
    'Hergün': 'Todos los días',
    'Regl Döneminde': 'Durante el Período',
    'Haftada Bir': 'Semanalmente'
  }
};

export default function MedicationTracker({ user, onTrackerUpdated, activeDateStr, lang = 'TR' }: Props) {
  const isEn = lang === 'EN';
  const isEs = lang === 'ES';
  const isEnOrEs = isEn || isEs;
  const [meds, setMeds] = useState<Medication[]>([]);
  const [activeDate, setActiveDate] = useState<string>(() => {
    return activeDateStr || new Date().toISOString().split('T')[0];
  });

  // Inputs state
  const [name, setName] = useState('');
  const [type, setType] = useState<Medication['type']>('Vitamin');
  const [dosage, setDosage] = useState('');
  const [time, setTime] = useState('09:00');
  const [frequency, setFrequency] = useState('Hergün');
  const [color, setColor] = useState('indigo');

  const [notif, setNotif] = useState('');

  useEffect(() => {
    if (activeDateStr) {
      setActiveDate(activeDateStr);
    }
  }, [activeDateStr]);

  // Read stored meds
  useEffect(() => {
    const raw = localStorage.getItem('cycle_medication_list');
    if (raw) {
      try {
        setMeds(JSON.parse(raw));
      } catch (err) {
        console.error(err);
      }
    } else {
      // Seed default meds
      const initialMeds = isEnOrEs ? DEFAULT_MEDS_EN : DEFAULT_MEDS;
      localStorage.setItem('cycle_medication_list', JSON.stringify(initialMeds));
      setMeds(initialMeds);
    }
  }, [lang]);

  const handleCreateMed = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !dosage.trim()) {
      setNotif(isEs ? 'Por favor, complete los campos de nombre de píldora y dosis.' : isEn ? 'Please fill pill name and dosage fields.' : 'Lütfen hap adı ve dozaj alanını doldurunuz.');
      return;
    }

    const newMed: Medication = {
      id: `med_${Date.now()}`,
      name: name.trim(),
      type,
      dosage: dosage.trim(),
      time,
      frequency,
      color,
      active: true,
      takenDates: []
    };

    const updated = [...meds, newMed];
    localStorage.setItem('cycle_medication_list', JSON.stringify(updated));
    setMeds(updated);
    
    // Clear inputs
    setName('');
    setDosage('');
    setNotif(isEs ? 'Nuevo recordatorio añadido con éxito.' : isEn ? 'New reminder successfully added.' : 'Yeni hatırlatıcı başarıyla eklendi.');
    setTimeout(() => setNotif(''), 3000);

    if (onTrackerUpdated) onTrackerUpdated();
  };

  const handleDeleteMed = (id: string) => {
    const updated = meds.filter(m => m.id !== id);
    localStorage.setItem('cycle_medication_list', JSON.stringify(updated));
    setMeds(updated);
    if (onTrackerUpdated) onTrackerUpdated();
  };

  // Toggle "taken state" for activeDate
  const handleToggleTaken = (id: string) => {
    const updated = meds.map(m => {
      if (m.id === id) {
        const list = m.takenDates || [];
        const exists = list.includes(activeDate);
        return {
          ...m,
          takenDates: exists ? list.filter(d => d !== activeDate) : [...list, activeDate]
        };
      }
      return m;
    });

    localStorage.setItem('cycle_medication_list', JSON.stringify(updated));
    setMeds(updated);
    if (onTrackerUpdated) onTrackerUpdated();
  };

  const getTypeBadgeClass = (theme: string) => {
    if (theme === 'rose') return 'bg-rose-500/10 text-rose-350 border border-rose-500/20';
    if (theme === 'amber') return 'bg-amber-500/10 text-amber-300 border border-amber-500/20';
    if (theme === 'emerald') return 'bg-emerald-500/10 text-emerald-350 border border-emerald-500/20';
    return 'bg-indigo-500/10 text-indigo-300 border border-indigo-500/20';
  };

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 items-stretch">
      
      {/* FORM INPUT CREATION */}
      <div className="bg-white/[0.045] rounded-2xl p-4 border border-white/[0.08] flex flex-col justify-between">
        <form onSubmit={handleCreateMed} className="space-y-3">
          <div>
            <span className="text-[8px] font-bold text-[#c9536a] uppercase tracking-wider block">
              {isEn ? 'NEW SCHEDULE' : 'YENİ PLANLAYICI'}
            </span>
            <h3 className="font-serif text-sm font-bold text-[#f0e6ff] mt-0.5">
              {isEn ? 'Add Reminder' : 'Hatırlatıcı Ekle'}
            </h3>
            <p className="text-[10px] text-[#a89bc2] leading-normal">
              {isEn 
                ? 'List your birth control pills, vitamins, or supplements to track them.'
                : 'Doğum kontrol hapları, vitaminler veya takviyelerin dökümünü buraya ekleyin.'
              }
            </p>
          </div>

          {notif && (
            <div className="bg-emerald-500/10 border border-emerald-500/20 text-emerald-300 text-[10px] p-2.5 rounded-xl font-semibold">
              {notif}
            </div>
          )}

          <div>
            <label className="block text-[8px] font-bold text-[#a89bc2] uppercase tracking-wider mb-0.5">
              {isEn ? 'Supplement / Medication Name' : 'İlaç / Vitamin Adı'}
            </label>
            <input
              type="text"
              required
              placeholder={isEn ? "Multivitamin, Magnesium, Folic Acid..." : "Yasmin, Kombiotik, Folik Asit..."}
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="w-full bg-white/[0.03] text-[#f0e6ff] focus:bg-[#150e2f] border border-white/[0.06] focus:border-[#c9536a]/50 focus:outline-none rounded-xl px-3 py-1.5 text-xs font-semibold"
            />
          </div>

          <div className="grid grid-cols-2 gap-2">
            <div>
              <label className="block text-[8px] font-bold text-[#a89bc2] uppercase tracking-wider mb-0.5">
                {isEn ? 'Category / Type' : 'Kategori / Tür'}
              </label>
              <select
                value={type}
                onChange={(e) => setType(e.target.value as any)}
                className="w-full bg-[#150e2f] text-[#f0e6ff] border border-white/[0.06] focus:border-[#c9536a]/50 focus:outline-none rounded-xl px-2.5 py-1.5 text-xs font-semibold"
              >
                <option value="Vitamin">{isEn ? 'Vitamin / Supp.' : 'Vitamin / Destek'}</option>
                <option value="Doğum Kontrol Hapı">{isEn ? 'Birth Control' : 'Doğum Kontrol'}</option>
                <option value="Ağrı Kesici">{isEn ? 'Painkiller' : 'Ağrı Kesici'}</option>
                <option value="Hap">{isEn ? 'Pill' : 'Hap'}</option>
                <option value="Diğer">{isEn ? 'Other / Tea' : 'Diğer / Çay'}</option>
              </select>
            </div>

            <div>
              <label className="block text-[8px] font-bold text-[#a89bc2] uppercase tracking-wider mb-0.5">
                {isEn ? 'Dosage Description' : 'Dozaj Açıklaması'}
              </label>
              <input
                type="text"
                required
                placeholder={isEn ? "1 Tablet, 4000mg, 1 piece..." : "1 Tablet, 4000mg..."}
                value={dosage}
                onChange={(e) => setDosage(e.target.value)}
                className="w-full bg-white/[0.03] text-[#f0e6ff] focus:bg-[#150e2f] border border-white/[0.06] focus:border-[#c9536a]/50 focus:outline-none rounded-xl px-3 py-1.5 text-xs font-semibold"
              />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-2">
            <div>
              <label className="block text-[8px] font-bold text-[#a89bc2] uppercase tracking-wider mb-0.5">
                {isEn ? 'Time' : 'Saat'}
              </label>
              <input
                type="time"
                value={time}
                onChange={(e) => setTime(e.target.value)}
                className="w-full bg-white/[0.03] text-[#f0e6ff] focus:bg-[#150e2f] border border-white/[0.06] focus:border-[#c9536a]/50 focus:outline-none rounded-xl px-3 py-1 text-xs font-semibold cursor-pointer text-[#f0e6ff]"
              />
            </div>

            <div>
              <label className="block text-[8px] font-bold text-[#a89bc2] uppercase tracking-wider mb-0.5">
                {isEn ? 'Frequency' : 'Sıklık'}
              </label>
              <select
                value={frequency}
                onChange={(e) => setFrequency(e.target.value)}
                className="w-full bg-[#150e2f] text-[#f0e6ff] border border-white/[0.06] focus:border-[#c9536a]/50 focus:outline-none rounded-xl px-2.5 py-1.5 text-xs font-semibold"
              >
                <option value="Hergün">{isEn ? 'Every Day' : 'Her Gün'}</option>
                <option value="Regl Döneminde">{isEn ? 'Only During Period' : 'Yalnızca Regl'}</option>
                <option value="Haftada Bir">{isEn ? 'Once a Week' : 'Haftada Bir'}</option>
              </select>
            </div>
          </div>

          <div>
            <label className="block text-[8px] font-bold text-[#a89bc2] uppercase tracking-wider mb-1">
              {isEn ? 'Tag Color' : 'Etiket Rengi'}
            </label>
            <div className="flex gap-2">
              {[
                { id: 'indigo', color: 'bg-indigo-500 text-indigo-100 ring-indigo-300' },
                { id: 'rose', color: 'bg-rose-500 text-rose-100 ring-rose-300' },
                { id: 'amber', color: 'bg-amber-500 text-amber-100 ring-amber-300' },
                { id: 'emerald', color: 'bg-emerald-500 text-emerald-100 ring-emerald-300' }
              ].map((it) => (
                <button
                  key={it.id}
                  type="button"
                  onClick={() => setColor(it.id)}
                  className={`w-6 h-6 rounded-full cursor-pointer flex items-center justify-center transition-all ${it.color} ${
                    color === it.id ? 'ring-2 scale-110' : ''
                  }`}
                >
                  {color === it.id ? '✓' : ''}
                </button>
              ))}
            </div>
          </div>

          <button
            type="submit"
            className="w-full bg-[#c9536a] hover:bg-[#e4728b] text-white text-[10px] font-bold py-2.5 rounded-xl cursor-pointer hover:scale-[1.01] transition-all flex items-center justify-center gap-1.5 shadow"
          >
            <Plus className="w-3.5 h-3.5" />
            <span>{isEn ? 'Add to Schedule' : 'Hatırlatma Planına Ekle'}</span>
          </button>
        </form>

        <div className="bg-white/[0.01] p-3 border border-white/[0.04] rounded-xl text-[#a89bc2] text-[9px] flex items-center gap-2 mt-3 select-none">
          <AlertCircle className="w-3.5 h-3.5 text-[#70c1b3] shrink-0" />
          <span>
            {isEn ? 'COMPLIANCE PREVENTS HORMONAL INSTABILITY' : 'TAKİPLER SAĞLIĞINIZ ÇARKINI DİK TUTAR'}
          </span>
        </div>
      </div>

      {/* SCHEDULES LIST */}
      <div className="bg-white/[0.045] rounded-2xl p-4 border border-white/[0.08] flex flex-col justify-between">
        <div className="space-y-3">
          <div className="flex items-center justify-between pb-1.5 border-b border-white/[0.06]">
            <div>
              <span className="text-[8px] font-bold text-[#a89bc2] tracking-wider uppercase block">
                {isEn ? 'ACTIVE TREATMENTS & SCHEDULES' : 'AKTİF REÇETE VE TAKVİMLER'}
              </span>
              <h3 className="font-serif text-xs font-bold text-[#f0e6ff] mt-0.5">
                {isEn ? 'Reminder Schedule' : 'Hatırlatıcı Çizelgesi'}
              </h3>
            </div>
            <div className="bg-white/[0.04] px-2 py-0.5 rounded-md border border-white/[0.08] text-[9px] text-[#f0e6ff] font-bold">
              🗓️ {new Date(activeDate).toLocaleDateString(isEn ? 'en-US' : 'tr-TR', { day: 'numeric', month: 'short' })}
            </div>
          </div>

          <div className="space-y-2 overflow-y-auto max-h-[220px] pr-1">
            {meds.length === 0 ? (
              <div className="text-center p-6 text-[#a89bc2] space-y-1 border border-dashed border-white/[0.08] rounded-xl bg-white/[0.01]">
                <Pill className="w-6 h-6 text-[#a89bc2]/40 mx-auto animate-bounce" />
                <p className="text-[10px] font-bold text-[#f0e6ff]">{isEn ? 'No definitions found.' : 'Tanımlı ilaç bulunamadı.'}</p>
                <p className="text-[9px] text-[#a89bc2]/80">
                  {isEn ? 'Setup a new reminder using form on the left.' : 'Sol kısımdaki formdan yeni bir hatırlatma kurun.'}
                </p>
              </div>
            ) : (
              meds.map((med) => {
                const isTakenToday = (med.takenDates || []).includes(activeDate);
                const colorClass = getTypeBadgeClass(med.color);
                const typeDisplay = isEn ? (TYPE_TRANSLATIONS.EN[med.type] || med.type) : (TYPE_TRANSLATIONS.TR[med.type] || med.type);
                const freqDisplay = isEn ? (FREQUENCY_TRANSLATIONS.EN[med.frequency] || med.frequency) : (FREQUENCY_TRANSLATIONS.TR[med.frequency] || med.frequency);
                
                return (
                  <div 
                    key={med.id}
                    className={`p-2.5 border rounded-xl flex items-center justify-between transition-all ${
                      isTakenToday 
                        ? 'bg-white/[0.01] border-emerald-500/20 opacity-70' 
                        : 'bg-white/[0.02] border-white/[0.05] hover:bg-white/[0.03]'
                    }`}
                  >
                    <div className="flex items-center gap-2.5 min-w-0">
                      <button 
                        type="button"
                        onClick={() => handleToggleTaken(med.id)}
                        className={`w-7 h-7 border rounded-lg flex items-center justify-center cursor-pointer transition-all shrink-0 ${
                          isTakenToday 
                            ? 'bg-[#c9536a] border-[#c9536a] text-white' 
                            : 'bg-white/[0.04] border-white/[0.08] hover:border-white/[0.2] text-[#a89bc2]'
                        }`}
                      >
                        {isTakenToday ? (
                          <CheckCircle className="w-4 h-4 text-emerald-300" />
                        ) : (
                          <Pill className="w-3.5 h-3.5" />
                        )}
                      </button>

                      <div className="min-w-0">
                        <div className="flex items-center gap-1.5 flex-wrap">
                          <span className={`text-[11px] font-bold truncate leading-none ${isTakenToday ? 'line-through text-[#a89bc2]' : 'text-[#f0e6ff]'}`}>
                            {med.name}
                          </span>
                          <span className={`text-[7px] uppercase tracking-wider font-extrabold px-1.5 py-0.5 rounded ${colorClass}`}>
                            {typeDisplay}
                          </span>
                        </div>
                        
                        <div className="flex items-center gap-1.5 text-[8px] font-bold text-[#a89bc2] uppercase mt-0.5">
                          <span className="flex items-center gap-0.5">
                            <Clock className="w-3 h-3" /> {med.time}
                          </span>
                          <span>•</span>
                          <span>{med.dosage}</span>
                          <span>•</span>
                          <span className="truncate">🔁 {freqDisplay}</span>
                        </div>
                      </div>
                    </div>

                    <button
                      type="button"
                      onClick={() => handleDeleteMed(med.id)}
                      className="p-1 text-[#a89bc2] hover:text-rose-450 rounded-lg hover:bg-white/[0.02] cursor-pointer shrink-0"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>

                  </div>
                );
              })
            )}
          </div>
        </div>

        {/* COMPLIANCE SCORE CARD */}
        <div className="bg-white/[0.01] p-3 border border-white/[0.05] rounded-xl flex items-center justify-between text-xs gap-3 mt-4">
          <div className="space-y-0.5">
            <span className="text-[7px] font-extrabold text-[#a89bc2] uppercase tracking-wider block">
              {isEn ? 'TODAY COMPLIANCE SCORE' : 'BUGÜNKÜ BAĞLILIK SKORU'}
            </span>
            <p className="text-[#a89bc2] leading-normal text-[9px]">
              {isEn 
                ? 'Taking all supplements on time manages hormonal dips smoothly.'
                : 'Tüm ilaçları zamanında almak hormonal dalgalanmaları dindirir.'
              }
            </p>
          </div>
          <div className="shrink-0 text-center bg-white/[0.02] px-2.5 py-1.5 border border-white/[0.05] rounded-lg">
            <span className="text-sm font-extrabold text-white">
              {meds.length > 0 
                ? Math.round((meds.filter(m => (m.takenDates || []).includes(activeDate)).length / meds.length) * 100)
                : 0}%
            </span>
          </div>
        </div>

      </div>

    </div>
  );
}
