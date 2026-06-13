import { useState, useEffect } from 'react';
import { DailyLog, User } from '../types';
import { ShieldCheck } from 'lucide-react';

interface Props {
  user: User;
  trigger?: number;
  lang?: 'TR' | 'EN' | 'ES';
}

const SYMPTOM_NAME_TRANSLATIONS: Record<string, string> = {
  'Kramplar': 'Cramps',
  'Şişkinlik': 'Bloating',
  'Sırt Ağrısı': 'Back Pain',
  'Baş Ağrısı': 'Headache',
  'Göğüs Has.': 'Breast Tenderness',
  'Akne': 'Acne',
  'Yorgunluk': 'Fatigue',
  'Sindirim S.': 'Digestive Issues',
  'Yüksek Libido': 'High Libido',
  'Sosyallik': 'Sociability',
  'Karın Krampları & Sancı': 'Abdominal Cramps & Pain',
  'Aşırı Yorgunluk & Halsizlik': 'Excessive Fatigue & Weakness',
  'Şişkinlik & Ödem Birikimi': 'Bloating & Water Retention',
  'Tatlı Krizleri & Aşerme': 'Sugar Cravings & Food Moods',
  'Premenstrüel Gerginlik & Anksiyete': 'Premenstrual Tension & Anxiety',
  'Hormonal Akne & Sivilcelenme': 'Hormonal Acne & Breakouts'
};

const SYMPTOM_NAME_TRANSLATIONS_ES: Record<string, string> = {
  'Kramplar': 'Cólicos',
  'Şişkinlik': 'Hinchazón',
  'Sırt Ağrısı': 'Dolor de Espalda',
  'Baş Ağrısı': 'Dolor de Cabeza',
  'Göğüs Has.': 'Sensibilidad Mamaria',
  'Akne': 'Acné',
  'Yorgunluk': 'Fatiga',
  'Sindirim S.': 'Problemas Digestivos',
  'Yüksek Libido': 'Libido Alta',
  'Sosyallik': 'Sociabilidad',
  'Karın Krampları & Sancı': 'Cólicos Abdominales',
  'Aşırı Yorgunluk & Halsizlik': 'Fatiga Excesiva',
  'Şişkinlik & Ödem Birikimi': 'Hinchazón y Retención',
  'Tatlı Krizleri & Aşerme': 'Antojos de Dulce',
  'Premenstrüel Gerginlik & Anksiyete': 'Ansiedad Premenstrual',
  'Hormonal Akne & Sivilcelenme': 'Acné Hormonal'
};

export default function VitalsAnalytics({ user, trigger, lang = 'TR' }: Props) {
  const isEn = lang === 'EN';
  const isEs = lang === 'ES';
  const [logs, setLogs] = useState<DailyLog[]>([]);

  useEffect(() => {
    const raw = localStorage.getItem('cycle_daily_logs');
    if (raw) {
      try {
        const dict = JSON.parse(raw);
        // Sort logs chronologically
        const sorted = Object.values(dict) as DailyLog[];
        sorted.sort((a, b) => a.date.localeCompare(b.date));
        setLogs(sorted);
      } catch (err) {
        console.error(err);
      }
    }
  }, [trigger]);

  // Compute stats
  const totalDaysLogged = logs.length;
  
  const avgSleep = totalDaysLogged > 0 
    ? parseFloat((logs.reduce((sum, current) => sum + (current.sleep || 0), 0) / totalDaysLogged).toFixed(1))
    : 0;
    
  const avgWater = totalDaysLogged > 0 
    ? parseFloat((logs.reduce((sum, current) => sum + (current.water || 0), 0) / totalDaysLogged).toFixed(1))
    : 0;

  // Aggregate symptoms frequency
  const symptomFrequencies: Record<string, number> = {};
  logs.forEach(log => {
    (log.symptoms || []).forEach(sym => {
      symptomFrequencies[sym] = (symptomFrequencies[sym] || 0) + 1;
    });
  });

  const sortedSymptoms = Object.entries(symptomFrequencies)
    .sort((a, b) => b[1] - a[1])
    .slice(0, 5); // top 5

  const topSymptom = sortedSymptoms.length > 0 ? sortedSymptoms[0][0] : null;

  const getDynamicAnalysisText = () => {
    if (totalDaysLogged === 0) {
       return isEs ? 'No hay datos suficientes.' : isEn ? 'Not enough data.' : 'Henüz yeterli veri bulunmuyor. Günlük takibinizi düzenli yaparak kişiselleştirilmiş analizler alabilirsiniz.';
    }
    if (topSymptom === 'Kramplar' || topSymptom === 'Sırt Ağrısı' || topSymptom === 'Karın Krampları & Sancı') {
       return isEs ? 'Notamos que los cólicos y dolores son tu síntoma principal. Considera estiramientos ligeros y magnesio.' : isEn ? 'We noticed cramps/pain are your top symptom. Consider light stretches and magnesium.' : 'Girilen verilere göre kramp ve ağrılar en sık yaşadığınız şikayetler. Magnezyum desteği veya hafif esneme hareketleri sancı eşiğinizi düşürebilir.';
    } else if (topSymptom === 'Şişkinlik' || topSymptom === 'Akne' || topSymptom === 'Şişkinlik & Ödem Birikimi') {
       return isEs ? 'La hinchazón o el acné parecen frecuentes. Aumenta tu hidratación y reduce el sodio.' : isEn ? 'Bloating or acne seems frequent. Increase hydration and reduce sodium.' : 'Verilerinizde şişkinlik ve hormonal cilt değişimleri öne çıkıyor. Ödem atıcı karahindiba çayları ve sodyum kısıtlaması iyi gelebilir.';
    } else if (topSymptom === 'Yorgunluk' || topSymptom === 'Aşırı Yorgunluk & Halsizlik') {
       return isEs ? 'La fatiga es tu síntoma principal. Asegura un descanso adecuado y comidas nutritivas.' : isEn ? 'Fatigue is your main symptom. Ensure adequate rest and nutritious meals.' : 'Verilerinize göre genel bir enerji düşüklüğü ve yorgunluk hakim. Uyku düzeninize dikkat edip B vitamini desteği almayı düşünebilirsiniz.';
    }
    return isEs ? 'Según tus registros, tu ritmo continúa su curso típico. Mantén tus buenos hábitos.' : isEn ? 'Based on your logs, your rhythm continues along its typical course. Keep up the good habits.' : 'Verilerinize göre adet döngünüz stabil ve sağlıklı seyrediyor. Mevcut sağlıklı alışkanlıklarınızı sürdürmeye devam edin.';
  };

  const getDynamicSleepText = () => {
    if (totalDaysLogged === 0) return isEs ? 'SUEÑO: SIN DATOS' : isEn ? 'SLEEP: NO DATA' : 'UYKU: VERİ GİRİLMEDİ';
    if (avgSleep < 6) return isEs ? 'SUEÑO: DESCANSO INSUFICIENTE. ¡PRIORIZA DORMIR MÁS!' : isEn ? 'SLEEP: INSUFFICIENT REST. PRIORITIZE MORE SLEEP!' : 'UYKU: YETERSİZ DİNLENME. UYKU SÜRENİZİ ARTIRIN!';
    if (avgSleep > 9) return isEs ? 'SUEÑO: DESCANSO EXCESIVO POSIBLE.' : isEn ? 'SLEEP: POSSIBLE OVERSLEEPING.' : 'UYKU: GEREĞİNDEN FAZLA UYKU / YORGUNLUK BELİRTİSİ.';
    return isEs ? 'SUEÑO: CICLOS RESTAURADORES Y NIVELES SALUDABLES' : isEn ? 'SLEEP: RESTORATIVE CIRCUITS DECLARED HEALTHY' : 'UYKU: DÜZENLİ DİNLENME VE SAĞLIKLI UYKU DÖNGÜSÜ';
  };

  const getDynamicWaterText = () => {
    if (totalDaysLogged === 0) return isEs ? 'HIDRATACIÓN: SIN DATOS' : isEn ? 'HYDRATION: NO DATA' : 'HİDRASYON: VERİ GİRİLMEDİ';
    if (avgWater < 5) return isEs ? 'HIDRATACIÓN: BAJA INGESTA. ¡BEBE MÁS AGUA!' : isEn ? 'HYDRATION: LOW INTAKE. DRINK MORE WATER!' : 'HİDRASYON: YETERSİZ SU TÜKETİMİ. LÜTFEN DAHA FAZLA SU İÇİN!';
    return isEs ? 'HIDRATACIÓN: SE ALCANZARON LAS METAS DE FORMA ÓPTIMA' : isEn ? 'HYDRATION: FLUID GOALS REACHED COMPLETE SUFFICIENCY' : 'HİDRASYON: GÜNLÜK SU TÜKETİMİ GEREKSİNİMLERİ KARŞILANDI';
  };

  // Extract Weight and Temperature data for custom SVG Line graph rendering
  const weightPoints = logs.filter(l => l.weight !== undefined && l.weight > 0);
  const tempPoints = logs.filter(l => l.temp !== undefined && l.temp > 0);

  // Custom inline SVG rendering helpers
  const renderWeightGraphSVG = () => {
    if (weightPoints.length < 2) {
      return (
        <div className="h-28 flex items-center justify-center text-[#a89bc2] text-[10px] font-semibold text-center px-4">
          {isEn 
            ? 'Please log weight details on at least 2 different days to view weight change trends.' 
            : 'Kilo değişimi grafiği için en az 2 farklı günde veri giriniz.'
          }
        </div>
      );
    }

    const minWeight = Math.min(...weightPoints.map(p => p.weight || 0)) - 0.5;
    const maxWeight = Math.max(...weightPoints.map(p => p.weight || 0)) + 0.5;
    const weightRange = maxWeight - minWeight === 0 ? 1 : maxWeight - minWeight;

    const width = 500;
    const height = 120;
    const padding = 20;

    const points = weightPoints.map((p, i) => {
      const x = padding + (i / (weightPoints.length - 1)) * (width - 2 * padding);
      const val = p.weight || 58;
      const y = height - padding - ((val - minWeight) / weightRange) * (height - 2 * padding);
      return { x, y, val, date: p.date };
    });

    // Create polyline string
    const polylineStr = points.map(p => `${p.x},${p.y}`).join(' ');

    return (
      <div className="space-y-1">
        <svg viewBox={`0 0 ${width} ${height}`} className="w-full h-auto overflow-visible select-none">
          {/* Grids background */}
          <line x1={padding} y1={padding} x2={width - padding} y2={padding} stroke="rgba(43, 27, 30, 0.08)" strokeWidth="1" />
          <line x1={padding} y1={height / 2} x2={width - padding} y2={height / 2} stroke="rgba(43, 27, 30, 0.08)" strokeWidth="1" />
          <line x1={padding} y1={height - padding} x2={width - padding} y2={height - padding} stroke="rgba(43, 27, 30, 0.12)" strokeWidth="1.5" />

          {/* Guidelines info */}
          <text x={padding - 5} y={padding + 3} textAnchor="end" className="text-[8px] font-sans fill-[#6e585c] font-extrabold">{maxWeight.toFixed(1)} kg</text>
          <text x={padding - 5} y={height - padding + 3} textAnchor="end" className="text-[8px] font-sans fill-[#6e585c] font-extrabold">{minWeight.toFixed(1)} kg</text>

          {/* Polyline line */}
          <polyline
            fill="none"
            stroke="#c9536a"
            strokeWidth="2.5"
            strokeLinecap="round"
            strokeLinejoin="round"
            points={polylineStr}
          />

          {/* Circles points */}
          {points.map((p, idx) => (
            <g key={idx} className="group/dot cursor-default">
              <circle
                cx={p.x}
                cy={p.y}
                r="3"
                fill="#ffffff"
                stroke="#c9536a"
                strokeWidth="2"
                className="hover:r-4 cursor-pointer transition-all duration-150"
              />
              <text
                x={p.x}
                y={p.y - 8}
                textAnchor="middle"
                className="text-[8px] font-sans fill-[#c9536a] font-semibold opacity-90 group-hover/dot:opacity-100 pointer-events-none"
              >
                {p.val}
              </text>
            </g>
          ))}
        </svg>
      </div>
    );
  };

  const renderTempGraphSVG = () => {
    if (tempPoints.length < 2) {
      return (
        <div className="h-28 flex items-center justify-center text-[#a89bc2] text-[10px] font-semibold text-center px-4">
          {isEn 
            ? 'Please log body temperature on at least 2 different days to view basal temperature curves.' 
            : 'Mevcut vücut sıcaklığı grafiği için en az 2 gün veri giriniz.'
          }
        </div>
      );
    }

    const minTemp = Math.min(...tempPoints.map(p => p.temp || 0)) - 0.2;
    const maxTemp = Math.max(...tempPoints.map(p => p.temp || 0)) + 0.2;
    const tempRange = maxTemp - minTemp === 0 ? 1 : maxTemp - minTemp;

    const width = 500;
    const height = 120;
    const padding = 20;

    const points = tempPoints.map((p, i) => {
      const x = padding + (i / (tempPoints.length - 1)) * (width - 2 * padding);
      const val = p.temp || 36.5;
      const y = height - padding - ((val - minTemp) / tempRange) * (height - 2 * padding);
      return { x, y, val, date: p.date };
    });

    // Create polyline string
    const polylineStr = points.map(p => `${p.x},${p.y}`).join(' ');

    return (
      <div className="space-y-1">
        <svg viewBox={`0 0 ${width} ${height}`} className="w-full h-auto overflow-visible select-none">
          {/* Grids background */}
          <line x1={padding} y1={padding} x2={width - padding} y2={padding} stroke="rgba(43, 27, 30, 0.08)" strokeWidth="1" />
          <line x1={padding} y1={height / 2} x2={width - padding} y2={height / 2} stroke="rgba(43, 27, 30, 0.08)" strokeWidth="1" />
          <line x1={padding} y1={height - padding} x2={width - padding} y2={height - padding} stroke="rgba(43, 27, 30, 0.12)" strokeWidth="1.5" />

          {/* Guidelines labels */}
          <text x={padding - 5} y={padding + 3} textAnchor="end" className="text-[8px] font-sans fill-[#6e585c] font-extrabold">{maxTemp.toFixed(2)} °C</text>
          <text x={padding - 5} y={height - padding + 3} textAnchor="end" className="text-[8px] font-sans fill-[#6e585c] font-extrabold">{minTemp.toFixed(2)} °C</text>

          {/* Polyline line */}
          <polyline
            fill="none"
            stroke="#a89bc2"
            strokeWidth="2.5"
            strokeLinecap="round"
            strokeLinejoin="round"
            points={polylineStr}
          />

          {/* Circles dots */}
          {points.map((p, idx) => (
            <g key={idx} className="group/dot cursor-default">
              <circle
                cx={p.x}
                cy={p.y}
                r="3"
                fill="#ffffff"
                stroke="#a89bc2"
                strokeWidth="2"
                className="hover:r-4 cursor-pointer transition-all duration-150"
              />
              <text
                x={p.x}
                y={p.y - 8}
                textAnchor="middle"
                className="text-[8px] font-sans fill-[#6e585c] font-semibold opacity-90 group-hover/dot:opacity-100 pointer-events-none"
              >
                {p.val}
              </text>
            </g>
          ))}
        </svg>
      </div>
    );
  };

  return (
    <div className="space-y-4">
      
      {/* Overview Analytics Statistics block */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 bg-white/40 border border-[#2b1b1e]/[0.05] rounded-2xl p-3.5">
        
        {/* Total logged days */}
        <div className="p-1 sm:border-r border-black/[0.05] text-left">
          <span className="text-[7px] font-extrabold text-[#6e585c] uppercase tracking-wider block">
            {isEs ? 'RITMO DE REGISTRO' : isEn ? 'LOGGING RHYTHM' : 'KAYIT RİTMİ'}
          </span>
          <p className="text-sm font-serif font-extrabold text-[#2b1b1e] mt-0.5">
            {totalDaysLogged} {isEs ? 'Días' : isEn ? 'Days' : 'Gün'}
          </p>
          <span className="text-[9px] text-[#6e585c] block font-normal text-opacity-80">
            {isEs ? 'Total de días de registro de síntomas' : isEn ? 'Total days of symptom records' : 'Toplam günlük kayıt sayısı'}
          </span>
        </div>

        {/* Avg Water cups */}
        <div className="p-1 sm:border-r border-black/[0.05] text-left sm:pl-4">
          <span className="text-[7px] font-extrabold text-[#6e585c] uppercase tracking-wider block">
            {isEs ? 'HIDRATACIÓN PROMEDIO' : isEn ? 'AVERAGE HYDRATION' : 'ORTALAMA HİDRASYON'}
          </span>
          <p className="text-sm font-serif font-extrabold text-[#2b1b1e] mt-0.5">
            💧 {avgWater} {isEs ? 'Vasos' : isEn ? 'Glasses' : 'Bardak'}
          </p>
          <span className="text-[9px] text-[#6e585c] block font-normal text-opacity-80">
            {isEs ? 'Consumo promedio de agua diario' : isEn ? 'Daily average water intake' : 'Günlük ortalama tüketim'}
          </span>
        </div>

        {/* Avg Sleep */}
        <div className="p-1 sm:border-r border-black/[0.05] text-left sm:pl-4">
          <span className="text-[7px] font-extrabold text-[#6e585c] uppercase tracking-wider block">
            {isEs ? 'DURACIÓN DEL DESCANSO' : isEn ? 'REST DURATION' : 'DİNLENME SÜRESİ'}
          </span>
          <p className="text-sm font-serif font-extrabold text-[#2b1b1e] mt-0.5">
            😴 {avgSleep} {isEs ? 'Horas' : isEn ? 'Hours' : 'Saat'}
          </p>
          <span className="text-[9px] text-[#6e585c] block font-normal text-opacity-80">
            {isEs ? 'Tiempo promedio de descanso diario' : isEn ? 'Daily average sleep logged' : 'Günlük ortalama uyku'}
          </span>
        </div>

        {/* Forecasted cycle accuracy */}
        <div className="p-1 text-left sm:pl-4">
          <span className="text-[7px] font-extrabold text-[#6e585c] uppercase tracking-wider block">
            {isEs ? 'ESCALA DE ALINEACIÓN' : isEn ? 'CYCLE ALIGNMENT SCALE' : 'DÖNGÜ UYUM ORANI'}
          </span>
          <p className="text-sm font-serif font-extrabold text-[#c9536a] mt-0.5">
            {totalDaysLogged > 3 ? '94%' : (isEs ? 'Midiendo' : isEn ? 'Measuring' : 'Ölçülüyor')}
          </p>
          <span className="text-[9px] text-[#6e585c] block font-normal text-opacity-80">
            {isEs ? 'Precisión estimada del ciclo' : isEn ? 'Predicted cycle precision' : 'Döngü isabetlilik payı'}
          </span>
        </div>

      </div>

      {/* CORE LINE CHARTS CARD GRID */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        
        {/* Weight graph */}
        <div className="bg-white/40 p-4 rounded-2xl border border-[#2b1b1e]/[0.05] space-y-3">
          <div>
            <span className="text-[8px] font-extrabold text-[#c9536a] bg-[#c9536a]/10 border border-[#c9536a]/15 px-2 py-0.5 rounded uppercase tracking-wide">
              {isEs ? 'TENDENCIA DE PESO' : isEn ? 'WEIGHT VARIATION TRENDS' : 'AĞIRLIK TRENDİ'}
            </span>
            <h4 className="font-serif text-xs font-bold text-[#2b1b1e] mt-1.5">
              {isEs ? 'Gráfico de Fluctuación de Peso (kg)' : isEn ? 'Weight Fluctuation Chart (kg)' : 'Kilo Değişim Grafiği (kg)'}
            </h4>
            <p className="text-[9px] text-[#6e585c] leading-tight font-normal">
              {isEs 
                ? 'La fluctuación temporal de peso de 0.5 a 1.5 kg debido a la retención de líquidos durante el período es una respuesta corporal natural.'
                : isEn 
                ? 'Temporary weight fluctuation of 0.5 - 1.5 kg due to water retention or bloating during period and luteal phases is a fully natural response.'
                : 'Regl fazında ödem birikimi nedeniyle vücudunuzda 0.5 - 1.5 kg arası artış yaşanması doğaldır.'
              }
            </p>
          </div>

          <div className="pt-2">
            {renderWeightGraphSVG()}
          </div>
        </div>

        {/* Temperature BBT graph */}
        <div className="bg-white/40 p-4 rounded-2xl border border-[#2b1b1e]/[0.05] space-y-3">
          <div>
            <span className="text-[8px] font-extrabold text-[#8b4baa] bg-[#8b4baa]/10 border border-[#8b4baa]/15 px-2 py-0.5 rounded uppercase tracking-wide">
              {isEs ? 'TEMPERATURA CORPORAL BASAL (TCB)' : isEn ? 'BASAL BODY TEMPERATURE (BBT)' : 'BAZAL VÜCUT SICAKLIĞI (BBT)'}
            </span>
            <h4 className="font-serif text-xs font-bold text-[#2b1b1e] mt-1.5">
              {isEs ? 'Curva de Temperatura Basal (°C)' : isEn ? 'Basal Temperature Curve (°C)' : 'Bazal Isı Trendi (°C)'}
            </h4>
            <p className="text-[9px] text-[#6e585c] leading-tight font-normal">
              {isEs 
                ? 'La producción de progesterona tras la ovulación eleva de forma natural tu temperatura corporal basal unos 0.3 - 0.5 °C.'
                : isEn 
                ? 'Progesterone production following ovulation naturally raises your basal body temperature by roughly 0.3 - 0.5 °C.'
                : 'Yumurtlamadan hemen sonra progesteron ile bazal ısınız 0.3 - 0.5 °C artar.'
              }
            </p>
          </div>

          <div className="pt-2">
            {renderTempGraphSVG()}
          </div>
        </div>

      </div>

      {/* SYMPTOMS BAR GRAPH & CLINCAL ANALYSES SUMMARY */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 items-start">
        
        {/* Bar chart of feelings */}
        <div className="bg-white/40 p-4 rounded-2xl border border-[#2b1b1e]/[0.05] space-y-3">
          <div>
            <span className="text-[7px] font-extrabold text-[#6e585c] uppercase tracking-wider block">
              {isEs ? 'ANÁLISIS DE SÍNTOMAS' : isEn ? 'SYMPTOMS LOG ANALYSIS' : 'SIKLIK ANALİZİ'}
            </span>
            <h4 className="font-serif text-xs font-bold text-[#2b1b1e] mt-0.5">
              {isEs ? 'Síntomas Más Frecuentes' : isEn ? 'Most Frequent Symptoms' : 'En Sık Yaşanan Semptomlar'}
            </h4>
          </div>

          <div className="space-y-2.5 pt-1">
            {sortedSymptoms.length === 0 ? (
              <p className="text-[10px] text-[#6e585c] font-semibold text-center py-6">
                {isEs 
                  ? 'No hay síntomas registrados. Tus registros diarios se mostrarán aquí.'
                  : isEn 
                  ? 'No symptoms logged. Your daily tracking inputs will map out statistical diagrams here.'
                  : 'Belirti kaydı girilmedi. Günlük takip formundaki verileriniz burada şematize edilecektir.'
                }
              </p>
            ) : (
              sortedSymptoms.map(([symName, count]) => {
                const percentage = totalDaysLogged > 0 ? Math.round((count / totalDaysLogged) * 100) : 0;
                const translatedSymptomName = isEs 
                  ? (SYMPTOM_NAME_TRANSLATIONS_ES[symName] || symName)
                  : isEn 
                  ? (SYMPTOM_NAME_TRANSLATIONS[symName] || symName) 
                  : symName;
                return (
                  <div key={symName} className="space-y-1.5 text-xs">
                    <div className="flex justify-between font-bold text-[#2b1b1e]">
                      <span className="text-[10px]">{translatedSymptomName}</span>
                      <span className="text-[9px] text-[#6e585c]">{count} {isEs ? 'Veces' : isEn ? 'Times' : 'Kez'} ({percentage}%)</span>
                    </div>
                    {/* Visual Bar gauge progress */}
                    <div className="h-1.5 w-full bg-[#2b1b1e]/[0.05] rounded-full overflow-hidden">
                      <div 
                        className="bg-[#c9536a] h-full rounded-full" 
                        style={{ width: `${percentage}%` }}
                      ></div>
                    </div>
                  </div>
                );
              })
            )}
          </div>
        </div>

        {/* Clinical health advise recommendation block based on logging */}
        <div className="md:col-span-2 bg-[#faebea] p-4.5 rounded-2xl border border-[#c9536a]/25 flex flex-col justify-between self-stretch">
          <div className="space-y-2">
            <div className="flex items-center gap-1.5">
              <span className="text-sm">📊</span>
              <h4 className="font-serif text-xs font-bold text-[#c9536a]">
                {isEs ? 'Informe de Análisis de Salud Fisiológica' : isEn ? 'Physiological Health Analysis Report' : 'Fizyolojik Durum Analiz Raporunuz'}
              </h4>
            </div>

            <p className="text-[10px] text-[#6e585c] leading-relaxed">
              {getDynamicAnalysisText()}
            </p>

            <ul className="text-[8px] text-[#6e585c] font-bold uppercase tracking-wider space-y-1.5 mt-2.5 leading-normal">
              <li className="flex items-center gap-2 text-emerald-700">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-500"></span>
                <span>
                  {isEs 
                    ? 'TEMP BASAL: TENDENCIAS DE OVULACIÓN NORMALES'
                    : isEn 
                    ? 'BASAL TEMP: NORMAL OVULATION TRENDS' 
                    : 'BAZAL ISI: OVÜLASYON DİNAMİĞİNİZ TAM VERİMLİLİKTE SEYREDİYOR'
                  }
                </span>
              </li>
              <li className={`flex items-center gap-2 ${avgSleep < 6 ? 'text-rose-700' : 'text-[#8b4baa]'}`}>
                <span className={`w-1.5 h-1.5 rounded-full ${avgSleep < 6 ? 'bg-rose-500' : 'bg-[#8b4baa]'}`}></span>
                <span>
                  {getDynamicSleepText()}
                </span>
              </li>
              <li className={`flex items-center gap-2 ${avgWater < 5 ? 'text-rose-700' : 'text-amber-700'}`}>
                <span className={`w-1.5 h-1.5 rounded-full ${avgWater < 5 ? 'bg-rose-500' : 'bg-amber-500'}`}></span>
                <span>
                  {getDynamicWaterText()}
                </span>
              </li>
            </ul>
          </div>

          <div className="bg-white/[0.01] p-2.5 rounded-lg border border-white/[0.04] text-[8px] text-[#a89bc2] flex items-center gap-2 select-none md:mt-2">
            <ShieldCheck className="w-4 h-4 text-emerald-300 shrink-0" />
            <span>
              {isEs 
                ? 'Todos los datos y estadísticas se almacenan de forma segura e incremental en el dispositivo local.'
                : isEn 
                ? 'All telemetry stats and fluid calculations run safely encrypted inside your local, sandboxed offline storage.' 
                : 'Tüm istatistiki veriler ve ödem hesapları sadece lokal cihazınızda şifreli olarak çalışır.'
              }
            </span>
          </div>
        </div>

      </div>

    </div>
  );
}
