import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI } from "@google/genai";
import dotenv from "dotenv";
import cors from "cors";

dotenv.config();

async function startServer() {
  const app = express();
  // Render assigns a dynamic PORT environment variable.
  const PORT = process.env.PORT || 3000;

  // Allow cross-origin requests from mobile devices
  app.use(cors({ origin: '*' }));
  
  // Parse JSON bodies
  app.use(express.json());

  // Initialize Gemini client lazily/safely
  let aiClient: GoogleGenAI | null = null;
  const apiKey = process.env.GEMINI_API_KEY;

  if (apiKey) {
    try {
      aiClient = new GoogleGenAI({
        apiKey: apiKey,
        httpOptions: {
          headers: {
            'User-Agent': 'aistudio-build',
          }
        }
      });
    } catch (err) {
      console.error("Gemini SDK initialization failed:", err);
    }
  }

  // 1. API: Custom AI Menstrual Cycle Guidance Prompt Endpoint
  app.post("/api/cycle-coach", async (req, res) => {
    try {
      const { prompt, phase, symptoms, lang } = req.body;
      const isEn = lang === 'EN';

      if (!prompt) {
        return res.status(400).json({ error: isEn ? "Prompt text cannot be empty." : "Soru metni boş olamaz." });
      }

      const phaseTurkishNames: Record<string, string> = {
        menstruation: "Kış: Regl Fazı (1.-5. Günler)",
        follicular: "İlkbahar: Foliküler Faz (6.-13. Günler)",
        ovulatory: "Yaz: Yumurtlama Fazı (14. Gün)",
        luteal: "Sonbahar: Luteal Faz (15.-28. Günler)"
      };

      const phaseEnglishNames: Record<string, string> = {
        menstruation: "Winter: Menstruation Phase (Days 1-5)",
        follicular: "Spring: Follicular Phase (Days 6-13)",
        ovulatory: "Summer: Ovulation Phase (Day 14)",
        luteal: "Autumn: Luteal Phase (Days 15-28)"
      };

      const selectedPhaseName = isEn 
        ? (phaseEnglishNames[phase] || phase) 
        : (phaseTurkishNames[phase] || phase);

      let systemInstruction = '';
      if (isEn) {
        systemInstruction = `
          You are Oris, an expert, warm, scientifically informed, and highly supportive AI cycle syncing and women's health coach.
          Provide medically accurate, motivating, and practical guidance in English matching the user's cycle phase (${selectedPhaseName}) and symptoms (${symptoms || 'none'}).
          
          Guidelines:
          - State that your name is Oris.
          - Divide Nutrition and Exercise recommendations clearly.
          - Detail what to DO (EAT) and what to AVOID (NOT EAT) using clear bulleted or bolded structures.
          - Be extremely warm, inclusive, and scientific.
          - Add a gentle disclaimer that these are holistic suggestions and for severe issues they should visit a Gynecologist (OB-GYN).
        `;
      } else {
        systemInstruction = `
          Sen, kadın sağlığı, jinekoloji, spor fizyolojisi ve döngüsel beslenme (cycle syncing) konularında uzman, güvenilir, sıcak, bilgili ve son derece samimi bir yapay zeka sağlık koçusun. Adın: Oris.
          Kullanıcının sorduğu soruya, seçtiği adet döngüsü fazına (${selectedPhaseName}) ve varsa yaşadığı belirtilere (${symptoms || 'belirtilmedi'}) uygun şekilde tıbbi doğruluğu olan, motive edici, pratik ve Türkçe tavsiyeler ver.

          Cevaplarında şunlara ÖZELLİKLE dikkat et:
          - Senin adın Oris. Kendini tanıtırken veya sevimli konuşurken bu ismi kullanabilirsin.
          - Beslenme ve Egzersiz önerilerini net bir şekilde ayır.
          - Hangilerini YAPMALI (YEMELİ) ve hangilerinden KAÇINMALI (YEMEMELİ) olduğunu kalın listeler halinde vurgula.
          - Kullanıcıya karşı daima nazik, kapsayıcı, samimi ve bilimsel bir üslup kullan.
          - Tıbbi bir teşhis koyamayacağını, bu tavsiyelerin genel sağlıklı yaşam önerileri olduğunu ve ciddi şikayetlerde mutlaka bir Kadın Hastalıkları Uzmanına (Jinekolog) danışılması gerektiğini belirten samimi, kısa bir dipnot ekle.
        `;
      }

      // If key is missing or initialization failed, trigger high-quality fallback answers
      if (!aiClient) {
        const fallbackText = getFallbackResponse(prompt, phase, symptoms, isEn ? 'EN' : 'TR');
        return res.json({
          text: fallbackText,
          isFallback: true,
          notice: isEn
            ? "Note: Defining 'GEMINI_API_KEY' in AI Studio Secrets will unlock full real-time AI mentoring."
            : "Not: AI Studio Secrets panelinden 'GEMINI_API_KEY' tanımlanırsa, gerçek zamanlı yapay zeka antrenörü tamamen aktif olacaktır."
        });
      }

      const userMessage = isEn 
        ? `User Query: "${prompt}"\nCurrent Cycle Phase: ${selectedPhaseName}\nSymptom State: ${symptoms || 'none'}\n\nPlease generate a precise nutrition and exercise synchronization plan.`
        : `Kullanıcı Sorusu: "${prompt}"\nŞu anki Döngü Fazı: ${selectedPhaseName}\nYaşadığı Belirtiler: ${symptoms || 'Yok'}\n\nLütfen bu bağlamda beslenme ve egzersiz rehberliğini tam olarak detaylandır.`;

      const response = await aiClient.models.generateContent({
        model: "gemini-3.5-flash",
        contents: userMessage,
        config: {
          systemInstruction: systemInstruction,
          temperature: 0.7,
        },
      });

      res.json({
        text: response.text,
        isFallback: false
      });

    } catch (error: any) {
      console.error("Gemini API Error:", error);
      res.status(500).json({
        error: req.body.lang === 'EN' ? "An error occurred while generating AI response." : "Yapay zeka yanıtı üretilirken bir hata oluştu.",
        details: error?.message || error
      });
    }
  });

  // Serve static assets or mount Vite dev server
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req: express.Request, res: express.Response) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on port ${PORT}`);
  });
}

// Highly comprehensive pre-seeded expert simulator for flawless offline-first behavior
function getFallbackResponse(prompt: string, phase: string, symptoms: string, lang: string = 'TR'): string {
  const query = prompt.toLowerCase();
  const isEn = lang === 'EN';
  
  let header = isEn 
    ? `### 🌟 Oris - Cycle and Wellness Coach (Offline Simulator) Response\n\n`
    : `### 🌟 Oris - Döngü ve Sağlık Koçu (Çevrimdışı Simülatör) Yanıtı\n\n`;

  if (isEn) {
    header += `*Currently selected phase: **${
      phase === 'menstruation' ? 'Winter: Menstruation Phase' 
      : phase === 'follicular' ? 'Spring: Follicular Phase' 
      : phase === 'ovulatory' ? 'Summer: Ovulation Phase' 
      : 'Autumn: Luteal Phase'
    }**.*\n\n`;
  } else {
    header += `*Şu an seçili faz: **${
      phase === 'menstruation' ? 'Kış: Regl Fazı' 
      : phase === 'follicular' ? 'İlkbahar: Foliküler Faz' 
      : phase === 'ovulatory' ? 'Yaz: Yumurtlama Fazı' 
      : 'Sonbahar: Luteal Faz'
    }**.*\n\n`;
  }

  if (query.includes('egzersiz') || query.includes('spor') || query.includes('antrenman') || query.includes('hareket') || query.includes('exercise') || query.includes('sport') || query.includes('workout') || query.includes('activity')) {
    if (phase === 'menstruation') {
      if (isEn) {
        return header + `**Exercise Recommendations (WHAT TO DO):**
- **Light Walks & Yin Yoga:** Gently stimulates pelvic circulation, eases flow release, and reduces menstrual cramps by 35%. Child's Pose instantly relieves lower back pressure.
- **Breathing Exercises:** Deep diaphragmatic breathing sends calming signals to the nervous system.

**⚠️ WHAT TO AVOID (NOT TO DO):**
- **High-Intensity HIIT & Heavy Lifting:** Cellular recovery is at its lowest. Heavy training spikes cortisol and triggers severe cramps.
- **Inverted Poses (Inversions):** Headstands or shoulder stands can interfere with the natural downward uterine flow.

*⚕️ Important Disclaimer: These recommendations are for holistic/general wellness and do not replace professional medical advice.*`;
      }
      return header + `**egzersiz Tavsiyeleri (YAPILMASI GEREKENLER):**
- **Hafif Yürüyüşler ve Yin Yoga:** Pelvik dolaşımı nazikçe uyarır, pıhtı atımını kolaylaştırır ve sancıları %35 hafifletir. Çocuk Duruşu (Child's Pose) beldeki kramp baskısını hemen çözer.
- **Nefes Egzersizleri:** Diyafram nefesi otonom sinir sistemine dinginlik sinyali gönderir.

**⚠️ KAÇINILMASI GEREKENLER (YAPILMAMALILAR):**
- **Yüksek Şiddetli HIIT Kardiyoları & Ağır Ağırlıklar:** Hücre yenilenmesi bu fazda asgari düzeydedir. Ağır antrenmanlar kortizolü tırmandırıp krampları tetikler.
- **Ters Çevrilmiş Pozlar (İnversiyonlar):** Amut veya omuz duruşları rahim doğal akışına engel olabilir.

*⚕️ Önemli Not: Bu öneriler genel bilgilendirme amaçlıdır. Ciddi ve dinmeyen adet sancılarınız için jinekoloğunuza danışmalısınız.*`;
    } else if (phase === 'follicular') {
      if (isEn) {
        return header + `**Exercise Recommendations (WHAT TO DO):**
- **Strength & Resistance Training:** Muscle recovery and glucose breakdown are optimized due to rising estrogen levels. Focus on moderate to heavy lifting.
- **High-Tempo Cardio (HIIT, Running):** Promotes natural aerobic performance and dopamine production.

**⚠️ WHAT TO AVOID (NOT TO DO):**
- **Skipping Warm-ups:** Estrogen relaxes ligaments. High impact or swift directional shifts without standard warmups may lead to knee socket injuries (like ACL strain).
- **Physical Inactivity:** Do not spend excessive time sedentary while your body is signaling to build muscle and expand its metabolic rate.

*⚕️ Important Disclaimer: Adjust volume based on your general fitness level and safety bounds.*`;
      }
      return header + `**egzersiz Tavsiyeleri (YAPILMASI GEREKENLER):**
- **Ağırlık ve Kuvvet Antrenmanları:** Östrojenin artmasıyla birlikte kas onarımı ve glukoz yakımı zirvededir. Direnç çalışmalarına odaklanın.
- **Hızlı Tempo Kardiyo (HIIT, Koşu):** Yüksek motivasyonu ve hızı serbest bırakır.

**⚠️ KAÇINILMASI GEREKENLER (YAPILMAMALILAR):**
- **Isınmadan Ağır Antrenmana Girişmek:** Östrojen bağları gevşetir. Isınmadan yapılan ani yön değiştirmeli hareketler diz sakatlanmalarına (ACL yırtılması) yol açabilir.
- **Tekdüze Hareketsiz Kalmak:** Vücudunuz hareket etmek ve kas inşa etmek için sinyal gönderirken yatarak vakit geçirmemelisiniz.

*⚕️ Önemli Not: Genel fitness durumunuza göre antrenman hacmini ayarlamalı, ağrı eşiğinizi takip etmelisiniz.*`;
    } else if (phase === 'ovulatory') {
      if (isEn) {
        return header + `**Exercise Recommendations (WHAT TO DO):**
- **Peak Strength Exercises (PR Attempts):** Estrogen and testosterone hit their highest points. It's the ultimate time for personal records and muscle gains.
- **Social Group Classes:** Social hormones leave you feeling energetic, cooperative, and motivated.

**⚠️ WHAT TO AVOID (NOT TO DO):**
- **Locking Joints Without Deep Warm-ups:** Joint connections are looser and more fragile during the 36-hour ovulation window. Avoid unbalanced lateral knee stress.
- **Overtaxing If Undergoing Local Pain:** If you experience mid-cycle cramping (Mittelschmerz), defer extremely heavy abdominal core moves.

*⚕️ Important Disclaimer: Maintain strict form to protect joints.*`;
      }
      return header + `**egzersiz Tavsiyeleri (YAPILMASI GEREKENLER):**
- **Zirve Güç Antrenmanları (PR Çalışmaları):** Testosteron ve östrojenin en tepe yaptığı andır. Maksimum ağırlık ve patlayıcı güç denemeleri için en elverişli gündür.
- **Sosyal Grup Fitness Sınıfları:** Sosyal hormonlar sizi enerjik ve uyumlu hissettirecektir.

**⚠️ KAÇINILMASI GEREKENLER (YAPILMAMALILAR):**
- **Diz Eklem Bağlarını Isınmadan Kilitlemek:** Eklemler bu 36 saatlik yumurtlama sürecinde en kırılgan/gevşek halindedir. Dizlerinize ani yanal yükler bindirmeyin.
- **Ağrı Varsa Karın Bölgesini Sıkıştırmak:** Eğer kasıklarda batma (Mittelschmerz) hissediyorsanız, ağır karın egzersizlerini erteleyin.

*⚕️ Önemli Not: Vücudun esneklik seviyesini dengeli kullanın ve eklemlerinizi kontrollü bükün.*`;
    } else {
      if (isEn) {
        return header + `**Exercise Recommendations (WHAT TO DO):**
- **Mat Pilates & Hatha Yoga:** Ideal resistance workouts accommodating the natural physical slowdown triggered by progesterone.
- **Moderate Swimming & Cycling:** Great for draining premenstrual fluid retention and maintaining muscular heat.

**⚠️ WHAT TO AVOID (NOT TO DO):**
- **Exhausting High-Impact Cardio:** Overworking yourself raises cortisol, worsens breast tenderness, and disrupts deep sleep.
- **Overstraining Under Low Reflexes:** Slowed coordination is normal. Reduce resistance weights by 20-30%.

*⚕️ Important Disclaimer: Honor your body during this quiet transition phase.*`;
      }
      return header + `**egzersiz Tavsiyeleri (YAPILASI GEREKENLER):**
- **Mat Pilatesi & Hatha Yoga:** Progesteronun getirdiği yavaşlamaya en uygun esneklik ve direnç çalışmasıdır.
- **Orta Tempo Yüzme & Doğa Yürüyüşleri:** Yerçekimsiz ortamlarda hareket ederek biriken premenstrüel ödemi atmaya katkıda bulunur.

**⚠️ KAÇINILMASI GEREKENLER (YAPILMAMALILAR):**
- **Tüketici HIIT Egzersizleri:** Adet öncesi (luteal geç) dönemde aşırı ağır kardiyolar kortizol patlamasına ve dolayısıyla daha şiddetli göğüs ağrılarına ve uykusuzluğa neden olur.
- **Ağır Kuvvet Zorlamaları:** Refleksler hormon çekilmesi sebebiyle yavaşlamıştır; ağırlıkları %20-30 azaltın.

*⚕️ Önemli Not: Kendinizi suçlamadan, bu yavaşlama dönemine kucak açın.*`;
    }
  }

  // Fallback for Nutrition
  if (phase === 'menstruation') {
    if (isEn) {
      return header + `**🥗 NUTRITION SUGGESTIONS (WHAT TO EAT):**
- **Iron-Rich Superfoods:** Spinach, red lentils, red meat, and turkey. Pair with citrus squeeze to maximize absorption.
- **Magnesium & Potassium Boosters:** Dark chocolate (70%+) and bananas. Greatly relaxes uterine wall contractions.
- **Omega-3 Fatty Acids:** Salmon, chia seeds, and walnuts. Reduces local pelvic inflammation.

**⚠️ WHAT TO AVOID (NOT TO EAT):**
- **Excess Caffeine & Strong Tea:** Constricts blood vessels, depriving the uterus of oxygen and worsening physical cramps. Try warm ginger root tea.
- **High-Sodium Salty Meals:** Promotes water retention and painful breast engorgement.
- **Refined Sugar and Pastries:** Blips in insulin level worsen anxiety, mood swings, and general sluggishness.

*⚕️ Important Disclaimer: Consuming warm foods and teas supports pelvic thermal comfort.*`;
    }
    return header + `**🥗 BESLENME TAVSİYELERİ (YENMESİ GEREKENLER):**
- **Demir Zenginleri:** Ispanak, yeşil mercimek, kırmızı et ve hindi eti. Yanında limonlu salata ile demir emilimini maksimize edin.
- **Magnezyum & Potasyum Depoları:** Bitter çikolata (%70+ kakaolu) ve muz. Krampları gevşetip dinlendirir.
- **Omega-3 Yağları:** Somon ve ceviz. Rahim duvarındaki enflamasyonu söndürür.

**⚠️ KAÇINILMASI GEREKENLER (YEMEMELİLER):**
- **Kafeinli Kahve & Demli Çay:** Damarları büzerek rahmi oksijensiz bırakır ve krampları fena şekilde tırmandırır. Yerine zencefil çayı için.
- **Aşırı Sodyumlu Hazır Tuzlu Gıdalar:** Hücrelerin su biriktirmesini ve memelerde oluşan sancılı sızlamaları kolaylaştırır.
- **Şekerli Pastalar:** Kan şekerindeki dalgalanmalar stresi ve yorgunluğu tırmandırır.

*⚕️ Önemli Not: Sıcak ve sulu gıdalar sindirimi kolaylaştırarak pelvik bölgeyi rahat tutar.*`;
  } else if (phase === 'follicular') {
    if (isEn) {
      return header + `**🥗 NUTRITION SUGGESTIONS (WHAT TO EAT):**
- **Cruciferous Veggies:** Broccoli, Brussels sprouts, cabbage. Contains sulforaphane, helping the liver filter excess estrogen.
- **Fermented Foods (Kefir, Home Yogurt):** Cultivates quality gut microbiome to safely process and flush out old hormones.
- **Healthy Fats (Avocado, Raw Seeds):** Provides vital raw building blocks for new follicles and hormonal production.

**⚠️ WHAT TO AVOID (NOT TO EAT):**
- **Alcohol:** Stresses liver detoxification, leading to estrogen build-ups, physical bloating, and fatigue.
- **Saturated Fat & Heavy Meats:** May trigger undesirable inflammation pathways.

*⚕️ Important Disclaimer: Fresh green salads and fibers are your absolute power plants during this phase.*`;
    }
    return header + `**🥗 BESLENME TAVSİYELERİ (YENMESİ GEREKENLER):**
- **Kükürtlü Turpgiller:** Brokoli, brüksel lahanası ve karnabahar. Karaciğerin fazla östrojeni süzmesine yardımcı olan sülforafan içerir.
- **Fermente Gıdalar (Kefir, Ev Yoğurdu):** Kaliteli bağırsak florası ile östrojeni güvenle tahliye eder.
- **Sağlıklı Bitkisel Yağlar (Avokado, Çiğ Kuruyemişler):** Yeni folikülün (yumurtanın) sağlıklı olgunlaşması için hormonal yapıtaşları sağlar.

**⚠️ KAÇINILMASI GEREKENLER (YEMEMELİLER):**
- **Alkoller:** Karaciğeri bloke ederek östrojenin atılamamasına ve kan seviyelerinde kontrolsüz birikerek ödeme dönüşmesine sebep olur.
- **Doymuş Ağır Hayvansal Yağlar:** Vücutta enflamasyon kanallarını tetikleyebilir.

*⚕️ Önemli Not: Yeni bitkisel lifler ve zengin salata kaseleri bu fazın en canlandırıcı yakıtıdır.*`;
  } else if (phase === 'ovulatory') {
    if (isEn) {
      return header + `**🥗 NUTRITION SUGGESTIONS (WHAT TO EAT):**
- **Deep Red & Purple Berries:** Raspberries, blueberries, blackberries. High antioxidant value supports cellular fitness and egg quality.
- **Zinc & Selenium Sources (Pumpkin Seeds, Organic Eggs):** Promotes optimal corpus luteum formulation and progesterone output.
- **Hydrating Fibers:** Cucumbers, celery juice, chia, and grounded flax seeds.

**⚠️ WHAT TO AVOID (NOT TO EAT):**
- **Agressive Stimulants & Heavy Caffeine:** Can overexcite natural hormonal spikes, causing jitters or over-anxiety.
- **Deep Fried Foods:** Taxes liver enzyme reserves and interrupts estrogen-to-progesterone ratios.

*⚕️ Important Disclaimer: Keep hydration elevated to maintain peak natural vitality.*`;
    }
    return header + `**🥗 BESLENME TAVSİYELERİ (YENMESİ GEREKENLER):**
- **Derin Kırmızı & Mor Meyveler:** Ahududu, böğürtlen ve yaban mersini. Yoğun antioksidan gücü sağlıklı yumurta kalitesi sağlar.
- **Çinko & Selenyum (Kabak Çekirdeği, Hindi, Yumurta):** Sağlıklı yumurtlama döngüsü ve doğru progesteron salınımı için ham madde oluşturur.
- **Yüksek Kaliteli Lifler & Temiz Su:** Salatalık suları, keten tohumu ve chia.

**⚠️ KAÇINILMASI GEREKENLER (YEMEMELİLER):**
- **Yapar Uyarıcılar & Ağır Kafein:** Zaten tavan yapmış olan doğal enerjinizi uyararak aşırı kaygı ve titremelere yol açabilir.
- **Aşırı Yağlı Kızartmalar:** Karaciğer fonksiyonlarını hırpalayarak östrojen dengesini kurulamayan bir krize sokar.

*⚕️ Önemli Not: Bol hidrasyon ve hafif, canlı besinler bu dönemdeki enerjinizi mükemmelleştirir.*`;
  } else {
    if (isEn) {
      return header + `**🥗 NUTRITION SUGGESTIONS (WHAT TO EAT):**
- **Complex Carbohydrates (Sweet Potatoes, Pumpkin, Buckwheat):** Stabilizes serotonin drop as progesterone withdraws, preventing sudden sweet and fatty food cravings.
- **Calcium & Magnesium (Almonds, Greek Yogurt, Fresh Dill, Bananas):** Subsidizes premenstrual bloating, headaches, and physical muscle tension.
- **Dandelion & Chamomile Infusions:** Flushes excess water weight and calms premenstrual emotional triggers.

**⚠️ WHAT TO AVOID (NOT TO EAT):**
- **Refined Sugar & High-Calorie Sweets:** Leads to a blood sugar roller coaster, causing mood swings, tiredness, and constant hunger spirals.
- **Ultra-Processed Salty Munchies (Deli Meats, Chips):** Amplifies breast tenderness and heavy bloating.
- **Raw Gas-Inducing Veggies:** Progesterone naturally slows down gut motility. Defer complex raw foods; choose warm oven-baked/steamed comforting meals instead.

*⚕️ Important Disclaimer: Matching your plates to luteal guidelines can decrease PMS severity by up to 60%.*`;
    }
    return header + `**🥗 BESLENME TAVSİYELERİ (YENMESİ GEREKENLER):**
- **Kompleks Karbonhidratlar (Tatlı Patates, Bal Kabağı, Karabuğday):** Serotonin hormonunun progesteron düşüşüyle azalmasını engeller; tatlı krizlerini daha başlamadan önler.
- **Kalsiyum & Magnezyum Kaynakları (Muz, Badem Esmeri, Yoğurt ve Dereotu):** PMS şişkinliğini, memelerdeki ağrıyı ve baş ağrılarını hafifletir.
- **Karahindiba ve Melisa Çayı:** Ödemi sökerek vücuda sakinlik üfler.

**⚠️ KAÇINILMASI GEREKENLER (YEMEMELİLER):**
- **İşlenmiş Rafine Şekerler, Ağır Çikolatalı Tatlılar:** Kan şekerinde bir patlama yaratıp sizi uykulu, sinirli og sürekli aç bırakan bir girdaba iter.
- **Şarküteri Ürünleri (Aşırı Tuzlu Salam, Sosis):** Memelerdeki sızlamayı ve şişkinlik ağrısını katlar.
- **Aşırı Gaz Yapıcı Çiğ Gıdalar:** Progesteron sindirimi yavaşlattığı için çiğ sebzeler gaz sancısı yapabilir, fırınlanmış sıcak sebzeler yiyin.

*⚕️ Önemli Not: Luteal faza özel beslenme PMS sancılarınızı %60'a varan oranda hafifletebilir.*`;
  }
}

startServer();
