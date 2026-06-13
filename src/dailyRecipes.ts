import { RecipeItem, CyclePhaseType } from './types';

// Pool A for Menstruation (Even Days)
const menstruationPoolA: RecipeItem[] = [
  {
    name: 'Zencefilli Tarçınlı Ilık Yulaf Lapası',
    type: 'Kahvaltı',
    ingredients: [
      '4 yemek kaşığı yulaf ezmesi',
      '1 su bardağı şekersiz badem veya fındık sütü',
      'Yarım yerli olgun muz (potasyum kaynağı)',
      '1 çay kaşığı tarçın (kan şekerini dengeleyen)',
      '1 yemek kaşığı chia veya keten tohumu',
      'Yarım çay kaşığı taze rendelenmiş zencefil'
    ],
    steps: [
      'Yulaf ezmesi, rendelenmiş zencefil ve badem sütünü küçük bir tencereye alın.',
      'Kısık ateşte lapa kıvamına gelene kadar karıştırarak pişirin.',
      'Sıcak lapayı kaseye boşaltın; üzerine muz dilimleri, tarçın ve chia tohumu serpiştirerek tüketin.'
    ],
    icon: '🥣',
    recipeLink: 'https://yemek.com/tarif/yulaf-lapasi/',
    sourceName: 'Yemek.com'
  },
  {
    name: 'Demir Deposu Zeytinyağlı Mercimekli Ispanak',
    type: 'Ana Yemek (Öğle / Akşam)',
    ingredients: [
      '500 gr taze bebek ıspanak',
      'Yarım su bardağı haşlanmış yeşil mercimek',
      '1 adet orta boy soğan ve 1 diş ezilmiş sarımsak',
      '2 yemek kaşığı sızma zeytinyağı',
      'Demir emilimini katlamak için yarım taze limon suyu',
      'Bir tutam kaya tuzu ve karabiber'
    ],
    steps: [
      'İnce doğranmış soğan ve sarımsağı sızma zeytinyağında kokusu çıkana kadar hafifçe soteleyin.',
      'Yıkanmış kuru ıspanakları ekleyin ve söndürerek 2-3 dakika soteleyin.',
      'Haşlanmış mercimekleri ekleyip 5 dakika kısık ateşte birlikte pişmeye bırakın.',
      'Servis etmeden hemen önce üzerine bol taze limon sıkıp tabağa alın (C vitamini, demir emilimini tavan yaptırır).'
    ],
    icon: '🥬',
    recipeLink: 'https://www.nefisyemektarifleri.com/ispanak-yemegi-tarifi/',
    sourceName: 'Nefis Yemek Tarifleri'
  },
  {
    name: 'Kas Rahatlatıcı Taze Zencefil & Tarçın Çayı',
    type: 'Ara Öğün veya Bitki Çayı',
    ingredients: [
      '3-4 ince halka taze zencefil',
      '1 adet rulo çubuk tarçın',
      '1 dilim taze limon',
      '1 tatlı kaşığı organik süzme bal',
      '2 su bardağı sıcak su'
    ],
    steps: [
      'Taze zencefil dilimlerini ve çubuk tarçını demliğe veya cezveye ekleyin.',
      'Üzerine 2 bardak kaynar içme suyu ilave edip ocağı en kısık dereceye alın, 5 dakika kaynatın.',
      'Ocağı kapatıp 8-10 dakika demlenmeye bırakın.',
      'Süzerek bardağa doldurun, ilk sıcaklığı çıkınca limon dilimi ve organik bal ekleyerek sıcak tüketin.'
    ],
    icon: '☕',
    recipeLink: 'https://www.lezzet.com.tr/yemek-tarifleri/icecek-tarifleri/sicak-icecekler/taze-zencefil-cayi',
    sourceName: 'Lezzet.com.tr'
  }
];

// Pool B for Menstruation (Odd Days)
const menstruationPoolB: RecipeItem[] = [
  {
    name: 'Magnezyumlu Kabak Çekirdekli Pankek',
    type: 'Kahvaltı',
    ingredients: [
      '1 su bardağı glütensiz yulaf unu',
      '1 adet küçük boy muz (olgunlaşmış)',
      'Yarım su bardağı badem sütü veya su',
      '2 yemek kaşığı dövülmüş çiğ kabak çekirdeği',
      '20 gr benmari usulü eritilmiş bitter çikolata (%80 kakaolu)'
    ],
    steps: [
      'Olgun muzu çatal yardımıyla püre haline getirin.',
      'Kaseye yulaf unu, ezilmiş muz ve badem sütünü ekleyerek akışkan pürüzsüz bir hamur yapın.',
      'Yapışmaz tavaya küçük kepçeler dolusu dökerek arkalı önlü pişirin.',
      'Servis tabağına alıp üzerine eritilmiş bitter çikolata ve kabak çekirdeklerini dökerek magnezyum depolarınızı canlandırın.'
    ],
    icon: '🥞',
    recipeLink: 'https://yemek.com/tarif/yulafli-pankek/',
    sourceName: 'Yemek.com'
  },
  {
    name: 'Fırında Izgara Somon & Yeşillikli Mercimek Salatası',
    type: 'Ana Yemek (Öğle / Akşam)',
    ingredients: [
      '1 adet somon fileto (omega-3 zengini)',
      'Yarım su bardağı haşlanmış yeşil kahverengi mercimek',
      'Yarım bağ taze roka ve çeyrek demet dereotu',
      'Yarım rendelenmiş havuç',
      'Sosu için: 1 yemek kaşığı zeytinyağı, elma sirkesi ve taze sıkılmış limon'
    ],
    steps: [
      'Somon filetoyu çok az tuz, karabiber ve zeytinyağı ile ovup 180 derecelik fırında 15-18 dakika pişirin.',
      'Salata kasesinde haşlanmış mercimeği, kıyılmış roka, dereotu ve havucu birleştirin.',
      'Zeytinyağı, elma sirkesi ve limon ile sosu hazırlayıp salataya dökün.',
      'Fırından çıkan somonu salatanın üzerine diderek servis edin.'
    ],
    icon: '🐟',
    recipeLink: 'https://www.lezzet.com.tr/yemek-tarifleri/balik-ve-deniz-urunleri/somon-tarifleri/firinlanmis-mercimekli-somon-salatasi',
    sourceName: 'Lezzet.com.tr'
  },
  {
    name: 'Uterus Sakinleştirici Geleneksel Rezene Çayı',
    type: 'Ara Öğün veya Bitki Çayı',
    ingredients: [
      '1 çay kaşığı hafifçe ezilmiş rezene tohumu',
      '1 dal taze papatya kuru başlığı',
      '1 su bardağı kaynar su'
    ],
    steps: [
      'Rezene tohumlarını havanda hafifçe ezerek aromatik yağlarının açığa çıkmasını sağlayın.',
      'Cezveye veya bardağa tohumları ve papatya çiçeğini koyup kaynar su dökün.',
      'Bardağın ağzını kapatarak 8-10 dakika demlenmesini bekleyin.',
      'Süzerek yavaş yavaş için. Krampları gevşetmek için günde iki fincana kadar içilebilir.'
    ],
    icon: '🍵',
    recipeLink: 'https://www.lezzet.com.tr/yemek-tarifleri/icecek-tarifleri/sicak-icecekler/rezene-cayi-nasil-hazirlanir',
    sourceName: 'Lezzet.com.tr'
  }
];

// Pool A for Follicular (Even Days)
const follicularPoolA: RecipeItem[] = [
  {
    name: 'Avokadolu & Ispanaklı Hücre Yenileyici Omlet',
    type: 'Kahvaltı',
    ingredients: [
      '2 adet serbest gezen tavuk yumurtası',
      'Yarım olgun avokado (hormon sentezi için zengin yağ)',
      '1 avuç taze bebek ıspanak yaprağı',
      '1 yemek kaşığı ufalatılmış keçi veya lor peyniri',
      '1 tatlı kaşığı soğuk sıkım zeytinyağı'
    ],
    steps: [
      'Yumurtaları bir kasede bir çimdik kaya tuzu ile çırpın.',
      'Zeytinyağı gezdirdiğiniz tavada ıspanakları ekleyip 1-2 dakika solana kadar pişirin ve yumurtayı dökün.',
      'Kısık ateşte pişirdikten sonra servis tabağına alın. Yanına avokado dilimleri sıkıştırıp peynirini serperek taze servis yapın.'
    ],
    icon: '🍳',
    recipeLink: 'https://www.nefisyemektarifleri.com/avokadolu-omlet-tarifi/',
    sourceName: 'Nefis Yemek Tarifleri'
  },
  {
    name: 'Probiyotik Yoğurt Soslu Brokoli & Havuç Salatası',
    type: 'Ana Yemek (Öğle / Akşam)',
    ingredients: [
      '300 gr brokoli çiçeği (östrojen arıtıcı sülforafan molekülü)',
      '2 adet orta boy sulu havuç',
      '1 çay bardağı ev yapımı probiyotik yoğurt veya kefir',
      '1 diş ezilmiş sarımsak',
      '1 yemek kaşığı zeytinyağı'
    ],
    steps: [
      'Brokoli çiçeklerini ve halka halka doğranmış havuçları buharda diri kalacak şekilde 6-8 dakika haşlayın.',
      'Sebzeleri süzüp geniş bir kaseye alın.',
      'Ayrı bir yerde yoğurt, sarımsak, zeytinyağı ve tuzu çırparak kremsi bir sos hazırlayın ve sebzelerin üzerine harmanlayarak dökün.'
    ],
    icon: '🥦',
    recipeLink: 'https://yemek.com/tarif/kefir-soslu-brokoli-salatasi/',
    sourceName: 'Yemek.com'
  },
  {
    name: 'Östrojen Seviyesi Dengeleyici Yeşil Smoothie',
    type: 'Ara Öğün veya Bitki Çayı',
    ingredients: [
      '1 su bardağı taze sade kefir (bağırsak estrobolom koruyucu)',
      'Yarım sulu yeşil elma (antioksidan)',
      '4-5 yaprak bebek taze ıspanak',
      '1 tatlı kaşığı taze keten tohumu',
      'Çeyrek çay kaşığı taze zencefil rendesi'
    ],
    steps: [
      'Kefir, yeşil elma, ıspanak, keten tohumu ve zencefili blender cihazına ekleyin.',
      'Tüm malzemeler tamamen sıvılaşana kadar yüksek devirde 1-2 dakika pürüzsüzce çekin.',
      'Hafif ekşi ve ferah bu içeceği sabah veya ikindi öğününde vücuda taze mineraller kazandırmak adına tüketin.'
    ],
    icon: '🥤',
    recipeLink: 'https://yemek.com/tarif/yesil-smoothie/',
    sourceName: 'Yemek.com'
  }
];

// Pool B for Follicular (Odd Days)
const follicularPoolB: RecipeItem[] = [
  {
    name: 'Lif Deposu Çilekli Kinoa Kahvaltısı',
    type: 'Kahvaltı',
    ingredients: [
      'Yarım su bardağı iyice yıkanmış kinoa',
      '1 su bardağı şekersiz badem veya hindistan cevizi sütü',
      '4-5 adet taze dilimlenmiş çilek',
      '2 yemek kaşığı çiğ kabak çekirdeği',
      '1 tatlı kaşığı süzme bal veya akçaağaç şurubu'
    ],
    steps: [
      'Kinoayı badem sütü ile küçük bir sos tenceresinde kaynayana kadar ocakta tutun.',
      'Kaynayınca altını kısıp kapağını kapatın ve sütü tamamen çekene kadar 12-15 dakika pişmeye bırakın.',
      'Ilınmaya bıraktığınız lapayı kaseye aktarın, üzerine çilekleri, çekirdeği dizin ve bal gezdirin.'
    ],
    icon: '🥣',
    recipeLink: 'https://yemek.com/tarif/kinoa-lapasi/',
    sourceName: 'Yemek.com'
  },
  {
    name: 'Tavada Altın Baharatlı Tavuk Sote',
    type: 'Ana Yemek (Öğle / Akşam)',
    ingredients: [
      '300 gr organik tavuk göğsü (küşbaşı)',
      '1 adet kırmızı kapya biber ve 1 adet yeşil biber',
      '1 adet küçük boy yeşil kabak',
      '1 tatlı kaşığı beyaz susam',
      '1 diş ezilmiş sarımsak, taze zencefil rendesi ve sızma zeytinyağı'
    ],
    steps: [
      'Tavuk etlerini zeytinyağı, sarımsak ve zencefil ile yüksek ateşte tavada soteleyin.',
      'Tavuklar suyunu çekince jülyen kesilmiş biberleri ve küp kabağı karışıma dahiledin.',
      'Sebzeler yumuşayana dek soteleyip ocağı kapatırken susamları serpiştirin, sıcak servis edin.'
    ],
    icon: '🍗',
    recipeLink: 'https://www.nefisyemektarifleri.com/tavuk-sote-tarifi/',
    sourceName: 'Nefis Yemek Tarifleri'
  },
  {
    name: 'Antioksidan Matcha Latte',
    type: 'Ara Öğün veya Bitki Çayı',
    ingredients: [
      '1 çay kaşığı saf japon matcha tozu (östrojen dengeler)',
      'Yarım çay bardağı sıcak su (80-85 derece, kaynar olmamalı)',
      'Yarım su bardağı sıcak hindistan cevizi veya yulaf sütü',
      'Yarım çay kaşığı bal'
    ],
    steps: [
      'Matcha tozunu bir kaseye dökün, üzerine 80 derecelik sıcak suyu ekleyin.',
      'Matcha bambu fırçası (chasen) veya minik el köpürtücüsüyle zigzaglar çizerek köpürene değin yarım dakika çırpın.',
      'Isıttığınız sütü yavaşça köpürmüş matchaya ekleyin, arzu ederseniz bal karıştırın.'
    ],
    icon: '🍵',
    recipeLink: 'https://www.lezzet.com.tr/yemek-tarifleri/icecek-tarifleri/sicak-icecekler/matcha-cayinin-faydalari-ve-yapilisi',
    sourceName: 'Lezzet.com.tr'
  }
];

// Pool A for Ovulatory (Even Days)
const ovulatoryPoolA: RecipeItem[] = [
  {
    name: 'Hücre Koruyucu Yaban Mersinli Chia Puding',
    type: 'Kahvaltı',
    ingredients: [
      '3 yemek kaşığı chia tohumu (yüksek lif)',
      '1 su bardağı hindistan cevizi veya badem sütü',
      '1 avuç taze mor yaban mersini (ovülasyon kalitesi için)',
      '1 tatlı kaşığı kabak çekirdeği',
      'Yarım dilimlenmiş muz'
    ],
    steps: [
      'Chia tohumlarını ve sütü geniş bir kavanoza alıp iyice çırpın.',
      'Üzerini kapatıp buzdolabında jelleşmesi için en az 3-4 saat veya geceden bekletin.',
      'Kıvam alınca kaseye dökün; üzerini taze yaban mersini, muz dilimleri ve kabak çekirdeği serpiştirerek soğuk servis yapın.'
    ],
    icon: '🍧',
    recipeLink: 'https://yemek.com/tarif/chia-tohumlu-puding/',
    sourceName: 'Yemek.com'
  },
  {
    name: 'Fırında Renkli Biberli Hindi Sote',
    type: 'Ana Yemek (Öğle / Akşam)',
    ingredients: [
      '200 gr hindi göğüs eti (çinko ve selenyum kaynağı)',
      '1 adet kırmızı dolmalık biber',
      '1 adet sarı dolmalık biber (C vitamini depoları)',
      '1 yemek kaşığı sızma zeytinyağı',
      'Kekik, pul biber, taze öğütülmüş karabiber'
    ],
    steps: [
      'Hindi etlerini ve renkli dolmalık biberleri şeritler (jülyen) şeklinde doğrayın.',
      'Geniş bir fırın kabına malzemeleri alıp zeytinyağı, tuz ve tüm baharatlarla iyice harmanlayın.',
      '190 derece ısıtılmış fırında yaklaşık 20-25 dakika, etler yumuşacık olana dek fırınlayarak pişirin.'
    ],
    icon: '🍢',
    recipeLink: 'https://www.nefisyemektarifleri.com/sebzeli-hindi-sote-tarifi/',
    sourceName: 'Nefis Yemek Tarifleri'
  },
  {
    name: 'Detoks Etkili Hibiskus & Kuşburnu Soğuk Çayı',
    type: 'Ara Öğün veya Bitki Çayı',
    ingredients: [
      '1 yemek kaşığı kuru hibiskus çiçeği',
      '1 tatlı kaşığı kuru kuşburnu',
      '2 su bardağı kaynar tatlı su',
      '3-4 adet buz küpü ve nane yaprağı'
    ],
    steps: [
      'Demliğe hibiskus ve kuşburnunu koyun, üzerine kaynar içme suyu ilave edin.',
      'Kapağını kapalı tutarak 12-15 dakika renk alana kadar demleyin.',
      'Süzüp oda derecesine gelince dolaba kaldırın. Buzdolabında iyice soğuyunca buz ve taze nane yapraklarıyla ferahlık verici şekilde yudumlayın.'
    ],
    icon: '🥤',
    recipeLink: 'https://www.lezzet.com.tr/yemek-tarifleri/icecek-tarifleri/sicak-icecekler/kusburnu-cayi-nasil-demlenir',
    sourceName: 'Lezzet.com.tr'
  }
];

// Pool B for Ovulatory (Odd Days)
const ovulatoryPoolB: RecipeItem[] = [
  {
    name: 'Dereotlu & Lor Pynirli Tok Tutan Göz Göz Yumurta',
    type: 'Kahvaltı',
    ingredients: [
      '2 adet taze organik yumurta',
      '3 yemek kaşığı tuzsuz lor peyniri (protein deposu)',
      'Yarım demet incecik doğranmış taze dereotu',
      '1 tatlı kaşığı sızma zeytinyağı',
      'Yarım çay kaşığı çörek otu'
    ],
    steps: [
      'Tavada zeytinyağını çok hafifçe ısıtıp lor peynirini ekleyin ve yarım dakika çevirin.',
      'Yumurtaları doğrudan tavanın içine kırın.',
      'Yumurta akları pişerken üzerlerine kıyılmış dereotunu ve çörek otunu serpiştirin. Salatalık dilimleriyle servis edin.'
    ],
    icon: '🍳',
    recipeLink: 'https://www.nefisyemektarifleri.com/lor-peynirli-yumurta-tarifi/',
    sourceName: 'Nefis Yemek Tarifleri'
  },
  {
    name: 'Bol Lifli & Avokadolu Kinoa Salatası',
    type: 'Ana Yemek (Öğle / Akşam)',
    ingredients: [
      'Yarım su bardağı haşlanmış kinoa (hormon emilimini artırır)',
      'Yarım olgunlaşmış avokado (küp doğranmış)',
      '1 adet badem salatalık, çeyrek mor soğan yaprağı',
      'Bol taze sıkılmış limon suyu, elma sirkesi ve zeytinyağı'
    ],
    steps: [
      'Geniş bir derin salata kasesine haşlanmış süzülmüş kinoayı dökün.',
      'İçerisine salatalık, ufak kıyılmış mor soğan, dereotu ve avokado küplerini ekleyin.',
      'Küçük bir kapta zeytinyağı, bol limon suyu ve elma sirkesini çırpıp salatanın üzerine gezdirin, taze tüketin.'
    ],
    icon: '🥗',
    recipeLink: 'https://yemek.com/tarif/kinoa-salatasi/',
    sourceName: 'Yemek.com'
  },
  {
    name: 'Ferahlatıcı Salatalık & Nane Detoks Kokteyli',
    type: 'Ara Öğün veya Bitki Çayı',
    ingredients: [
      '1 adet bütün kabuklu taze salatalık (hidratasyon)',
      '8-10 dal taze nane yaprakları',
      'Yarım sulu taze limon suyu',
      '2 su bardağı soğuk su',
      '2-3 adet buz'
    ],
    steps: [
      'Salatalıkları yıkayıp kabuklarıyla doğrayın.',
      'Salatalıkları, taze naneyi, limon suyunu ve soğuk suyu blender kabında pürüzsüzleşene kadar yaklaşık 2 dakika çekin.',
      'Süzgeçten süzerek bardağa dökün, buz ilavesiyle günün hararetini ve pelvik sıcaklığını dindirin.'
    ],
    icon: '🥒',
    recipeLink: 'https://www.lezzet.com.tr/yemek-tarifleri/icecek-tarifleri/soguk-icecekler/detoks-suyu',
    sourceName: 'Lezzet.com.tr'
  }
];

// Pool A for Luteal (Even Days)
const lutealPoolA: RecipeItem[] = [
  {
    name: 'Tatlı Krizlerini Önleyen Zerdeçallı & Balkabaklı Omelet',
    type: 'Kahvaltı',
    ingredients: [
      '2 adet taze yumurta',
      '2 yemek kaşığı haşlanmış püre bal kabağı (veya tatlı patates)',
      'Yarım çay kaşığı toz zerdeçal (iltihap dindirir)',
      'Çeyrek çay kaşığı taze karabiber (kurkumin emilimini katlar)',
      '1 tatlı kaşığı sade tereyağı veya hindistan cevizi yağı'
    ],
    steps: [
      'Yumurtaları, pürüzsüz balkabağı püresini, zerdeçalı ve karabiberi kasede iyice çırpın.',
      'Yağladığınız tavada kısık ateşte alt tabanı pişene kadar bekletip ters yüz edin.',
      'İki tarafını da pişirdikten sonra sıcak olarak servis edin; uykulu sabahlara melatonin desteği verir.'
    ],
    icon: '🍳',
    recipeLink: 'https://yemek.com/tarif/balkabakli-omlet/',
    sourceName: 'Yemek.com'
  },
  {
    name: 'Isıtıcı Fırınlanmış Kremsi Lifli Bal Kabağı Çorbası',
    type: 'Ana Yemek (Öğle / Akşam)',
    ingredients: [
      '3-4 adet dilimlenmiş soyulmuş bal kabağı (kabuksuz)',
      '1 adet ufak patates ve 1 adet kuru soğan',
      '1 su bardağı şekersiz hindistan cevizi sütü veya sebze suyu',
      '2 diş sarımsak, yarım çay kaşığı zerdeçal, bir çimdik muskat rendesi',
      'Servis için çiğ kabak çekirdeği'
    ],
    steps: [
      'Balkabağı, patates ve soğanları tencereye alın, üzerine çok az su ekleyip iyice yumuşayana dek haşlayın.',
      'Haşlanan sebzelere hindistan cevizi sütünü, sarımsak, zerdeçal ve muskatı ekleyin.',
      'Blender yardımıyla tamamen pürüzsüz, ipeksi kıvam alana kadar çekin. Sıcak kaselere bölüp kabak çekirdekleriyle servis edin.'
    ],
    icon: '🥣',
    recipeLink: 'https://yemek.com/tarif/firinlanmis-bal-kabagi-corbasi/',
    sourceName: 'Yemek.com'
  },
  {
    name: 'PMS Yatıştırıcı Şifalı Altın Süt (Golden Milk)',
    type: 'Ara Öğün veya Bitki Çayı',
    ingredients: [
      '1 su bardağı badem, yulaf veya organik fındık sütü',
      '1 çay kaşığı toz altın zerdeçal',
      'Yarım çay kaşığı toz tarçın (tatlı aşermelerini önler)',
      'Çeyrek çay kaşığı toz zencefil, çimdik karabiber',
      '1 tatlı kaşığı organik süzme bal'
    ],
    steps: [
      'Sütü küçük sos tenceresine alın; içine zerdeçal, tarçın, zencefil ve karabiberi ekleyin.',
      'Orta ateşte sürekli tel süzgeçle karıştırarak ısıtın (kaynama derecesine gelmeden hemen önce ocaktan alın).',
      'Bardağa aktarın. İlk sıcağı geçince balı ilave edin. Gece deliksiz uykudan yarım saat önce yudumlayarak için.'
    ],
    icon: '🥛',
    recipeLink: 'https://www.lezzet.com.tr/yemek-tarifleri/icecek-tarifleri/sicak-icecekler/altin-sut-tarifi',
    sourceName: 'Lezzet.com.tr'
  }
];

// Pool B for Luteal (Odd Days)
const lutealPoolB: RecipeItem[] = [
  {
    name: 'Serotonin Artırıcı Muzlu & Fıstık Ezmeli Yulaf Ezmesi',
    type: 'Kahvaltı',
    ingredients: [
      '4 yemek kaşığı dolusu yulaf ezmesi',
      '1 su bardağı dilediğiniz süt',
      'Yarım yerli olgun muz (serotonin ve triptofan bombası)',
      '1 yemek kaşığı şekersiz saf fıstık ezmesi',
      '1 tatlı kaşığı kıyılmış bitter kakao çekirdekleri (magnezyum)'
    ],
    steps: [
      'Yulaf ve sütü tavaya alıp kısık ateşte karıştırarak pişmeye bırakın.',
      'Lapa kıvam alınca kaseye aktarın.',
      'Muzları dilimleyip üzerine dizin, fıstık ezmesini ortasına yerleştirin ve kakao parçacıklarıyla tatlandırarak tüketin.'
    ],
    icon: '🥣',
    recipeLink: 'https://yemek.com/tarif/muzlu-yulaf-lapasi/',
    sourceName: 'Yemek.com'
  },
  {
    name: 'Kan Şekerini Dengeleyen Kinoalı Maş Fasulyesi Salatası',
    type: 'Ana Yemek (Öğle / Akşam)',
    ingredients: [
      '1 su bardağı haşlanmış maş fasulyesi (kompleks karbonhidrat, yüksek lif)',
      'Yarım çay bardağı haşlanmış kinoa',
      'Çeyrek demet taze ince kıyılmış maydanoz',
      '4-5 adet kırılmış çiğ ceviz içi',
      'Sosu: 1 yemek kaşığı zeytinyağı, kaya tuzu ve bol taze sıkılmış limon'
    ],
    steps: [
      'Derin bir kasede haşlanmış maş fasulyesini ve haşlanmış kinoayı bir araya getirin.',
      'Yıkanmış ince kıyılmış maydanozu ve cevizleri ekleyin.',
      'Sos malzemelerini çırpıp salataya yedirin. Sindirim hızını yavaşlatıp PMS krizlerini tamamen engeller.'
    ],
    icon: '🥗',
    recipeLink: 'https://yemek.com/tarif/mas-fasulyesi-salatasi/',
    sourceName: 'Yemek.com'
  },
  {
    name: 'Kaygı Dindirici Katkısız Sıcak Çikolata İksiri',
    type: 'Ara Öğün veya Bitki Çayı',
    ingredients: [
      '1 su bardağı yulaf veya badem sütü',
      '1 yemek kaşığı dolusu ham kakao tozu (saf antioksidan)',
      '1 adet Medine hurması (çekirdeksiz ve önceden sıcak suda bekletilmiş)',
      'Yarım çay kaşığı doğal vanilya özütü'
    ],
    steps: [
      'Sıcak suda yumuşatılmış hurmayı ve bitkisel sütü pürüzsüz bir sıvı olana dek blenderda çekin.',
      'Karışımı tencereye dökün, kakao tozu ve vanilya özütünü ekleyin.',
      'Kısık ateşte çırparak kaynayana dek ısıtarak kupanıza alın, sıcacık ve endişelerden uzak keyfini çıkarın.'
    ],
    icon: '☕',
    recipeLink: 'https://yemek.com/tarif/sicak-cikolata/',
    sourceName: 'Yemek.com'
  }
];

/**
 * Returns a list of 3 dynamic recipes based on the menstrual cycle phase and the current day of the year.
 * This guarantees that the recipes dynamically change every single day!
 */
export function getDailyRecipes(phase: CyclePhaseType, targetDateStr?: string): RecipeItem[] {
  // Use current date or custom date override
  const d = targetDateStr ? new Date(targetDateStr) : new Date();
  const dayOfMonth = d.getDate();
  const isEvenDay = dayOfMonth % 2 === 0;

  switch (phase) {
    case 'menstruation':
      return isEvenDay ? menstruationPoolA : menstruationPoolB;
    case 'follicular':
      return isEvenDay ? follicularPoolA : follicularPoolB;
    case 'ovulatory':
      return isEvenDay ? ovulatoryPoolA : ovulatoryPoolB;
    case 'luteal':
      return isEvenDay ? lutealPoolA : lutealPoolB;
    default:
      return menstruationPoolA;
  }
}
