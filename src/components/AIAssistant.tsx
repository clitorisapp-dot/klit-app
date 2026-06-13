import { useState, useRef, useEffect } from 'react';
import { CyclePhaseType } from '../types';
import { Language } from '../translations';
import { Sparkles, MessageCircle, Send, Loader2, HeartHandshake } from 'lucide-react';

// TODO: RENDER SUNUCUSU KURULUNCA BURAYI GÜNCELLEYİN
// Örnek: "https://klit-app.onrender.com"
const API_BASE_URL = "";

interface Props {
  activePhase: CyclePhaseType;
  selectedSymptomHint?: string;
  externalTriggerPrompt?: string;
  clearExternalTrigger?: () => void;
  lang?: Language;
}

interface Message {
  id: string;
  role: 'user' | 'assistant';
  text: string;
  isFallback?: boolean;
}

export default function AIAssistant({ activePhase, selectedSymptomHint, externalTriggerPrompt, clearExternalTrigger, lang = 'TR' }: Props) {
  const isEn = lang === 'EN';
  const isEs = lang === 'ES';

  const [messages, setMessages] = useState<Message[]>([
    {
      id: 'welcome',
      role: 'assistant',
      text: isEs
        ? '¡Hola! Soy Oris, tu entrenadora de bienestar y ciclo con IA. 🌸 No dudes en preguntarme cualquier cosa sobre planes de nutrición específicos de cada fase, ejercicios recomendados o estrategias de alivio de síntomas.'
        : isEn 
        ? 'Hello! I am Oris, your AI Cycle and Wellness Coach. 🌸 Feel free to ask me anything about phase-specific nutrition plans, recommended exercises, or symptom relief strategies aligned with your current hormone phase!'
        : 'Merhaba! Ben Oris, Yapay Zeka Döngü ve Sağlıklı Yaşam Koçunuz. 🌸 Hormon döngünüzün mevcut fazına özel egzersiz önerileri, beslenme reçeteleri veya sancı dindirici çözümler hakkında bana dilediğiniz her şeyi sorabilirsiniz!'
    }
  ]);
  const [inputText, setInputText] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [isNoticeVisible, setIsNoticeVisible] = useState(false);
  const [noticeText, setNoticeText] = useState('');

  const chatEndRef = useRef<HTMLDivElement>(null);

  // Dynamic suggested quick prompts based on active language
  const suggestedPrompts = isEs ? [
    { label: '¿Detener mis cólicos e hinchazón? 🩸', text: '¿Qué debo comer y qué ejercicios suaves puedo hacer para aliviar rápidamente los cólicos menstruales y la hinchazón dolorosa?' },
    { label: '¿Es seguro el Pilates, qué debo evitar? 🧘', text: '¿Qué posturas de Pilates debo evitar durante la regla y la fase lútea, y qué debería hacer en su lugar?' },
    { label: '¿Nutrición de fuerza en fase folicular? 🏋️', text: '¿Cuáles son las recomendaciones nutricionales y de levantamiento de pesas para apoyar mi rendimiento deportivo durante la fase folicular?' },
    { label: '¿Cómo bloquear antojos dulces premenstruales? 🍫', text: 'Tengo antojos intensos de azúcar y ansiedad emocional durante la fase lútea premenstrual; ¿qué carbohidratos complejos recomiendas?' }
  ] : isEn ? [
    { label: 'Stop my cramps & bloating? 🩸', text: 'What should I eat and what gentle exercises can I do to quickly relieve menstrual cramps and painful bloating?' },
    { label: 'Is Pilates safe, what should I avoid? 🧘', text: 'Which Pilates poses should I avoid during menstruation and the luteal phase, and what should I do instead?' },
    { label: 'Build strength during Follicular? 🏋️', text: 'What are the nutritional and weightlifting recommendations to support my sports performance and muscle mass most efficiently during the follicular phase?' },
    { label: 'How to block PMS sweet cravings? 🍫', text: 'I am experiencing extreme sugar cravings and emotional anxiety during the premenstrual luteal phase; which complex carbohydrates do you recommend and what should I avoid eating?' }
  ] : [
    { label: 'Sancımı kesmek için ne yenmeli/yapılmalı? 🩸', text: 'Adet sancımı (kramp) ve sancılı şişkinliği acilen dindirmek için ne yemeliyim, hangi hafif egzersizleri yapmalıyım?' },
    { label: 'Pilates güvenli mi, neleri yapmamalıyım? 🧘', text: 'Regl ve Luteal dönemde pilates yaparken kaçınmam gereken egzersiz duruşları ve yapmam gerekenler nelerdir?' },
    { label: 'Kas gücünü artıracak beslenme & spor? 🏋️', text: 'Foliküler fazda spor performansımı ve kas kütlemi en verimli şekilde destekleyecek beslenme ve ağırlık kaldırma önerileri nelerdir?' },
    { label: 'Tatlı krizlerini önlemek için ne yemeli? 🍫', text: 'Adet öncesi Luteal fazda aşırı tatlı aşermesi ve duygusal anksiyete yaşıyorum; hangi kompleks karbonhidratları önerirsin ve neleri yememeliyim?' }
  ];

  // Sync welcome greeting and suggested prompts whenever selected language changes
  useEffect(() => {
    setMessages([
      {
        id: 'welcome',
        role: 'assistant',
        text: isEs
          ? '¡Hola! Soy Oris, tu entrenadora de bienestar y ciclo con IA. 🌸 No dudes en preguntarme cualquier cosa sobre planes de nutrición específicos de cada fase, ejercicios recomendados o estrategias de alivio de síntomas.'
          : isEn 
          ? 'Hello! I am Oris, your AI Cycle and Wellness Coach. 🌸 Feel free to ask me anything about phase-specific nutrition plans, recommended exercises, or symptom relief strategies aligned with your current hormone phase!'
          : 'Merhaba! Ben Oris, Yapay Zeka Döngü ve Sağlıklı Yaşam Koçunuz. 🌸 Hormon döngünüzün mevcut fazına özel egzersiz önerileri, beslenme reçeteleri veya sancı dindirici çözümler hakkında bana dilediğiniz her şeyi sorabilirsiniz!'
      }
    ]);
    setIsNoticeVisible(false);
  }, [lang]);

  // Handle external prompts (like clicking "Reçeteyi Koçuma Sor" from symptom card)
  useEffect(() => {
    if (externalTriggerPrompt) {
      sendMessage(externalTriggerPrompt);
      if (clearExternalTrigger) clearExternalTrigger();
    }
  }, [externalTriggerPrompt]);

  // Auto scroll to chat bottom
  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isLoading]);

  const sendMessage = async (textToSend: string) => {
    const prompt = textToSend.trim();
    if (!prompt) return;

    // Add user message to display
    const userMsgId = 'user_' + Date.now();
    setMessages(prev => [...prev, { id: userMsgId, role: 'user', text: prompt }]);
    setInputText('');
    setIsLoading(true);
    setIsNoticeVisible(false);

    try {
      // Use the Render URL if provided, otherwise fallback to local
      const endpoint = API_BASE_URL ? `${API_BASE_URL}/api/cycle-coach` : '/api/cycle-coach';
      
      const response = await fetch(endpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          prompt: prompt,
          phase: activePhase,
          symptoms: selectedSymptomHint || (isEs ? 'Ninguno' : isEn ? 'None' : 'Yok'),
          lang: lang
        })
      });

      if (!response.ok) {
        throw new Error(isEs ? 'El servidor no respondió.' : isEn ? 'Server did not respond.' : 'Sunucu yanıt vermedi.');
      }

      const data = await response.json();
      
      const assistantMsgId = 'assistant_' + Date.now();
      setMessages(prev => [
        ...prev, 
        { 
          id: assistantMsgId, 
          role: 'assistant', 
          text: data.text,
          isFallback: data.isFallback
        }
      ]);

      if (data.notice) {
        setNoticeText(data.notice);
        setIsNoticeVisible(true);
      }

    } catch (error) {
      console.error("Chat Error:", error);
      setMessages(prev => [
        ...prev,
        {
          id: 'error_' + Date.now(),
          role: 'assistant',
          text: isEs
            ? 'No puedo conectarme al modelo de IA en vivo en este momento. ¡Pero no te preocupes! Puedes consultar las pautas del ciclo en nuestras otras pestañas para adaptar tus menús y rutinas.'
            : isEn 
            ? 'I am unable to connect to the live AI model right now. But don\'t worry! You can instantly inspect the cycle guidelines in our other tabs to adapt your menus and routines.'
            : 'Üzgünüm, şu an bağlantı kurulamadı. Ancak endişelenmeyin; faz rehberindeki bilimsel eylem planlarını inceleyerek beslenme ve antrenman seanslarınızı hemen düzenleyebilirsiniz!'
        }
      ]);
    } finally {
      setIsLoading(false);
    }
  };

  const clearChat = () => {
    setMessages([
      {
        id: 'welcome',
        role: 'assistant',
        text: isEs
          ? 'El historial de chat ha sido restablecido. ¡Lista para responder tus preguntas en relación a tu ciclo y metas de bienestar! Soy Oris, siempre aquí. 🌸'
          : isEn 
          ? 'Chat history has been reset. Ready to answer your questions in relation to your cycle phase and wellness goals! I am Oris, always here. 🌸'
          : 'Sohbet geçmişi sıfırlandı. Yeni sorularınızı, mevcut döngü ve vücut durumunuz bağlamında cevaplamak için sabırsızlanıyorum! Ben Oris, her zaman buradayım. 🌸'
      }
    ]);
    setIsNoticeVisible(false);
  };

  return (
    <div id="ai-assistant" className="bg-white/95 border border-[#2b1b1e]/[0.08] rounded-2xl p-4 flex flex-col h-[520px] transition-all duration-300 backdrop-blur-md shadow-xs">
      {/* Header */}
      <div className="flex items-between justify-between pb-3 border-b border-black/[0.06]">
        <div className="flex items-center gap-2">
          {/* Logo container change: swapped purple gradient to elegant warm deep rose gradient */}
          <div className="p-1.5 bg-gradient-to-tr from-[#c9536a] to-[#d36e82] text-white rounded-xl shadow-xs">
            <Sparkles className="w-4 h-4 animate-pulse text-white" />
          </div>
          <div>
            <h3 className="font-serif text-xs font-bold text-[#2b1b1e] leading-tight">
              {isEs ? 'Oris - Asistente de Salud con IA' : isEn ? 'Oris - AI Health & Cycle Coach' : 'Oris - Yapay Zeka Sağlık Koçu'}
            </h3>
            <span className="text-[9px] text-[#468e82] font-semibold block leading-none mt-0.5">
              • {isEs ? 'Oris está escuchando' : isEn ? 'Oris is Listening' : 'Oris Sizi Dinliyor'}
            </span>
          </div>
        </div>
        <button 
          onClick={clearChat}
          className="text-[#c9536a] hover:text-[#e4728b] text-[9px] font-extrabold uppercase tracking-wider px-2.5 py-1 bg-[#c9536a]/5 hover:bg-[#c9536a]/10 rounded-lg cursor-pointer transition-colors"
        >
          {isEs ? 'Limpiar' : isEn ? 'Clear' : 'Temizle'}
        </button>
      </div>

      {/* Suggestion Prompts / Quick questions */}
      {messages.length === 1 && (
        <div className="py-2.5 px-0.5 border-b border-black/[0.05]">
          <span className="text-[8px] font-extrabold text-[#c9536a] block mb-1.5 uppercase tracking-wider">
            {isEs ? 'PREGUNTAS RÁPIDAS:' : isEn ? 'QUICK QUESTIONS:' : 'HIZLI SORULAR:'}
          </span>
          <div className="grid grid-cols-1 gap-1.5">
            {suggestedPrompts.map((p, idx) => (
              <button
                key={idx}
                onClick={() => sendMessage(p.text)}
                className="text-left bg-white border border-black/[0.06] hover:border-[#c9536a]/50 hover:bg-[#c9536a]/5 text-[9px] font-semibold text-[#2b1b1e] hover:text-[#c9536a] p-2 rounded-xl cursor-pointer transition-all leading-tight duration-200"
              >
                {p.label}
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Messages Hub */}
      <div className="flex-1 overflow-y-auto py-3 space-y-3 pr-1 scrollbar">
        {messages.map((m) => {
          const isUser = m.role === 'user';
          return (
            <div 
              key={m.id} 
              className={`flex items-start gap-2 max-w-[90%] ${isUser ? 'ml-auto flex-row-reverse' : 'mr-auto'}`}
            >
              {/* Icon */}
              {/* Badge visual enhancements: swapped purple border/text to elegant contrast borders/texts */}
              <div className={`w-7 h-7 rounded-full flex items-center justify-center text-xs shrink-0 border ${
                isUser 
                  ? 'bg-[#c9536a]/10 text-[#c9536a] border-[#c9536a]/20' 
                  : 'bg-[#6e585c]/10 text-[#2b1b1e] border-[#6e585c]/20 font-bold'
              }`}>
                {isUser ? '👤' : '✨'}
              </div>

              {/* Bubble text */}
              <div className={`rounded-xl px-3 py-2.5 text-xs leading-relaxed ${
                isUser 
                  ? 'is-user-message bg-[#c9536a] text-white rounded-tr-none border border-[#c9536a]/10' 
                  : 'bg-[#2b1b1e]/[0.02] text-[#2b1b1e] border border-black/[0.05] rounded-tl-none font-normal'
              }`}>
                {/* Parse basic markdown bullet lines */}
                <div className="space-y-1.5 whitespace-pre-wrap text-[11px]">
                  {m.text.split('\n').map((line, lIdx) => {
                    const trimmed = line.trim();
                    if (trimmed.startsWith('-') || trimmed.startsWith('* ')) {
                      return (
                        <div key={lIdx} className="flex gap-1.5 pl-1.5 align-baseline">
                          <span className="text-[#c9536a] font-extrabold select-none">•</span>
                          <span className="text-[#2b1b1e] font-normal">{trimmed.substring(1).trim()}</span>
                        </div>
                      );
                    }
                    if (trimmed.startsWith('###')) {
                      // Subheading color changed from unreadable purple to readable brand dark rose [#c9536a]
                      return (
                        <h4 key={lIdx} className="font-serif text-[11px] font-bold text-[#c9536a] mt-2 border-b border-black/[0.04] pb-0.5">
                          {trimmed.substring(3).trim()}
                        </h4>
                      );
                    }
                    if (trimmed.startsWith('**') && trimmed.endsWith('**')) {
                      return (
                        <strong key={lIdx} className="font-bold text-[#c9536a] block mt-1.5">
                          {trimmed.replaceAll('**', '')}
                        </strong>
                      );
                    }
                    return <p key={lIdx} className={isUser ? "text-white" : "text-[#2b1b1e]"}>{line}</p>;
                  })}
                </div>

                {m.isFallback && (
                  <div className="mt-2.5 pt-2 border-t border-black/[0.04] flex items-center gap-1 text-[#6e585c] font-normal" style={{ fontSize: '9px' }}>
                     <HeartHandshake className="w-3 h-3 text-[#c9536a] shrink-0" />
                     <span>{isEs ? 'Modo de simulador de sincronización activo.' : isEn ? 'Sync Simulator Mode active.' : 'Döngüsel senkronizasyon simülatörü devrede.'}</span>
                  </div>
                )}
              </div>
            </div>
          );
        })}

        {isLoading && (
          <div className="flex items-center gap-2 max-w-[85%] mr-auto">
            <div className="w-7 h-7 rounded-full bg-[#6e585c]/10 text-xs shrink-0 flex items-center justify-center">
              ✨
            </div>
            <div className="bg-[#2b1b1e]/[0.02] text-[#6e585c] rounded-xl rounded-tl-none p-3 border border-black/[0.05] flex items-center gap-1.5 text-xs">
              <Loader2 className="w-3.5 h-3.5 animate-spin text-[#c9536a]" />
              <span className="text-[11px]">
                {isEs ? 'Oris está preparando recomendaciones científicas...' : isEn ? 'Oris is preparing scientific recommendations...' : 'Oris bilimsel öneriler hazırlıyor...'}
              </span>
            </div>
          </div>
        )}

        <div ref={chatEndRef} />
      </div>

      {/* Notice alert */}
      {isNoticeVisible && (
        <div className="mb-2 px-3 py-2 bg-[#e9c46a]/15 border border-[#e9c46a]/30 rounded-xl text-[#8d6e1a] text-[10px] font-normal leading-normal animate-fadeUp flex items-start gap-1 w-full">
          <span className="shrink-0">ℹ️</span>
          <span className="flex-1 text-[#8d6e1a]">{noticeText}</span>
          <button 
            type="button"
            onClick={() => setIsNoticeVisible(false)} 
            className="text-black/40 hover:text-black cursor-pointer px-1 font-bold ml-1 text-xs"
          >
            ×
          </button>
        </div>
      )}

      {/* Input zone */}
      <form 
        onSubmit={(e) => { e.preventDefault(); sendMessage(inputText); }}
        className="flex gap-1.5 pt-2.5 border-t border-black/[0.06]"
      >
        <input
          type="text"
          value={inputText}
          onChange={(e) => setInputText(e.target.value)}
          placeholder={isEs ? 'Preguntar a Oris sobre sugerencias...' : isEn ? 'Ask Oris about phase suggestions...' : "Oris'e faz önerilerini sor..."}
          disabled={isLoading}
          className="flex-1 bg-white focus:bg-white text-[#2b1b1e] border border-black/[0.08] focus:border-[#c9536a]/50 focus:outline-none rounded-xl px-3 py-2 text-xs placeholder-[#6e585c]/60 disabled:opacity-50 transition-all font-medium"
        />
        <button
          type="submit"
          disabled={isLoading || !inputText.trim()}
          className="bg-gradient-to-tr from-[#c9536a] to-[#d36e82] hover:opacity-95 disabled:opacity-35 text-white p-2.5 rounded-xl cursor-pointer transition-colors shrink-0 flex items-center justify-center border border-white/[0.05]"
        >
          <Send className="w-3.5 h-3.5" />
        </button>
      </form>
    </div>
  );
}
