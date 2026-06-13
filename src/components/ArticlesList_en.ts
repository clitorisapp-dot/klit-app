export interface MappedArticle {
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

export const CUSTOM_ARTICLES_EN: MappedArticle[] = [
  {
    id: 'art_10',
    title: 'Taking Better Care of Your Skin: How Your Cycle Can Help',
    summary: 'Our skin navigates our monthly hormonal oceans. Combat acne and dryness by understanding skin changes during menstrual, follicular, and luteal phases.',
    category: 'Lifestyle',
    readTime: '2 MIN',
    date: 'June 2, 2026',
    author: {
      name: 'Dr. Anna Stone',
      role: 'Functional Medicine & Gynaecologist',
      avatar: '👩‍⚕️'
    },
    tags: ['Skincare', 'Hormones', 'Acne & Breakouts', 'Cyclical Living'],
    content: `Skin issues are a major part of the menstrual cycle for many.
Waking up with sore, red pimples can feel frustrating, but an increase in acne before your period is highly "normal". But how and why?

The short answer: Hormones! Specifically, estrogen, progesterone, and testosterone.

### Menstrual Phase: Hormones and Skin
In menstrual studies, the cycle begins on day one of bleeding. During this phase, estrogen and progesterone levels drop significantly, while testosterone remains relatively stable (and thus comparatively higher). Your skin might look dry, sensitive, or tired.

### How to Care for Your Skin During Menstruation:
- Cleanse gently with non-drying, skin-type appropriate face washes.
- Choose moisturizers and serums that support the skin barrier.
- Apply soothing, lightweight masks to calm inflammation.
- Avoid strong scrubs, peels, or intense active acids that could irritate sensitive skin.

### Follicular Phase & Ovulation: Glowing and Hydrated Skin
Toward the end of menstruation (usually days 5-8), estrogen levels begin to rise. As bleeding ends, fresh follicles start growing, which triggers collagen production and yields a natural skin-smoothing glow. Your skin is typically hydrated, radiant, and at its absolute best.

### How to Care for Your Skin During the Follicular & Ovulation Phase:
- Incorporate gentle exfoliating products containing AHAs (alpha hydroxy acids).
- Focus on deep pore-cleansing routines to prevent oil buildup in clear pores.
- Cleanse morning and evening, backing it up with light hydration.
- Choose light moisturizers over heavy occlusive creams to prevent clogging.

### Luteal Phase: Acne Increase and Sebum Production
After ovulation and before bleeding (the luteal phase), estrogen drops while progesterone peaks. Rising progesterone accelerates "sebum" (oil) production, causing minor swelling and narrowing pores. The result? More premenstrual acne breakouts!

### How to Care for Your Skin During the Luteal/Transitional Phase:
- Wash frequently with gentle, non-stripping cleansers.
- Use calming serums containing niacinamide to control excess sebum and prevent inflammatory acne.
- Reach for clarifying clay masks or soothing targeted treatments for sudden breakouts.

Skin sebum and hormone levels reset once bleeding starts. And the cycle begins again!
Always remember: menstrual skin changes are completely physiological. For severe concerns, consult a dermatologist.`
  },
  {
    id: 'art_1',
    title: 'A Nutritionist\'s Guide: Phase-Specific Recipes',
    summary: 'Tune in to the rhythm of your cycle with delicious, hormone-friendly, and nutrient-dense recipes specially prepared for each phase.',
    category: 'Nutrition',
    readTime: '2 MIN',
    date: 'June 10, 2026',
    author: {
      name: 'Sarah Evans, RD',
      role: 'Endocrine Nutrition Specialist',
      avatar: '🥑'
    },
    tags: ['Recipes', 'Nutrition', 'Cycle Syncing Food', 'Estrogen Balance'],
    content: `Ready to bring cycle syncing into your kitchen? The female body requires constantly changing micro and macro nutrient groups throughout its 28-day cycle.

### Menstrual Phase: Iron and Warmth
The body loses iron and benefits from physical warmth. Rich soups, bone broths, dark leafy greens, and sautéed spinach with lentils are your best allies. Warm ginger-cinnamon tea helps soothe acute cramps.

### Follicular Phase: Probiotics and Liver Helpers
To support rising estrogen levels, focus on cruciferous vegetables like broccoli and cauliflower, as well as fermented foods to aid liver clearance. Prepare fiber-rich salads and light olive oil dishes.

### Ovulation Phase: High Energy and Fresh Raw Foods
With your metabolism running efficiently, reach for fresh raw vegetables, antioxidant-rich fruits, and light proteins. An antioxidant berry-chia smoothie bowl is a perfect breakfast!

### Luteal Phase: Complex Carbs and Magnesium
Combat pre-period sugar cravings with slow-digesting carbs like roasted sweet potatoes, warm pumpkin soups, and magnesium-packed dark chocolate or cacao nibs.`
  },
  {
    id: 'art_5',
    title: '3 Refreshing Herbal Iced Teas for Summer Is',
    summary: 'Decongesting and cooling herbal iced teas to balance rising core body temperature during the ovulatory and luteal phases.',
    category: 'Lifestyle',
    readTime: '2 MIN',
    date: 'June 9, 2026',
    author: {
      name: 'Sarah Evans, RD',
      role: 'Endocrine Nutrition Specialist',
      avatar: '🥑'
    },
    tags: ['Iced Tea', 'Summer Recipes', 'Herbal Remidies', 'Fluid Retention'],
    content: `During hot summer months, swap sugary carbonated drinks for high-quality, homemade herbal iced infusions to combat water retention and cool your body.

### 1. Parley & Cucumber Fluid-Balancing Brew
Parsley and cucumber help flush excess sodium and support kidney function. Pour brewed, cooled green tea over fresh cucumber slices, fresh parsley leaves, and generous ice cubes.

### 2. Hibiscus & Blackberry Hormone-Harmonizing Tea
Antioxidant-rich hibiscus is excellent for soothing late luteal bloating and skin breakouts. Strain and chill brewed hibiscus flower tea, then stir with fresh crushed blackberries and mint.

### 3. Calming Lemon Balm Evening Infusion
Soothe premenstrual tension (PMS) and support deep sleep by brewing lemon balm and chamomile. Sweeten lightly with a drop of honey, cool in the fridge, and serve with fresh lemon wheels.`
  },
  {
    id: 'art_8',
    title: 'First Gynecologist Visit Guide',
    summary: 'A warm, honest, and reassuring guide for your first gynecological appointment, explaining exactly what to expect in the exam room.',
    category: 'Health',
    readTime: '2 MIN',
    date: 'June 8, 2026',
    author: {
      name: 'Dr. Anna Stone',
      role: 'Functional Medicine & Gynaecologist',
      avatar: '👩‍⚕️'
    },
    tags: ['Checkup', 'Women\'s Health', 'First Exam', 'Medical Facts'],
    content: `Visiting a gynecologist for the first time can feel intimidating. However, it is a completely normal, routine health checks—just like going to the dentist.

### When Should You Go?
It is generally recommended to schedule your first visit between ages 13-15, or when you become sexually active. Even without health complaints, a yearly checkup is highly recommended for preventive care.

### Preparing for Your Appointment
Aim to schedule your visit outside of your menstrual bleeding window (unless it is an emergency). Your doctor will ask about the first day of your last period and symptom severities, so check your logging app for quick dates.

### What Happens in the Room?
You will start with a private, comfortable conversation. Depending on whether you are sexually active, an ultrasound may be performed abdominally or vaginally. Remember, no question is "silly" or "embarrassing" to ask your doctor.`
  },
  {
    id: 'art_3',
    title: '5 Soft Yoga Poses for Period Cramps',
    summary: 'Release pelvic floor tension and relieve lower back page during bleeding days with these 5 gentle yoga stretches.',
    category: 'Health',
    readTime: '1 MIN',
    date: 'June 7, 2026',
    author: {
      name: 'Dr. Anna Stone',
      role: 'Functional Medicine & Gynaecologist',
      avatar: '👩‍⚕️'
    },
    tags: ['Yoga & Fitness', 'Cramps Relief', 'Relaxation', 'Natural Remedies'],
    content: `When period pain strikes, even getting out of bed can feel like a climb. However, passive stretching and controlled breathing can work wonders to relieve pelvic cramping.

### Child\'s Pose (Balasana)
Widen your knees, sink your hips back onto your heels, and relax your forehead to the floor. Focus on deep breathing to release sacral lower back tension.

### Cat-Cow Stretch
Rolling and flexing your spine on all fours stimulates pelvic blood circulation and relieves menstrual congestion.

### Butterfly Pose (Baddha Konasana)
Join the soles of your feet together, letting your knees open wide. This relaxes your inner thighs and targets pelvic cramping directly.

### Legs-Up-the-Wall Pose
Lie on your back, extending your legs straight up a wall. This reverses blood flow, soothing lower body bloating and heavy, achy legs.

### Sphinx Pose (Half Cobra)
Resting on your forearms, lift your chest slightly. This gently expands the lower abdomen, relieving deep, intense contractions.`
  },
  {
    id: 'art_6',
    title: 'Why Should I Track My Cycle?',
    summary: 'Cycle tracking is about more than just predicting your next period. Tracking ovulation is a direct scorecard for overall endocrine health.',
    category: 'Lifestyle',
    readTime: '2 MIN',
    date: 'June 6, 2026',
    author: {
      name: 'Dr. Anna Stone',
      role: 'Functional Medicine & Gynaecologist',
      avatar: '👩‍⚕️'
    },
    tags: ['Cycle Syncing', 'Period Tracking', 'Ovulation', 'Hormonal Scorecard'],
    content: `Logging your cycle is the most powerful tool for communicates with your own body.

### Provides Hormonal Foresight
Knowing when you will feel energetic, when your skin might break out, or when you will be more emotionally sensitive helps you plan your life, workouts, and social schedule.

### Tracking Fertility and Ovulation
Whether you are planning a pregnancy or actively avoiding one, keeping track of your fertile window empowers you to make informed, confident choices.

### Early Detection of Conditions
Monitoring irregularities, delayed cycles, or unusual flow volume is key to identifying potential issues like PCOS, thyroid concerns, or uterine fibroids early on.`
  },
  {
    id: 'art_2',
    title: 'What is Polycystic Ovary Syndrome?',
    summary: 'The most common endocrine imbalance, PCOS is characterized by cycle irregularities and small cysts. Symptoms and natural management.',
    category: 'Conditions',
    readTime: '3 MIN',
    date: 'June 5, 2026',
    author: {
      name: 'Dr. Anna Stone',
      role: 'Functional Medicine & Gynaecologist',
      avatar: '👩‍⚕️'
    },
    tags: ['PCOS', 'Endocrine Health', 'Symptom Mapping', 'Ovary Care'],
    content: `Polycystic Ovary Syndrome (PCOS) is the most common hormone disorder among women of reproductive age, characterized by small, benign fluid-filled sacs in the ovaries.

### Common Symptoms of PCOS:
- Irregular, delayed, or missed menstrual periods.
- Increased acne, thinning hair, or excess facial and body hair due to elevated androgen levels.
- Tendency for insulin resistance and challenges with weight management.
- Irregular ovulation, which can cause challenges when trying to conceive.

### Managing and Healing with PCOS:
Contrary to common belief, PCOS can be managed and balanced. Through blood-sugar stabilizing foods, regular workouts, daily stress management, and target supplements supervised by your doctor, PCOS symptoms can be completely managed.`
  },
  {
    id: 'art_7',
    title: 'Postpartum Depression Explained',
    summary: 'An honest look at postpartum depression, triggered by sudden hormonal shifts, and reassuring support for new mothers.',
    category: 'Mental Health',
    readTime: '2 MIN',
    date: 'June 4, 2026',
    author: {
      name: 'Lynn Carter, PsyD',
      role: 'Hormonal Psychology Specialist',
      avatar: '🧠'
    },
    tags: ['Postpartum', 'New Motherhood', 'Mental Health', 'Support Systems'],
    content: `Affecting roughly 15% of women in the first few months after giving birth, postpartum depression is a real medical condition demanding care, not just a passing mood.

### Baby Blues vs. Postpartum Depression:
Mild mood changes in the first 2 weeks are often "baby blues" and are incredibly common due to rapid hormone drops. However, if symptoms persist past 2 weeks and make bonding with your baby difficult, it is likely postpartum depression.

### How to Navigate This Period:
- Be kind to yourself; this is heavily driven by rapid biochemical transitions.
- Ask your partner, family, and friends for support in caring for your baby so you can rest.
- Do not keep your feelings to yourself. Reach out to a healthcare professional for guidance.`
  },
  {
    id: 'art_4',
    title: 'Coping with PMS and Period Pain',
    summary: 'Holistic approaches to soothe premenstrual syndrome (PMS) anxiety, mood drops, and cramping.',
    category: 'Mental Health',
    readTime: '2 MIN',
    date: 'June 3, 2026',
    author: {
      name: 'Lynn Carter, PsyD',
      role: 'Hormonal Psychology Specialist',
      avatar: '🧠'
    },
    tags: ['PMS', 'Pain Relief', 'Mood Balancing', 'Mental Wellbeing'],
    content: `Premenstrual Syndrome (PMS) represents emotional sensitivity, fatigue, and physical bloating that occur 7-10 days before your period.

### Why Do We Experience PMS?
As progesterone drops rapidly after ovulation, it affects brain receptors for calming hormones like serotonin and GABA, leading to temporary mood drops or irritability.

### Natural Remedies for Tension and Pain:
- Sip organic ginger or cinnamon teas and replenish magnesium and calcium stores.
- Cut back on caffeine and refined sugars, opting for slow-digesting root crops like pumpkin or sweet potatoes.
- Engage in deep breathing and slow stretches to stimulate your vagus nerve and soothe your mind.`
  },
  {
    id: 'art_11',
    title: 'Guide to Proper Condom Usage',
    summary: 'The rules of correct condom use for reliable contraception and guarding against sexually transmitted infections.',
    category: 'Sexual Health',
    readTime: '2 MIN',
    date: 'June 1, 2026',
    author: {
      name: 'Dr. Anna Stone',
      role: 'Functional Medicine & Gynaecologist',
      avatar: '👩‍⚕️'
    },
    tags: ['Sexual Health', 'Condoms', 'Contraception', 'Safe Intimacy'],
    content: `Using condoms correctly is highly effective for preventing unplanned pregnancies and STIs. However, improper use greatly reduces their protective rate.

### Proper Storage Rules:
Never store condoms in hot cars, wallets, or pockets for long. Friction and high heat dry and degrade latex, making tearing far more likely.

### Opening the Packet Safely:
Never use scissors, teeth, or nail files to open the wrapper. Tear gently along the serrated edge using only your fingertips.

### Applying with a Receptacle Pinch:
Always check the rolling direction. Pinch the small tip reservoir to release trapped air before rolling it down. This prevents tearing or leaking. Avoid using two condoms at once, as the friction actually increases the risk of breakages.`
  },
  {
    id: 'art_9',
    title: 'Constantly Tired? Check These Biomarkers',
    summary: 'A helpful look at chronic fatigue, highlighting the importance of screening magnesium, iron, and thyroid pathways.',
    category: 'Health',
    readTime: '2 MIN',
    date: 'May 30, 2026',
    author: {
      name: 'Dr. Anna Stone',
      role: 'Functional Medicine & Gynaecologist',
      avatar: '👩‍⚕️'
    },
    tags: ['Fatigue', 'Chronic Fatigue', 'Iron Deficiency', 'Magnesium'],
    content: `Feeling persistently tired is one of the most common complaints among women. While often labeled as "work stress," there are three major physiological factors to keep in mind.

### The Most Common Culprits:
1. **Iron Deficiency & Anemia:** Heavy menstrual bleeding drains iron stores. Without enough iron, cells receive less oxygen, causing chronic coldness, fatigue, and brain fog.
2. **Magnesium Deficiency:** Magnesium fuels intracellular energy in your mitochondria. Shortages can lead to muscle spasms, unrestful sleep, and brain fatigue.
3. **Low Thyroid Function:** A sluggish thyroid gland (hypothyroidism or Hashimoto's) slows down your entire metabolism, triggering fatigue and sudden weight gain.`
  },
  {
    id: 'art_12',
    title: 'Guide to Healthy Menstrual Products: Pads, Cups, and Tampons',
    summary: 'Which menstrual product should you choose? Exploring the differences, healthy materials, and hygienic usage rules for pads, cups, tampons, and period underwear.',
    category: 'Health',
    readTime: '3 MIN',
    date: 'June 11, 2026',
    author: {
      name: 'Dr. Anna Stone',
      role: 'Functional Medicine & Gynaecologist',
      avatar: '👩‍⚕️'
    },
    tags: ['Period Products', 'Vaginal Health', 'Menstrual Cup', 'Healthy Hygiene'],
    content: `The choice of menstrual products during your period is crucial not only for physical comfort but also for your reproductive organ health and vaginal flora balance. The vaginal mucosa is highly absorbent, meaning chemicals from personal care products can pass directly into the bloodstream.

### 1. Sanitary Pads (Conventional vs. Organic Cotton)
Many standard grocery store pads contain chlorine bleaches, artificial fragrances, and plastic top sheets to prevent leaks. These synthetic materials block airflow, trapping moisture and heat—which creates an ideal environment for yeast infections, rashes, and sweat irritations.
- **Healthy Choice:** Use chlorine-free (dioxin-free), dye-free, unscented, and 100% organic cotton certified pads or reusable cloth pads.
- **Proper Usage:** Regardless of flow, pads should be changed every **3-4 hours**. Accumulated blood is a prime breeding ground for harmful bacteria.

### 2. Tampons
Because tampons are inserted directly into the vaginal canal, the risk of chemical absorption is higher. Additionally, they absorb natural moisture and fluids alongside blood, drying out the protective lactobacilli (good bacteria) shield of your vagina.
- **Healthy Choice:** Select 100% organic cotton, fragrance-free tampons, preferably without plastic applicators.
- **Toxic Shock Syndrome (TSS) Risk:** Leaving a tampon in for too long can trigger TSS, a rare but life-threatening bacterial infection.
- **Proper Usage:** Never leave a tampon in for more than **4-6 hours**, and avoid wearing them overnight while sleeping. Choose the lowest absorbency necessary for your flow to minimize dry micro-tears.

### 3. Menstrual Cups
Made from medical-grade silicone, menstrual cups collect blood instead of absorbing it. This means they preserve your natural vaginal pH level and hydration rather than causing dryness. With proper care, a single cup can last **5-10 years**, making it both waste-free and highly cost-effective.
- **Healthy Choice:** Go for FDA-cleared or CE-approved brands made of 100% medical-grade silicone. Select sizes based on age, childbirth history, and cervix height.
- **Proper Usage:** Always wash your hands thoroughly with soap before inserting or removing the cup. Empty and clean the cup every **10-12 hours** with warm water and fragrance-free soap. Sterilize your cup in boiling water for **5-10 minutes** before and after each cycle.

### 4. Period Underwear
Period panties contain built-in, highly absorbent fabric layers and leak-proof barriers. They feel like regular underwear, can be washed, and are completely reusable.
- **Healthy Choice:** Look for OEKO-TEX certified cotton period knickers free from harmful chemical finishes like PFAS (forever chemicals).
- **Proper Usage:** Change them every 8-12 hours, rinse in cold water first, and wash on a delicate machine cycle without fabric softeners.`
  },
  {
    id: 'art_13',
    title: 'Sexuality & Masturbation During Your Period: Scientific Facts',
    summary: 'What are the biological and physiological effects of sexual activity and masturbation during menstruation? Discover hormonal benefits, cramp relief, and core hygiene practices.',
    category: 'Health',
    readTime: '3 MIN',
    date: 'June 11, 2026',
    author: {
      name: 'Dr. Anna Stone',
      role: 'Functional Medicine & Gynaecologist',
      avatar: '👩‍⚕️'
    },
    tags: ['Period & Sex', 'Hormones', 'Pain Relief', 'Vaginal Health'],
    content: `An increase or decrease in libido during your period is entirely natural and is driven by normal hormonal fluctuations. While cultural taboos exist, scientific evidence highlights multiple physiological and cognitive benefits to intimate self-care or partner activity during this phase of the cycle.

### 1. Natural Pain Relief (Endorphins & Oxytocin)
Reaching climax stimulates the release of **endorphins** (the body's natural painkillers), **dopamine**, and **oxytocin** (the bonding and relaxation hormone). These neurochemicals help to:
- Relax uterine smooth muscles, lowering periodic menstrual cramps (dysmenorrhea).
- Alleviate menstrual migraines or tension headaches.
- Lower emotional stress, quiet PMS mood swings, and improve restorative deep sleep.

### 2. Can Help Shorten Your Period
The rhythmic muscular contractions that take place during an orgasm actually facilitate the rapid shedding and expelling of the uterine lining (endometrium). This can occasionally shorten the total duration of your menstrual bleeding by a day or two.

### 3. Crucial Health & Hygiene Rules to Keep in Mind
During menstruation, the cervix dilates slightly to allow flow to leave the uterus. This creates a slightly open pathway, making your vaginal canal more vulnerable to ascending pathogens.
- **Infection Risk:** Menstrual blood alters vaginal immunity, making it an organic medium for bacterial proliferation. Barrier protection (condoms) is critical to prevent both vaginal and urinary tract infections (UTIs).
- **pH Alterations:** The alkaline nature of menstrual blood (pH ~7.4) temporarily reduces the normal, defensive acidic environment of your vaginal flora. Thus, hands and any external devices should be sanitized with medical precision.
- **Pregnancy Is Still Possible:** Believing that conception cannot occur during a period is a common mistake. For individuals with short or irregular ovarian cycles, sperm can survive for up to 5 days inside the fertile tract, meaning unsafe intercourse carries a true pregnancy risk. Barrier methods are still required if pregnancy is not intended.

### 4. Maximizing Comfort
If you wish to explore intimacy during your period, you can minimize cleanup by using soft menstrual discs (standard bell-shaped menstrual cups cannot be worn during penetrative intercourse), using towels, or simply moving your activities to the bath or shower. Let personal boundaries and physical comfort guide your decisions.`
  },
  {
    id: 'art_14',
    title: 'Vaginal Discharge Guide: Decoding Color, Texture, and Scent',
    summary: 'How to distinguish healthy vs. unhealthy vaginal discharge? Decode your body’s signals based on fluid color, texture, volume, and cycle timeline.',
    category: 'Health',
    readTime: '4 MIN',
    date: 'June 11, 2026',
    author: {
      name: 'Dr. Anna Stone',
      role: 'Functional Medicine & Gynaecologist',
      avatar: '👩‍⚕️'
    },
    tags: ['Vaginal Discharge', 'Vaginal Flora', 'Infection Symptoms', 'Intimate Care'],
    content: `Vaginal discharge is a completely natural, healthy, and protective fluid produced by glands in your cervix and vaginal walls. This fluid keeps the vaginal canal clean, sweeps away dead cells and bacteria, and buffers against pathogens. The color, volume, and thickness of your discharge change constantly throughout your cycle in response to hormonal shifts.

### 1. Healthy Stages of Discharge Across Your Cycle
A healthy discharge is typically odorless, non-itchy, and ranges from clear to creamy white:
- **Post-Period (Dry Phase):** Immediately after your menstruation ends, you may experience little to no discharge for a few days.
- **Pre-Ovulation (Follicular Phase):** As estrogen rises, discharge begins. It appears sticky, cloudy, or creamy white.
- **Ovulation Window:** When estrogen peaks, your cervical mucus becomes **clear, stretchy, and slippery, resembling raw egg whites**. This fertile fluid is incredibly healthy and supports sperm survival.
- **Before Period (Luteal Phase):** Under progesterone’s influence, fluid thickens, loses its transparency, and looks paste-like or dry.

### 2. The Color and Texture Secret Map
The physical appearance of your intimate fluids tells a direct story about your vaginal ecosystem:

- **Clear or Milky White (Normal):** As long as it is free of severe itchiness or an offensive odor, this indicates a perfectly self-regulating system.
- **Clumpy, Cottage Cheese-like White Discharge:** Usually accompanied by intense itching, burning, and redness around the vulva. This points to a **Yeast Infection** caused by a collapse in protective lactobacillus bacteria. Typically odorless.
- **Grayish-White Fluid with a Strong Fishy Scent:** This is a hallmark sign of **Bacterial Vaginosis (BV)**, often prominent after intercourse or periods. Washing inside the vagina (douching) ruins the natural acidic barrier, causing BV.
- **Foamy Yellow or Green Discharge:** Frequently foul-smelling and often accompanied by pain or burning during urination. This might indicate a sexually transmitted infection such as **Trichomoniasis** and requires clinical evaluation.
- **Brown or Bloody Discharge:** Dark brown spotting right after your period is just old blood exiting and is highly normal. However, mid-cycle unexpected brown spotting should be evaluated for polyps or hormone imbalances.

### 3. When to See a Medical Specialist
Do not hesitate to contact your doctor or gynecologist if you observe any of these warning signs:
- Your discharge turns green, bright yellow, or distinctly gray.
- You notice a persistent bad scent (like fish, decay, or yeast).
- You experience persistent vaginal itching, vulvar swelling, or deep redness.
- Urinating or sexual intimacy feels burning or painful.
- You have unexplained bleeding or bloody staining outside of your normal period window.

### 4. Golden Rules for Protecting Vaginal Microbiome
Your vagina is a wonderfully complex, self-cleaning organ. To keep its pH balanced:
1. **Never Douche:** Washing inside the vagina with water, shower gels, or feminine washes flushes out healthy lactobacilli, creating a perfect space for yeast and BV. Use only water on the external vulva.
2. **Wear Breathable Fabrics:** Make 100% organic cotton underwear your standard. Synthetics trap moisture and heat, paving the way for fungal overgrowths.
3. **Avoid Fragranced Items:** Scented liners, perfumed body washes, and feminine wipes are highly irritating and disrupt your vaginal microbiome.`
  }
];
