import { useState, useRef, useEffect } from 'react';
import { Search, BookOpen, Clock, Tag, ArrowLeft, Heart, ChevronLeft, ChevronRight, User } from 'lucide-react';
import { CUSTOM_ARTICLES_EN } from './ArticlesList_en';

// Custom articles matching the video screenshots exactly
interface MappedArticle {
  id: string;
  title: string;
  summary: string;
  content: string;
  category: string;
  readTime: string;
  date: string;
  author: {
    name: string;
    role: string;
    avatar: string;
  };
  tags: string[];
}

const CUSTOM_ARTICLES: MappedArticle[] = [
  {
    id: 'art_10',
    title: 'Cildine Daha İyi Bakmakta Döngün Sana Yardımcı Olabilir',
    summary: 'Cildimiz aylık hormonal okyanusumuza göre yön bulur. Regl, foliküler ve luteal fazlarda cilt değişimlerini anlayarak sivilce ve kurulukla mücadele edin.',
    category: 'Yaşam',
    readTime: '2 DK',
    date: '2 Haziran 2026',
    author: {
      name: 'Dr. Bilge Akarsu',
      role: 'Fonksiyonel Tıp & Jinekolog',
      avatar: '👩‍⚕️'
    },
    tags: ['Cilt Bakımı', 'Hormonlar', 'Sivilce & Akne', 'Döngüsel Yaşam'],
    content: `Cilt sorunları, regl olan birçok kişi için döngünün büyük bir parçası.
Ağrılı, kızarık sivilcelerle uyanmanın keyif kaçırabildiğini biliyoruz, ama özellikle regl öncesi dönemde akne sayısında artışın olması çok "normal" bir durum. Ama nasıl ve neden?

Kısa cevap: Hormonlar! Daha spesifik olarak ise östrojen, progesteron ve testosteron hormonları.

### Regl Dönemi: Hormonlar ve Cilt
Menstrüasyon ile ilgili çalışmalarda, regl döngüsünün başlangıcı, reglin başladığı gün olarak alınır. Bu dönemde vücuttaki östrojen ve progesteron seviyeleri düşmüş haldeyken, genellikle sabit kalan testosteron, diğer hormonlara göre daha yüksek bir seviyede. Bu dönemde cilt kuru, yorgun ve hassas görünebilir.

### Regl Döneminde Cildimize Nasıl Bakalım?
- Cilt tipine uygun, düzenli temizlik yapmak
- Cilt bariyerini desteklemeye yönelik nemlendirici ve serumlar seçmek
- Cildi rahatlatmaya yönelik, yatıştırıcı hafif maskeler uygulamak
- Cildi irite edebilecek çok kuvvetli peeling / asit ürünlerinden uzak durmak

### Foliküler Faz ve Ovülasyon Dönemi: Parlak ve Nemli Cilt
Reglin bitmesine doğru (yaklaşık olarak döngünün 5.-8. günleri arasında) östrojen seviyeleri artmaya başlar. Bu arada reglin bitmesiyle, döngünün folikülleri taze başlamış, cilde parlaklık veren kolajen üretimi desteklenir. Bu fazda cilt genellikle nispeten nemli, parlak ve "iyi" bir durumdadır.

### Foliküler Faz ve Ovülasyon Döneminde Cildimize Nasıl Bakalım?
- AHA (alfa hidroksi asitler) içeren, peeling benzeri arındırıcı ürünler kullanmak
- İçi dolmaya başlayan gözenekleri derinlemesine temizleyecek ürünlere & bakım rutinlerine ağırlık vermek
- Cildi sabah ve akşam temizlemeyi ihmal etmemek ve hafif nem takviyesi yapmak
- Çok yoğun tıkama özelliği olan ürünler yerine hafif yapılı nemlendiriciler tercih etmek

### Lüteal Faz: Akne Artışı ve Sebum Üretimi
Ovülasyon sonrası ve regl öncesi dönemde, yani lüteal fazda, östrojen düşmeye başlarken progesteron salınımı en yüksek seviyelere ulaşır. Artan progesteron salınımı hem "sebum" adı verilen yağ salgısının artışına, hem de cildin şişmesine ve gözeneklerin sıkışmasına sebep olur. Sonucu ise doğru tahmin ettin: Daha çok akne! Dolayısıyla en tipik akne artış dönemi, premenstrüel dönemdir.

### Lüteal Fazda / Arayüz Döneminde Cildimize Nasıl Bakalım?
- Hafif yapılı temizleyicilerle cildi yormadan sık sık temizlemek
- Sebum birikiminin cilt üzerindeki etkisini kontrol altına almak için niacinamide gibi iltihaplanma ve akne oluşumunu önleyen maddeler içeren serumlardan faydalanmak
- Olası pürüzler ve parlamalar için kil gibi arındırıcı ve/veya yatıştırıcı maskelere yönelmek

Reglin başlamasıyla progesteron ve östrojen salınımı düşer. Ve döngü yeniden başlar!

Son olarak, tekrar hatırlatmış olalım: Regl döngüsüne bağlı cilt sorunların tamamen normaldir! Ve en iyi kişisel tedavi tavsiyelerini her zaman uzman bir cilt doktoru verecektir.`
  },
  {
    id: 'art_1',
    title: 'Diyetisyen Kaleminden Her Faza Özel Yemek Tarifleri',
    summary: 'Döngünüzün ritmine ayak uyduran, her fazın gereksinimlerine göre özel hazırlanmış besleyici, lezzetli ve hormon dostu yemek tarifleri.',
    category: 'Beslenme',
    readTime: '2 DK',
    date: '10 Haziran 2026',
    author: {
      name: 'Dyt. Selen Aydın',
      role: 'Endokrin Beslenme Uzmanı',
      avatar: '🥑'
    },
    tags: ['Yemek Tarifleri', 'Beslenme', 'Cycle Food', 'Östrojen Dengesi'],
    content: `Döngüsel senkronizasyonu mutfağa taşımaya ne dersiniz? Kadın vücudu 28 günlük döngüsünde sürekli değişen mikro ve makro besin gruplarına gereksinim duyar.

### Menstruasyon (Regl) Dönemi: Demir ve Sıcaklık
Bu dönemde vücut demir kaybeder ve sıcak tutulmak ister. Çorbalar, kemik suları, koyu yeşil yapraklı sebzeler ve ıspanaklı mercimek yemekleri en yakın dostunuzdur. Zencefilli tarçınlı bitki çayları krampları dindirir.

### Foliküler Dönem: Probiyotikler ve Karaciğer Dostları
Artmaya başlayan östrojeni desteklemek için karaciğeri temizleyen brokoli, karnabahar ve fermente besinler ön planda olmalıdır. Lif oranı zengin salatalar ve hafif zeytinyağlılar hazırlayın.

### Ovülasyon Dönemi: Enerji ve Çiğ Besinler
Metabolizma hızınızın tavan yaptığı bu dönemde taze çiğ sebzeler, bol antioksidanlı meyveler ve hafif proteinli salatalar tüketebilirsiniz. Orman meyveli smoothie kasesi harika bir seçenektir!

### Luteal Dönem: Kompleks Karbonhidratlar ve Magnezyum
Tatlı krizlerini engellemek için fırınlanmış tatlı patates, bal kabağı çorbası ve magnezyum kaynağı olan avokado, kakao çekirdekleri veya bitter çikolata ile sağlıklı tatlılar yapın.`
  },
  {
    id: 'art_5',
    title: 'Yaz Sıcağına İyi Gelen 3 Soğuk Çay Tarifi',
    summary: 'Yumurtlama ve luteal fazlarda yükselen vücut ısınızı dengeleyecek, ödem söktürücü ve serinletici bitkisel koruyucu soğuk çay tarifleri.',
    category: 'Yaşam',
    readTime: '2 DK',
    date: '9 Haziran 2026',
    author: {
      name: 'Dyt. Selen Aydın',
      role: 'Endokrin Beslenme Uzmanı',
      avatar: '🥑'
    },
    tags: ['Soğuk Çay', 'Yaz Tarifleri', 'Bitkisel Çay', 'Ödem Çözümleri'],
    content: `Özellikle yaz aylarında hem ödem birikimini engellemek hem de ferahlamak için şekerli asitli içecekler yerine kendi sağlıklı bitki çayınızı hazırlayabilirsiniz.

### 1. Maydanozlu Salatalıklı Ödem Söktürücü Çay
Maydanoz ve salatalık vücuttaki fazla sodyumu süzerek böbrekleri çalıştırır. Demlenmiş ve soğutulmuş yeşil çaya yarım salatalık dilimleri, birkaç dal maydanoz ve bol buz ekleyerek servis edin.

### 2. Hibiskuslu Böğürtlenli Hormon Dengeli Çay
Antioksidan bombası hibiskus, luteal faz şişkinliklerine ve sivilcelerine mükemmel gelir. Sıcak suda demlediğiniz hibiskusu süzüp soğutun. Taze böğürtlenler ve nane yapraklarıyla karıştırın.

### 3. Melisalı Limonlu Sakinleştirici Akşam Çayı
Özellikle regl öncesi gerginliğe (PMS) iyi gelmesi için akşamları melisa ve papatyayı demleyin, bal ile hafifçe tatlandırıp buzdolabında soğuttuktan sonra taze limon dilimleriyle için.`
  },
  {
    id: 'art_8',
    title: 'İlk Jinekolog Ziyareti Rehberi',
    summary: 'İlk kez jinekolog randevusu alacaklar için korkuları dindirecek, muayene odasında neler yaşanacağını anlatan samimi kontrol kılavuzu.',
    category: 'Sağlık',
    readTime: '2 DK',
    date: '8 Haziran 2026',
    author: {
      name: 'Dr. Bilge Akarsu',
      role: 'Fonksiyonel Tıp & Jinekolog',
      avatar: '👩‍⚕️'
    },
    tags: ['Kontrol', 'Kadın Sağlığı', 'İlk Muayene', 'Tıbbi Bilgiler'],
    content: `Jinekolog ziyareti birçok kadın için endişe verici olabilir. Oysa bu, diş hekimine gitmek kadar normal, rutin bir sağlık kontrolüdür.

### Ne Zaman Gitmelisiniz?
İlk jinekolojik muayenenin 13-15 yaşları arasında veya aktif cinsel hayat başladığında yapılması önerilir. Herhangi bir şikayetiniz olmasa bile yılda bir kez rutin kontrol önemlidir.

### Randevu Öncesi Hazırlık
Adet döneminizin dışında randevu almaya özen gösterin (acil durumlar hariç). Doktorunuz adet döngünüzün ilk gününü, ağrı durumlarınızı soracaktır. Mobil takip uygulamalarınızdan döngü tarihlerinizi kontrol edip not edin.

### Muayene Odasında Neler Olur?
Doktorunuzla konuşarak başlarsınız, mahremiyetiniz ön plandadır. Cinsel aktifliğinize göre jinekolojik ultrason karından veya vajinal yoldan yapılabilir. Unutmayın, doktora sorulan hiçbir soru "saçma" veya "utanç verici" değildir.`
  },
  {
    id: 'art_3',
    title: 'Menstrüel Kramplar için 5 Yoga Pozu',
    summary: 'Uterus kaslarının sancı yaptığı günlerde pelvik tabandaki kan dolaşımını açacak ve bel-sırt ağrılarını hafifletecek 5 hafif yoga pozu.',
    category: 'Sağlık',
    readTime: '1 DK',
    date: '7 Haziran 2026',
    author: {
      name: 'Dr. Bilge Akarsu',
      role: 'Fonksiyonel Tıp & Jinekolog',
      avatar: '👩‍⚕️'
    },
    tags: ['Yoga & Egzersiz', 'Sancı Çözümü', 'Rahatlama', 'Doğal Tedavi'],
    content: `Regl sancısı yaşarken yataktan çıkmak bile çok zor gelebilir. Ancak vücudu pasif olarak esnetmek ve nefes almak sancıları hafifletmede mucizeler yaratabilir.

### Çocuk Duruşu (Child's Pose)
Dizlerinizi iki yana açıp alnınızı yere yaslayın ve derin nefesler alın. Kalça ve bel bölgenizdeki gerilimi serbest bırakır.

### Kedi-İnek Duruşu (Cat-Cow)
Dört ayak üzerinde omurgayı yuvarlayıp esnetmek, uterus çevresinde sıkışan damarları rahatlatarak oksijenlenmeyi artırır.

### Kelebek Pozu (Bound Angle Pose)
Ayak tabanlarınızı birleştirip dizlerinizi yana bırakın. Pelvik bölgeyi tamamen gevşeterek rahim kramplarının şiddetini azaltır.

### Bacaklar Duvarda Pozu (Legs-Up-The-Wall)
Sırtüstü uzanıp bacaklarınızı duvara yaslayın. Kan dolaşımını tersine çevirerek bacak kramplarını ve kasık şişkinliklerini giderir.

### Kobranın Hafif Versiyonu (Sphinx Pose)
Dirsekler üzerinde başı hafifçe yukarı kaldırıp göğsü açmak, alt karın bölgesindeki yoğun basıncı hafifletir.`
  },
  {
    id: 'art_6',
    title: 'Reglimi Neden Takip Etmeliyim?',
    summary: 'Adet takibi sadece bir sonraki regl gününü bilmek değildir. Yumurtlama takibi yapmak hormonal sağlığınızın bir karnesidir.',
    category: 'Yaşam',
    readTime: '2 DK',
    date: '6 Haziran 2026',
    author: {
      name: 'Dr. Bilge Akarsu',
      role: 'Fonksiyonel Tıp & Jinekolog',
      avatar: '👩‍⚕️'
    },
    tags: ['Cycle Syncing', 'Adet Takibi', 'Yumurtlama', 'Hormon Karnesi'],
    content: `Döngü günlerinizi kaydetmek, kendi vücudunuzla iletişim kurmanın en güçlü aracıdır.

### Hormonal Öngörü Sağlar
Ne zaman enerjik hissedeceğinizi, ne zaman cildinizde akne çıkabileceğini veya ne zaman duygusal olarak hassaslaşacağınızı bilmek yaşamınızı planlamanıza yardım eder.

### Doğurganlık ve Yumurtlama Takibi
Bebek sahibi olmak veya tam tersine korunmak istiyorsanız, en bereketli (fertil) günlerinizi bilmek kontrolü elinizde tutmanızı sağlar.

### Erken Tanı ve Teşhis
Düzensizlikleri, gecikmeleri veya adet miktarındaki anomalileri takip etmek; PKOS, tiroid bozuklukları veya miyomlar gibi hastalıkların erken fark edilmesini sağlar.`
  },
  {
    id: 'art_2',
    title: 'Polikistik Over Sendromu Nedir?',
    summary: 'Hormonal dengesizliklerin en sık görülen türü olan PKOS, adet düzensizlikleri ve kist formasyonları ile karakterizedir. Belirtileri ve yönetimi.',
    category: 'Hastalıklar',
    readTime: '3 DK',
    date: '5 Haziran 2026',
    author: {
      name: 'Dr. Bilge Akarsu',
      role: 'Fonksiyonel Tıp & Jinekolog',
      avatar: '👩‍⚕️'
    },
    tags: ['PKOS', 'Hormon Dengeleme', 'Semptom Analizi', 'Yumurtalık'],
    content: `Polikistik Over Sendromu (PKOS / PCOS), üreme çağındaki kadınlarda en sık rastlanan endokrin bozukluktur. Yumurtalıklarda çok sayıda küçük, iyi huylu kistlerin oluşmasıyla karakterize adet düzensizliklerine yol açar.

### PKOS'un Genel Belirtileri:
- Adet döngülerinde düzensizlik, gecikmeler veya adet görememe
- Vücutta androjen hormonu artışına bağlı sivilcelenme, saç dökülmesi ve tüylenme artışı
- İnsülin direncine eğilim ve kilo kontrolünde zorlanma
- Yumurtlama düzensizliğine bağlı bebek planlamasında gecikmeler

### PKOS ile Yaşamak ve İyileşmek:
Geleneksel inanışın aksine, PKOS bir kader değil, beslenme alışkanlığı ve insülin kalitesi yönetimidir. Kan şekerini dengeleyen besinler, düzenli egzersiz, stres azaltımı ve doktor gözetiminde destekleyici takviyelerle PKOS semptomları kontrol altına alınabilir.`
  },
  {
    id: 'art_7',
    title: 'Postpartum (Lohusalık) Depresyonu',
    summary: 'Doğumdan sonra ciddi hormonal geri çekilme dalgasıyla tetiklenen, taze annelerin yalnız hissettiği duygu durumu üzerine bilimsel paylaşım.',
    category: 'Zihinsel Sağlık',
    readTime: '2 DK',
    date: '4 Haziran 2026',
    author: {
      name: 'Uzm. Psk. Derin Yılmaz',
      role: 'Hormonal Psikoloji Uzmanı',
      avatar: '🧠'
    },
    tags: ['Postpartum', 'Lohusalık', 'Yeni Anne', 'Psikolojik Destek'],
    content: `Doğumdan sonraki ilk aylarda kadınların yaklaşık %15'inde görülen postpartum depresyon, sadece geçici bir hüzün değil, yoğun ilgi ve anlayış gerektiren tıbbi bir durumdur.

### Lohusalık Hüznü ile Lohusalık Depresyonu Farkı:
Doğum sonrası ilk 2 hafta annelerin hassas olması "lohusalık hüznü" (baby blues) olarak adlandırılır ve hormonların ani düşüşü yüzünden olağandır. Ancak bu durum 2 haftadan uzun sürer ve taze annenin bebeğe bağlanma zorluğu çekmesine, yoğun suçluluk ve uykusuzluk hislerine sebep oluyorsa bu lohusalık depresyonudur.

### Bu Süreçte Ne Yapılmalı?
- Kendinizi suçlamayı bırakın; bu durum tamamen biyokimyasal değişimlerin tetiklediği bir süreçtir.
- Eşinizden, ailenizden ve yakınlarınızdan bebek bakımı için destek isteyin; dinlenmeye çalışın.
- Hissettiklerinizi içinize atmayın, bir uzmandan psikolojik destek almaktan çekinmeyin.`
  },
  {
    id: 'art_4',
    title: 'PMS ve Regl Ağrıları ile Başa Çıkma',
    summary: 'Adet öncesi gerginlik sendromu olan PMS ve rahim kasılmalarıyla oluşan ağrıların bütünsel yöntemlerle yatıştırılması.',
    category: 'Zihinsel Sağlık',
    readTime: '2 DK',
    date: '3 Haziran 2026',
    author: {
      name: 'Uzm. Psk. Derin Yılmaz',
      role: 'Hormonal Psikoloji Uzmanı',
      avatar: '🧠'
    },
    tags: ['PMS', 'Adet Sancısı', 'Öfke Yönetimi', 'Zihinsel İyi Oluş'],
    content: `Premenstrüal Sendrom (PMS), adete 7-10 gün kala kadınların yaşadığı depresiflik, hassasiyet, sinirlilik hali ve meme şişliği gibi semptomları kapsar.

### Neden PMS Yaşıyoruz?
Yumurtlama bittikten sonra aniden sıfırlanan progesteron hormonu, beyindeki serotonin (mutluluk) ve GABA (rahatlama) salgılarını geçici olarak dondurur. Bu da anksiyete ve öfkeye yol açar.

### Ağrı ve Gerginliği Yatıştırma Yolları:
- Tarçınlı ve zencefilli bitki çayları için, kalsiyum ve magnezyum depolarınızı zenginleştirin.
- Kafein ve rafine şekerleri adet öncesinde sıfırlayın. Karbonhidrat krizlerini kök sebzelerle (bal kabağı, tatlı patates) törpüleyin.
- Diyafram nefesi egzersizleri ve esnemelerle vagus sinirini uyararak vücudu sakinleştirin.`
  },
  {
    id: 'art_11',
    title: 'Doğru Kondom (Prezervatif) Kullanımı',
    summary: 'Cinsel yolla bulaşan enfeksiyonlardan korunmada en pratik ve etkili contraceptive yöntem olan kondomun doğru kullanım kuralları.',
    category: 'Cinsel Sağlık',
    readTime: '2 DK',
    date: '1 Haziran 2026',
    author: {
      name: 'Dr. Bilge Akarsu',
      role: 'Fonksiyonel Tıp & Jinekolog',
      avatar: '👩‍⚕️'
    },
    tags: ['Cinsel Sağlık', 'Prezervatif', 'Korunma', 'Güvenli Cinsellik'],
    content: `Kondom (prezervatif) kullanımı, hem koruyuculuk oranı hem de cinsel enfeksiyonlardan koruması açısından çok önemlidir. Ancak yanlış kullanım koruyuculuğu düşürür.

### Doğru Saklama Koşulları:
Prezervatif paketlerini sıcak arabada, cüzdanda veya ceplerde uzun süre saklamayın. Sürtünme ve yüksek ısı lateks materyalini aşındırarak kolayca yırtılmasına yol açar.

### Paketi Doğru Açma:
Paketi asla makas, törpü veya dişlerinizi kullanarak açmayın. Paket kenarındaki tırtıklı bölgeden parmak uçlarınızla yırtarak çıkartın.

### Takma Aşaması ve Hava Kabarcığı:
Kondomu takmadan rulo yönünü kontrol edin. Uç kısmında yer alan boşluğu parmaklarınızla sıkıştırıp havasını alın. Bu hazne, boşalma sonrasında sıvının sızmasını veya kondomun basınca dayanamayıp patlamasını önler. Çift kat kondom kullanmak sürtünmeyi artırarak yırtılmayı kolaylaştırır, bu yüzden kaçının.`
  },
  {
    id: 'art_9',
    title: 'Sürekli Yorgun Hissedenler Buraya',
    summary: 'Kendini her sabah uykulu, bitkin ve halsiz hisseden kadınlar için magnezyum, demir deposu ve tiroid hormon analiz rehberi.',
    category: 'Sağlık',
    readTime: '2 DK',
    date: '30 Mayıs 2026',
    author: {
      name: 'Dr. Bilge Akarsu',
      role: 'Fonksiyonel Tıp & Jinekolog',
      avatar: '👩‍⚕️'
    },
    tags: ['Halsizlik', 'Kronik Yorgunluk', 'Demir Eksikliği', 'Magnezyum'],
    content: `Sürekli yorgun hissetmek kadınlar arasında en çok rapor edilen semptomlardan biridir. Genelde "yoğun iş hayatı" denilip geçilse de arkasında fizyolojik ve hormonal eksiklikler yatabilir.

### En Sık Karşılaşılan Sebepler:
1. **Demir Eksikliği ve Kansızlık:** Yoğun regl kanamaları geçiren kadınlarda demir depoları boşalır. Bu durum hücrelere taşınan oksijeni azaltarak kronik halsizlik, üşüme hissi ve odaklanma sorunları yaratır.
2. **Magnezyum Eksikliği:** Magnezyum, hücre içi enerji üretim merkezleri olan mitokondriler için bir yakıttır. Eksikliğinde geçmeyen kas krampları, dinlendirmeyen uykular ve asabiyet saptanır.
3. **Tiroid Yavaşlaması:** Tiroid bezlerinin tembel çalışması (hipotiroidi veya Haşimato), metabolizmayı kış uykusuna sokarak uyku isteği, kilo artışı ve donukluk hissi yapar.`
  },
  {
    id: 'art_12',
    title: 'Sağlıklı Regl Ürünleri Rehberi: Ped, Cup ve Tampon Seçimi',
    summary: 'Hangi menstrüel ürünü kullanmalısınız? Hijyenik pedler, adet kapları (menstrual cup) ve tamponlar arasındaki farklar, sağlıklı materyaller ve doğru kullanım tüyoları.',
    category: 'Kadın Sağlığı',
    readTime: '3 DK',
    date: '11 Haziran 2026',
    author: {
      name: 'Dr. Bilge Akarsu',
      role: 'Fonksiyonel Tıp & Jinekolog',
      avatar: '👩‍⚕️'
    },
    tags: ['Regl Ürünleri', 'Vajinal Sağlık', 'Menstrual Cup', 'Sağlıklı Hijyen'],
    content: `Regl döneminde kullanılan hijyenik ürünlerin seçimi, sadece konfor değil, aynı zamanda üreme organı sağlığı ve vajinal flora dengesi açısından kritik bir öneme sahiptir. Vajinal mukoza, vücudundaki en emici dokulardan biridir; bu nedenle kullanılan ürünlerdeki kimyasallar doğrudan kana karışabilir.

### 1. Hijyenik Pedler (Klasik ve Organik Pamuk)
Klasik market pedleri sızıntıyı önlemek ve beyaz görünmek amacıyla klor ağartıcılar, parfümler ve plastik polimerler içerir. Bu materyaller bölgenin hava almasını engelleyerek nemli, havasız bir ortam yaratır ve tekrarlayan mantar enfeksiyonlarına, pişiklere ve kokuya zemin hazırlar.
- **Sağlıklı Tercih:** Klor ağartıcısı (dioksin) içermeyen, parfümsüz, %100 organik sertifikalı pamuk pedler veya yıkanabilir kumaş pedler.
- **Doğru Kullanım:** Yoğunluğa bakılmaksızın pedler en geç **3-4 saatte bir** değiştirilmelidir. Biriken kan, bakteriler için mükemmel bir üreme ortamıdır.

### 2. Tamponlar
Tamponlar doğrudan vajinal kanal içerisine yerleştirildiği için içerdiği kimyasalların emilim riski daha yüksektir. Ayrıca vajinal sıvıları da emerek doğal nem dengesini ve laktobasil (iyi bakteri) koruyucu kalkanını kurutabilir.
- **Sağlıklı Tercih:** %100 organik pamuklu, parfümsüz ve aplikatörsüz / karton aplikatörlü tamponlar.
- **Kritik Risk - Toksik Şok Sendromu (TSS):** Tamponun vajina içinde uzun süre kalmasıyla üreyen bakterilerin salgıladığı toksinler ölüme kadar varabilen TSS riskine yol açar.
- **Doğru Kullanım:** Tamponlar asla **4-6 saatten uzun** vajinada tutulmamalı ve gece uyurken kesinlikle kullanılmamalıdır. En düşük emicilikteki boyutu seçmek vajinal kuruluğu azaltır.

### 3. Adet Kabı (Menstrual Cup)
Medikal sınıf silikondan üretilen adet kapları, kanı emmek yerine haznesinde biriktirir. Vajinal pH dengesini, nemliliğini korur ve kurutmaz. Doğru bakımla tek bir kap **5-10 yıl** boyunca kullanılabilir; bu da onu son derece çevre dostu ve bütçe dostu yapar.
- **Sağlıklı Tercih:** FDA veya CE onaylı, %100 medikal sınıf silikondan yapılmış markalar. Boyut seçerken yaş, doğum geçmişi ve serviks yüksekliği göz önüne alınmalıdır.
- **Doğru Kullanım:** Kabı yerleştirmeden ve çıkarmadan önce eller mutlaka sabunla yıkanmalıdır. Kap en geç **10-12 saatte bir** çıkarılıp boşaltılmalı, su ve parfümsüz sabunla yıkanıp tekrar takılmalıdır. Her regl dönemi başında ve sonunda ise **5-10 dakika kaynar suda** sterilize edilmelidir.

### 4. Regl Külotları
Son yıllarda popülerliği artan regl külotları, sızdırmaz bariyerleri olan özel emici kumaşlardan üretilir. Günlük ped hissiyatı verir ve yıkanıp tekrar kullanılır.
- **Sağlıklı Tercih:** PFAS gibi kimyasal sızdırmazlık maddeleri içermeyen, OEKO-TEX sertifikalı organik pamuk bazlı regl külotları.
- **Doğru Kullanım:** Gün boyu aynı külotu giymek yerine 8-12 saatte bir değiştirilmeli, soğuk suda akıtıldıktan sonra çamaşır makinesinde yıkanmalıdır.`
  },
  {
    id: 'art_13',
    title: 'Regl Döneminde Cinsellik ve Mastürbasyon: Bilimsel ve Fizyolojik Gerçekler',
    summary: 'Döngünüz sırasında cinsel aktivite ve mastürbasyonun vücuda etkileri nelerdir? Hormonal faydalar, ağrı azaltıcı etkiler, bilmeniz gereken hijyenik kurallar ve tıbbi gerçekler.',
    category: 'Kadın Sağlığı',
    readTime: '3 DK',
    date: '11 Haziran 2026',
    author: {
      name: 'Dr. Bilge Akarsu',
      role: 'Fonksiyonel Tıp & Jinekolog',
      avatar: '👩‍⚕️'
    },
    tags: ['Regl ve Cinsellik', 'Hormonlar', 'Ağrı Hafifletme', 'Vajinal Sağlık'],
    content: `Regl döneminde cinsel isteğin (libido) artması veya azalması tamamen normal ve hormonal dalgalanmaların bir sonucudur. Toplumda yaygın tabular bulunsa da, regl döneminde cinsel aktivite ve mastürbasyonun hem fizyolojik hem de psikolojik açıdan birçok kanıtlanmış faydası bulunmaktadır.

### 1. Doğal Ağrı Kesici Etki (Endorfin ve Oksitosin)
Orgazm sırasında vücut **endorfin** (doğal ağrı kesici), **dopamin** ve **oksitosin** (mutluluk ve gevşeme hormonu) salgılar. Bu kimyasallar:
- Rahim kaslarını gevşeterek regl sancılarını ve kramplarını (dismenore) önemli ölçüde hafifletir.
- Dönemsel baş ağrısı ve migren ataklarını dindirebilir.
- Stres, kaygı ve PMS kaynaklı ruh hali dalgalanmalarını azaltarak uyku kalitesini artırır.

### 2. Regl Süresini Kısaltma Potansiyeli
Orgazm esnasında rahim kaslarında meydana gelen ritmik kasılmalar, rahim duvarında biriken kan ve dokuların (endometrium) dışarıya daha hızlı atılmasına yardımcı olur. Bu durum, adet günlerinin toplam süresini hafifçe kısaltabilir.

### 3. Bilinmesi Gereken Sağlık ve Hijyen Kuralları
Regl döneminde rahim ağzı (serviks), kanın dışarı çıkabilmesi için hafifçe açılır. Bu durum rahmi ve vajinal kanalı dışarıdan gelebilecek enfeksiyonlara karşı daha hassas hale getirebilir.
- **Enfeksiyon Riski:** Menstrüel kan iyi bir bakteri üreme ortamıdır. Partnerli ilişkilerde hem vajinal hem de idrar yolu enfeksiyonu riskini azaltmak adına prezervatif (kondom) kullanımı her zamankinden daha önemlidir.
- **Yüksek pH Hassasiyeti:** Regl kanı alkali (pH ~7.4) olduğundan vajinanın normaldeki asidik pH korumasını zayıflatır. Bu yüzden hijyene ekstra dikkat edilmelidir.
- **Gebelik Riski:** Regl iken gebe kalınmayacağı inancı yaygın bir yanılgıdır. Özellikle kısa / düzensiz döngüsü olan kadınlarda, spermin vajina içinde 5 güne kadar canlı kalabilmesi nedeniyle regl dönemindeki ilişkilerde de gebelik riski mevcuttur. Gebelik istenmiyorsa bariyer koruma tercih edilmelidir.

### 4. Konforlu ve Sağlıklı Yaklaşımlar
Mastürbasyon yaparken veya partnerli aktivitelerde bulunurken konforu artırmak için menstrual cup (adet kabı) takılıyken (yalnızca yumuşak disk formunda olanlar ile ilişkiye girilebilir) ya da banyoda, duş altında veya bir koruyucu örtü üzerinde zaman geçirmeyi tercih edebilirsiniz. Süreç tamamen kişisel sınırlarınıza ve konfor hissinize dayalı olmalıdır.`
  },
  {
    id: 'art_14',
    title: 'Vajinal Akıntı Rehberi: Hangi Renk ve Doku Ne Anlama Gelir?',
    summary: 'Sağlıklı ve sağlıksız vajinal akıntıları birbirinden nasıl ayırt edebilirsiniz? Renk, doku, koku ve döngüsel sıklıklara göre vücudunuzun verdiği mesajlar.',
    category: 'Kadın Sağlığı',
    readTime: '4 DK',
    date: '11 Haziran 2026',
    author: {
      name: 'Dr. Bilge Akarsu',
      role: 'Fonksiyonel Tıp & Jinekolog',
      avatar: '👩‍⚕️'
    },
    tags: ['Vajinal Akıntı', 'Vajinal Flora', 'Enfeksiyon Belirtileri', 'Sağlıklı Yaşam'],
    content: `Vajinal akıntı, rahim ağzı (serviks) ve vajinadaki bezler tarafından üretilen tamamen doğal, sağlıklı ve koruyucu bir sıvıdır. Bu sıvı, vajinal kanalı temiz tutar, ölü hücreleri ve bakterileri dışarı atarak enfeksiyonlardan korur. Vajinal akıntının rengi, kokusu ve yoğunluğu döngünüz boyunca hormonal dalgalanmalara bağlı olarak sürekli değişir.

### 1. Döngü Boyunca Sağlıklı Akıntı Evreleri
Sağlıklı bir akıntı genellikle kokusuzdur, kaşıntı yapmaz ve rengi berraktan beyaza kadar değişebilir:
- **Regl Sonrası (Kuruluk Evresi):** Adet kanaması bittikten hemen sonraki birkaç gün akıntı neredeyse yok denecek kadar azdır.
- **Yumurtlama Öncesi (Foliküler Faz):** Östrojen seviyesi yükseldikçe akıntı başlar. Yapışkan, kremsi veya süt beyazı tonlarındadır.
- **Yumurtlama Dönemi (Ovülasyon):** Östrojen zirve yaptığında akıntı **çiğ yumurta akı gibi berrak, kaygan ogun esnektir**. Bu akıntı, spermlerin hayatta kalmasını ve yumurtaya ulaşmasını sağlayan son derece sağlıklı, fertil (doğurgan) bir sıvıdır.
- **Adet Öncesi (Luteal Faz):** Progesteron devreye girdiğinde akıntı kalınlaşır, matlaşır ve beyaz/krem rengi bir krem kıvamını alır.

### 2. Akıntı Renklerinin ve Dokularının Gizli Haritası
Akıntınızın rengi ve yapısı, jinekolojik sağlığınız hakkında doğrudan ipucu verir:

- **Şeffaf veya Süt Beyazı (Normal):** Herhangi bir kaşıntı veya kötü koku eşlik etmiyorsa vajinanız mükemmel çalışıyor demektir.
- **Peynir Kesiği / Çökelek Kıvamında Beyaz Akıntı:** Genellikle yoğun kaşıntı, yanma ve kızarıklık ile birlikte görülür. Bu durum, vajinal floradaki laktobasillerin azalması sonucu ortaya çıkan **Vajinal Maya (Mantar) Enfeksiyonu** belirtisidir. Kokusuzdur.
- **Gri / Kirli Beyaz Akıntı ve Balık Kokusu:** İlişkiden veya regl döneminden sonra belirginleşen balık benzeri kötü koku, **Bakteriyel Vajinozis (BV)** enfeksiyonuna işaret eder. Vajinayı vajinal duş sabunları ile yıkamak florayı bozarak BV riskini artırır.
- **Sarı / Yeşil ve Köpüklü Akıntı:** Genellikle kötü kokuludur ve idrar yaparken yanma hissiyle seyreder. **Trikomoniyaz** gibi cinsel yolla bulaşan enfeksiyonların belirtisi olabilir. Hızlıca uzman hekim kontrolü gerektirir.
- **Kahverengi veya Kanlı Akıntı:** Regl döneminin hemen sonrasındaki koyu kahve akıntı gecikmiş eski kanın atılmasıdır ve normaldir. Ancak regl dönemi dışında beklenmeyen kahverengi lekelenmeler polip, hormonal düzensizlik veya rahim ağzı hücresel değişikliklerinin belirtisi olabileceğinden takip edilmelidir.

### 3. Ne Zaman Doktora Başvurmalısınız?
Aşağıdaki belirtilerden bir veya birkaçını fark ederseniz mutlaka bir jinekoloğa muayene olmalısınız:
- Akıntının rengi yeşil, sarı veya griye döndüyse,
- Yoğun ve rahatsız edici bir koku (balık kokusu, çürük kokusu) varsa,
- Vajinal bölgede şiddetli kaşıntı, yanma, şişlik veya kızarıklık varsa,
- İdrar yaparken veya cinsel ilişki sırasında acı / yanma hissediliyorsa,
- Adet takviminiz dışında düzensiz kanlı/kahverengi lekelenmeler yaşıyorsanız.

### 4. Sağlıklı Vajinal Florayı Korumak İçin Altın Kurallar
Vajina, kendi kendini temizleyen harika bir mikrobiyoma sahiptir. Onu korumak için:
1. **Asla Vajinal Duş Yapmayın:** Vajina içini suyla veya sabunla yıkamak iyi bakterileri öldürür ve enfeksiyon davetiyesidir. Sadece dış genital bölgeyi suyla temizlemek yeterlidir.
2. **Nefes Alan Kumaşları Seçin:** %100 pamuklu iç çamaşırları tercih edin. Sentetik çamaşırlar ve dar kıyafetler nem biriktirerek mantar üremesine sebep olur.
3. **Parfümlü Ürünlerden Kaçının:** Parfümlü günlük pedler, parfümlü ıslak mendiller ve kokulu duş jelleri vajinal floranın en büyük düşmanlarındandır.`
  }
];

export default function ArticlesList({ lang = 'TR' }: { lang?: 'TR' | 'EN' | 'ES' }) {
  const isEn = lang === 'EN' || lang === 'ES';
  const articlesPool = isEn ? CUSTOM_ARTICLES_EN : CUSTOM_ARTICLES;

  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>(isEn ? 'All' : 'Tümü');
  const [activeArticleId, setActiveArticleId] = useState<string | null>(null);
  
  // Carousel slide state
  const [currentSlide, setCurrentSlide] = useState(0);

  const categories = isEn
    ? ['All', 'Health', 'Sexual Health', 'Lifestyle', 'Mental Health', 'Conditions', 'Nutrition']
    : ['Tümü', 'Sağlık', 'Cinsel Sağlık', 'Yaşam', 'Zihinsel Sağlık', 'Hastalıklar', 'Beslenme'];

  useEffect(() => {
    setSelectedCategory(isEn ? 'All' : 'Tümü');
  }, [lang]);

  // Map articles to matched category search filter
  const filteredArticles = articlesPool.filter((art) => {
    // Normalise query matching
    const matchesSearch = 
      art.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      art.summary.toLowerCase().includes(searchQuery.toLowerCase()) ||
      art.content.toLowerCase().includes(searchQuery.toLowerCase()) ||
      art.tags.some(tag => tag.toLowerCase().includes(searchQuery.toLowerCase()));
    
    const matchesCat = (isEn ? selectedCategory === 'All' : selectedCategory === 'Tümü') || art.category === selectedCategory;

    return matchesSearch && matchesCat;
  });

  const featuredArticles = articlesPool.filter(art => 
    art.id === 'art_10' || art.id === 'art_1' || art.id === 'art_5'
  );

  const activeArticle = articlesPool.find(a => a.id === activeArticleId);

  // Decorative pattern renderer inside the grid cards to match the cute Turkish aesthetic from the photos
  const renderPattern = (id: string) => {
    switch (id) {
      case 'art_10': // Skin care: Warm flower graphic
        return (
          <svg viewBox="0 0 120 120" className="w-full h-full text-[#eb5e7c]" fill="currentColor">
            <rect width="120" height="120" fill="#fad7cd" />
            <circle cx="60" cy="60" r="18" fill="#fca895" />
            <path d="M60 18 C60 18, 35 42, 60 60 C60 60, 85 42, 60 18 Z" fill="#eb5e7c" opacity="0.85" />
            <path d="M60 102 C60 102, 35 78, 60 60 C60 60, 85 78, 60 102 Z" fill="#eb5e7c" opacity="0.85" />
            <path d="M18 60 C18 60, 42 35, 60 60 C60 60, 42 85, 18 60 Z" fill="#eb5e7c" opacity="0.85" />
            <path d="M102 60 C102 60, 78 35, 60 60 C60 60, 78 85, 102 60 Z" fill="#eb5e7c" opacity="0.85" />
            <circle cx="60" cy="60" r="10" fill="#fff" opacity="0.4" />
          </svg>
        );
      case 'art_1': // Food matching orange photo index
        return (
          <svg viewBox="0 0 120 120" className="w-full h-full" fill="none">
            <rect width="120" height="120" fill="#fee7cd" />
            <circle cx="60" cy="55" r="28" fill="#ffb480" opacity="0.8" />
            <path d="M60 15 C35 35, 45 75, 60 85 C75 75, 85 35, 60 15 Z" fill="#f97316" opacity="0.85" />
            <circle cx="60" cy="55" r="10" fill="#fff" />
          </svg>
        );
      case 'art_5': // Cold tea: Yellow minimalist pattern
        return (
          <svg viewBox="0 0 120 120" className="w-full h-full" fill="none">
            <rect width="120" height="120" fill="#fef08a" />
            <rect x="35" y="35" width="50" height="50" rx="4" stroke="#eab308" strokeWidth="2.5" />
            <line x1="35" y1="35" x2="85" y2="85" stroke="#eab308" strokeWidth="2" />
            <line x1="85" y1="35" x2="35" y2="85" stroke="#eab308" strokeWidth="2" />
            <circle cx="60" cy="60" r="14" fill="#fef08a" stroke="#eab308" strokeWidth="2.5" />
          </svg>
        );
      case 'art_8': // Jinekolog: Female silhouette abstract
        return (
          <svg viewBox="0 0 120 120" className="w-full h-full" fill="currentColor">
            <rect width="120" height="120" fill="#fad2e1" />
            <circle cx="60" cy="45" r="15" fill="#c53055" opacity="0.75" />
            <path d="M30 90 C30 70, 45 65, 60 65 C75 65, 90 70, 90 90" stroke="#c53055" strokeWidth="4" fill="none" />
            <path d="M60 65 V100" stroke="#c53055" strokeWidth="3" />
            <path d="M45 80 H75" stroke="#c53055" strokeWidth="3" />
          </svg>
        );
      case 'art_3': // Yoga pose: Coral and teal abstract loops
        return (
          <svg viewBox="0 0 120 120" className="w-full h-full text-[#f2998a]" fill="currentColor">
            <rect width="120" height="120" fill="#ffd0c4" />
            <circle cx="60" cy="60" r="16" fill="#fa9884" />
            <circle cx="35" cy="40" r="10" fill="#ffb09c" />
            <circle cx="85" cy="80" r="10" fill="#ffb09c" />
            <path d="M15 105 C35 70, 85 70, 105 105" stroke="#e0533c" strokeWidth="3.5" fill="none" strokeLinecap="round" />
          </svg>
        );
      case 'art_6': // Cycle tracker: Deep pink drops on calendar
        return (
          <svg viewBox="0 0 120 120" className="w-full h-full" fill="none">
            <rect width="120" height="120" fill="#fce7eb" />
            {/* Calendar grid */}
            <line x1="24" y1="0" x2="24" y2="120" stroke="#c9536a" strokeWidth="0.5" strokeOpacity="0.25" />
            <line x1="48" y1="0" x2="48" y2="120" stroke="#c9536a" strokeWidth="0.5" strokeOpacity="0.25" />
            <line x1="72" y1="0" x2="72" y2="120" stroke="#c9536a" strokeWidth="0.5" strokeOpacity="0.25" />
            <line x1="96" y1="0" x2="96" y2="120" stroke="#c9536a" strokeWidth="0.5" strokeOpacity="0.25" />
            <line x1="0" y1="30" x2="120" y2="30" stroke="#c9536a" strokeWidth="0.5" strokeOpacity="0.25" />
            <line x1="0" y1="60" x2="120" y2="60" stroke="#c9536a" strokeWidth="0.5" strokeOpacity="0.25" />
            <line x1="0" y1="90" x2="120" y2="90" stroke="#c9536a" strokeWidth="0.5" strokeOpacity="0.25" />
            {/* Red droplet marks */}
            <path d="M36 45 C36 45, 29 55, 36 62 C43 55, 36 45, 36 45 Z" fill="#c9536a" />
            <path d="M60 75 C60 75, 53 85, 60 92 C67 85, 60 75, 60 75 Z" fill="#c9536a" />
            <path d="M84 45 C84 45, 77 55, 84 62 C91 55, 84 45, 84 45 Z" fill="#c9536a" />
            <circle cx="60" cy="30" r="3.5" fill="#c9536a" opacity="0.4" />
            <circle cx="84" cy="90" r="3.5" fill="#c9536a" opacity="0.4" />
          </svg>
        );
      case 'art_2': // PKOS: Green outline representation
        return (
          <svg viewBox="0 0 120 120" className="w-full h-full" fill="none">
            <rect width="120" height="120" fill="#e2f0d9" />
            <path d="M25 15 Q40 60, 60 60 Q80 60, 95 15" stroke="#4f8a10" strokeWidth="1.8" strokeLinecap="round" opacity="0.8" />
            <circle cx="60" cy="80" r="12" stroke="#4f8a10" strokeWidth="1.2" strokeDasharray="3 3" />
            <circle cx="60" cy="80" r="5" fill="#4f8a10" opacity="0.8" />
          </svg>
        );
      case 'art_7': // Postpartum: Teal abstract baby protection
        return (
          <svg viewBox="0 0 120 120" className="w-full h-full" fill="none">
            <rect width="120" height="120" fill="#e0f2fe" />
            <circle cx="60" cy="60" r="32" stroke="#0284c7" strokeWidth="1.5" strokeDasharray="5 3" />
            <path d="M40 70 Q60 40, 80 70" stroke="#0284c7" strokeWidth="3" strokeLinecap="round" />
            <circle cx="60" cy="50" r="8" fill="#38bdf8" />
          </svg>
        );
      case 'art_4': // PMS: Star and clouds sky
        return (
          <svg viewBox="0 0 120 120" className="w-full h-full" fill="currentColor">
            <rect width="120" height="120" fill="#ede9fe" />
            <circle cx="60" cy="60" r="28" fill="#818cf8" opacity="0.3" />
            <path d="M60 25 L65 40 L80 45 L65 50 L60 65 L55 50 L40 45 L55 40 Z" fill="#6366f1" />
            <circle cx="35" cy="80" r="10" fill="#a78bfa" opacity="0.6" />
            <circle cx="85" cy="80" r="12" fill="#a78bfa" opacity="0.6" />
          </svg>
        );
      case 'art_11': // Condom cinsel saglik: Heart abstract
        return (
          <svg viewBox="0 0 120 120" className="w-full h-full" fill="none">
            <rect width="120" height="120" fill="#ffe4e6" />
            <path d="M60 90 C30 70, 20 50, 20 35 C20 20, 35 15, 60 35 C85 15, 100 20, 100 35 C100 50, 90 70, 60 90 Z" fill="#db2777" opacity="0.4" />
            <path d="M60 90 C30 70, 20 50, 20 35 C20 20, 35 15, 60 35 C85 15, 100 20, 100 35 C100 50, 90 70, 60 90 Z" stroke="#db2777" strokeWidth="2" />
          </svg>
        );
      case 'art_9': // Yorgunluk: Crescent phases
        return (
          <svg viewBox="0 0 120 120" className="w-full h-full" fill="none">
            <rect width="120" height="120" fill="#fcf6e2" />
            <path d="M60 25 C79.3 25, 95 40.7, 95 60 C95 79.3, 79.3 95, 60 95 Z" fill="#ca8a04" opacity="0.65" />
            <path d="M60 25 C60 44.3, 44.3 60, 25 60 C44.3 60, 60 75.7, 60 95 C79.3 95, 95 79.3, 95 60 C95 40.7, 79.3 25, 60 25 Z" fill="#ca8a04" opacity="0.3" />
          </svg>
        );
      case 'art_12': // Regl Urunleri: Stylized Menstrual Cup
        return (
          <svg viewBox="0 0 120 120" className="w-full h-full" fill="none">
            <rect width="120" height="120" fill="#faebed" />
            <path d="M40 30 C40 30, 42 70, 60 82 C78 70, 80 30, 80 30 Z" fill="#e88295" opacity="0.85" />
            <rect x="57" y="82" width="6" height="14" rx="3" fill="#e88295" opacity="0.85" />
            <circle cx="60" cy="46" r="14" fill="#faebed" opacity="0.3" />
            <path d="M40 30 Q60 38, 80 30" stroke="#faebed" strokeWidth="2.5" fill="none" strokeLinecap="round" opacity="0.5" />
          </svg>
        );
      case 'art_13': // Cinsellik ve Masturbasyon: Elegant Abstract Intimacy waves / Warm massage
        return (
          <svg viewBox="0 0 120 120" className="w-full h-full" fill="none">
            <rect width="120" height="120" fill="#fdf2f4" />
            <circle cx="60" cy="60" r="35" fill="#fecdd3" opacity="0.6" />
            <path d="M25 75 Q40 45, 60 70 T95 65" stroke="#f43f5e" strokeWidth="2.5" fill="none" strokeLinecap="round" opacity="0.75" />
            <path d="M30 50 Q55 80, 75 45 T100 65" stroke="#be185d" strokeWidth="1.5" fill="none" strokeLinecap="round" opacity="0.6" />
            <path d="M20 60 C40 30, 80 90, 100 60" stroke="#fb7185" strokeWidth="1.2" fill="none" strokeLinecap="round" opacity="0.8" />
            <path d="M60 52 C58 48, 51 48, 51 54 C51 61, 60 67, 60 67 C60 67, 69 61, 69 54 C69 48, 62 48, 60 52 Z" fill="#e11d48" opacity="0.85" />
          </svg>
        );
      case 'art_14': // Vaginal Akinti: Clear Fluid Ripple and Pure Drop
        return (
          <svg viewBox="0 0 120 120" className="w-full h-full" fill="none">
            <rect width="120" height="120" fill="#e0f2fe" />
            <circle cx="60" cy="65" r="32" stroke="#38bdf8" strokeWidth="1.5" strokeOpacity="0.5" />
            <circle cx="60" cy="65" r="20" stroke="#0284c7" strokeWidth="1.2" strokeOpacity="0.4" />
            <path d="M60 25 C60 25, 48 48, 48 60 C48 72, 72 72, 72 60 C72 48, 60 25, 60 25 Z" fill="#0284c7" opacity="0.7" />
            <circle cx="56" cy="54" r="3" fill="#fff" opacity="0.5" />
          </svg>
        );
      default:
        return (
          <svg viewBox="0 0 120 120" className="w-full h-full" fill="currentColor">
            <rect width="120" height="120" fill="#fad7cd" />
            <circle cx="60" cy="60" r="20" fill="#c9536a" opacity="0.3" />
          </svg>
        );
    }
  };

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % featuredArticles.length);
  };

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + featuredArticles.length) % featuredArticles.length);
  };

  if (activeArticle) {
    // ARTICLE READING / DETAILS VIEW (HIGHLY DESIGNED AS REQUESTED)
    return (
      <div className="bg-[#fef8f5] rounded-3xl p-5 sm:p-7 border border-[#c9536a]/15 space-y-5 max-w-2xl mx-auto shadow-sm animate-fadeUp">
        
        {/* Back Button */}
        <button
          onClick={() => {
            setActiveArticleId(null);
            window.scrollTo({ top: 0, behavior: 'smooth' });
          }}
          className="flex items-center gap-2 text-xs font-bold text-[#c9536a] hover:text-[#e4728b] group cursor-pointer transition-colors"
        >
          <ArrowLeft className="w-4 h-4 group-hover:-translate-x-0.5 transition-transform" />
          <span>{isEn ? 'BACK TO LIST' : 'LİSTEYE GERİ DÖN'}</span>
        </button>

        {/* Large Decorative Top Illustration Card with duration badge overlay */}
        <div className="relative w-full h-48 sm:h-56 rounded-2xl overflow-hidden border border-[#c9536a]/15 shadow-2xs">
          {renderPattern(activeArticle.id)}
          <div className="absolute bottom-4 left-4 bg-[#c9536a] text-white text-[10px] font-extrabold px-3 py-1 rounded-full tracking-wider shadow-sm select-none">
            {activeArticle.readTime} {isEn ? 'READ' : 'OKUMA'}
          </div>
        </div>

        {/* Categories tag & Title */}
        <div className="space-y-2">
          <div className="flex items-center gap-2">
            <span className="text-[10px] bg-[#c9536a]/10 border border-[#c9536a]/25 text-[#c9536a] font-extrabold px-2.5 py-0.5 rounded-md uppercase tracking-wider">
              {activeArticle.category}
            </span>
            <span className="text-[#6e585c]/40">•</span>
            <span className="text-[10px] text-[#6e585c] font-bold uppercase tracking-widest">{activeArticle.date}</span>
          </div>
          
          <h2 className="font-serif text-lg sm:text-2xl font-extrabold text-[#2b1b1e] leading-snug">
            {activeArticle.title}
          </h2>
        </div>

        {/* Read-time details box layout */}
        <div className="flex items-center justify-between py-4 border-y border-[#c9536a]/10">
          <span className="text-[10px] text-[#6e585c] font-bold uppercase tracking-widest">{activeArticle.category}</span>
          <div className="flex items-center gap-1.5 text-xs text-[#2b1b1e] font-bold">
            <Clock className="w-4 h-4 text-[#c9536a]" />
            <span>{activeArticle.readTime}</span>
          </div>
        </div>

        {/* Scientific content parser with strict high-contrast dark-on-light readability */}
        <div className="text-[#2b1b1e] text-xs leading-relaxed max-w-none space-y-5 font-sans">
          {activeArticle.content.split('\n\n').map((block, idx) => {
            const cleanBlock = block.trim();
            if (!cleanBlock) return null;

            if (cleanBlock.startsWith('###')) {
              // Subheading formatted as an elegant banner or left border matching image screenshots
              return (
                <div key={idx} className="pt-3 pb-1">
                  <h3 className="font-serif text-sm sm:text-base font-extrabold text-[#2b1b1e] border-l-3 border-[#c9536a] pl-3 py-0.5">
                    {cleanBlock.replace('###', '').trim()}
                  </h3>
                </div>
              );
            }

            if (cleanBlock.startsWith('-') || cleanBlock.startsWith('*')) {
              // Checklist / bullets group formatted with custom cute checklist dots
              return (
                <ul key={idx} className="space-y-2.5 pl-1">
                  {cleanBlock.split('\n').map((li, lIdx) => {
                    const lineText = li.replace(/^[\*\-]\s*/, '').trim();
                    return (
                      <li key={lIdx} className="flex items-start gap-2.5">
                        <span className="w-1.5 h-1.5 rounded-full bg-[#c9536a] shrink-0 mt-1.5 animate-pulse"></span>
                        <span className="text-[#2b1b1e] text-xs font-semibold leading-relaxed">{lineText}</span>
                      </li>
                    );
                  })}
                </ul>
              );
            }

            // Normal elegant paragraph
            return (
              <p key={idx} className="leading-relaxed text-[#2b1b1e]/90 text-xs sm:text-[13px] font-medium">
                {cleanBlock}
              </p>
            );
          })}
        </div>

        {/* Tags footer */}
        <div className="flex flex-wrap gap-2 pt-4 border-t border-[#c9536a]/10">
          {activeArticle.tags.map((tag) => (
            <span key={tag} className="text-[9px] bg-white border border-[#c9536a]/15 text-[#6e585c] font-bold px-2.5 py-1 rounded-lg flex items-center gap-1 uppercase tracking-wider select-none">
              <Tag className="w-2.5 h-2.5 text-[#c9536a]" />
              <span>{tag}</span>
            </span>
          ))}
        </div>

        {/* Scientific source or medical advisory warning cards matching original layout exactly */}
        <div className="space-y-3 pt-2">
          
          <div className="bg-[#faebea] p-4 rounded-xl border border-[#c9536a]/25 text-[10px] text-[#2b1b1e] leading-normal flex items-start gap-3">
            <Heart className="w-5 h-5 text-[#c9536a] shrink-0 mt-0.5 animate-pulse" />
            <div className="font-medium space-y-1">
              <span className="block font-bold text-[#c9536a] tracking-wide uppercase text-[9px] mb-1">
                {isEn ? 'MEDICAL ACCURACY & DISCLAIMER' : 'TIBBİ ALTYAPI & DOĞRULUK BEYANI'}
              </span>
              <p className="text-[#2b1b1e]/90">
                {isEn 
                  ? 'All articles and findings in this library are prepared in accordance with gynecological publications, hormone biology research, and Cycle Syncing literature. In case of severe symptoms or medical conditions, consult your gynecologist.'
                  : 'Bu kütüphanedeki tüm makaleler ve bulgular; jinekoloji klinik yayınları, kadın hormon biyolojisi araştırmaları ve Cycle Syncing literatürüne sadık kalınarak hazırlanmıştır. Ciddi kist, düzensizlik veya tıbbi rahatsızlık durumlarında mutlaka jinekoloğunuza danışmanızı öneririz.'
                }
              </p>
            </div>
          </div>

          {/* Reference sources footer card index (Kaynakça) */}
          <div className="bg-white/80 p-4 rounded-xl border border-black/[0.05] text-[10px] text-[#6e585c] leading-relaxed space-y-1 font-mono">
            <span className="block font-bold text-[#2b1b1e] tracking-tight text-xs mb-1.5 font-sans">
              {isEn ? 'Scientific Library References' : 'Kütüphane Bilimsel Kaynakçası'}
            </span>
            <div className="space-y-1">
              <p>1. Dr. Jessica Wu, "Feed Your Face: Younger, Smoother Skin and a Beautiful Body"</p>
              <p>2. Clinical and Aesthetic Dermatology Journal, "Hormonal Management of Acne Vulgaris"</p>
              <p>3. Women's Health & Endocrine Clinic Research Papers, "Menstrual Cycle Syncing & Food Science"</p>
            </div>
          </div>

        </div>

        {/* Return to list button bottom */}
        <div className="flex justify-center pt-3">
          <button
            onClick={() => {
              setActiveArticleId(null);
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            className="px-6 py-2.5 bg-[#c9536a] hover:bg-[#e4728b] text-white font-extrabold text-xs rounded-full cursor-pointer transition-all shadow-sm flex items-center gap-1.5 active:scale-95"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>{isEn ? 'BACK TO LIBRARY' : 'KÜTÜPHANEYE GERİ DÖN'}</span>
          </button>
        </div>

      </div>
    );
  }

  // LIST / SEARCH / DIRECTORY VIEW (COMPLIES EXACTLY WITH PHOTOS 1 & 2)
  return (
    <div className="space-y-6">
      
      {/* Search Input Banner: Highly rounded pill representing "Ne merak ediyorsun?" as in Photo 1 */}
      <div className="relative w-full max-w-lg mx-auto">
        <input
          type="text"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          placeholder={isEn ? 'Search articles, recipes or tags...' : 'Ne merak ediyorsun?'}
          className="w-full bg-[#faebed]/80 text-[#2b1b1e] border border-[#c9536a]/20 focus:bg-white focus:border-[#c9536a]/40 focus:outline-none rounded-full pl-10 pr-4 py-2 text-xs font-bold placeholder-[#6e585c]/60 transition-all shadow-2xs"
        />
        <Search className="w-4.5 h-4.5 text-[#6e585c]/60 absolute left-3.5 top-2.5" />
      </div>

      {/* Horizontal Category Pill buttons container mimicking exact scrollbar style */}
      <div className="w-full overflow-x-auto pb-1 -mx-2 px-2 scrollbar-none">
        <div className="flex items-center gap-1.5 min-w-max">
          {categories.map((cat) => {
            const isSelected = cat === selectedCategory;
            return (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`px-4 py-1.5 rounded-full text-xs font-bold whitespace-nowrap cursor-pointer border transition-all ${
                  isSelected 
                    ? 'bg-[#c9536a] border-[#c9536a] text-white accent-filled-text shadow-3xs' 
                    : 'bg-white border-black/[0.04] hover:bg-[#faebed]/40 text-[#6e585c] hover:border-[#c9536a]/25'
                }`}
              >
                {cat}
              </button>
            );
          })}
        </div>
      </div>

      {/* "Öne Çıkanlar" Horizontal sliding carousel block matching photo 1 */}
      {searchQuery === '' && (
        <div className="space-y-3 leading-none">
          <div className="flex items-center justify-between">
            <h3 className="font-serif text-base sm:text-lg font-extrabold text-[#2b1b1e]">
              {isEn ? 'Featured Guides' : 'Öne Çıkanlar'}
            </h3>
            
            {/* Slide navigation controls */}
            <div className="flex items-center gap-1">
              <button 
                onClick={prevSlide}
                className="w-6 h-6 rounded-full bg-white border border-black/[0.05] flex items-center justify-center text-[#c9536a] hover:bg-[#faebed] cursor-pointer"
              >
                <ChevronLeft className="w-3.5 h-3.5" />
              </button>
              <button 
                onClick={nextSlide}
                className="w-6 h-6 rounded-full bg-white border border-black/[0.05] flex items-center justify-center text-[#c9536a] hover:bg-[#faebed] cursor-pointer"
              >
                <ChevronRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>

          {/* Active Featured Card with sliding transition wrapper */}
          <div className="relative">
            {featuredArticles.map((art, idx) => {
              if (idx !== currentSlide) return null;
              return (
                <div 
                  key={art.id}
                  onClick={() => {
                    setActiveArticleId(art.id);
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                  }}
                  className="bg-white rounded-3xl overflow-hidden border border-[#c9536a]/15 shadow-2xs hover:shadow-xs cursor-pointer transition-all duration-250 flex flex-col md:flex-row h-52 sm:h-48 group animate-fadeUp"
                >
                  {/* Visual Pattern Illustration left block */}
                  <div className="w-full md:w-2/5 h-2/5 md:h-full relative overflow-hidden shrink-0">
                    {renderPattern(art.id)}
                  </div>
                  
                  {/* Featured text block right side */}
                  <div className="p-4 sm:p-5 flex flex-col justify-between flex-1 bg-[#fef8f5]/85">
                    <div className="space-y-1">
                      <div className="flex items-center gap-1.5 text-[9px] font-bold text-[#c9536a]">
                        <span>{isEn ? 'FEATURED' : 'ÖNE ÇIKAN'}</span>
                        <span>•</span>
                        <span>{art.readTime}</span>
                      </div>
                      <h4 className="font-serif text-sm sm:text-base font-extrabold text-[#2b1b1e] group-hover:text-[#c9536a] transition-all line-clamp-2 leading-tight">
                        {art.title}
                      </h4>
                      <p className="text-[10px] sm:text-xxs text-[#6e585c]/85 line-clamp-2 font-medium">
                        {art.summary}
                      </p>
                    </div>

                    <div className="flex items-center justify-between border-t border-[#c9536a]/10 pt-2.5">
                      <span className="text-[9px] text-[#6e585c] font-bold">{art.category}</span>
                      <span className="text-[9px] text-[#c9536a] font-extrabold flex items-center gap-0.5">
                        <span>{isEn ? 'READ ARTICLE' : 'DETAYLI OKU'}</span>
                        <span className="group-hover:translate-x-0.5 transition-transform">→</span>
                      </span>
                    </div>
                  </div>
                </div>
              );
            })}

            {/* Indicator dots for matching Photo 1 carousel indicators */}
            <div className="flex items-center justify-center gap-1.5 pt-2.5">
              {featuredArticles.map((_, idx) => (
                <button
                  key={idx}
                  onClick={() => setCurrentSlide(idx)}
                  className={`w-2 h-2 rounded-full cursor-pointer transition-all ${
                    idx === currentSlide ? 'bg-[#c9536a] w-4' : 'bg-[#6e585c]/20'
                  }`}
                />
              ))}
            </div>
          </div>
        </div>
      )}

      {/* "Tüm Rehberler" Grid Block conforming to requirements in Photos 1 & 2 */}
      <div className="space-y-3 pt-2">
        <h3 className="font-serif text-base sm:text-lg font-extrabold text-[#2b1b1e]">
          {isEn ? 'All Articles' : 'Tüm Rehberler'}
        </h3>

        {filteredArticles.length === 0 ? (
          <div className="bg-white/45 backdrop-blur-md rounded-2xl p-10 border border-black/[0.05] text-center space-y-2">
            <BookOpen className="w-8 h-8 text-[#6e585c]/40 mx-auto animate-pulse" />
            <p className="text-xs font-bold text-[#2b1b1e]">
              {isEn ? 'No articles found.' : 'Aradığınız makale bulunamadı.'}
            </p>
            <p className="text-[10px] text-[#6e585c]/80 max-w-xs mx-auto">
              {isEn ? 'Try another search term or category combination.' : 'Başka arama kelimesi veya kategori kombinasyonu deneyebilirsiniz.'}
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-2 gap-3 sm:gap-4">
            {filteredArticles.map((art) => (
              <article 
                key={art.id}
                onClick={() => {
                  setActiveArticleId(art.id);
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
                className="bg-white hover:bg-[#fef8f5]/60 rounded-2xl overflow-hidden border border-[#c9536a]/15 shadow-2xs hover:shadow-xs hover:border-[#c9536a]/30 cursor-pointer transition-all duration-200 flex flex-col justify-between group"
              >
                {/* Visual Pattern box inside card grid from layout */}
                <div className="w-full h-24 sm:h-28 relative overflow-hidden shrink-0 border-b border-black/[0.03]">
                  {renderPattern(art.id)}
                  <div className="absolute top-2 left-2 bg-white/95 backdrop-blur-xs text-[#2b1b1e] border border-black/[0.05] text-[8px] font-extrabold px-1.5 py-0.5 rounded-md">
                    {art.readTime}
                  </div>
                </div>

                {/* Info and Titles wrapper */}
                <div className="p-3 sm:p-4 flex-1 flex flex-col justify-between bg-white text-left">
                  <div className="space-y-1">
                    <div className="flex items-center justify-between text-[8px] font-bold text-[#6e585c]/80 uppercase tracking-wider">
                      <span>{art.date}</span>
                      <span className="text-[#c9536a]">{art.category}</span>
                    </div>

                    <h4 className="font-serif text-xs font-bold text-[#2b1b1e] group-hover:text-[#c9536a] transition-all line-clamp-2 leading-tight">
                      {art.title}
                    </h4>

                    <p className="text-[10px] text-[#6e585c]/85 line-clamp-2 leading-normal font-medium">
                      {art.summary}
                    </p>
                  </div>

                  {/* Footer read button */}
                  <div className="border-t border-[#c9536a]/10 mt-3 pt-2.5 flex items-center justify-end">
                    <span className="text-[8px] text-[#c9536a] font-extrabold uppercase tracking-wide flex items-center gap-0.5 group-hover:text-[#e4728b] transition-all">
                      <span>{isEn ? 'READ' : 'OKU'}</span>
                      <span className="group-hover:translate-x-0.5 transition-transform">→</span>
                    </span>
                  </div>
                </div>

              </article>
            ))}
          </div>
        )}
      </div>

    </div>
  );
}
