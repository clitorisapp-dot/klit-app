import { ChatRoomDef, Article } from './types';

export const CHAT_ROOMS: ChatRoomDef[] = [
  {
    id: 'pcos',
    name: 'Polikistik Over Sendromu (PKOS)',
    description: 'PKOS (PCOS) ile başa çıkma, insülin direnci yönetimi, beslenme kürleri ve tüylenme/akne dertlerini paylaştığımız oda.',
    icon: '🌸',
    symptomsRelated: ['Akne', 'Şişkinlik', 'Tatlı Krizleri']
  },
  {
    id: 'endo',
    name: 'Endometriyozis & Çikolata Kisti',
    description: 'Kronik pelvik ağrılar, çikolata kisti ameliyat süreçleri, glutensiz beslenme deneyimleri ve ağrı yönetim dayanışması.',
    icon: '🎗️',
    symptomsRelated: ['Karın Krampları & Sancı', 'Aşırı Yorgunluk & Halsizlik']
  },
  {
    id: 'dysmenorrhea',
    name: 'Şiddetli Sancılar & Dismenore',
    description: 'Yataktan çıkamayacak kadar ağrılı regl dönemleri geçirenler, sıcak su torbası müdavimleri ve doğal ağrı kesici çözümler.',
    icon: '🩸',
    symptomsRelated: ['Karın Krampları & Sancı', 'Şişkinlik & Ödem Birikimi']
  },
  {
    id: 'pms',
    name: 'PMS & PMDD Duygu Değişimleri',
    description: 'Adet öncesi öfke, ağlama krizleri, anksiyete, meme hassasiyeti ve uykusuzlukla boğuşanların ortak sığınağı.',
    icon: '⚡',
    symptomsRelated: ['Premenstrüel Gerginlik & Anksiyete', 'Tatlı Krizleri & Aşerme']
  },
  {
    id: 'irregular',
    name: 'Adet Düzensizliği & Gecikmeler',
    description: 'Hormonal dalgalanmalar nedeniyle adet döngüsü 35 günden uzun süren veya hiç adet olamayanların fikir alışveriş köşesi.',
    icon: '🔄',
    symptomsRelated: ['Aşırı Yorgunluk & Halsizlik', 'Hormonal Akne & Sivilcelenme']
  },
  {
    id: 'pregnancy',
    name: 'Hamilelik Planlaması & Doğurganlık',
    description: 'Ovülasyon takibi yapanlar, LH testi paylaşanlar, folik asit kullananlar ve bebek arayışındaki anne adayları kulübü.',
    icon: '👼',
    symptomsRelated: ['Şişkinlik & Ödem Birikimi']
  },
  {
    id: 'thyroid',
    name: 'Hormon Tedavileri & Tiroid',
    description: 'Tiroid (Haşimato, Hipotiroidi), progesteron kremleri, dvitamini ve diğer endokrin destek süreçlerini tartışan oda.',
    icon: '🦋',
    symptomsRelated: ['Aşırı Yorgunluk & Halsizlik', 'Şişkinlik & Ödem Birikimi']
  },
  {
    id: 'nutrition',
    name: 'Döngüsel Mutfak & Egzersiz Yerleri',
    description: 'Hangi fazda ne pişireceğini şaşıranlar, pilates ve hafif kardiyo rutinlerini paylaşan ciclo-syncing takipçileri.',
    icon: '🥑',
    symptomsRelated: ['Tatlı Krizleri & Aşerme', 'Aşırı Yorgunluk & Halsizlik']
  }
];

export const EDUCATIONAL_ARTICLES: Article[] = [
  {
    id: 'art_1',
    title: 'Döngüsel Senkronizasyon (Cycle Syncing) Nedir?',
    summary: 'Hormon dalgalanmalarınıza göre beslenmek ve spor yapmak, enerjinizi 2 katına çıkarırken PMS ağrılarınızı sıfırlayabilir. İşte döngüsel yaşama adım atma rehberi.',
    category: 'Döngü Senkronizasyonu',
    readTime: '4 dk okuma',
    date: '10 Haziran 2026',
    author: {
      name: 'Dr. Bilge Akarsu',
      role: 'Fonksiyonel Tıp & Jinekolog',
      avatar: '👩‍⚕️'
    },
    tags: ['Cycle Syncing', 'Kadın Hormonları', 'Diyet', 'Egzersiz'],
    content: `Döngüsel senkronizasyon (Cycle Syncing), kadın vücudunun 28 günlük yumurtlama ve menstruasyon döngüsü içerisindeki dört farklı hormonsal faza (Regl, Foliküler, Ovülasyon ve Luteal) uygun olarak beslenmesini, egzersiz yapmasını ve yaşam tarzını düzenlemesini öngören bilimsel bir yaklaşımdır.

### Neden Her Gün Aynı Beslenip Aynı Sporu Yapmamalısınız?
Erkeklerin hormonal döngüsü 24 saattir ve her sabah yüksek testosteronla uyanırlar. Kadınlar ise 28 günlük ritmik bir hormonal okyanusta yaşarlar. 
Regl döneminde östrojeniniz taban yapmışken ağır bir CrossFit antrenmanına katılmak vücutta kortizol (stres) patlaması yaratır ve kas dokularını yıkar. Aynı şekilde, yumurtlama fazında yükselen testosteronla birlikte patlayıcı ağırlık antrenmanları yerine sadece meditasyon yapmak, vücudun sunduğu kas geliştirme potansiyelini ıskalamak demektir.

### 4 Fazda Yaşam Özetimiz:
1. **Regl Fazı (Kış):** Besin açısından zengin bitki çayları, çorbalar, demir takviyeleri tüketin. Yavaş esnemeler ve yürüyüşler yapın. Dinlenmeye zaman ayırın.
2. **Foliküler Faz (İlkbahar):** Karaciğerin artan östrojeni işlemesini kolaylaştıracak kükürtlü sebzeler (brokoli, lahana) ve fermente yoğurt tüketin. Ağırlık çalışmalarına başlayın.
3. **Yumurtlama Fazı (Yaz):** Antioksidan mor meyveler ve bol lif tüketin. HIIT antrenmanları ve sosyal grup sporları için en tepe noktadasınız.
4. **Luteal Faz (Sonbahar):** Kan şekerini dengeleyen tarçınlı besinler, kök sebzeler ve magnezyum tüketin. Ağır HIIT sporlarından kaçının, pilatese ve yogaya yönelin.`
  },
  {
    id: 'art_2',
    title: 'Polikistik Over Sendromu (PKOS) ile Doğal Denge',
    summary: 'Üreme çağındaki her 10 kadından birinde görülen PKOS bir kader değil, insülin ve beslenme alışkanlığı yönetimidir. PKOS semptomlarını hafifletmenin 4 yolu.',
    category: 'Kadın Sağlığı',
    readTime: '5 dk okuma',
    date: '08 Haziran 2026',
    author: {
      name: 'Dyt. Selen Aydın',
      role: 'Endokrin Beslenme Uzmanı',
      avatar: '🥑'
    },
    tags: ['PKOS', 'İnsülin Direnci', 'Ketojenik Beslenme', 'Miyoinositol'],
    content: `Polikistik Over Sendromu (PKOS / PCOS), yumurtalıklarda çok sayıda küçük, iyi huylu kistlerin oluşmasıyla karakterize, adet düzensizliği, sivilcelenme, tüylenme ve kilo vermede zorluk gibi semptomlara yol açan hormonal bir dengesizliktir.

### PKOS'un Temel Tetikleyicisi: İnsülin Direnci
Geleneksel inanışın aksine, PKOS sadece yumurtalık problemi değildir. Kadınların %70'inde ana tetikleyici insülin direncidir. Yüksek insülin seviyeleri, yumurtalıkları uyararak erkeklik hormonu olan androjenlerin aşırı salgılanmasına yol açar. Bu durum yumurtanın salınımını bloke eder, foliküller kiste dönüşür ve adet gecikmeleri başlar.

### Doğal Çözüm Önerileri:
* **Kan Şekerini Kilitleyin:** Sabahları tatlı puf veya simit yerine yumurtalı, avokadolu, lif oranı zengin tuzlu kahvaltılar yapın. Şeker patlamalarını engelleyin.
* **Miyoinositol Takviyesi:** Klinik çalışmalar, miyoinositol adlı vitamin benzeri bileşiğin hücre içi insülin duyarlaştırıcı olarak metformin kadar etkili olduğunu ve yumurtlama kalitesini geri kazandırdığını göstermektedir.
* **Çinko Deposu:** Kabak çekirdeği ve kaju gibi çinko kaynakları androjenlerin (erkeklik hormonu) ciltteki sivilce ve tüy dökücü etkilerini dindirir.
* **Karaciğer Temizliği:** Brokoli, deve dikeni ve enginar tüketimi fazla hormonların vücuttan süzülerek kist oluşumunun durdurulmasını destekler.`
  },
  {
    id: 'art_3',
    title: 'Adet Kramplarını Evde Dindirmenin 6 Bilimsel Yolu',
    summary: 'Ağrı kesici haplara bağımlı kalmadan ilaçsız adet sancısı geçirmek mümkün. Bilim dünyasınca onaylanan doğal dismenore çözümleri.',
    category: 'Beslenme & Egzersiz',
    readTime: '3 dk okuma',
    date: '05 Haziran 2026',
    author: {
      name: 'Dr. Bilge Akarsu',
      role: 'Fonksiyonel Tıp & Jinekolog',
      avatar: '👩‍⚕️'
    },
    tags: ['Adet Sancısı', 'Ağrı Yönetimi', 'Magnezyum', 'Doğal Tedavi'],
    content: `Tıpta 'Dismenore' olarak adlandırılan adet krampları, dökülmeye hazırlanan rahim dokusu tarafından salgılanan 'prostaglandin' kimyasallarının uterus kaslarını sıkıştırmasıyla ortaya çıkar. Prostaglandin ne kadar yüksekse, rahim o kadar oksijensiz kalır ve sancılar o kadar katlanır.

### İlaçsız ve Hızlı Krampsavar Taktikleri:
1. **Transkutanöz Magnezyum Uygulaması:** Ağrılı bölgeye (alt karın ve bele) magnezyum yağı veya jeli sürerek masaj yapın. Deriden emilen magnezyum lokal kasları saniyeler içinde yumuşatır.
2. **Klinik Dozda Zencefil:** Yapılan meta-analizler, adetin ilk 3 günü günde 1000 mg taze zencefil tüketmenin ağrıyı hafifletmede NSAID (ibuprofen, apranax) türevi ilaçlarla başa baş performans sergilediğini ortaya koymuştur.
3. **Sıcak Isı Terapisi (40°C):** Alt karın bölgesine yerleştirilen ısıl bantlar veya sıcak su torbası, rahim damarlarındaki kan dolaşımını açarak dokusal oksijenlenme sağlar.
4. **Çocuk Duruşu (Yoga):** Yoga matına diz çöküp, kalçayı topuklara vererek alnı yere koyup derin diyafram nefesi almak pelvik taban sinirlerini bloke eder.
5. **Omega-3 Yüklemesi:** Keten tohumu ve balık yağları kötü inflamatuar prostaglandinlerin üretim yolunu baştan kapatır.
6. **Kafeini ve Şekeri Sıfırlayın:** Adet döneminde içilen Türk kahveleri ve asitli içecekler rahim kaslarını daha da daraltır. Birkaç gün kafeine ara vermek krampları %50 azaltacaktır.`
  },
  {
    id: 'art_4',
    title: 'Duygusal Med-Cezirler: Regl Öncesi Gerginlik (PMS)',
    summary: 'Adet öncesi neden canavar gibi öfkeli hissedip hemen ardından ağlama krizine giriyoruz? PMS ve PMDD arkasındaki nörokimyasal sırlar.',
    category: 'Zihinsel İyi Oluş',
    readTime: '4 dk okuma',
    date: '01 Haziran 2026',
    author: {
      name: 'Uzm. Psk. Derin Yılmaz',
      role: 'Hormonal Psikoloji Danışmanı',
      avatar: '🧠'
    },
    tags: ['PMS', 'PMDD', 'Duygudurum', 'Ruh Sağlığı', 'Serotonin'],
    content: `Premenstrüal Sendrom (PMS) ve bunun çok daha ağır ve psikiyatrik versiyonu olan Premenstrüal Disforik Bozukluk (PMDD), adet öncesindeki 7-10 günlük süreçte kadınları esir alan depresiflik, öfke, aşırı endişe ve özgüven çöküşüdür.

### Suçlu Siz Değilsiniz, Hassaslaşan Receptörleriniz!
Luteal fazda yumurtlama gerçekleştikten sonra vücut yoğun şekilde 'progesteron' salgılar. Progesteron normalde sinirleri yatıştıran, uyku veren bir hormondur çünkü beyindeki GABA (sakinlik) reseptörlerine tutunur.
Ancak adete 5-6 gün kala progesteron hormonu aniden sıfırlanır. Beyniniz bu ani çekilmeye adapte olamaz ve serotonin (mutluluk salgısı) üretimi dibi boylar. İşte o saniyede en ufak bir söze aşırı öfkelenmek, kendinizi değersiz ve yapayalnız hissetmek tamamen bu nörokimyasal çekilmenin ürünüdür.

### Ruhsal Dengemizi Nasıl Koruruz?
* **B6 Vitamini Desteği:** Muz, nohut ve dondurulmuş muz-avokado karışımları B6 doludur. B6, beyinde serotonin sentezini uyararak adet öncesi ağlama nöbetlerini önler.
* **Melisa ve Papatya Çayı Demleyin:** Akşamları kafein yerine içilen melisa çayı, GABA reseptörlerini uyararak yatıştırıcı etkisi gösterir.
* **Nefes Egzersizi:** Vücut anksiyeteye kapıldığında vagus sinirini uyarmak için 4 saniyede nefes alıp, 7 saniyede tutup, 8 saniyede üfleyerek verme meditasyonunu yapın. Sinirsel gerilim saniyeler içinde dinecektir.`
  },
  {
    id: 'art_5',
    title: 'Adet Döneminde Kilo Alıyor Musunuz? (Ödem ve Tartı Gerçeği)',
    summary: 'Adet döneminde tartıda 2-3 kiloya kadar çıkan artışlar gerçek kilo mu, yoksa geçici ödem mi? Şişkinliği en aza indirmenin formülleri.',
    category: 'Beslenme & Egzersiz',
    readTime: '3 dk okuma',
    date: '10 Haziran 2026',
    author: {
      name: 'Dyt. Selen Aydın',
      role: 'Endokrin Beslenme Uzmanı',
      avatar: '🥑'
    },
    tags: ['Kilo Artışı', 'Ödem Yoğunluğu', 'Progesteron', 'Şişkinlik'],
    content: `Çoğu kadın, adet kanamasından birkaç gün önce tartıldığında moral bozucu bir artışla karşılaşır. Ancak panik yapmayın: Bu geçici bir fizyolojik durumdur ve gerçek yağ birikimi değildir.

### Tartıdaki Artışın Temel Nedenleri:
1. **Yüksek Progesteron ve Ödem:** Luteal fazda yükselen progesteron hormonu, vücut dokularında sıvı birikmesine (su tutulumuna) yol açar. Bu sıvı birikimi meme uçlarında, karın bölgesinde ve bacaklarda yoğunlaşır.
2. **Sindirim Dalgalanmaları:** Adet öncesinde bağırsak hareketleri yavaşlayabilir, bu da gaz ve ciddi şişkinlik hissiyatı yaratır.
3. **Magnezyum Düşüşü & Tatlı Krizleri:** Düşen hormonlarla uyarılması zorlaşan serotonin, karbonhidrat ve tatlı aşermelerini tetikler. Tuzlu ve şekerli gıdalar vücutta sodyumu sabitleyerek bir kat fazla su tutulmasına yol açar.

### Kilo Artışıyla Başa Çıkmanın Yolları:
* **Tuz Tüketimini Sınırlandırın:** Hazır ve konserve paket gıdalardan uzak durarak sodyumun hücrelerde su tutmasını engelleyin.
* **Doğal İdrar Söktürücüler:** Maydanoz suyu, taze salatalık ve karahindiba çayı vücuttaki fazla sıvının böbreklerden hızlıca süzülmesine yardım eder.
* **Magnezyum & Kalay Desteği:** Magnezyum takviyeleri hem spazmları hafifletir hem de hücre emilimini dengeleyerek ödemi minimumda tutar. Tartılmak yerine birkaç gün kendinize bol kıyafetler seçin ve kanamanın 3. gününde tartının eski haline geldiğini izleyin.`
  },
  {
    id: 'art_6',
    title: 'Göğüs Ağrısı ve Adet Döngüsü: Sore Boobs Club',
    summary: 'Adet döneminiz yaklaşırken neden göğüsleriniz sızlıyor, ağırlaşıyor ve şişiyor? Hormonal döngüsel mastalji ve çözümleri.',
    category: 'Kadın Sağlığı',
    readTime: '4 dk okuma',
    date: '09 Haziran 2026',
    author: {
      name: 'Dr. Bilge Akarsu',
      role: 'Fonksiyonel Tıp & Jinekolog',
      avatar: '👩‍⚕️'
    },
    tags: ['Göğüs Ağrısı', 'Hassasiyet', 'Östrojen Baskınlığı', 'Prolaktin'],
    content: `Kadınların neredeyse %70'inden fazlası, her ay adetten 1-2 hafta önce başlayan ve 'döngüsel mastalji' adı verilen acı veren bir göğüs ağrısı tecrübe eder. Bu durum memelerin dolgunlaşması, sızlaması ve en ufak dokunuşta sancı yapması ile karakterizedir.

### Meme Hassasiyetinin Hormonal Anatomisi:
Adet döngünüzün ikinci yarısında (luteal fazda), östrojen lobülleri uyarırken, progesteron süt bezlerinin büyümesini sağlar. Eğer östrojen seviyeniz progesterona kıyasla çok yüksekse (Östrojen Baskınlığı), göğüs dokularınızda kılcal ödem birikimi kaçınılmaz hale gelir. Ayrıca stres altındaki kadınlarda yükselen prolaktin hormonu da göğüs sızıntılarını ve ağrılarını katlar.

### Ağrıyı Hafifletmek İçin Doğal Tedaviler:
* **E Vitamini ve Primrose (Çuha Çiçeği) Yağı:** Yapılan çalışmalar, Evening Primrose Yağının içerdiği gama-linolenik asidin meme dokusunun hormonal dalgalanmalara karşı duyarlılığını azalttığını gösterir.
* **Destekleyici Sütyen Tercihi:** Bu hassas günlerde balenli, çok sıkı ve telli sütyenler yerine yumuşak dokulu sporcu sütyenlerini tercih ederek lenfatik akışı destekleyin.
* **Kafein ve Kolayı Azaltın:** Kafein, teobromin ve metilksantin bileşikleri göğüsteki kılcal damarları genişleterek ağrıyı azdırır. Bitki çaylarına yönelin.`
  },
  {
    id: 'art_7',
    title: 'Clue İle Duygularınızı Nasıl Takip Edebilirsiniz?',
    summary: 'Ruh halinizdeki dalgalanmaları ve hislerinizi takip ederek döngünüzle barışın. Doğru duygu günlüğü tutmanın püf noktaları.',
    category: 'Zihinsel İyi Oluş',
    readTime: '3 dk okuma',
    date: '08 Haziran 2026',
    author: {
      name: 'Uzm. Psk. Derin Yılmaz',
      role: 'Hormonal Psikoloji Danışmanı',
      avatar: '🧠'
    },
    tags: ['Duygu Takibi', 'Ruh Sağlığı', 'Farkındalık', 'Clue Günlükleri'],
    content: `Duygularınızın rastgele değiştiğini ve aniden delirdiğinizi mi düşünüyorsunuz? Hayır. Hormonal haritanız duygu durumunuzu şekillendiriyor. Onları takip etmek, kendinizi yargılamaktan kurtulup kendinize şefkat göstermenin ilk adımıdır.

### Duygusal Haritayı Çıkarma Kılavuzu:
* **Hormonal Seyir Defteri Yazın:** Günlük logerımızda her gün hislerinizi (kaygılı, mutlu, sakin, kırılgan vb.) bir kenara not edin.
* **Tetikleyicileri Fark Edin:** Ay sonunda tuttuğunuz kayıtları inceleyin. "Neden her ayın 24. günü ilişkimi sorguluyorum?" sorusunun yanıtının aslında luteal fazın ilk günündeki ani hormon düşüşü olduğunu fark edeceksiniz.
* **Kararları Fazlara Göre Alın:** Önemli sunumları ve kararları östrojen ve testosteronun tavan yaptığı ovülasyon fazına getirin. Yalnız kalma, dinlenme ve bütçe analizlerini ise içe döndüğünüz regl fazında planlayın. Vücudunuzun ritmine saygı gösterin.`
  },
  {
    id: 'art_8',
    title: 'Gebelikte İlk Belirtiler: Ne Zaman Test Yapmalısınız?',
    summary: 'Korunmasız cinsel ilişkiden veya ovülasyondan ne kadar sonra hamilelik belirtileri başlar? En erken hamilelik emareleri ve test zamanlaması.',
    category: 'Kadın Sağlığı',
    readTime: '4 dk okuma',
    date: '07 Haziran 2026',
    author: {
      name: 'Dr. Bilge Akarsu',
      role: 'Fonksiyonel Tıp & Jinekolog',
      avatar: '👩‍⚕️'
    },
    tags: ['Hamilelik', 'Gebelik Belirtileri', 'Yumurtlama', 'HCG Testi'],
    content: `Bebek sahibi olmayı planlayan veya sürpriz bir durumla karşılaşan kadınların en çok dert ettiği konu gebeliğin erken teşhisidir. Peki vücudunuz size ne zaman sinyal göndermeye başlar?

### En Erken Fizyolojik Belirtiler:
1. **Yerleşme (İmplantasyon) Kanaması:** Yumurtlamanın üzerinden 6-12 gün geçtikten sonra, embriyonun rahme tutunmasıyla lekelenme şeklinde açık pembe veya kahverengi çok hafif bir kanama yaşanabilir. Adet kanaması gibi yoğun değildir ve kramp yapmaz.
2. **Meme Sızlaması ve Koyulaşma:** Meme uçlarındaki areola bölgesi progesteron patlamasıyla koyulaşabilir ve hassaslaşabilir.
3. **Sık İdrara Çıkma & Hafif Bulantı:** Rahimdeki büyüme baskısı henüz az olsa da yükselen hCG hormonu böbreklerin kan süzme hızını artırarak tuvalet ziyaretlerini sıklaştırır.

### Hamilelik Testi İçin En Doğru Zaman:
Birçok kadın ilişkiden hemen ertesi gün test yapar. Ancak döllenmiş yumurta rahme yerleşmeden vücutta Beta-hCG hormonu salgılanmaz. Yerleşme ise en erken 1 hafta sürer. 
* **İdrar Testi (Evde):** En doğru sonuç için adet gecikmenizin yaşandığı ilk günü bekleyin. Erken testler bazen hayal kırıklığı yaşatabilir (yalancı negatif).
* **Kan Testi (Klinik):** İlişkiden 9-11 gün sonra kanda Beta-hCG düzeyi ölçülerek kesin sonuç saptanabilir.`
  },
  {
    id: 'art_9',
    title: 'Neden Vajinismus Cinsel İlişkiyi Ağrılı Hale Getirir?',
    summary: 'Vajinismus nedir ve neden fiziksel değil, tamamen istemsiz bir pelvis refleksidir? Bilimsel terapi basamakları ve kurtulma yolları.',
    category: 'Kadın Sağlığı',
    readTime: '5 dk okuma',
    date: '06 Haziran 2026',
    author: {
      name: 'Dr. Bilge Akarsu',
      role: 'Fonksiyonel Tıp & Jinekolog',
      avatar: '👩‍⚕️'
    },
    tags: ['Vajinismus', 'Pelvik Taban', 'Pelvis Sağlığı', 'Terapi'],
    content: `Vajinismus, cinsel birleşme, jinekolojik muayene veya tampon yerleşimi esnasında vajinayı çevreleyen pelvik taban kaslarının (özellikle pubokoksigeus kas grubunun) istemsiz, refleksif bir şekilde kasılarak girişe izin vermemesi veya aşırı ağrılı hale getirmesidir.

### Fiziksel Engel Değil, Savunma Refleksidir!
Birçok kadın vajinasında yapısal bir darlık veya anomali olduğunu düşünür. Ancak vajina esnek ve doğum yapabilecek çapta bir kastır. Vajinismus aslında gözünüze toz kaçacakken göz kapaklarınızın istemsizce kapanması gibi beynin geliştirdiği fizyolojik bir zırh ve savunma mekanizmasıdır. Geçmiş travmalar, ağrı korkusu veya yanlış cinsel mitler pelvik kasların donup kalmasına yol açar.

### Tedavisi Mümkün Mü? Bilimsel Yol Haritası:
* **Pelvik Taban Fizyoterapisi:** Pelvik taban kaslarının gevşemesini öğreten egzersizler (Ters-Kegel) kas hafızasını yeniden eğitir.
* **Bilişsel Davranışçı Terapi (BDT):** Kastaki "zarar göreceğim" inancını ve zihinsel korku kodlarını ortadan kaldıran telkinler.
* **Dilatör Egzersizleri:** Vajina kaslarının kontrollü, aşamalı ve yavaş girişlere alışmasını sağlayan güvenli klinik aparat çalışmaları. Vajinismus bir hastalık değil, aşılması tamamen mümkün olan kas-zihin uyumsuzluğudur; profesyonel yardım almaktan çekinmeyin.`
  },
  {
    id: 'art_10',
    title: 'Doğru Vulva Temizliği ve Vajinal Hijyen Rehberi',
    summary: 'Yanlış duş jelleri, parfümlü ürünler vajina florasını tahrip ederek tekrarlayan enfeksiyonlara davetiye çıkarıyor. Sağlıklı temizlik rehberi.',
    category: 'Kadın Sağlığı',
    readTime: '3 dk okuma',
    date: '05 Haziran 2026',
    author: {
      name: 'Dr. Bilge Akarsu',
      role: 'Fonksiyonel Tıp & Jinekolog',
      avatar: '👩‍⚕️'
    },
    tags: ['Vajinal Hijyen', 'Flora Koruma', 'Enfeksiyon', 'Vulva'],
    content: `Alt bölgedeki kaşıntılar, mantar enfeksiyonları ve rahatsız edici akıntıların büyük bir bölümü hijyensizlikten değil, tam aksine aşırı ve yanlış temizlik alışkanlıklarından kaynaklanır.

### En Önemli Altın Kural: Vajina Kendini Temizler!
Vajina (iç kısım) ile vulva (dış kısım) arasındaki ayrımı bilmek hayati önemdedir. Vajina, içerisindeki yararlı laktobasil adı verilen bakteriler sayesinde asidik bir pH (3.8-4.5) dengesini kendisi korur ve salgılarıyla kendi kendini temizler. İçeri sabun, duş jeli veya vajinal duş uygulamak asitliği çökerterek kötü huylu bakterilerin yerleşmesine ve kronik kokulu akıntılara yol açar.

### Doğru Adımlarla Vulva Temizliği:
1. **Sadece Sade Ilık Su:** Vulvayı (dış dudaklar) temizlemek için sadece ılık su kullanmak yeterlidir. Asla alkollü parfümlü ıslak mendiller sürmeyin.
2. **Önden Arkaya Temizlik:** Tuvalet sonrasında tahareti mutlaka önden arkaya doğru yapın; aksi halde dışkı bakterileri vajinal kanala taşınır.
3. **Pamuklu İç Çamaşırı:** Sentetik çamaşırlar bölgeyi havasız bırakarak nem ve mantar ortamı üretir. Sadece pamuklu çamaşırları seçin ve günlük ped kullanımını sınırlandırın. Bölgenin kuru kalması en iyi korumadır.`
  }
];
