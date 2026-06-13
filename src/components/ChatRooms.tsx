import React, { useState, useEffect, useRef } from 'react';
import { User, ChatMessage } from '../types';
import { CHAT_ROOMS } from '../articlesData';
import { Send, Users, ShieldAlert, Smile, ArrowLeft, Image as ImageIcon, X } from 'lucide-react';
import { db } from '../firebase';
import { collection, query, orderBy, onSnapshot, addDoc, serverTimestamp } from 'firebase/firestore';

interface Props {
  user: User;
  lang?: 'TR' | 'EN' | 'ES';
}

const PRESEEDED_MESSAGES: Record<string, ChatMessage[]> = {
  pcos: [
    {
      id: 'pcos_1',
      room: 'pcos',
      username: 'merve_96',
      text: 'Merhaba kızlar, PKOS teşhisi yeni aldım. Doktor doğum kontrol hapı önerdi ama ben doğal yollarla adet döngümü düzeltmek istiyorum. Benzer süreçten geçen var mı?',
      timestamp: 'Bugün, 09:12',
      avatar: '🥑',
      isUser: false
    },
    {
      id: 'pcos_2',
      room: 'pcos',
      username: 'selin_pcos',
      text: 'Canım hoş geldin aramıza! Ben 3 yıldır PKOS ile yaşıyorum. Kesinlikle ümidini kesme. Gluteni ve şekeri azaltıp sabahları miyoinositol takviyesi kullanmaya başladıktan sonra 6 aydır adetlerim çok düzenli.',
      timestamp: 'Bugün, 09:45',
      avatar: '🌸',
      isUser: false
    },
    {
      id: 'pcos_3',
      room: 'pcos',
      username: 'aysek_dr',
      text: 'İnsülin direncini kırmak buradaki anahtar. Sabah tuzlu ve bol proteinli kahvaltı yapmak tatlı krizlerini kesiyor. Isırgan otu veya nane çayı içmek de androjen hormonu tırmanışını frenliyor kızlar.',
      timestamp: 'Bugün, 11:02',
      avatar: '🧠',
      isUser: false
    }
  ],
  endo: [
    {
      id: 'endo_1',
      room: 'endo',
      username: 'ceren_sol',
      text: 'Ameliyat olan var mı aranızda? Çikolata kistim 5 cm olmuş, doktor laparoskopi diyor ama çok endişeliyim 😭',
      timestamp: 'Dün, 18:20',
      avatar: '🧘',
      isUser: false
    },
    {
      id: 'endo_2',
      room: 'endo',
      username: 'dr_didem',
      text: 'Geçmiş olsun Ceren. Laparoskopi altın standarttır, korkulacak bir şey yok. Ameliyat sonrası mutlaka anti-inflamatuar bir diyetle (süt ürünleri ve unsuz beslenme) kistlerin tekrarlamasını önlemelisin.',
      timestamp: 'Dün, 19:15',
      avatar: '🧠',
      isUser: false
    },
    {
      id: 'endo_3',
      room: 'endo',
      username: 'irem_00',
      text: 'Ben de geçen yıl ameliyat oldum, ağrılarım tamamen bitti. Kendine çok iyi bak, dondurulmuş zerdeçal ve karabiber çayı içmeyi ihmal etme.',
      timestamp: 'Bugün, 08:30',
      avatar: '🌸',
      isUser: false
    }
  ],
  dysmenorrhea: [
    {
      id: 'dys_1',
      room: 'dysmenorrhea',
      username: 'ipek_g',
      text: 'Kızlar regl sancısından kusacak gibi oluyorum her ay. Sıcak su torbası da bir yere kadar dayanıyor. İlaçsız pratik ne yapabilirim?',
      timestamp: 'Bugün, 12:44',
      avatar: '🧘',
      isUser: false
    },
    {
      id: 'dys_2',
      room: 'dysmenorrhea',
      username: 'busra_rehab',
      text: 'İpekçiğim, ağrılı faza girmeden 3 gün önce taze zencefil kaynatıp içmeye başla. Prostaglandin salgısını baştan baskılıyor. Bir de karın altına magnezyum yağı sürüp masaj yap.',
      timestamp: 'Bugün, 13:02',
      avatar: '🥑',
      isUser: false
    },
    {
      id: 'dys_3',
      room: 'dysmenorrhea',
      username: 'ceylan_93',
      text: 'Kesinlikle katılıyorum zencefil kurtarıcıdır! Ayrıca dizlerini göğsüne çekerek çocuk duruşunda nefes alıp vermek pelvik kas gerginliğini anında yumuşatıyor.',
      timestamp: 'Bugün, 13:10',
      avatar: '🌸',
      isUser: false
    }
  ],
  pms: [
    {
      id: 'pms_1',
      room: 'pms',
      username: 'derin_p',
      text: 'Adet öncesi 5 gün kala her şeye ağlıyorum, eşime bağırıyorum, kendimi dünyanın en başarısız insanı hissediyorum. Regl olunca hepsi uçup gidiyor. PMDD dertlisi olan var mı?',
      timestamp: 'Bugün, 10:14',
      avatar: '🧠',
      isUser: false
    },
    {
      id: 'pms_2',
      room: 'pms',
      username: 'asli_yoga',
      text: 'Yalnız değilsin canım ah o hormon çekilmesi... Akşamları melisa çayı demliyorum o anksiyeteyi inanılmaz frenliyor. Bir de B6 vitamini takviyesi serotonin sentezini uyardığı için ağlama krizlerine kalkan oluyor.',
      timestamp: 'Bugün, 10:30',
      avatar: '🧘',
      isUser: false
    },
    {
      id: 'pms_3',
      username: 'gizem_99',
      room: 'pms',
      text: 'Bende de tatlı krizleri tavan yapıyor o dönem. Bir tepsi kek yiyesim geliyor ama sonradan gelen suçluluk duygusu berbat. Tarçınlı ılık süt içip kuru kayısı yemek biraz kesiyor.',
      timestamp: 'Bugün, 11:22',
      avatar: '🥑',
      isUser: false
    }
  ]
};

const BOT_RESPONSES: Record<string, string[]> = {
  pcos: [
    "Direnç antrenmanları hormonların süzülmesini acayip tetikliyor canım.",
    "Nane yaprağı demleyip içmek testosteron seviyelerini ciddi anlamda düşürüyor, dene!",
    "İşlenmiş undan uzak durup lif almak yumurtlamayı destekledi."
  ],
  endo: [
    "Seni çok iyi anlıyorum. Karaciğerin östrojeni süzmesi çok mühim. Brokoli diyetine eklenmeli.",
    "Glutensiz ve kazeinsiz beslenmeyi deneyenlerin sancısı çok azalıyor.",
    "Zerdeçal ve karabiber çayı rahim duvarı yangısını azaltmada inanılmaz etkili!"
  ],
  dysmenorrhea: [
    "Sıcak su torbasının yanına magnezyum glisinat ekle, rahmin kasılmasını direkt çözüyor.",
    "Kafeini kestiğim ay hiç sancı çekmedim. Kahve yerine bitki çayları içmeliyiz.",
    "Hafif kalça açıcı esnemeler pelviste kan akımını hızlandırıp krampı anında gevşetiyor."
  ],
  pms: [
    "Luteal fazda tatlı krizlerini önlemek için tarçınlı muz diyetine yer aç.",
    "Melisa çayı ve magnezyum otonom sistemi dinginleştiriyor.",
    "Yalnız değilsin, menstruasyon başladığı an bu sisli hava uçup gidecek."
  ]
};

const RANDOM_USERNAMES = [
  'damla_yildiz', 'gokce_zen', 'asli_fit', 'ezgi_guler', 'aylin_dr', 'kubra_94'
];

const PRESEEDED_MESSAGES_EN: Record<string, ChatMessage[]> = {
  pcos: [
    {
      id: 'pcos_1',
      room: 'pcos',
      username: 'emma_96',
      text: 'Hi everyone, I just got diagnosed with PCOS. The doctor suggested birth control pills, but I really want to regulate my cycle naturally. Has anyone been through of this?',
      timestamp: 'Today, 09:12',
      avatar: '🥑',
      isUser: false
    },
    {
      id: 'pcos_2',
      room: 'pcos',
      username: 'selene_pcos',
      text: 'Welcome, Emma! I have been living with PCOS for 3 years. Don\'t lose hope. After I cut down on gluten and refined sugars and started using myo-inositol in the morning, my cycles became completely regular for the past 6 months.',
      timestamp: 'Today, 09:45',
      avatar: '🌸',
      isUser: false
    },
    {
      id: 'pcos_3',
      room: 'pcos',
      username: 'aysek_dr',
      text: 'Breaking insulin resistance is the biggest key here. Having an endogenic, high-protein savory breakfast cuts sugar cravings down. Sipping organic spearmint tea or peppermint infusion also helps lower androgen flares.',
      timestamp: 'Today, 11:02',
      avatar: '🧠',
      isUser: false
    }
  ],
  endo: [
    {
      id: 'endo_1',
      room: 'endo',
      username: 'clara_sol',
      text: 'Has anyone had laparoscopy here? My chocolate cyst has grown to 5cm, the doctor suggests surgery, but I am terrified 😭',
      timestamp: 'Yesterday, 18:20',
      avatar: '🧘',
      isUser: false
    },
    {
      id: 'endo_2',
      room: 'endo',
      username: 'dr_didem',
      text: 'Getting it checked is key, Clara. Laparoscopy is the gold standard, there is absolutely nothing to worry about. Post-surgery, ensure you stay on an anti-inflammatory diet (cruciferous greens, dairy-free/sugar-free) to prevent cyst recurrence.',
      timestamp: 'Yesterday, 19:15',
      avatar: '🧠',
      isUser: false
    },
    {
      id: 'endo_3',
      room: 'endo',
      username: 'irene_00',
      text: 'I went through the exact same surgery last year, and my debilitating pain is completely gone! Take gentle care of yourself, and sipping organic turmeric with a pinch of black pepper tea really helps.',
      timestamp: 'Today, 08:30',
      avatar: '🌸',
      isUser: false
    }
  ],
  dysmenorrhea: [
    {
      id: 'dys_1',
      room: 'dysmenorrhea',
      username: 'isabel_g',
      text: 'Girls, I feel so nauseated from the severe period cramps every month. Heating pads only go so far. Is there any drug-free home remedy that actually works?',
      timestamp: 'Today, 12:44',
      avatar: '🧘',
      isUser: false
    },
    {
      id: 'dys_2',
      room: 'dysmenorrhea',
      username: 'beth_rehab',
      text: 'Isabel, start boiling and drinking fresh ginger brew 3 days before your expected period. It suppresses prostaglandin synthesis at the root. Also, gently massage your lower abdomen with topical magnesium oil.',
      timestamp: 'Today, 13:02',
      avatar: '🥑',
      isUser: false
    },
    {
      id: 'dys_3',
      room: 'dysmenorrhea',
      username: 'ceylan_93',
      text: 'Absolutely agree with beth, ginger is a total lifesaver! Also, pulling your knees to your chest in Child\'s Pose and breathing deeply instantly eases pelvic muscle tension.',
      timestamp: 'Today, 13:10',
      avatar: '🌸',
      isUser: false
    }
  ],
  pms: [
    {
      id: 'pms_1',
      room: 'pms',
      username: 'delilah_p',
      text: 'About 5 days before my period, I cry at everything, get irritable, and feel like the most unproductive person on earth. Then, as soon as my period starts, it all disappears. Does anyone else suffer from severe PMDD?',
      timestamp: 'Today, 10:14',
      avatar: '🧠',
      isUser: false
    },
    {
      id: 'pms_2',
      room: 'pms',
      username: 'ashley_yoga',
      text: 'You are not alone, it\'s the sudden hormone plunge... Brewing hot lemon balm tea in the evening works wonders for anxiety. Also, a Vitamin B6 supplement supports serotonin synthesis, serving as a shield against crying spells.',
      timestamp: 'Today, 10:30',
      avatar: '🧘',
      isUser: false
    },
    {
      id: 'pms_3',
      username: 'grace_99',
      room: 'pms',
      text: 'My sugar cravings hit the roof during those days. I feel like eating an entire cake, but the guilt cycle is exhausting. Drinking warm milk with a dash of cinnamon and eating dried apricots helps curb that.',
      timestamp: 'Today, 11:22',
      avatar: '🥑',
      isUser: false
    }
  ]
};

const BOT_RESPONSES_EN: Record<string, string[]> = {
  pcos: [
    "Resistance training helps improve insulin sensitivity significantly, friend!",
    "Brewing fresh spearmint leaves helps reduce testosterone levels, definitely give it a try!",
    "Cutting processed grains and eating rich fiber does wonders for regular ovulation."
  ],
  endo: [
    "I hear you. Supporting liver detoxification of excess estrogen is so vital. Make sure to add cruciferous greens to your meals.",
    "Many women find that trying a gluten-free or dairy-free lifestyle significantly lowers pain flares.",
    "Turmeric paired with a pinch of black pepper tea is amazingly potent for soothing pelvic cavity inflammation!"
  ],
  dysmenorrhea: [
    "Try adding magnesium glycinate alongside your heating pads, it directly assists with smooth muscle relaxation.",
    "Eliminating caffeine the week before my period was a game changer. Let's swap high coffee intake for soothing herbal brews.",
    "Gentle hip-opening stretches boost vascular flow to the pelvic region and relieve rigid cramping instantly."
  ],
  pms: [
    "To prevent luteal phase sugar cravings, try adding cozy bananas with a pinch of cinnamon to your snacks.",
    "Lemon balms and magnesium glycinate can play a highly stabilizing role for our nervous system's tone.",
    "You are so not alone. The moment your bleed starts, this foggy-headed mood will completely clear up."
  ]
};

const ROOM_TRANSLATIONS: Record<string, { name: string; description: string }> = {
  pcos: {
    name: 'Polycystic Ovary Syndrome (PCOS)',
    description: 'A space for coping with PCOS, insulin resistance management, nutrition therapy, and hair/acne symptoms.'
  },
  endo: {
    name: 'Endometriosis & Chocolate Cyst Support',
    description: 'Chronic pelvic pain support, chocolate cyst surgery procedures, gluten-free lifestyle tips, and holistic pain therapy.'
  },
  dysmenorrhea: {
    name: 'Severe Cramps & Dysmenorrhea',
    description: 'For those who experience cycle pain so severe they cannot get out of bed, warm compress lovers, and natural analgesics.'
  },
  pms: {
    name: 'PMS & PMDD Mood Changes',
    description: 'A sanctuary for girls dealing with pre-period anger, crying spells, sudden anxiety, breast tenderness, and insomnia.'
  },
  irregular: {
    name: 'Irregular Cycles & Late Periods',
    description: 'Discussion corner for women whose cycle is longer than 35 days or missing altogether due to hormonal variations.'
  },
  pregnancy: {
    name: 'Fertility & Pregnancy Planning',
    description: 'Tracking ovulation, sharing LH strips, discussing prenatal vitamins, and supporting prospective mothers on their journey.'
  },
  thyroid: {
    name: 'Thyroid & Hormone Treatments',
    description: 'Discussing thyroid conditions (Hashimoto\'s, hypothyroidism), progesterone creams, and other endocrine wellness steps.'
  }
};

export default function ChatRooms({ user, lang = 'TR' }: Props) {
  const isEn = lang === 'EN' || lang === 'ES';
  const [selectedRoomId, setSelectedRoomId] = useState<string | null>(null);
  const [messageText, setMessageText] = useState<string>('');
  const [activeRoomMessages, setActiveRoomMessages] = useState<ChatMessage[]>([]);
  const [activeUsersCount, setActiveUsersCount] = useState<Record<string, number>>({});
  const [selectedImageBase64, setSelectedImageBase64] = useState<string | null>(null);

  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    if (file.size > 2 * 1024 * 1024) {
      alert(isEn ? "Please choose an image smaller than 2MB." : "Lütfen 2MB'den küçük bir görsel seçin.");
      return;
    }

    const reader = new FileReader();
    reader.onloadend = () => {
      setSelectedImageBase64(reader.result as string);
    };
    reader.readAsDataURL(file);
    e.target.value = '';
  };
  
  const messagesEndRef = useRef<HTMLDivElement>(null);

  // Subscribe to Firestore messages for the selected room
  useEffect(() => {
    if (!selectedRoomId) {
      setActiveRoomMessages([]);
      return;
    }

    const q = query(
      collection(db, 'chatRooms', selectedRoomId, 'messages'),
      orderBy('createdAt', 'asc')
    );

    const unsubscribe = onSnapshot(q, (snapshot) => {
      const msgs: ChatMessage[] = [];
      snapshot.forEach((doc) => {
        const data = doc.data();
        msgs.push({
          id: doc.id,
          room: selectedRoomId,
          username: data.username,
          text: data.text,
          timestamp: data.timestamp || (isEn ? 'Just Now' : 'Şimdi'),
          avatar: data.avatar,
          isUser: data.uid === user.email,
          imageUrl: data.imageUrl
        });
      });
      
      if (msgs.length === 0) {
        const seedList = isEn ? PRESEEDED_MESSAGES_EN : PRESEEDED_MESSAGES;
        setActiveRoomMessages(seedList[selectedRoomId] || []);
      } else {
        setActiveRoomMessages(msgs);
      }
    });

    return () => unsubscribe();
  }, [selectedRoomId, lang, user.email, isEn]);

  // Seed mock online users count
  useEffect(() => {
    const counters: Record<string, number> = {};
    CHAT_ROOMS.forEach(r => {
      counters[r.id] = Math.floor(Math.random() * 24) + 12;
    });
    setActiveUsersCount(counters);
  }, []);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [activeRoomMessages]);

  const handleSendMessage = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedRoomId) return;
    if (!messageText.trim() && !selectedImageBase64) return;

    try {
      await addDoc(collection(db, 'chatRooms', selectedRoomId, 'messages'), {
        uid: user.email,
        username: user.name,
        text: messageText.trim(),
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        avatar: user.avatar,
        imageUrl: selectedImageBase64 || null,
        createdAt: serverTimestamp()
      });

      setMessageText('');
      setSelectedImageBase64(null);
    } catch (error) {
      console.error("Error sending message: ", error);
      alert(isEn ? "Message could not be sent." : "Mesaj gönderilemedi.");
    }
  };

  const activeRoom = selectedRoomId ? (CHAT_ROOMS.find(r => r.id === selectedRoomId) || CHAT_ROOMS[0]) : null;

  if (!selectedRoomId) {
    return (
      <div className="bg-white rounded-2xl p-6 border border-[#2b1b1e]/[0.08] shadow-xs flex flex-col space-y-5 animate-fade-in">
        <div className="text-center max-w-xl mx-auto space-y-1 py-1">
          <span className="text-[9px] font-extrabold text-[#c9536a] tracking-wider uppercase bg-[#c9536a]/10 px-2.5 py-1 rounded-full">
            {isEn ? 'WOMEN COOPERATIVE PEER CHAT' : 'KADIN DAYANIŞMA TOPLULUĞU'}
          </span>
          <h3 className="font-serif text-lg sm:text-xl font-bold text-[#2b1b1e] !mt-2">
            {isEn ? 'Community Support Peer Rooms' : 'Topluluk Sohbet Odaları'}
          </h3>
          <p className="text-xs text-[#6e585c] leading-normal pt-1">
            {isEn 
              ? 'Safely share your cycle phases, severe abdominal cramps, PMS emotional swings, and natural tips with other women undergoing the exact same journey.'
              : 'Döngü evrelerinizi, krampları, PMS belirtilerini ve deneyimlerinizi benzer süreçlerden geçen diğer kadınlarla güvenle ve dert ortağı olarak paylaşın.'
            }
          </p>
        </div>

        {/* Room Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 pt-1">
          {CHAT_ROOMS.map((room) => {
            const activeCount = activeUsersCount[room.id] || 12;
            const roomDef = ROOM_TRANSLATIONS[room.id];
            const roomName = isEn && roomDef ? roomDef.name : room.name;
            const roomDesc = isEn && roomDef ? roomDef.description : room.description;
            return (
              <button
                key={room.id}
                onClick={() => setSelectedRoomId(room.id)}
                className="group p-4 rounded-2xl border text-left cursor-pointer transition-all bg-[#faebed]/95 border-[#c9536a]/15 hover:bg-[#faebed] hover:border-[#c9536a]/40 hover:shadow-md hover:-translate-y-0.5 flex flex-col space-y-3"
              >
                <div className="flex items-center justify-between w-full">
                  <div className="w-8 h-8 rounded-xl bg-[#c9536a]/10 border border-[#c9536a]/15 flex items-center justify-center text-base">
                    {room.icon}
                  </div>
                  <div className="bg-emerald-500/10 px-2 py-0.5 rounded-md border border-emerald-500/20 flex items-center gap-1">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse"></span>
                    <span className="text-[8px] font-bold text-emerald-700 uppercase tracking-wider">
                      {isEn ? `${activeCount} Active` : `${activeCount} Aktif Üye`}
                    </span>
                  </div>
                </div>

                <div>
                  <h4 className="font-serif text-xs sm:text-sm font-bold text-[#2b1b1e] group-hover:text-[#c9536a] transition-all leading-snug">
                     {roomName}
                  </h4>
                  <p className="text-[9px] sm:text-[10px] text-[#6e585c] leading-relaxed mt-1">
                    {roomDesc}
                  </p>
                </div>
              </button>
            );
          })}
        </div>
      </div>
    );
  }

  // Active chat page view when a room is clicked!
  const activeRoomDef = activeRoom ? ROOM_TRANSLATIONS[activeRoom.id] : null;
  const activeRoomName = (isEn && activeRoomDef) ? activeRoomDef.name : activeRoom?.name;
  const activeRoomDesc = (isEn && activeRoomDef) ? activeRoomDef.description : activeRoom?.description;

  return (
    <div className="bg-white rounded-2xl border border-[#2b1b1e]/[0.08] flex flex-col overflow-hidden min-h-[500px] shadow-xs">
      
      {/* Active Room Title Banner with Back button */}
      <div className="p-4 border-b border-[#2b1b1e]/0.06 flex items-center justify-between gap-4 bg-[#fdfaf8]/80">
        <div className="flex items-center gap-3">
          <button
            onClick={() => setSelectedRoomId(null)}
            className="p-2.5 rounded-xl border border-[#2b1b1e]/[0.08] bg-white hover:bg-[#c9536a]/5 text-[#c9536a] hover:text-[#e07a90] transition-all flex items-center justify-center shrink-0 cursor-pointer"
            title={isEn ? "Go Back" : "Geri Dön"}
          >
            <ArrowLeft className="w-4 h-4" />
          </button>
          
          <div className="space-y-0.5">
            <div className="flex items-center gap-1.5">
              <span className="text-base">{activeRoom?.icon}</span>
              <h3 className="font-serif text-xs sm:text-sm font-bold text-[#2b1b1e]">
                {isEn ? `${activeRoomName} Room` : `${activeRoomName} Odası`}
              </h3>
            </div>
            <p className="text-[10px] text-[#6e585c] leading-tight max-w-sm sm:max-w-md">
              {activeRoomDesc}
            </p>
          </div>
        </div>

        <div className="bg-[#c9536a]/10 px-2.5 py-1 rounded-lg border border-[#c9536a]/15 flex items-center gap-1 shrink-0">
          <Users className="w-3 h-3 text-[#c9536a]" />
          <span className="text-[8px] font-extrabold text-[#c9536a] tracking-wider uppercase">
            {activeUsersCount[selectedRoomId] || 12} {isEn ? 'Active' : 'Aktif'}
          </span>
        </div>
      </div>

      {/* HIPAA info warn */}
      <div className="bg-amber-500/5 px-4 py-1.5 border-b border-amber-500/10 text-[8px] text-amber-700 font-medium flex items-center gap-1.5">
        <ShieldAlert className="w-3.5 h-3.5 text-amber-600 shrink-0" />
        <span>
          {isEn
            ? "Locally simulated women's solidary peer support room design. Not a medical diagnoses substitute."
            : "Lokal simüle edilen kadın dayanışma odası tasarımıdır. Tıbbi teşhis yerine geçmez."
          }
        </span>
      </div>

      {/* MESSAGES FLOW CONTAINER */}
      <div className="flex-1 p-4 space-y-3 bg-[#fdfaf8]/45 border-b border-[#2b1b1e]/0.04">
        {activeRoomMessages.length === 0 ? (
          <div className="h-full flex flex-col items-center justify-center text-center p-8 space-y-1">
            <span className="text-xl">💬</span>
            <p className="text-[10px] font-bold text-[#2b1b1e]">
              {isEn ? 'No messages here yet.' : 'Henüz mesaj bulunmuyor.'}
            </p>
            <p className="text-[9px] text-[#6e585c]">
              {isEn ? 'Start the conversation by writing the first message!' : 'İlk mesajı yazarak sohbeti başlatın!'}
            </p>
          </div>
        ) : (
          activeRoomMessages.map((msg, idx) => (
            <div 
              key={msg.id || idx}
              className={`flex gap-2 max-w-[85%] ${msg.isUser ? 'ml-auto flex-row-reverse' : ''}`}
            >
              {/* Avatar Icon */}
              <div className="w-7 h-7 rounded-xl bg-white border border-[#2b1b1e]/[0.08] flex items-center justify-center text-sm shrink-0 select-none">
                {msg.avatar}
              </div>

              {/* Message Bubble text */}
              <div className="space-y-0.5">
                <div className={`flex items-center gap-1.5 text-[8px] ${msg.isUser ? 'justify-end' : ''}`}>
                  <span className="font-bold text-[#2b1b1e]">{msg.username}</span>
                  <span className="text-[#6e585c]">{msg.timestamp}</span>
                </div>

                <div className={`p-2.5 rounded-xl text-[11px] leading-relaxed shadow-xs ${
                  msg.isUser 
                    ? 'is-user-message bg-[#c9536a] text-white rounded-tr-none font-medium' 
                    : 'bg-white text-[#2b1b1e] border border-[#2b1b1e]/[0.08] rounded-tl-none font-medium'
                }`}>
                  {msg.imageUrl && (
                    <div className="mb-2 max-w-[200px] rounded-lg overflow-hidden border border-[#2b1b1e]/[0.08] shadow-sm">
                      <img 
                        src={msg.imageUrl} 
                        alt={isEn ? "Shared Image" : "Paylaşılan Görsel"} 
                        className="w-full h-auto max-h-48 object-contain bg-[#fdfaf8]"
                      />
                    </div>
                  )}
                  {msg.text}
                </div>
              </div>

            </div>
          ))
        )}
        <div ref={messagesEndRef} />
      </div>

      {/* CHAT INPUT FORM (with image sending/preview) */}
      <div className="p-3 bg-white">
        {/* Pre-upload image preview */}
        {selectedImageBase64 && (
          <div className="mb-2.5 p-2 rounded-xl bg-[#c9536a]/5 border border-[#c9536a]/10 flex items-center justify-between gap-3">
            <div className="flex items-center gap-2">
              <div className="w-10 h-10 rounded-lg border border-[#2b1b1e]/[0.08] overflow-hidden shrink-0">
                <img src={selectedImageBase64} alt={isEn ? "Selected Image" : "Seçilen Görsel"} className="w-full h-full object-cover" />
              </div>
              <span className="text-[10px] text-[#6e585c] font-semibold">
                {isEn ? 'Image ready to send loaded' : 'Gönderilmeye hazır görsel yüklendi'}
              </span>
            </div>
            <button
              type="button"
              onClick={() => setSelectedImageBase64(null)}
              className="text-[#6e585c] hover:text-rose-500 p-1.5 bg-[#2b1b1e]/5 hover:bg-[#2b1b1e]/10 rounded-lg transition-all"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          </div>
        )}

        <form onSubmit={handleSendMessage} className="flex gap-2">
          {/* File Input */}
          <input
            type="file"
            accept="image/*"
            id="chat-file-input"
            className="hidden"
            onChange={handleImageChange}
          />
          <label
            htmlFor="chat-file-input"
            className="p-2.5 bg-[#fdfaf8] hover:bg-[#c9536a]/5 text-[#6e585c] hover:text-[#c9536a] rounded-xl cursor-pointer flex items-center justify-center transition-all shrink-0 border border-[#2b1b1e]/[0.1]"
            title={isEn ? "Send Image" : "Görsel Gönder"}
          >
            <ImageIcon className="w-4 h-4" />
          </label>

          <input
            type="text"
            value={messageText}
            onChange={(e) => setMessageText(e.target.value)}
            placeholder={isEn ? `Message to ${activeRoomName} group...` : `${activeRoomName} grubuna mesaj yazın...`}
            className="flex-1 bg-white focus:bg-white text-[#2b1b1e] border border-[#2b1b1e]/[0.12] focus:border-[#c9536a]/50 focus:outline-none focus:ring-2 focus:ring-[#c9536a]/10 rounded-xl px-3 py-2 text-xs font-semibold"
          />
          <button
            type="submit"
            disabled={!messageText.trim() && !selectedImageBase64}
            className={`p-2.5 rounded-xl cursor-pointer flex items-center justify-center transition-all shrink-0 ${
              (messageText.trim() || selectedImageBase64)
                ? 'bg-[#c9536a] text-white shadow hover:bg-[#e07a90]' 
                : 'bg-[#fdfaf8] text-[#6e585c]/40 cursor-not-allowed border border-[#2b1b1e]/[0.05]'
            }`}
          >
            <Send className="w-3.5 h-3.5" />
          </button>
        </form>
        <div className="flex items-center justify-between mt-1 px-1">
          <span className="text-[9px] text-[#6e585c] flex items-center gap-1">
            <Smile className="w-3 h-3 text-[#c9536a]" />
            <span>
              {isEn 
                ? 'You are not alone, your peer support is here every month 🌸'
                : 'Yalnız değilsiniz, dert ortağınız her ay burada 🌸'
              }
            </span>
          </span>
        </div>
      </div>

    </div>
  );
}
