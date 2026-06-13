import { PhaseData, SymptomRelief } from './types';

export const CYCLE_PHASES_DATA: Record<string, PhaseData> = {
  menstruation: {
    id: 'menstruation',
    title: 'Kış: Regl Fazı',
    subtitle: 'İçe Dönüş, Arınma ve Dinlenme Dönemi',
    days: '1. - 5. Günler',
    colorHex: '#F43F5E',
    accentColor: 'rose',
    bgGradient: 'from-rose-500/10 to-rose-500/5 dark:from-rose-950/20 dark:to-transparent',
    summary: 'Östrojen ve progesteron hormonlarının en düşük seviyede olduğu, rahim iç tabakasının döküldüğü ve vücudun kendini yenilediği fazdır. Enerji seviyesi taban yapar, bağışıklık sistemi hassaslaşır ve dinlenme ihtiyacı zirveye ulaşır.',
    hormones: 'Östrojen ve Progesteron çok düşük. Enerji, güç ve bağışıklık minimum düzeydedir.',
    nutrition: {
      toEat: [
        {
          name: 'Demir Açısından Zengin Besinler',
          benefit: 'Kan kaybıyla azalan demir depolarını takviye eder.',
          icon: '🥩',
          reasons: 'Kırmızı et, hindi eti, ıspanak, pazı, koyu yeşil sebzeler ve yeşil mercimek. Demirin emilimini artırmak için mutlaka taze limon sıkarak (C Vitamini ile birlikte) tüketin.'
        },
        {
          name: 'Kramp Karşıtı Magnezyum',
          benefit: 'Düz kasları gevşeterek adet kramplarını (sancıları) hafifletir.',
          icon: '🍫',
          reasons: 'Bitter çikolata (%70 ve üzeri kakaolu), kavrulmamış kabak çekirdeği, badem, muz ve kinoa zengin magnezyum kaynaklarıdır.'
        },
        {
          name: 'Omega-3 Yağ Asitleri',
          benefit: 'Enflamasyonu (rahim içi iltihaplanmayı) bloke ederek ağrıyı azaltır.',
          icon: '🐟',
          reasons: 'Somon balığı, sardalya, ceviz, keten tohumu ve chia tohumu. Omega-3, prostaglandin hormonlarının aşırı salgılanmasının önüne geçerek sancıyı kökten dindirir.'
        },
        {
          name: 'Isıtıcı Baharatlar & Bitki Çayları',
          benefit: 'Uterus kaslarını rahatlatır ve pelvik dolaşımı ısıtır.',
          icon: '☕',
          reasons: 'Taze zencefil, zerdeçal, rezene, papatya ve civanperçemi çayı. Zencefil, klinik çalışmalarda ibuprofen kadar güçlü bir adet ağrısı hafifletici olarak gösterilmiştir.'
        }
      ],
      toAvoid: [
        {
          name: 'Kafein (Kahve, demli çay, kola)',
          warning: 'Damar daralmasına, krampların şiddetlenmesine ve memelerde hassasiyete yol açar.',
          alternative: 'Zencefil-Limon çayı, Rooibos çayı veya Papatya-Melisa karışımı.',
          icon: '☕',
          reasons: 'Kafein, kan damarlarını büzerek rahme giden kan akışını azaltır. Bu da uterus kaslarının daha oksijensiz kalarak daha şiddetli kasılmasına (yani ağrılara) sebep olur.'
        },
        {
          name: 'Yüksek Sodyum (Aşırı tuzlu gıdalar)',
          warning: 'Su tutulmasını tetikleyerek vücutta ödem ve ağrılı şişkinliği tırmandırır.',
          alternative: 'Yemekleri tuz yerine kuru nane, kekik, limon ve sumak ile aromalandırmak.',
          icon: '🧂',
          reasons: 'İşlenmiş cipsler, soya sosları, şarküteri ürünleri ve konserve gıdalar sodyum bombalarıdır. Su tutulumu göğüslerin sızlamasına ve karın bölgesinde yoğun gerginliğe neden olur.'
        },
        {
          name: 'Rafine Şekerler & Ağır Hamur İşleri',
          warning: 'Kan şekerini dengesizleştirip ani mod düşüşlerine ve enflamasyon artışına neden olur.',
          alternative: 'Yulaflı muzlu kurabiyeler, hurma dolgulu fıstık ezmesi, fırınlanmış elma.',
          icon: '🍩',
          reasons: 'İşlenmiş tatlılar kan şekerini aniden fırlatıp ardından sıfıra çeker. Bu çöküş, halsizlik ve adet aşermelerini daha da tetiklerken, vücuttaki prostaglandin inflamasyonunu besler.'
        }
      ],
      recipes: [
        {
          name: 'Zencefilli & Muzlu Sıcak Yulaf Lapası',
          type: 'Kahvaltı',
          ingredients: [
            '4 yemek kaşığı yulaf ezmesi',
            '1 su bardağı badem veya fındık sütü',
            'Yarım olgun muz (potasyum kaynağı)',
            'Yarım çay kaşığı taze rendelenmiş taze zencefil',
            '1 tatlı kaşığı kakao parçacıkları',
            '1 tatlı kaşığı kabak çekirdeği (magnezyum)'
          ],
          steps: [
            'Yulaf ve bitkisel sütü ufak bir sos tenceresine alın, üzerine rendelenmiş zencefili ekleyin.',
            'Kısık ateşte lapa kıvamına gelene kadar karıştırarak pişirin.',
            'Kaseye aktarın; üzerine muz dilimleri, kakao parçacıkları ve kabak çekirdeklerini ekleyerek sıcak servis edin.'
          ],
          icon: '🥣'
        },
        {
          name: 'Ispanaklı & Mercimekli Somon Tava',
          type: 'Ana Yemek (Öğle / Akşam)',
          ingredients: [
            '1 adet somon fileto (veya fırında uskumru / hindi)',
            'Yarım su bardağı yeşil mercimek',
            'Demir emilimi için 1 diş sarımsak ve çeyrek kuru soğan',
            '1 avuç bebek ıspanak veya pazı yaprağı',
            'Bol taze limon suyu ve 1 tatlı kaşığı zeytinyağı'
          ],
          steps: [
            'Somon filetoyu üzerine az zeytinyağı, limon ve tuz sürerek tavada veya fırında pişirin.',
            'Haşlanmış yeşil mercimeği ince kıyılmış soğan ve sarımsak ile zeytinyağında çok hafif soteleyin.',
            'Ocağı kapatmadan hemen önce ıspanakları ekleyip solmasını sağlayın.',
            'Üzerine bol taze limon sıkarak somonla birlikte servis edin.'
          ],
          icon: '🐟'
        },
        {
          name: 'Sancısız Kakao & Papatya İksiri',
          type: 'Ara Öğün veya Bitki Çayı',
          ingredients: [
            '1 fincan taze demlenmiş papatya çayı',
            '2 adet Medine hurması (ortası açılarak içine yarımşar ceviz koyulmuş)',
            '1 kare bitter çikolata (%80 kakaolu, magnezyum deposu)'
          ],
          steps: [
            'Sıcak papatya çayınızı demleyin.',
            'Hurmaların çekirdeğini çıkarıp içlerine ceviz yerleştirin.',
            'Sıcak çay eşliğinde hurmalı ceviz ve bitter çikolatayı sakince çiğneyerek hormonal sakinlik kazanın.'
          ],
          icon: '☕'
        }
      ]
    },
    exercise: {
      toDo: [
        {
          name: 'Hafif Tempoda Yürüyüş',
          duration: '20 - 30 Dakika',
          intensity: 'Düşük',
          benefit: 'Pelvik kan akışını uyararak sıkışan krampları dağıtır.',
          instructions: [
            'Düz zeminleri tercih edin, ani yokuş ve zorlu patikalardan kaçının.',
            'Hafif ve tempolu olmayan, dinlendirici bir nefes yürüyüşü yapın.',
            'Oksijen kapasitesini artırmak için burundan derin nefesler alın.'
          ],
          icon: '🚶'
        },
        {
          name: 'Yenileyici Yin Yoga / Esneme',
          duration: '15 - 25 Dakika',
          intensity: 'Düşük',
          benefit: 'Bel, kalça ve rahim bağları üzerindeki gerginliği serbest bırakır.',
          instructions: [
            'Çocuk Duruşu (Child\'s Pose): Alnınızı yere bırakıp kalçanızı topuklarınıza yaklaştırın ve derin nefes alın.',
            'Kelebek Duruşu (Butterfly Pose): Ayak tabanlarınızı birleştirip dizlerinizi iki yana açarak pelvik tabanı gevşetin.',
            'Mutlu Bebek Duruşu (Happy Baby Pose): Sırtüstü uzanıp ayak tabanlarınızı tavana kaldırarak dıştan tutun ve beli rahatlatın.'
          ],
          icon: '🧘'
        },
        {
          name: 'Eklem Mobilizasyonu & Hafif Esnetme',
          duration: '15 Dakika',
          intensity: 'Düşük',
          benefit: 'Kas katılığı ve pelvik alandaki karın gerginliğini bloke eder.',
          instructions: [
            'Yerde omuz ve boyun dairesel esnetmeleri yapın.',
            'Kedi-İnek (Cat-Cow) esnemesiyle omurga sütununu ve karın ön duvarını aşırı germeden yumuşatın.'
          ],
          icon: '🤸'
        }
      ],
      toAvoid: [
        {
          name: 'Ters Çevrilmiş Yoga Pozları (Amut, Omuz Duruşu)',
          warning: 'Vücudun doğal yerçekimsel akışını bozarak pelvik bölgesinde tıkanmaya yol açabilir.',
          reasons: 'Yoga öğretilerine göre adet döneminde baş aşağı durulan pozisyonlar rahim duvarının doğal akış yönüne karşı çalışır. Klinik olarak da pelvik dolaşımda ters basınca sebep olabilmektedir.',
          safeAlternative: 'Sırtüstü yatarken altınıza yastık koymadan ayakları düz duvara uzatarak hafif dinlenme (Viparita Karani).',
          icon: '🤸'
        },
        {
          name: 'Yüksek Yoğunluklu Kardiyo (HIIT) & Ağır Squat / Deadlift',
          warning: 'Zaten yıpranmış olan kas liflerinin onarımını aşırı geciktirir ve kortizolü tırmandırır.',
          reasons: 'Düşük östrojen dolayısıyla kas yenilenme hızı minimumdadır. Yoğun karın içi basınç yaratan ağırlık kaldırma antrenmanları rahim kramplarını ciddi ölçüde provoke eder.',
          safeAlternative: 'Sadece yarım vücut ağırlığıyla direnç bandı eşliğinde yavaş eklem egzersizleri.',
          icon: '🏋️'
        }
      ]
    },
    shoppingList: ['Kırmızı Et', 'Yeşil Mercimek', 'Bebek Ispanak', 'Taze Zencefil', 'Papatya Çayı', 'Kabak Çekirdeği', 'Bitter Çikolata (%80)', 'Medine Hurması', 'Muz']
  },
  follicular: {
    id: 'follicular',
    title: 'İlkbahar: Foliküler Faz',
    subtitle: 'Yükseliş, Motivasyon ve Yeni Başlangıçlar',
    days: '6. - 13. Günler',
    colorHex: '#EC4899',
    accentColor: 'pink',
    bgGradient: 'from-pink-500/10 to-pink-500/5 dark:from-pink-950/20 dark:to-transparent',
    summary: 'Adetin bitmesiyle birlikte beynin uyarısıyla yumurtalıklarda yeni foliküllerin gelişmeye başladığı evredir. Östrojen hormonu hızla tırmanırken, metabolizma hızlanır, kas gücü yenilenir ve bilişsel yetenekler tavan yapar.',
    hormones: 'Östrojen hızla yükseliyor, Progesteron henüz düşük düzeyde. Enerji ve motivasyon katlanarak artar.',
    nutrition: {
      toEat: [
        {
          name: 'Cruciferous (Kükürtlü) Sebzeler',
          benefit: 'Vücuda giren fazla östrojenin karaciğerden güvenle atılmasını sağlar.',
          icon: '🥦',
          reasons: 'Brokoli, karnabahar, Brüksel lahanası, beyaz/kara lahana ve roka. Östrojen seviyelerinin dengelenmesi ve östrojen dominansından kaçınmak için içerdikleri sülforafan molekülü kritik önem taşır.'
        },
        {
          name: 'Fermente Bağırsak Dostları',
          benefit: 'Yararlı bakterileri artırarak sindirilmiş östrojenin dışarı atılımını kolaylaştırır.',
          icon: '🥛',
          reasons: 'Geleneksel ev yoğurdu, kefir, lahana turşusu ve kombucha. Bağırsaktaki yararlı mikrobiyota (estrobolom) fazla östrojeni parçalar, aksi takdirde östrojen vücutta geri emilerek şişkinlik yapar.'
        },
        {
          name: 'Filizlenmiş Baklagiller & Tam Tahıllar',
          benefit: 'Yavaş salınımlı enerji sağlayarak kas yapımını destekler.',
          icon: '🌾',
          reasons: 'Kinoa, karabuğday, yulaf, esmer pirinç ve yeşil mercimek sote. Artan enerjinizi kalıcı ve dengeli kılmak için kompleks karbonhidrat yapısı şarttır.'
        },
        {
          name: 'Sağlıklı Bitkisel Yağlar',
          benefit: 'Yumurta büyüme sürecini ve hormon sentezini yakıtlandırır.',
          icon: '🥑',
          reasons: 'Avokado, çiğ kaju, fındık, zeytinyağı ve chia tohumu. Hormonlar temel olarak yağ asitlerinden üretilir, bu yüzden bu fazda sağlıklı yağ tüketimi es geçilmemelidir.'
        }
      ],
      toAvoid: [
        {
          name: 'Alkol & Aşırı Ağır Soslar',
          warning: 'Karaciğerin östrojen metabolize etme hızını dondurarak östrojen yığılmasına sebep olur.',
          alternative: 'Limonlu ve maden sulu ev yapımı soğuk taze zencefil şerbeti.',
          icon: '🍷',
          reasons: 'Vücuttaki fazla östrojen karaciğerde işlenir. Ancak alkol girdiğinde karaciğer toksin temizlemek için tüm gücünü alkole verir, bu da östrojenin birikerek ilerleyen fazlarda şiddetli PMS yapmasına yol açar.'
        },
        {
          name: 'Doymuş Hayvansal Katı Yağlar',
          warning: 'Hormonal reseptörlerin hassasiyetini körelterek ödem birikimini tetikler.',
          alternative: 'Soğuk sıkım zeytinyağı, ceviz veya avokado yağı.',
          icon: '🧈',
          reasons: 'Aşırı tereyağı, iç yağ gibi doymuş yağlar enflamasyon patikasını tetikler, yükselmeye başlayan östrojenle birleştiğinde göğüs ağrılarını başlatabilir.'
        }
      ],
      recipes: [
        {
          name: 'Enerji Bombası Avokadolu & Brokolili Omlet',
          type: 'Kahvaltı',
          ingredients: [
            '2 adet serbest gezen tavuk yumurtası',
            '4-5 dal brokoli çiçeği (buharda haşlanmış veya ince kıyılmış)',
            'Çeyrek avokado (dilimlenmiş)',
            '1 avuç bebek roka ve taze dereotu',
            '1 çay kaşığı çay süzgecinden geçmiş keten tohumu'
          ],
          steps: [
            'Yumurtaları çırpın. Tavaya brokoli parçalarını atıp zeytinyağında 2 dakika çevirin.',
            'Çırpılmış yumurtayı ekleyin, kapağını kapatıp pişirin.',
            'Tabağa alın, yanına avokado dilimleri sıkıştırın, üzerine roka, dereotu ve keten tohumu döküp afiyetle tüketin.'
          ],
          icon: '🍳'
        },
        {
          name: 'Kefir Soslu Karabuğday & Roka Salatası',
          type: 'Ana Yemek (Öğle / Akşam)',
          ingredients: [
            'Yarım su bardağı haşlanmış karabuğday (greçka)',
            '1 su bardağı dolusu ince kıyılmış roka ve brüksel lahanası dilimleri',
            'Sosu için: 3 yemek kaşığı sade kefir, taze limon suyu, 1 tatlı kaşığı zeytinyağı',
            'Üzerine: 5 adet kırılmış çiğ ceviz, 1 adet haşlanmış veya fırınlanmış tavuk göğsü şeritleri'
          ],
          steps: [
            'Haşlanmış karabuğday ve kıyılmış rokaları geniş bir salata kasesinde birleştirin.',
            'Kefir, limon suyu ve zeytinyağını küçük bir kapta çırparak kremsi bir sos hazırlayın.',
            'Sosu salataya yedirin, üzerine tavuk parçalarını ve cevizleri yayarak lif ve protein deposunu tamamlayın.'
          ],
          icon: '🥗'
        },
        {
          name: 'Yeşil Östrojen Dengeleyici Smoothie',
          type: 'Ara Öğün veya Bitki Çayı',
          ingredients: [
            '1 su bardağı ev yapımı taze kefir',
            'Yarım yeşil elma',
            '1 avuç taze ıspanak yaprağı',
            'Yarım çay kaşığı toz zencefil',
            '1 tatlı kaşığı chia tohumu'
          ],
          steps: [
            'Tüm malzemeleri yüksek devirli bir blenderdan geçirin.',
            'Chia tohumlarının şişmesi için 5 dakika bekledikten sonra, hücre canlandırıcı bu ferah yeşil içeceği tüketin.'
          ],
          icon: '🥤'
        }
      ]
    },
    exercise: {
      toDo: [
        {
          name: 'Dayanıklılık & Ağırlık / Kuvvet Çalışması',
          duration: '40 - 50 Dakika',
          intensity: 'Yüksek',
          benefit: 'Kas liflerini kalınlaştırmak ve güçlenmek için hormonların sunduğu altın dönemdir.',
          instructions: [
            'Bileşik hareketleri antrenmanınıza ekleyin (Squat, Overhead Press vb.).',
            'Zirveye yaklaşan östrojen kasların glukoz kullanım verimini artırır, gücünüzü sonuna kadar kullanın.',
            'Set aralarında 60-90 saniye dinlenin.'
          ],
          icon: '🏋️'
        },
        {
          name: 'Orta-Yüksek Kardiyo & Koşu / Spinning',
          duration: '30 - 45 Dakika',
          intensity: 'Yüksek',
          benefit: 'Kardiyovasküler dayanıklılığın en yüksek olduğu, ciğerlerin maksimum oksijen aldığı dönemdir.',
          instructions: [
            'Dışarıda hafif tempolu koşular veya kapalı alanda tempolu bisiklet egzersizlerini seçin.',
            'Müzik eşliğinde yüksek tempolu egzersiz kombinasyonları tasarlayın.'
          ],
          icon: '🏃'
        },
        {
          name: 'Yeni Koreografi & Dans veya Kickboks',
          duration: '45 Dakika',
          intensity: 'Orta',
          benefit: 'Yüksek östrojen beyindeki öğrenme ve koordinasyon loblarını uyarır.',
          instructions: [
            'Yeni bir spor dalı denemek için bu haftayı seçin.',
            'Karmaşık hareket örüntülerini (Step, Zumba veya Kickboks kombinasyonları) kolayca ezberleyebilirsiniz.'
          ],
          icon: '💃'
        }
      ],
      toAvoid: [
        {
          name: 'Isınmadan Ani Yön Değiştirmeli Egzersizler',
          warning: 'Eklem bağları bu dönemde daha esnek/gevşek olduğu için tedbirsizlik sakatlanmayı tetikler.',
          reasons: 'Hızla yükselen östrojen, eklem bağlarındaki kollajen yapısını yumuşatır. Isınmadan yapılan ani zıplamalar ve dönüşler diz (özellikle ön çapraz bağ) yaralanmalarına en açık olduğunuz andır.',
          safeAlternative: 'Antrenmana başlamadan önce en az 8-10 dakika dinamik ısınma (joint mobility) yapmak.',
          icon: '⚠️'
        },
        {
          name: 'Monoton ve Aşırı Yavaş Egzersizler',
          warning: 'Yüksek zihinsel motivasyonu sönümleyerek antrenman hevesinizi kırabilir.',
          reasons: 'Vücudunuz biyolojik olarak patlayıcı güç sergilemek isterken kendinizi aşırı yavaş esnemelerle sınırlandırırsanız zihinsel olarak antrenmandan kopabilirsiniz.',
          safeAlternative: 'Esnemeleri antrenman sonu soğumasına dahil edin, ana antrenmanda gücü serbest bırakın.',
          icon: '💤'
        }
      ]
    },
    shoppingList: ['Brokoli', 'Roka', 'Kefir', 'Ev Yoğurdu', 'Avokado', 'Karabuğday', 'Yeşil Elma', 'Çiğ Kaju', 'Yumurta', 'Sarımsak']
  },
  ovulatory: {
    id: 'ovulatory',
    title: 'Yaz: Yumurtlama Fazı',
    subtitle: 'Güç, Karizma ve Sosyal Zirve',
    days: '14. Gün (Döngü Ortası)',
    colorHex: '#D97706',
    accentColor: 'amber',
    bgGradient: 'from-amber-500/10 to-amber-500/5 dark:from-amber-950/20 dark:to-transparent',
    summary: 'Östrojenin tavan yaptığı, testosteronun da eşlik ettiği ve olgunlaşan yumurtanın folikülden salındığı 24-48 saatlik altın evredir. Güven, iletişim becerileri, libido, fiziksel güç ve dayanıklılık mutlak zirvesindedir.',
    hormones: 'Östrojen ve Testosteron doruk noktasında. Dayanıklılık ve güç en yüksek seviyededir.',
    nutrition: {
      toEat: [
        {
          name: 'Yüksek Antioksidanlı Kırmızı & Mor Meyveler',
          benefit: 'Salınan yumurtanın kalitesini korur ve anti-enflamatuar etki sunar.',
          icon: '🍇',
          reasons: 'Yaban mersini, ahududu, çilek, nar ve böğürtlen. Yumurtanın kalitesi ve hücre korunması için yüksek serbest radikal süpürücü antioksidanlar olmazsa olmazdır.'
        },
        {
          name: 'Yumurta Destekleyici Çinko ve Selenyum',
          benefit: 'Progesteron üretecek olan sarı cisim (corpus luteum) gelişimini tetikler.',
          icon: '🥚',
          reasons: 'Kabak çekirdeği, susam, fıstık, hindi, yumurta ve deniz ürünleri. Çinko, hücre bölünmesini optimize ederek yumurtlama sürecini kusursuzlaştırır.'
        },
        {
          name: 'Yoğun Lif Kaynakları',
          benefit: 'Zirve yapan östrojenin bağırsaklardan hızlıca elenmesine destek olur.',
          icon: '🥗',
          reasons: 'Keten tohumu, kereviz sapı, taze kivi, armut, salatalık ve chia. Lifler fazla hormonların sindirim sisteminde tutunarak vücuttan bir an önce uzaklaşmasını sağlar.'
        },
        {
          name: 'Doğal Elektrolitler & Bol Su',
          benefit: 'Vücut sıcaklığının tırmanmasını dengeler ve hidrasyonu sağlar.',
          icon: '🥥',
          reasons: 'Hindistan cevizi suyu, nane ve salatalıklı sular. Yüksek metabolik hız dolayısıyla su ihtiyacınız bu fazda epey artar.'
        }
      ],
      toAvoid: [
        {
          name: 'Aşırı Kafein & Kafeinli Enerji İçecekleri',
          warning: 'Zaten zirvedeki olan enerjinizi aşırı stimüle ederek anksiyete ve kalp çarpıntısına yol açar.',
          alternative: 'Buzlu ebegümeci ve kuşburnu çayı, taze nane suları.',
          icon: '🥤',
          reasons: 'Testosteron ve östrojen sizi zaten aşırı tetikte tutacaktır. Ekstra yapay kafein yüklemesi sinir sisteminizi sabote ederek gereksiz panik, uykusuzluk ve sinirlilik yaratır.'
        },
        {
          name: 'Kızartmalar & Trans Yağlı Fast-Food',
          warning: 'Hormonal salınımın kalitesini bozarak prostaglandin fırlamasına zemin hazırlar.',
          alternative: 'Fırınlanmış baharatlı tatlı patates dilimleri veya fırında sebzeler.',
          icon: '🍟',
          reasons: 'Kızartılmış gıdalar karaciğerin hormonal dengesini bozarak östrojen fazlasının vücuda tekrar salınmasına sebebiyet verir, göğüsleri şişirir.'
        }
      ],
      recipes: [
        {
          name: 'Zirve Performansı Yumurtlama Pudingi',
          type: 'Kahvaltı',
          ingredients: [
            '3 yemek kaşığı chia tohumu',
            '1 su bardağı şekersiz badem sütü',
            '1 avuç yaban mersini ve ahududu',
            '1 yemek kaşığı kabak çekirdeği (çinko ve selenyum kaynağı)',
            'Yarım kivi (C vitamini)'
          ],
          steps: [
            'Chia tohumlarını badem sütüyle karıştırıp geceden veya en az 2 saat buzdolabında jelleşmeye bırakın.',
            'Kıvam alan pudingin üzerine taze yaban mersini, ahududu, kivi dilimleri ve bolca kabak çekirdeği serpiştirin.',
            'Hem göze hem hücrelerinize hitap eden bu antioksidan şöleni afiyetle tüketin.'
          ],
          icon: '🍧'
        },
        {
          name: 'Fırında Renkli Biberli & Hindili Izgara',
          type: 'Ana Yemek (Öğle / Akşam)',
          ingredients: [
            '150 gr hindi lokum göğüs eti (selenyum deposu)',
            '1 adet kırmızı kapya biber, 1 adet sarı dolmalık biber (renkli C vitamini)',
            'Sotelemek için: 1 tatlı kaşığı hindistan cevizi yağı veya zeytinyağı, kekik, karabiber, kimyon',
            'Yanına: Yoğurtlu dereotu ezmesi'
          ],
          steps: [
            'Hindi etlerini biberlerle birlikte fırın tepsisine dizin, üzerine az zeytinyağ ve kekik ekleyin.',
            '190 derece fırında etler yumuşayana kadar pişirin.',
            'Yanına taze dereotuyla karıştırılmış süzme yoğurt ekleyip metabolik hızınızı katlayın.'
          ],
          icon: '🍢'
        },
        {
          name: 'Detoks Etkili Salatalık & Nane Kokteyli',
          type: 'Ara Öğün veya Bitki Çayı',
          ingredients: [
            '1 adet salatalık (kabuğuyla)',
            '5-6 yaprak taze nane',
            'Yarım limon suyu',
            'Yarım su bardağı su veya hindistan cevizi suyu',
            '3-4 adet buz küpü'
          ],
          steps: [
            'Tüm katı malzemeleri blender veya katı meyve sıkacağından geçirin.',
            'Buz küplerini ekleyerek yüksek nem ve detoks yapısı için bu ferahlatıcı yeşil iksiri yudumlayın.'
          ],
          icon: '🥒'
        }
      ]
    },
    exercise: {
      toDo: [
        {
          name: 'Yüksek Yoğunluklu HIIT & Sıçramalı Kardiyo',
          duration: '30 - 45 Dakika',
          intensity: 'Yüksek',
          benefit: 'Yüksek metabolik hızı ateşler ve mutluluk hormonu endorfini doruğa çıkarır.',
          instructions: [
            'Zamana karşı yapılan devre antrenmanları uygulayın (AMRAP, EMOM gibi).',
            'Burpee, squat jump ve hızlı dağ tırmanışı hareketlerini serbestçe kullanın.',
            'Güç seviyeniz yüksek olduğu için sınırlarınızı görmekten çekinmeyin.'
          ],
          icon: '🔥'
        },
        {
          name: 'Kişisel Kuvvet Rekorları (PR Denemesi)',
          duration: '40 - 50 Dakika',
          intensity: 'Yüksek',
          benefit: 'Testosteron zirvesi sayesinde kas lifi aktivasyonu ve maksimum güç potansiyeli tavan yapar.',
          instructions: [
            'Bench press, deadlift veya squat ağırlıklarınızı kademeli artırın.',
            'Kişisel maksimum ağırlık rekorlarınızı denemek için en ideal 3 gündesiniz.'
          ],
          icon: '💪'
        },
        {
          name: 'Grup Fitness & Sosyal Spor Sınıfları',
          duration: '50 Dakika',
          intensity: 'Orta',
          benefit: 'Artan sosyal hormonlar ekip ruhundan ve kalabalıktan maksimum keyif almanızı sağlar.',
          instructions: [
            'Grup koşuları, spinning sınıfları veya enerjik dans gruplarına katılın.',
            'İletişim ve eğlencenin sporla harika bütünleştiğini göreceksiniz.'
          ],
          icon: '👥'
        }
      ],
      toAvoid: [
        {
          name: 'Kontrolsüz ve Isınmasız Ani Eklemli Yüklenmeler',
          warning: 'Yumurtlama esnasında gevşeyen eklem bağları nedeniyle sakatlanma riski çok sinsi bir seviyededir.',
          reasons: 'Doruk noktasındaki östrojen, eklemlerin tolerans sınırını gevşetir. Antrenman başlamadan önce dizler, ayak bilekleri ve omuzlar kesinlikle çok iyi mobilize edilmelidir.',
          safeAlternative: 'Sıçrama hareketlerinde yere yumuşak bastığınızdan emin olmak ve dizleri kilitlememek.',
          icon: '🛑'
        },
        {
          name: 'Karın Sancısı Varsa Ağır Karın Baskıları',
          warning: 'Bazı kadınlarda yumurtlama sancısı (mittelschmerz) olur, bu durumda karın içine aşırı basılması batmayı artırır.',
          reasons: 'Yumurtanın salınırken oluşturduğu hafif pelvik sıvı sızıntısı karın zarını uyarabilir. Karında batma ve kramp hissediyorsanız ağır squat ve plank hareketlerini erteleyin.',
          safeAlternative: 'Ayakta hafif torso rotasyonları veya sırt üstü hafif bacak uzatmalar.',
          icon: '🩹'
        }
      ]
    },
    shoppingList: ['Yaban Mersini', 'Ahududu', 'Chia Tohumu', 'Hindi Eti', 'Kırmızı Biber', 'Süzme Yoğurt', 'Kivi', 'Salatalık', 'Taze Nane', 'Hindistan Cevizi Suyu']
  },
  luteal: {
    id: 'luteal',
    title: 'Sonbahar: Luteal Faz',
    subtitle: 'İç Gözlem, Yavaşlama ve Kendine Bakım',
    days: '15. - 28. Günler',
    colorHex: '#8B5CF6',
    accentColor: 'indigo',
    bgGradient: 'from-indigo-500/10 to-indigo-500/5 dark:from-indigo-950/20 dark:to-transparent',
    summary: 'Yumurtlamadan regl başlangıcına kadar geçen, döngünün en uzun (ortalama 14 gün) evresidir. Bu fazın ilk yarısında progesteron hormonu tırmanarak sakinlik verirken, ikinci yarısında (PMS dönemi) progesteron ve östrojenin ani düşüşüyle ödem, tatlı krizleri, yorgunluk ve duygusal hassasiyet baş gösterir.',
    hormones: 'Progesteron lider hormondur. Son günlerde her iki hormonun da (Östrojen ve Progesteron) çökmesiyle PMS semptomları başlar.',
    nutrition: {
      toEat: [
        {
          name: 'Kompleks (Yavaş Salınımlı) Karbonhidratlar',
          benefit: 'Kan şekerini dengede tutarak ani tatlı krizlerini ve sinirlilik halini engeller.',
          icon: '🍠',
          reasons: 'Tatlı patates, bal kabağı, fırınlanmış kök sebzeler, karabuğday, esmer pirinç ve yulaf ezmesi. Beyindeki serotonin (mutluluk hormonu) seviyesini progesteron düşüşünde dengelese dahi kan şekerini zıplatmaz.'
        },
        {
          name: 'Yoğun Magnezyum & B6 Vitamini',
          benefit: 'Regl öncesi krampları baştan engeller ve uykusuzluğu dindirir.',
          icon: '🍌',
          reasons: 'Muz, çiğ badem, ceviz, kaju, fıstık ezmesi ve bitter çikolata. B6 Vitamini ve Magnezyum kombinasyonunun premenstrüel gerginliği %40 oranında azalttığı klinik çalışmalarla sabitlenmiştir.'
        },
        {
          name: 'Doğal Kalsiyum Kaynakları',
          benefit: 'Sıvı tutulumunu (ödemi) azaltır, baş ağrısı ve aşerme sıklığını hafifletir.',
          icon: '🥛',
          reasons: 'Susam (tahin), süzme yoğurt, kefir, dereotu, koyu yapraklılar ve badem sütü. Kalsiyum, luteal fazda değişen kalsiyum-magnezyum dengesini korur.'
        },
        {
          name: 'Hafif Atık Toparlayıcı Bitki Çayları',
          benefit: 'Progesteron çekilmesinin sebep olduğu ödemi ve şişkinliği söker.',
          icon: '🍵',
          reasons: 'Karahindiba (dandelion) çayı, melisa çayı, nane çayı ve maydanozlu limonlu sular. Sindirim sistemini rahatlatır ve vücuttaki fazla tuzu atar.'
        }
      ],
      toAvoid: [
        {
          name: 'Basit Rafine Şekerler & Paketli Tatlılar',
          warning: 'Kan şekerinde yıkıma, daha fazla tatlı aşermesine ve duygusal çöküntülere yol açar.',
          alternative: 'Bir kaşık tahi-pekmez karışımı, fıstık ezmeli hurma veya muz üzerine kakao.',
          icon: '🧁',
          reasons: 'Şekerli paket gıdalar vücutta ani insülin tepkimeleri yaratır. Hücrelerde enerji kıtlığı tetiklendiği için 1 saat sonra daha yoğun açlık, baş ağrısı, sinirlilik ve şişkinlikle uyanırsınız.'
        },
        {
          name: 'Şarküteri Ürünleri & Ağır Tuzlu Mezeler',
          warning: 'Vücudun su tutma eğilimi zirvedeyken şişlik ağrılarını ve meme hassasiyetini katlar.',
          alternative: 'Baharatlı taze lor peyniri, ev yapımı guacamole sos.',
          icon: '🥓',
          reasons: 'Pastırma, salam, hazır dondurulmuş pizzalar ve aşırı tuzlu sodyum kaynakları böbreklerin su atmasını durdurur. Bu da adet öncesi feci baş ağrılarına ve bacaklarda ağırlığa dönüşür.'
        },
        {
          name: 'Aşırı Gaz Yapıcı Çiğ Gıdalar',
          warning: 'Progesteron etkisiyle yavaşlayan sindirim yolunda şiddetli gaz ve şişkinlik sancısı yapar.',
          alternative: 'Haşlanmış, buğulanmış veya fırınlanmış sıcak sebze yemekleri tercih etmek.',
          icon: '🥬',
          reasons: 'Progesteron hormonu düz kasları gevşetir; bu da bağırsak hareketlerinizi yavaşlatır. Çok miktarda çiğ brokoli, çiğ lahana veya gaz yapıcı baklagil tüketimi bağırsak gaz sancılarını adet sancısıyla birleştirir.'
        }
      ],
      recipes: [
        {
          name: 'Tatlı Krizlerini Dindiren Fıstık Ezmeli Muz Tabağı',
          type: 'Kahvaltı',
          ingredients: [
            'Yarım su bardağı yulaf ezmesi (sıcak suyla demlenmiş)',
            'Yarım dilimlenmiş muz',
            '1 yemek kaşığı katkısız şekersiz fıstık / badem ezmesi',
            '1 tatlı kaşığı tarçın (kan şekerini sabitleyici)',
            '1 tatlı kaşığı chia veya susam'
          ],
          steps: [
            'Yulafı sıcak suyla 5 dakika kasede demlendirin ve yumuşatın.',
            'Üzerine tarçın döküp karıştırın.',
            'Dilimlenmiş muzu yerleştirin, fıstık ezmesini gezdirin ve üzerine susam/chia dökerek servis edin.'
          ],
          icon: '🍌'
        },
        {
          name: 'Fırında Fesleğenli Baharatlı Bal Kabağı & Tavuk',
          type: 'Ana Yemek (Öğle / Akşam)',
          ingredients: [
            '2 dilim bal kabağı (veya tatlı patates, küp küp doğranmış)',
            '150 gr tavuk göğsü veya hindi eti Küp doğranmış',
            '1 avuç bebek kabak dilimi',
            'Sosu için: 1 tatlı kaşığı zeytinyağı, kuru fesleğen, karabiber, kekik, eser miktarda tuz',
            'Yanına: Süzme yoğurtlu taze dereotu'
          ],
          steps: [
            'Küp bal kabaklarını ve tavukları geniş bir kasede zeytinyağı ve bol fesleğen-karabiberle harmanlayın.',
            'Yağlı kağıt serili tepsiye yayıp 200 derece fırında 25-30 dakika fırınlayın.',
            'Bal kabağının lif ve kompleks karb tatlığı sayesinde tatlı aşermeleriniz buhar olurken, kaslarınız beslenecektir.'
          ],
          icon: '🍽️'
        },
        {
          name: 'Ödem Söktürücü Karahindiba & Melisa Çayı',
          type: 'Ara Öğün veya Bitki Çayı',
          ingredients: [
            '1 tatlı kaşığı kuru karahindiba yaprağı',
            '1 çay kaşığı melisa yaprağı (sakinleştirici)',
            '2 su bardağı içme suyu',
            '1 ince dilim limon'
          ],
          steps: [
            'Suyu kaynatın ve ocaktan alın.',
            'İçine karahindiba ve melisa yapraklarını atarak kapağı kapalı şekilde 7-8 dakika demlendirin.',
            'Limondan taze bir dilim sıkarak, akşamüstü sükuneti için yavaşça yudumlayın.'
          ],
          icon: '🍵'
        }
      ]
    },
    exercise: {
      toDo: [
        {
          name: 'Hafif ve Orta Tempoda Pilates',
          duration: '30 - 40 Dakika',
          intensity: 'Orta',
          benefit: 'Derin gövde kaslarını kuvvetlendirirken PMS eklem ağrılarını hafifletir.',
          instructions: [
            'Direnç bantları ve hafif top eşliğinde kontrollü mat pilatesi seçin.',
            'Eğilmeli ve rotasyonel esnemelerle sırt bölgesini gevşetin.',
            'Egzersiz sırasında nefesinizi asla tutmayın.'
          ],
          icon: '🤸'
        },
        {
          name: 'Kortizol Düşürücü Hatha veya Vinyasa Yoga',
          duration: '20 - 30 Dakika',
          intensity: 'Düşük',
          benefit: 'Progesteron düşüşünün tetiklediği stres ve anksiyete hormonlarını (kortizol) nötralize eder.',
          instructions: [
            'Duruşlar arasında yavaşça ve akıcı geçişler yapın.',
            'Sakinleştirici nefes tekniklerini (Kutu Nefesi: 4 sn al, 4 sn tut, 4 sn ver, 4 sn bekle) uygulayın.',
            'Zihni dinlendirici meditasyon duruşlarıyla bitirin.'
          ],
          icon: '🧘'
        },
        {
          name: 'Orta Tempo Yüzme veya Yürüyüş',
          duration: '30Dakika',
          intensity: 'Düşük',
          benefit: 'Eklemlere yük bindirmeden tüm vücut kaslarında hafif lenfatik drenaj (ödem atma) sağlar.',
          instructions: [
            'Yavaş tempo serbest stil veya sırtüstü yüzmeyi deneyin.',
            'Açık havada doğa yürüyüşüyle oksijen oranınızı çoğaltın.'
          ],
          icon: '🏊'
        }
      ],
      toAvoid: [
        {
          name: 'Tüketici Ağır HIIT Kardiyoları',
          warning: 'Vücudun adaptasyon kapasitesi sınırda olduğundan aşırı yüksek kortizol salgılanmasına ve kas kaybına yol açar.',
          reasons: 'Adet öncesi dönemde (PMS) vücut stres tepkimesi göstermeye meyillidir. Zorlayıcı antrenmanlar kortizolü tırmandırır, uykusuzluğu tetikler ve ödem birikimini artırarak PMS semptomlarını feci şekilde azdırır.',
          safeAlternative: 'Hafif tempolu koşu-yürüyüş kombinasyonları veya orta hızda pilates seansları.',
          icon: '🏋️'
        },
        {
          name: 'Kişisel Kuvvet Sınırlarını Zorlamak (Maksimum Ağırlık)',
          warning: 'Progesteron düşüşü kas reflekslerini yavaşlattığından ağırlık altında sakatlanma riskini zirveye çıkarır.',
          reasons: 'Ağır squat, bench vb. hareketlerde koordinatif olarak refleksleriniz zayıflamıştır. Güç seviyenizin biyolojik olarak %15-20 azaldığı bu dönemde PR denemek tehlikelidir.',
          safeAlternative: 'Normal kaldırdığınız ağırlıkların %60-70\'ini kullanarak yüksek tekrarlı form antrenmanı yapmak.',
          icon: '🛑'
        }
      ]
    },
    shoppingList: ['Tatlı Patates', 'Bal Kabağı', 'Muz', 'Fıstık Ezmesi', 'Çiğ Badem', 'Yulaf', 'Lor Peyniri', 'Dereotu', 'Karahindiba Çayı', 'Melisa Çayı']
  }
};

export const SYMPTOMS_RELIEF_DATA: SymptomRelief[] = [
  {
    id: 'cramps',
    name: 'Karın Krampları & Sancı',
    icon: '🤸',
    explanation: 'Regl döneminde salgılanan prostaglandin hormonu rahmin kasılmasına ve ağrı hissetmenize sebep olur. Kan akışını yumuşatıp kasları gevşetmek gerekir.',
    exerciseRelief: {
      name: 'Yin Yoga / Çocuk Duruşu',
      description: 'Kalçaları topuklara yaslayıp öne uzanarak pelvik tabandaki ve beldeki kasılmaları açıp kan akışını rahatlatır.',
      icon: '🧘'
    },
    nutritionRelief: {
      name: 'Zencefil ve Bitter Çikolata',
      description: 'Zencefil doğal bir anti-enflamatuar olarak prostaglandinleri baskılarken, bitter çikolatadaki magnezyum düz kasları gevşetir.',
      icon: '🍫'
    }
  },
  {
    id: 'fatigue',
    name: 'Aşırı Yorgunluk & Halsizlik',
    icon: '😴',
    explanation: 'Düşük östrojen ve demir seviyeleri dokulara giden oksijen miktarını azaltarak kronik bir esneme ve kolunu dahi kaldıramama haline yol açar.',
    exerciseRelief: {
      name: 'Oksijen Odaklı Hafif Yürüyüş',
      description: 'Açık havada tempolu olmayan 20 dakikalık bir yürüyüş akciğerleri doldurarak vücutta enerjiyi sirküle eder.',
      icon: '🚶'
    },
    nutritionRelief: {
      name: 'Limonlu Yeşil Mercimek / Kırmızı Et',
      description: 'Demir depolarınızı C vitamini asitliği ile birleştirerek kırmızı kan hücrelerinin oksijen taşıma kapasitesini hızla destekler.',
      icon: '🥩'
    }
  },
  {
    id: 'bloating',
    name: 'Şişkinlik & Ödem Birikimi',
    icon: '🎈',
    explanation: 'Luteal fazda değişen progesteron dalgalanmaları veya aşırı tuz tüketimi vücudun hücreler arasında su hapsetmesine (ödem) yol açar.',
    exerciseRelief: {
      name: 'Yerçekimsiz Hafif Yüzme veya Bisiklet',
      description: 'Eklemlere darbe baskısı bindirmeden kanı kalbe pompalayarak lenfatik drenajı (ödem sökümünü) tetikler.',
      icon: '🏊'
    },
    nutritionRelief: {
      name: 'Karahindiba Çayı & Salatalık Suyu',
      description: 'Karahindiba, böbrekleri uyararak sodyumun idrarla atılmasını artırır; salatalık ise potasyum desteğiyle ödemi söker.',
      icon: '🥒'
    }
  },
  {
    id: 'acne',
    name: 'Hormonal Akne & Sivilcelenme',
    icon: '😶',
    explanation: 'Adet öncesinde düşen östrojenle birlikte testosteronun görece baskınlaşması, cilt gözeneklerindeki sebum (yağ) üretimini patlatır.',
    exerciseRelief: {
      name: 'Hafif Terleten Seanslar & Hemen Duş',
      description: 'Terleme yoluyla cilt gözeneklerini havalandırın, ancak tıkalı gözenekleri önlemek için egzersiz bitiminde hemen yüzünüzü yıkayın.',
      icon: '🤸'
    },
    nutritionRelief: {
      name: 'Cruciferous Sebzeler & Kabak Çekirdeği sülfüri',
      description: 'Brokoli karaciğerdeki hormon filtrasyonuna yardım ederken kabak çekirdeğindeki çinko cilt yenilenmesini destekleyerek sebumu kurutur.',
      icon: '🥦'
    }
  },
  {
    id: 'anxiety',
    name: 'Premenstrüel Gerginlik & Anksiyete',
    icon: '😰',
    explanation: 'Luteal fazdaki progesteron çekilmesi, beyindeki GABA sakinlik reseptörlerini hassaslaştırarak anksiyete ve duygu dalgalanmalarını tetikler.',
    exerciseRelief: {
      name: 'Derin Diyafram Nefesi & Meditasyon',
      description: 'Vagus sinirini aktive eden uzun soluklu nefesler, sempatik (savaş-kaç) refleksini dondurarak nabzı sakinleştirir.',
      icon: '🧘'
    },
    nutritionRelief: {
      name: 'Muz, Ceviz & Melisa Çayı',
      description: 'Muz ve cevizdeki B6 Vitamini serotonin üretimini tetikler; melisa çayı ise sinirsel gerginliği elektriksel olarak yatıştırır.',
      icon: '🍵'
    }
  },
  {
    id: 'cravings',
    name: 'Tatlı Krizleri & Aşerme',
    icon: '🍫',
    explanation: 'Adet öncesi dönemde bazal metabolizma hızı hafifçe yükselir (yaklaşık 100-200 kalori fazla yakarız) ve insülin hassasiyeti bozularak beyni tatlı aramaya zorlar.',
    exerciseRelief: {
      name: 'Orta Yoğunluklu Kas Aktivasyonu',
      description: 'Direnç bandı egzersizleri kasların insülin duyarlılığını anında açar ve şeker krizini sona erdirir.',
      icon: '🏋️'
    },
    nutritionRelief: {
      name: 'Tarçınlı Bal Kabağı / Yulaf Lapası',
      description: 'Tarçın kan şekeri dalgalanmalarını kilitler, bal kabağındaki kompleks karb yapısı ise beyni uzun süreli tokluğa ulaştırır.',
      icon: '🍠'
    }
  }
];
