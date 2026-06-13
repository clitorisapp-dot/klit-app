import { useState } from 'react';
import { PhaseData } from '../types';
import { 
  Check, 
  Clock, 
  Flame, 
  Utensils, 
  ShoppingBag, 
  Activity, 
  AlertTriangle,
  Lightbulb,
  Heart,
  ExternalLink,
  Calendar
} from 'lucide-react';
import { getDailyRecipes } from '../dailyRecipes';
import { getDailyRecipesEn } from '../dailyRecipes_en';

interface Props {
  data: PhaseData;
  lang?: 'TR' | 'EN' | 'ES';
}

export default function PhaseGuide({ data, lang = 'TR' }: Props) {
  const isEn = lang === 'EN' || lang === 'ES';
  const [activeSubTab, setActiveSubTab] = useState<'nutrition' | 'exercise' | 'recipes'>('nutrition');
  
  const dailyRecipes = isEn ? getDailyRecipesEn(data.id) : getDailyRecipes(data.id);
  
  // Local state to keep track of checked groceries
  const [checkedGroceries, setCheckedGroceries] = useState<Record<string, boolean>>({});
  
  // Local state for checked recipe ingredients
  const [checkedIngredients, setCheckedIngredients] = useState<Record<string, boolean>>({});

  const toggleGrocery = (item: string) => {
    setCheckedGroceries(prev => ({ ...prev, [item]: !prev[item] }));
  };

  const toggleIngredient = (item: string) => {
    setCheckedIngredients(prev => ({ ...prev, [item]: !prev[item] }));
  };

  return (
    <div className="space-y-4">
      {/* Sub-tab navigation bar */}
      <div className="flex bg-white/[0.03] p-1.5 rounded-xl border border-white/[0.08] shadow-xs">
        <button
          onClick={() => setActiveSubTab('nutrition')}
          className={`flex-1 flex flex-col sm:flex-row items-center justify-center gap-1.5 py-2 rounded-lg text-[10px] font-bold cursor-pointer transition-all duration-350 ${
            activeSubTab === 'nutrition'
              ? 'bg-[#70c1b3] text-[#0d0820] font-extrabold shadow-sm'
              : 'text-[#a89bc2] hover:text-[#f0e6ff] hover:bg-white/[0.05]'
          }`}
        >
          <Utensils className="w-3.5 h-3.5" />
          <span>{isEn ? 'Nutrition' : 'Beslenme'}</span>
        </button>
        <button
          onClick={() => setActiveSubTab('exercise')}
          className={`flex-1 flex flex-col sm:flex-row items-center justify-center gap-1.5 py-2 rounded-lg text-[10px] font-bold cursor-pointer transition-all duration-350 ${
            activeSubTab === 'exercise'
              ? 'bg-[#74b2e6] text-[#0d0820] font-extrabold shadow-sm'
              : 'text-[#a89bc2] hover:text-[#f0e6ff] hover:bg-white/[0.05]'
          }`}
        >
          <Activity className="w-3.5 h-3.5" />
          <span>{isEn ? 'Exercise' : 'Egzersiz'}</span>
        </button>
        <button
          onClick={() => setActiveSubTab('recipes')}
          className={`flex-1 flex flex-col sm:flex-row items-center justify-center gap-1.5 py-2 rounded-lg text-[10px] font-bold cursor-pointer transition-all duration-350 ${
            activeSubTab === 'recipes'
              ? 'bg-[#70c1b3] text-[#0d0820] font-extrabold shadow-sm'
              : 'text-[#a89bc2] hover:text-[#f0e6ff] hover:bg-white/[0.05]'
          }`}
        >
          <ShoppingBag className="w-3.5 h-3.5" />
          <span>{isEn ? 'Kitchen' : 'Mutfak'}</span>
        </button>
      </div>

      {/* SUB-TAB 1: BESLENME REHBERI */}
      {activeSubTab === 'nutrition' && (
        <div className="space-y-4 animate-fadeUp">
          {/* Subheader info panel */}
          <div className="bg-[#70c1b3]/10 border border-[#70c1b3]/20 rounded-xl p-3.5 flex items-start gap-2.5">
            <div className="p-1 bg-[#70c1b3]/20 text-[#70c1b3] rounded shadow-xs">
              <Lightbulb className="w-3.5 h-3.5 animate-pulse" />
            </div>
            <div>
              <h4 className="font-semibold text-[#70c1b3] text-xs">
                {isEn ? 'Hormonal Nutrition' : 'Hormonal Beslenme'}
              </h4>
              <p className="text-[10px] text-[#a89bc2] mt-0.5 leading-relaxed font-medium">
                {isEn 
                  ? 'Eating according to your hormonal balance during this phase prevents PMS and period pain, and reduces water retention.'
                  : 'Bu evrede hormonal dengenize göre beslenmek, PMS ve regl ağrılarını önler, su tutulmasını engeller.'
                }
              </p>
            </div>
          </div>

          {/* Section: Ne Yemelisiniz */}
          <div>
            <div className="flex items-center gap-2 mb-2">
              <div className="w-1.5 h-4 bg-[#70c1b3] rounded-sm"></div>
              <h4 className="font-serif text-xs font-bold text-[#f0e6ff]">
                {isEn ? 'What to Eat? (Recommended)' : 'Ne Yemeli? (Tavsiye Edilenler)'}
              </h4>
            </div>
            <div className="grid grid-cols-1 gap-2.5">
              {data.nutrition.toEat.map((item, idx) => (
                <div key={idx} className="bg-white/[0.02] p-3 rounded-xl border border-white/[0.05] hover:border-[#70c1b3]/30 transition-all duration-200 shadow-xs">
                  <div className="flex items-center gap-2 mb-1">
                    <span className="text-lg p-1 bg-white/[0.04] hover:scale-105 transition-transform rounded border border-white/[0.08]">{item.icon}</span>
                    <h5 className="font-bold text-white text-xs leading-none">{item.name}</h5>
                  </div>
                  <div className="text-[9px] font-extrabold text-[#70c1b3] mb-1 flex items-center gap-1 uppercase tracking-wider">
                    <Check className="w-3 h-3 stroke-[3]" /> {item.benefit}
                  </div>
                  <p className="text-[10px] text-[#a89bc2] leading-normal">{item.reasons}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Section: Ne Yememelisiniz */}
          <div>
            <div className="flex items-center gap-2 mb-2">
              <div className="w-1.5 h-4 bg-red-400/85 rounded-sm"></div>
              <h4 className="font-serif text-xs font-bold text-[#e07a90]">
                {isEn ? 'What to Avoid? (Not Recommended)' : 'Ne Yememeli? (Kaçınılması Gerekenler)'}
              </h4>
            </div>
            <div className="space-y-2.5">
              {data.nutrition.toAvoid.map((item, idx) => (
                <div key={idx} className="bg-white/[0.02] p-3 rounded-xl border-l-2 border-l-red-400 border-y border-r border-white/[0.05] shadow-xs">
                  <div className="flex items-start justify-between gap-2 mb-1">
                    <div className="flex items-center gap-2">
                      <span className="text-xl p-1 bg-white/[0.04] rounded-lg border border-white/[0.08]">{item.icon}</span>
                      <h5 className="font-bold text-[#e07a90] text-xs leading-none">{item.name}</h5>
                    </div>
                  </div>
                  <p className="text-[10px] font-extrabold text-red-400 leading-normal mb-1 flex items-center gap-1 uppercase tracking-wider">
                    <AlertTriangle className="w-3 h-3 flex-shrink-0" /> {item.warning}
                  </p>
                  <p className="text-[10px] text-[#a89bc2]/90 leading-relaxed mb-2">{item.reasons}</p>
                  <div className="bg-[#70c1b3]/5 p-2 rounded border border-[#70c1b3]/15 flex items-center justify-between">
                    <div className="flex items-center gap-1.5">
                      <span className="text-[8px] font-extrabold text-[#70c1b3] uppercase tracking-wider">
                        {isEn ? 'SAFE ALTERNATIVE:' : 'GÜVENLİ ALTERNATİF:'}
                      </span>
                      <span className="text-[9px] font-bold text-white">{item.alternative}</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* SUB-TAB 2: EGZERSİZ REHBERI */}
      {activeSubTab === 'exercise' && (
        <div className="space-y-4 animate-fadeUp">
          {/* Subheader info panel */}
          <div className="bg-[#74b2e6]/10 border border-[#74b2e6]/20 rounded-xl p-3.5 flex items-start gap-2.5">
            <div className="p-1 bg-[#74b2e6]/20 text-[#74b2e6] rounded shadow-xs">
              <Activity className="w-3.5 h-3.5" />
            </div>
            <div>
              <h4 className="font-semibold text-[#74b2e6] text-xs">
                {isEn ? 'Exercise Synchronization' : 'Egzersiz Senkronizasyonu'}
              </h4>
              <p className="text-[10px] text-[#a89bc2] mt-0.5 leading-relaxed font-medium">
                {isEn 
                  ? 'A workout tempo suited to your hormonal highs and lows prevents injury and sustains energy.'
                  : 'Hormon iniş çıkışlarınıza uygun egzersiz temposu sakatlanmaları önler ve zindelik verir.'
                }
              </p>
            </div>
          </div>

          {/* Section: Ne Yapılmalı */}
          <div>
            <div className="flex items-center gap-2 mb-2">
              <div className="w-1.5 h-4 bg-[#74b2e6] rounded-sm"></div>
              <h4 className="font-serif text-xs font-bold text-[#f0e6ff]">
                {isEn ? 'What to Do? (Recommended)' : 'Ne Yapmalı? (Önerilenler)'}
              </h4>
            </div>
            <div className="grid grid-cols-1 gap-2.5">
              {data.exercise.toDo.map((workout, idx) => (
                <div key={idx} className="bg-white/[0.02] p-3.5 rounded-xl border border-white/[0.05] hover:border-[#74b2e6]/35 transition-all duration-200 flex flex-col justify-between shadow-xs">
                  <div>
                    <div className="flex items-start justify-between mb-2">
                      <span className="text-xl p-1 bg-white/[0.04] border border-white/[0.08] rounded shadow-2xs">{workout.icon}</span>
                      <div className="flex flex-col items-end gap-0.5">
                        <div className="flex items-center gap-1 text-[9px] font-bold text-[#a89bc2]">
                          <Clock className="w-3 h-3" />
                          <span>{workout.duration}</span>
                        </div>
                        <div className="flex items-center gap-1 text-[8px] font-bold text-amber-300 bg-amber-500/10 px-1.5 py-0.5 rounded border border-amber-500/15">
                          <Flame className="w-2.5 h-2.5" />
                          <span>{workout.intensity}</span>
                        </div>
                      </div>
                    </div>
                    <h5 className="font-bold text-white text-xs mb-0.5">{workout.name}</h5>
                    <p className="text-[9px] font-bold text-[#74b2e6] mb-2 uppercase tracking-wide">{workout.benefit}</p>
                    
                    <div className="border-t border-white/[0.06] pt-2 space-y-1">
                      <span className="text-[8px] font-extrabold text-[#a89bc2] tracking-wide block uppercase">
                        {isEn ? 'INSTRUCTIONS' : 'NASIL YAPILIR?'}
                      </span>
                      {workout.instructions.map((step, sIdx) => (
                        <div key={sIdx} className="flex gap-1.5 text-[10px] text-[#a89bc2] leading-relaxed">
                          <span className="text-[#74b2e6] font-bold shrink-0">{sIdx + 1}.</span>
                          <span>{step}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Section: Ne Yapılmamalı */}
          <div>
            <div className="flex items-center gap-2 mb-2">
              <div className="w-1.5 h-4 bg-red-400/85 rounded-sm"></div>
              <h4 className="font-serif text-xs font-bold text-[#e07a90]">
                {isEn ? 'What to Avoid? (Prevent Injury)' : 'Ne Yapmamalı? (Sakatlıktan Korun)'}
              </h4>
            </div>
            <div className="space-y-2.5">
              {data.exercise.toAvoid.map((item, idx) => (
                <div key={idx} className="bg-white/[0.02] p-3 rounded-xl border-l-2 border-l-red-400/85 border-y border-r border-white/[0.05] shadow-xs">
                  <div className="flex items-start justify-between gap-2 mb-1.5">
                    <div className="flex items-center gap-2">
                      <span className="text-xl p-1 bg-white/[0.04] rounded-lg border border-white/[0.08]">{item.icon}</span>
                      <h5 className="font-bold text-[#e07a90] text-xs leading-none">{item.name}</h5>
                    </div>
                  </div>
                  <p className="text-[10px] font-extrabold text-red-400 leading-normal mb-1 flex items-center gap-1 uppercase tracking-wider">
                    <AlertTriangle className="w-3 h-3 flex-shrink-0" /> {item.warning}
                  </p>
                  <p className="text-[10px] text-[#a89bc2] leading-relaxed mb-2">{item.reasons}</p>
                  <div className="bg-[#74b2e6]/5 p-2 rounded border border-[#74b2e6]/10">
                    <div className="flex items-center gap-1.5">
                      <span className="text-[8px] font-extrabold text-[#74b2e6] uppercase tracking-wider">
                        {isEn ? 'SAFE ALTERNATIVE:' : 'GÜVENLİ ALTERNATİF:'}
                      </span>
                      <span className="text-[9px] font-bold text-white">{item.safeAlternative}</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* SUB-TAB 3: MUTFAK VE MARKET */}
      {activeSubTab === 'recipes' && (
        <div className="space-y-4 animate-fadeUp">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 p-3 bg-white/[0.02] border border-white/[0.08] rounded-xl">
            <div className="flex items-center gap-1.5">
              <Calendar className="w-4 h-4 text-[#70c1b3] shrink-0" />
              <div>
                <h4 className="font-serif text-xs font-bold text-white">
                  {isEn ? 'Daily Dynamic Recipes' : 'Günlük Değişen Gerçek Reçeteler'}
                </h4>
                <p className="text-[9px] text-[#a89bc2] mt-0.5">
                  {isEn ? 'Today: ' : 'Bugün: '} {new Date().toLocaleDateString(isEn ? 'en-US' : 'tr-TR', { weekday: 'long', day: 'numeric', month: 'long' })}
                </p>
              </div>
            </div>
            <span className="text-[8px] font-extrabold text-[#74b2e6] bg-[#74b2e6]/10 px-2 py-1 rounded-full border border-[#74b2e6]/25 tracking-wider uppercase block shrink-0 text-center">
              {isEn ? '📅 NEW DIETARY RECIPES DAILY' : '📅 HER GÜN YENİ TARİFLER'}
            </span>
          </div>

          <div className="space-y-3">
            {dailyRecipes.map((recipe, rIdx) => {
              const recipeTypeMap: Record<string, string> = {
                'Kahvaltı': 'Breakfast',
                'Ana Yemek (Öğle / Akşam)': 'Main Entrée (Lunch / Dinner)',
                'Ara Öğün veya Bitki Çayı': 'Snack or Herbal Infusion'
              };
              const recipeType = isEn ? (recipeTypeMap[recipe.type] || recipe.type) : recipe.type;

              return (
                <div key={rIdx} className="bg-white/[0.02] p-4 rounded-xl border border-white/[0.06] shadow-xs">
                  <div className="flex items-center justify-between mb-3 pb-2.5 border-b border-white/[0.06]">
                    <div className="flex items-center gap-2.5">
                      <span className="text-xl p-1.5 bg-white/[0.04] rounded-lg border border-white/[0.08] shadow-3xs">{recipe.icon}</span>
                      <div>
                        <span className="text-[8px] font-extrabold uppercase tracking-wider text-[#70c1b3]">{recipeType}</span>
                        <h5 className="font-bold text-white text-xs sm:text-sm leading-tight mt-0.5">{recipe.name}</h5>
                      </div>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 gap-4">
                    {/* Ingredients list with checkpoints */}
                    <div className="bg-white/[0.01] p-3 rounded-lg border border-white/[0.04]">
                      <span className="text-[8px] font-extrabold text-[#70c1b3] block mb-2 uppercase tracking-wider">
                        {isEn ? 'INGREDIENTS (IN PANTRY?)' : 'MALZEMELER (DOLAPTA VAR MI?)'}
                      </span>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-1.5">
                        {recipe.ingredients.map((ing, iIdx) => {
                          const key = `${recipe.name}-${ing}`;
                          const isChecked = !!checkedIngredients[key];
                          return (
                            <div 
                              key={iIdx} 
                              onClick={() => toggleIngredient(key)}
                              className="flex items-center gap-2 hover:bg-white/[0.04] p-1.5 rounded cursor-pointer transition-colors"
                            >
                              <div className={`w-3.5 h-3.5 rounded border flex items-center justify-center transition-all shrink-0 ${
                                isChecked ? 'bg-[#70c1b3] border-[#70c1b3] text-[#2b1b1e]' : 'border-[#2b1b1e]/25 bg-transparent'
                              }`}>
                                {isChecked && <Check className="w-2.5 h-2.5 stroke-[3] text-[#2b1b1e]" />}
                              </div>
                              <span className={`text-[10px] sm:text-[11px] ${isChecked ? 'line-through text-[#6e585c]/50 font-normal' : 'text-[#2b1b1e] font-medium'}`}>{ing}</span>
                            </div>
                          );
                        })}
                      </div>
                    </div>

                    {/* Preparation Steps */}
                    <div className="border-t border-white/[0.06] pt-3">
                      <span className="text-[8px] font-extrabold text-[#a89bc2] block mb-2 uppercase tracking-wider">
                        {isEn ? 'STEP-BY-STEP PREPARATION' : 'ADIM ADIM YAPILIŞI'}
                      </span>
                      <div className="space-y-1.5">
                        {recipe.steps.map((step, sIdx) => (
                          <div key={sIdx} className="flex gap-2 text-[11px] text-[#a89bc2] leading-relaxed">
                            <span className="font-bold text-[#74b2e6] select-none shrink-0">{sIdx + 1}.</span>
                            <span>{step}</span>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* External recipe link */}
                    {recipe.recipeLink && (
                      <div className="border-t border-white/[0.05] pt-3 flex flex-col sm:flex-row sm:items-center justify-between gap-2 bg-[#70c1b3]/5 p-2.5 rounded-lg border border-[#70c1b3]/15">
                        <div className="flex flex-col">
                          <span className="text-[8px] font-extrabold text-[#70c1b3] uppercase tracking-widest text-left">
                            {isEn ? 'SECURE RESOURCE' : 'GÜVENİLİR KAYNAK'}
                          </span>
                          <span className="text-[10px] text-[#a89bc2] font-semibold text-left">
                            {isEn 
                              ? `Explore this amazing recipe step-by-step on ${recipe.sourceName || 'Web'}:`
                              : `Bu harika tarifi ${recipe.sourceName || 'İnternet'} üzerinden adım adım keşfedin:`
                            }
                          </span>
                        </div>
                        <a 
                          href={recipe.recipeLink} 
                          target="_blank" 
                          rel="noopener noreferrer" 
                          className="inline-flex items-center justify-center gap-1.5 px-3 py-1.5 text-[10px] bg-[#70c1b3] text-[#0d0820] hover:bg-[#83e2db] rounded-lg font-bold transition-all shadow-md cursor-pointer shrink-0"
                        >
                          <span>{isEn ? `Open on ${recipe.sourceName || 'Web'}` : `${recipe.sourceName || 'İnternet'} Sitesinde Aç`}</span>
                          <ExternalLink className="w-3 h-3 stroke-[2.5]" />
                        </a>
                      </div>
                    )}

                  </div>
                </div>
              );
            })}
          </div>

          {/* Grocery Shopping helper */}
          <div className="bg-white/[0.02] rounded-xl p-4 border border-white/[0.06] flex flex-col justify-between shadow-xs">
            <div>
              <div className="flex items-center gap-1.5 mb-2 pb-1.5 border-b border-white/[0.05]">
                <ShoppingBag className="w-4 h-4 text-[#70c1b3]" />
                <h4 className="font-serif text-xs font-bold text-white">
                  {isEn ? 'Grocery Helper' : 'Market Yolcusu'}
                </h4>
              </div>
              <p className="text-[10px] text-[#a89bc2] mb-3 font-medium text-left">
                {isEn 
                  ? 'Key superfoods to stabilize your hormonal balance inside this phase:'
                  : 'Bu evrede hormonal dengenizi sağlayacak en temel süper-gıdalar:'
                }
              </p>

              <div className="grid grid-cols-2 gap-1.5">
                {data.shoppingList.map((item, idx) => {
                  const isChecked = !!checkedGroceries[item];
                  return (
                    <div
                      key={idx}
                      onClick={() => toggleGrocery(item)}
                      className={`flex items-center gap-1.5 p-2 rounded-lg cursor-pointer border transition-all ${
                        isChecked 
                          ? 'bg-[#70c1b3]/10 border-[#70c1b3]/20 text-[#70c1b3]' 
                          : 'bg-white/[0.02] border-[#2b1b1e]/10 hover:border-[#74b2e6]/35 text-[#6e585c]'
                      }`}
                    >
                      <div className={`w-3.5 h-3.5 rounded border flex items-center justify-center shrink-0 transition-all ${
                        isChecked ? 'bg-[#70c1b3] border-[#70c1b3] text-[#2b1b1e]' : 'border-[#2b1b1e]/25 bg-transparent'
                      }`}>
                        {isChecked && <Check className="w-2.5 h-2.5 stroke-[3] text-[#2b1b1e]" />}
                      </div>
                      <span className={`text-[10px] truncate ${isChecked ? 'line-through text-[#6e585c]/50 font-normal' : 'text-[#2b1b1e] font-semibold'}`}>
                        {item}
                      </span>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Micro warning box */}
            <div className="mt-3.5 p-2 bg-[#70c1b3]/5 border border-[#70c1b3]/15 rounded-lg flex items-start gap-2">
              <Heart className="w-3.5 h-3.5 text-[#70c1b3] shrink-0 mt-0.5" />
              <p className="text-[9px] text-[#a89bc2] leading-normal font-medium text-left">
                {isEn 
                  ? "Consuming fresh, premium, and clean natural wholefoods supports your liver with estrogen clearance."
                  : "Gıdaları taze ve katkısız tüketmek östrojen arıtımında karaciğeri rahatlatır."
                }
              </p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
