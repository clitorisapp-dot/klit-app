import { PhaseData, SymptomRelief } from './types';

export const CYCLE_PHASES_DATA_EN: Record<string, PhaseData> = {
  menstruation: {
    id: 'menstruation',
    title: 'Winter: Menstruation Phase',
    subtitle: 'A Time for Reflection, Cleansing, and Rest',
    days: 'Days 1 - 5',
    colorHex: '#F43F5E',
    accentColor: 'rose',
    bgGradient: 'from-rose-500/10 to-rose-500/5 dark:from-rose-950/20 dark:to-transparent',
    summary: 'Estrogen and progesterone levels are at their lowest as the uterine lining sheds. The body undergoes deep renewal. Energy levels bottom out, the immune system becomes sensitive, and the biological need for recovery peaks.',
    hormones: 'Estrogen and Progesterone are very low. Energy, muscle strength, and systemic immunity are at minimum baseline.',
    nutrition: {
      toEat: [
        {
          name: 'Iron-Rich Superfoods',
          benefit: 'Replenishes systemic iron stores lost due to bleeding.',
          icon: '🥩',
          reasons: 'Red meat, turkey, spinach, chard, dark leafy greens, and lentils. Top with squeezed lemon (Vitamin C) to maximize iron absorption.'
        },
        {
          name: 'Cramp-Relieving Magnesium',
          benefit: 'Relaxes smooth muscles to alleviate menstrual cramping.',
          icon: '🍫',
          reasons: 'Dark chocolate (70%+ cocoa), raw pumpkin seeds, almonds, bananas, and quinoa are exceptional bioavailable sources of magnesium.'
        },
        {
          name: 'Anti-Inflammatory Omega-3s',
          benefit: 'Blocks uterine inflammatory pathways to soothe acute pain.',
          icon: '🐟',
          reasons: 'Wild salmon, sardines, walnuts, flaxseed, and chia. Omega-3s competitively block prostaglandin pathways to alleviate pelvic contractions.'
        },
        {
          name: 'Warming Herbal Teas & Spices',
          benefit: 'Promotes pelvic warmth and relaxes uterine musculature.',
          icon: '☕',
          reasons: 'Fresh ginger, turmeric, fennel, chamomile, and yarrow tea. Clinical trials show ginger is as effective as ibuprofen for period pain relief.'
        }
      ],
      toAvoid: [
        {
          name: 'Caffeine (Coffee, black tea, energy drinks)',
          warning: 'Causes vasoconstriction, exacerbates abdominal cramps, and worsens breast tenderness.',
          alternative: 'Ginger-lemon infusion, Rooibos tea, or Chamomile-Lemon Balm tea.',
          icon: '☕',
          reasons: 'Caffeine constricts systemic blood vessels, reducing perfusion to the uterus. This starves smooth muscles of oxygen, making contractions more painful.'
        },
        {
          name: 'High Sodium (Process foods, processed meats)',
          warning: 'Aggravates cellular fluid retention, causing sore bloating and edema.',
          alternative: 'Season meals using dry mint, thyme, lemon juice, sumac, or organic vinegar.',
          icon: '🧂',
          reasons: 'Processed chips, soy sauce, and canned foods are loaded with sodium. High levels trigger cyclic bloating, breast swelling, and heavy abdomen feeling.'
        },
        {
          name: 'Refined Sugars & Processed Pastries',
          warning: 'Destabilizes glycemic levels, triggering sudden mood drops and feeding prostaglandin inflammation.',
          alternative: 'Baked banana oatmeal cookies, natural dates filled with sugar-free peanut butter, or baked apples with cinnamon.',
          icon: '🍩',
          reasons: 'Refined sweets trigger severe sugar spikes and deep crashes. This crash fuels chronic fatigue, heightens emotional PMS, and feeds pain pathways.'
        }
      ],
      recipes: [
        {
          name: 'Warming Ginger-Banana Oatmeal Bowl',
          type: 'Kahvaltı',
          ingredients: [
            '4 tbsp rolled oats',
            '1 cup unsweetened almond or hazelnut milk',
            '1/2 ripe banana (potassium-rich)',
            '1/2 tsp fresh grated ginger (uterine relief)',
            '1 tsp raw cacao nibs (magnesium)',
            '1 tbsp raw pumpkin seeds'
          ],
          steps: [
            'Combine oats, grated ginger, and almond milk in a small saucepan.',
            'Simmer on low-medium heat, stirring continuously, until a thick porridge forms.',
            'Transfer to a dining bowl. Garnish with banana slices, warming cinnamon, cacao nibs and raw seeds to serve.'
          ],
          icon: '🥣'
        },
        {
          name: 'Pan-Seared Salmon over Lemon Spinach & Lentils',
          type: 'Ana Yemek (Öğle / Akşam)',
          ingredients: [
            '1 wild salmon fillet (precious omega-3s)',
            '1/2 cup pre-boiled green lentils (iron)',
            '2 cups fresh baby spinach leaves',
            '1 garlic clove & 1/4 onion, finely chopped',
            'Squeeze of fresh lemon juice, 1 tsp extra virgin olive oil'
          ],
          steps: [
            'Lightly season salmon, sear in a ceramic pan or bake at 180°C for 15 minutes.',
            'In a non-stick pan, lightly sauté chopped onion and garlic in olive oil.',
            'Add boiled lentils and spinach leaves. Toss until spinach wilt (about 2 minutes).',
            'Serve warm next to the hot salmon. Drizzle fresh lemon juice right before eating for peak iron uptake.'
          ],
          icon: '🐟'
        },
        {
          name: 'Soothing Chamomile & Cocoa Cacao Ritual',
          type: 'Ara Öğün veya Bitki Çayı',
          ingredients: [
            '1 cup hot brewed organic chamomile tea',
            '2 organic Medjool dates (split and filled with raw walnuts)',
            '1 square dark chocolate (85%+ cacao)'
          ],
          steps: [
            'Brew a mug of hot chamomile tea to calm pelvic reflexes.',
            'Remove pits from dates and stuff them with halves of fresh walnuts.',
            'Enjoy the dates and chocolate alongside the warm tea, slowly chewing to encourage absolute relaxation.'
          ],
          icon: '☕'
        }
      ]
    },
    exercise: {
      toDo: [
        {
          name: 'Gentle Grounding Walk',
          duration: '20 - 30 Minutes',
          intensity: 'Düşük',
          benefit: 'Stimulates uterine perfusion to dissipate cramping.',
          instructions: [
            'Choose flat surfaces, avoiding steep hills or rough paths.',
            'Walk at a comfortable, relaxing pace focusing on slow nasal breaths.',
            'Keep your posture upright to allow full diaphragm contractions.'
          ],
          icon: '🚶'
        },
        {
          name: 'Restorative Yin Yoga & Stretch',
          duration: '15 - 25 Minutes',
          intensity: 'Düşük',
          benefit: 'Releases muscular strain from lower back, hips, and pelvic ligaments.',
          instructions: [
            'Child\'s Pose: Rest your forehead on the mat, sitting on your heels while extending your arms forward.',
            'Butterfly Pose: Join soles of feet, letting knees fall open to decompress pelvic load.',
            'Happy Baby Pose: Lie on your back, grab the outer edges of your feet, and gently rock to soothe your sacral spine.'
          ],
          icon: '🧘'
        }
      ],
      toAvoid: [
        {
          name: 'High-Impact Cardio & HIIT Classes',
          warning: 'Increases systemic stress hormones, exacerbating fatigue and blood loss.',
          reasons: 'High-intensity workouts trigger cortisol spikes when your baseline energy is lowest. This exhausts adrenals, compromises immunity, and intensifies uterine cramps.',
          safeAlternative: 'Slightly paced walks or restorative flexibility poses.',
          icon: '🏃‍♀️'
        }
      ]
    },
    shoppingList: ['Iron-rich Red Meat', 'Wild Salmon', 'Baby Spinach', 'Lentils', 'Dark Chocolate (80%+)', 'Pumpkin Seeds', 'Fresh Ginger', 'Chamomile Tea', 'Bananas', 'Avocados']
  },
  follicular: {
    id: 'follicular',
    title: 'Spring: Follicular Phase',
    subtitle: 'Rebirth, Creativity, and Rising Strength',
    days: 'Days 6 - 13',
    colorHex: '#EC4899',
    accentColor: 'pink',
    bgGradient: 'from-pink-500/10 to-pink-500/5 dark:from-pink-950/20 dark:to-transparent',
    summary: 'As the pituitary gland secretes follicle-stimulating hormone (FSH), estrogen levels steadily rise to thicken the uterine lining. Metabolism is efficient, mood and cognitive clarity flourish, and physical energy increases daily.',
    hormones: 'Estrogen rising steadily, testosterone at optimal ratios. Energy and physical power are high.',
    nutrition: {
      toEat: [
        {
          name: 'Cruciferous Vegetables',
          benefit: 'Supports liver detoxification of excess estrogen.',
          icon: '🥦',
          reasons: 'Broccoli, cauliflower, brussels sprouts, and cabbage. These contain Indole-3-Carbinol (I3C), helping the liver process hormone pathways smoothly.'
        },
        {
          name: 'Fermented Foods (Probiotics)',
          benefit: 'Keeps the gut microbiome (estrobolome) healthy.',
          icon: '🥛',
          reasons: 'Home-brewed kefir, yogurt, sauerkraut, and kombucha. A healthy gut ensures processed hormones are excreted instead of being reabsorbed.'
        },
        {
          name: 'Complex Carbohydrates & Seeds',
          benefit: 'Supplies steady glycogen for rising workout efficiency.',
          icon: '🌾',
          reasons: 'Quinoa, buckwheat, oats, and sprouted seeds. Flax and pumpkin seeds supply vital phytoestrogens and zinc to support follicle selection.'
        }
      ],
      toAvoid: [
        {
          name: 'Heavy Alcohol & Cocktails',
          warning: 'Strains liver filtering pathways, leading to estrogen dominance and PMS.',
          alternative: 'Sparkling water with fresh lime juice, mint leaves, and a slice of cucumber.',
          icon: '🍹',
          reasons: 'The liver is busy processing rising estrogen. Alcohol prioritizes toxin filtration, temporarily stopping estrogen clearance and causing dramatic mood swings.'
        },
        {
          name: 'Highly Processed Soy Isolate',
          warning: 'Contains highly concentrated phytoestrogens that can disrupt natural endocrine pathways.',
          alternative: 'Organic legumes, wild-caught fish, organic poultry, or clean tempeh.',
          icon: '🍢',
          reasons: 'Industrial soy isolates and heavily processed soy foods mimic estrogen in a highly potent form, binding too heavily to hormone receptors.'
        }
      ],
      recipes: [
        {
          name: 'Estrogen-Balancing Green Probiotic Smoothie',
          type: 'Kahvaltı',
          ingredients: [
            '1 cup natural unsweetened kefir',
            '1/2 green apple (quercetin antioxidant)',
            '1 handful organic baby spinach',
            '1 tbsp freshly ground flaxseed (phytoestrogens)',
            'Squeeze of fresh lime juice'
          ],
          steps: [
            'Add kefir, spinach, apple, lime, and ground seeds into a high-speed blender.',
            'Blend for 1-2 minutes until beautifully silky and uniform.',
            'Drink immediately to flood your digestive tract with healthy flora and support liver pathways.'
          ],
          icon: '🥤'
        },
        {
          name: 'Detoxifying Steamed Broccoli & Garlic Chicken',
          type: 'Ana Yemek (Öğle / Akşam)',
          ingredients: [
            '200 gr organic diced chicken breast or lean beef',
            '2 cups broccoli florets (active DIM)',
            '1 cup sliced carrot & 2 garlic cloves, crushed',
            '1 tbsp cold-pressed olive oil, herbs'
          ],
          steps: [
            'Gently pan-sear chicken or beef in olive oil with garlic until golden.',
            'Steam broccoli florets and carrot slices until vibrant green and slightly crisp (about 6 minutes).',
            'Toss steamed veggies with the cooked protein, adding sea salt and fresh herbs to serve.'
          ],
          icon: '🥦'
        },
        {
          name: 'Revitalizing Matcha Ceremony',
          type: 'Ara Öğün veya Bitki Çayı',
          ingredients: [
            '1 tsp premium ceremonial matcha powder',
            '1/2 cup warm water (80C, not boiling)',
            '1/2 cup warm light oat milk or coconut milk',
            '1/2 tsp pure honey'
          ],
          steps: [
            'Sift matcha powder into your ceremonial bowl. Pour warm water over it.',
            'Whisk quickly in a zigzag motion using a bamboo whisk until a rich froth develops.',
            'Heat the plant milk and pour it over the frothed matcha. Stir in raw honey to taste.'
          ],
          icon: '🍵'
        }
      ]
    },
    exercise: {
      toDo: [
        {
          name: 'Strength Training / Weightlifting',
          duration: '40 - 50 Minutes',
          intensity: 'Yüksek',
          benefit: 'Builds lean muscle mass efficiently during peak anabolic estrogen phase.',
          instructions: [
            'Warm up with 5 minutes of active mobility exercises.',
            'Focus on compound lower body movements: squats, deadlifts, and hip thrusts.',
            'Gradually increase weights, maintaining strict technique.'
          ],
          icon: '🏋️'
        },
        {
          name: 'Medium-to-High Intensity Pilates',
          duration: '35 - 45 Minutes',
          intensity: 'Orta',
          benefit: 'Challenges core stabilizers and improves overall flexibility.',
          instructions: [
            'Focus on abdominal series, bridge exercises, and plank variations.',
            'Synchronize muscular contractions with deep diaphragmatic breathing.',
            'Allow only short rests between muscle-burning sets.'
          ],
          icon: '🤸'
        }
      ],
      toAvoid: [
        {
          name: 'Strict, Unmodulated Endurance Cardio',
          warning: 'Can cause muscle tissue breakdown when not matched with enough food.',
          reasons: 'Long-distance workouts without proper nutrition can catabolize lean tissue. Your muscles are primed to build right now, so do not over-exhaust them with excessive cardio.',
          safeAlternative: 'Compound resistance workouts mixed with short, powerful interval sprints.',
          icon: '🚴'
        }
      ]
    },
    shoppingList: ['Broccoli', 'Organic Kefir', 'Organic Chicken Breast', 'Matcha Green Tea', 'Zucchini', 'Carrots', 'Green Apples', 'Flaxseed', 'Rolled Oats', 'Kimchi']
  },
  ovulatory: {
    id: 'ovulatory',
    title: 'Summer: Ovulatory Phase',
    subtitle: 'Magnetism, Energy, and Vitality Peak',
    days: 'Day 14',
    colorHex: '#F59E0B',
    accentColor: 'amber',
    bgGradient: 'from-amber-500/10 to-amber-500/5 dark:from-amber-950/20 dark:to-transparent',
    summary: 'Estrogen peaks, triggering sudden Luteinizing Hormone (LH) surge to release the mature egg. High testosterone maximizes energy, boosts lipolysis, and prompts exceptional social confidence and peak physical stamina.',
    hormones: 'Estrogen and Testosterone peak. Energy, body temperature, and cellular repair processes are at their absolute master levels.',
    nutrition: {
      toEat: [
        {
          name: 'Fresh Raw Veggies & Fruits',
          benefit: 'Supplies enzymes and active antioxidants to protect egg health.',
          icon: '🥗',
          reasons: 'Berry fruits (blueberries, raspberries), cucumbers, celery, and colorful bell peppers. High antioxidants neutralize cellular free radicals.'
        },
        {
          name: 'Selenium-Rich Superfoods',
          benefit: 'Supports active follicle development and thyroid pathways.',
          icon: '🧅',
          reasons: 'Brazil nuts, raw garlic, organic eggs, and lean turkey. Selenium is critical in cellular signaling during egg release.'
        },
        {
          name: 'Healthy Monounsaturated Fats',
          benefit: 'Assists natural hormone transport and cellular integrity.',
          icon: '🥑',
          reasons: 'Avocados, extra virgin olive oil, walnuts, and toasted sesame. Good fats support cholesterol synthesis, the mother of sex hormones.'
        }
      ],
      toAvoid: [
        {
          name: 'Heavy Creamy Sauces & Fried Foods',
          warning: 'Increases liver burden, slowing down the excretion of estrogen and potentially triggering severe bloating.',
          alternative: 'Steamed or raw fresh selections with olive oil and squeezed lemon.',
          icon: '🍟',
          reasons: 'With estrogen at its peak, the liver is working hard. Saturated fats and fried foods overwhelm liver enzymes, triggering hormonal congestion.'
        },
        {
          name: 'Excessive Red Meat (Every meal)',
          warning: 'Can worsen pre-period cramps by driving up bad prostaglandin pathways.',
          alternative: 'Lighter proteins like wild salmon, sea bass, skinless chicken, or turkey.',
          icon: '🥩',
          reasons: 'Too much red meat introduces arachidonic acid, driving up inflammatory prostaglandins that can make the upcoming luteal cramps worse.'
        }
      ],
      recipes: [
        {
          name: 'Antioxidant Berry-Chia Hydration Cup',
          type: 'Kahvaltı',
          ingredients: [
            '3 tbsp chia seeds',
            '1 cup organic coconut water or light coconut milk',
            '1/2 cup fresh wild blueberries (egg quality)',
            '1 tbsp raw pumpkin seeds',
            'Slices of fresh organic strawberries'
          ],
          steps: [
            'Mix chia seeds and coconut water in a mason jar. Stir thoroughly.',
            'Let set in the fridge for 3 hours or overnight until it turns into a thick pudding.',
            'Stir well, layer with fresh berries and top with raw seeds before enjoying.'
          ],
          icon: '🍧'
        },
        {
          name: 'Mediterranean Zesty Turkey & Bell Pepper Stir-Fry',
          type: 'Ana Yemek (Öğle / Akşam)',
          ingredients: [
            '200 gr lean minced turkey (selenium-rich)',
            '1 yellow & 1 red bell pepper, thinly sliced',
            '1 handful fresh parsley & 1 garlic clove',
            '1 tbsp cold-pressed olive oil, dash of black pepper'
          ],
          steps: [
            'Sauté turkey and crushed garlic in olive oil until fully cooked.',
            'Add bell pepper strips, keeping them slightly crunchy to retain Vitamin C.',
            'Top with chopped fresh parsley and pepper before serving.'
          ],
          icon: '🍢'
        },
        {
          name: 'Cooling Hibiscus-Rosehip Iced Infusion',
          type: 'Ara Öğün veya Bitki Çayı',
          ingredients: [
            '1 tbsp organic dried hibiscus petals',
            '1 tsp wild dried rosehips',
            '2 cups hot water',
            'Breeze of mint leaves & lime wheel, ice cubes'
          ],
          steps: [
            'Brew hibiscus and rosehip in boiling water for 12 minutes.',
            'Strain and discard solids. Let cool to room temperature, then chill in the fridge.',
            'Serve with ice cubes, mint leaves, and a slice of lime for a refreshing treat.'
          ],
          icon: '🥤'
        }
      ]
    },
    exercise: {
      toDo: [
        {
          name: 'High-Intensity Interval Training (HIIT)',
          duration: '25 - 35 Minutes',
          intensity: 'Yüksek',
          benefit: 'Maximized cardio endurance burns stubborn fat stores efficiently.',
          instructions: [
            'Cycle through 30 seconds of high efforts followed by 30 seconds of active rest.',
            'Incorporate bodyweight exercises: high knees, mountain climbers, and squats.',
            'Avoid over-exerting; finish before your performance details degrade.'
          ],
          icon: '⚡'
        },
        {
          name: 'Power Vinyasa Flow & Sculpt',
          duration: '30 - 45 Minutes',
          intensity: 'Yüksek',
          benefit: 'Improves muscular endurance and strengthens pelvic floor stabilizers.',
          instructions: [
            'Flow quickly between warrior poses, side planks, and core balances.',
            'Coordinate movements to deep, paced ujjayi breathing.',
            'Cool down with a 5-minute passive stretch at the end of the session.'
          ],
          icon: '🧘'
        }
      ],
      toAvoid: [
        {
          name: 'Excessive Joint/Ligament Stretching',
          warning: 'Increased risk of joint instability due to rising relaxin levels.',
          reasons: 'Estrogen peaks can make ligaments slightly more lax, temporarily reducing structural stability. Avoid pushing past your normal range of motion during deep stretches.',
          safeAlternative: 'Paced muscle-building poses or moderate flexibility routines.',
          icon: '🛑'
        }
      ]
    },
    shoppingList: ['Wild Blueberries', 'Bell Peppers', 'Lean Ground Turkey', 'Avocados', 'Brazil Nuts', 'Celery', 'Cucumbers', 'Hibiscus Tea', 'Fresh Mint', 'Asparagus']
  },
  luteal: {
    id: 'luteal',
    title: 'Autumn: Luteal Phase',
    subtitle: 'Nurturing, Grounding, and Stabilizing',
    days: 'Days 15 - 28',
    colorHex: '#8B5CF6',
    accentColor: 'indigo',
    bgGradient: 'from-indigo-500/10 to-indigo-500/5 dark:from-indigo-950/20 dark:to-transparent',
    summary: 'The empty follicle transforms into the corpus luteum, secreting progesterone to support a potential pregnancy. Metabolism increases, thyroid demands rise, and sleep quality requires extra care. If no fertilization occurs, hormones fall, triggering PMS.',
    hormones: 'Progesterone peaks then falls, estrogen declines. Energy and GABA-receptor sensitivity fluctuate.',
    nutrition: {
      toEat: [
        {
          name: 'Complex Carbohydrates',
          benefit: 'Stabilizes blood sugar and prevents intense sweet cravings.',
          icon: '🍠',
          reasons: 'Sweet potatoes, pumpkin, butternut squash, oats, and brown rice. These digest slowly, providing steady glucose to support thyroid pathways.'
        },
        {
          name: 'Serotonin-Boosting Foods',
          benefit: 'Supports positive mood and improves sleep quality naturally.',
          icon: '🍌',
          reasons: 'Bananas, wild walnuts, dark poultry, and raw cocoa. Rich in tryptophan and Vitamin B6 to help synthesize serotonin.'
        },
        {
          name: 'Calming Herbal Infusions',
          benefit: 'Calms nerves to reduce pre-period anxiety.',
          icon: '🍵',
          reasons: 'Lemon balm, chamomile, dandelion root, and raspberry leaf. These help clear excess fluids and soothe pelvic congestion.'
        }
      ],
      toAvoid: [
        {
          name: 'Refined Sugar & Candy',
          warning: 'Triggers severe insulin spikes and crashes, worsening fatigue, mood swings, and bloating.',
          alternative: 'Roasted cinnamon pumpkin slices, baked apple wedges, or dark chocolate (85%).',
          icon: '🍫',
          reasons: 'Blood sugar is highly sensitive now. Sweets cause massive glucose spikes, triggering cortisol release and leading to mood drops, insomnia, and acne.'
        },
        {
          name: 'Hidden Trans Fats & Chips',
          warning: 'Increases systemic inflammation, worsening menstrual pain and cramping.',
          alternative: 'Raw walnuts, baked pumpkin seeds, or toasted seaweed snacks.',
          icon: '🍕',
          reasons: 'Processed vegetable oils generate inflammatory prostaglandins. This directly intensifies upcoming period pain and uterine cramps.'
        }
      ],
      recipes: [
        {
          name: 'Progesterone-Enhancing Creamy Pumpkin Soup',
          type: 'Ana Yemek (Öğle / Akşam)',
          ingredients: [
            '2 cups peeled diced pumpkin (vitamin-dense)',
            '1 small raw sweet potato, cubed',
            '1 cup sugar-free light coconut milk',
            '1/2 tsp ground turmeric & 1 minced garlic clove',
            '1 tbsp raw pumpkin seeds (zinc & magnesium)'
          ],
          steps: [
            'Boil pumpkin, sweet potato, and garlic in a small amount of water until tender.',
            'Pour in the coco milk, turmeric, sea salt, and a pinch of black pepper.',
            'Puree using an immersion blender until velvety smooth. Serve hot, topped with toasted pumpkin seeds.'
          ],
          icon: '🥣'
        },
        {
          name: 'L-Tryptophan Peanut Butter & Banana Oatmeal',
          type: 'Kahvaltı',
          ingredients: [
            '4 tbsp rolled oats, 1 cup plant milk',
            '1/2 sweet banana, sliced (B6-rich)',
            '1 tbsp unsweetened peanut or almond butter',
            '1 tsp dark raw cacao nibs (natural magnesium)'
          ],
          steps: [
            'Simmer oats and milk on low heat until fully cooked and creamy.',
            'Pour into a bowl, arrange banana slices on top.',
            'Add a spoonful of creamy peanut butter and raw cacao nibs for a satisfying breakfast.'
          ],
          icon: '🥣'
        },
        {
          name: 'Serotonin-Spiking Warm Golden Milk',
          type: 'Ara Öğün veya Bitki Çayı',
          ingredients: [
            '1 cup warm almond or hazelnut milk',
            '1 tsp premium pure turmeric powder',
            '1/2 tsp ground cinnamon (prevents cravings)',
            '1/4 tsp ginger powder, pinch of black pepper',
            '1 tsp raw organic honey'
          ],
          steps: [
            'Whisk warm milk with turmeric, cinnamon, ginger, and black pepper in a small pot.',
            'Heat gently without boiling, whisking until thoroughly mixed.',
            'Pour into your favorite mug, let cool slightly, and stir in raw honey before sipping.'
          ],
          icon: '🥛'
        }
      ]
    },
    exercise: {
      toDo: [
        {
          name: 'Calming Hatha/Restorative Yoga',
          duration: '30 - 40 Minutes',
          intensity: 'Düşük',
          benefit: 'Soothes nervous system activation to help manage PMS mood drops.',
          instructions: [
            'Focus on slow, steady grounding postures: forward folds and twists.',
            'Incorporate deep chest breathing to help quiet your mind.',
            'Use yoga blocks or pillows under your knees for maximum comfort.'
          ],
          icon: '🧘'
        },
        {
          name: 'Paced Steady-State Jogging/Walks',
          duration: '25 - 35 Minutes',
          intensity: 'Orta',
          benefit: 'Sweats out excess sodium safely while maintaining high tissue oxygen.',
          instructions: [
            'Jog or power walk at a conversational pace.',
            'Stay well-hydrated, keeping body temperature stable.',
            'Stop immediately if you feel dizzy or unusually fatigued.'
          ],
          icon: '🏃‍♀️'
        }
      ],
      toAvoid: [
        {
          name: 'Exhausting HIIT & Heavy Lifting Sets',
          warning: 'Triggers excessive cortisol release and makes muscle breakdown more likely.',
          reasons: 'In late Luteal, body temperature runs higher and joints are more vulnerable. Over-exerting triggers cortisol levels, which can worsen exhaustion, insomnia, and mood crashes.',
          safeAlternative: 'Steady jogs, Pilates, or restorative flexibility drills.',
          icon: '🏋️'
        }
      ]
    },
    shoppingList: ['Sweet Potatoes', 'Butternut Squash', 'Bananas', 'Peanut Butter', 'Raw Walnuts', 'Dandelion Tea', 'Melisa Tea', 'Cocoa Powder', 'Sprouts', 'Dates']
  }
};

export const SYMPTOMS_RELIEF_DATA_EN: SymptomRelief[] = [
  {
    id: 'cramps',
    name: 'Abdominal Cramps & Pain',
    icon: '🤸',
    explanation: 'Under the influence of rising prostaglandins, the uterine walls contract to shed tissue, which can spark painful cramping. We need to encourage circulation and relax pelvic tension.',
    exerciseRelief: {
      name: 'Yin Yoga / Child\'s Pose',
      description: 'Resting your hips on your heels and folding forward decompresses tension in your sacral joints and pelvic floor to encourage blood flow.',
      icon: '🧘'
    },
    nutritionRelief: {
      name: 'Ginger & Dark Chocolate',
      description: 'Ginger acts as a natural anti-inflammatory to soothe prostaglandin action, while magnesium in dark chocolate relaxes contracted smooth muscles.',
      icon: '🍫'
    }
  },
  {
    id: 'fatigue',
    name: 'Severe Exhaustion & Fatigue',
    icon: '😴',
    explanation: 'Falling estrogen and lower iron stores can deplete cellular oxygen delivery, causing continuous yawning and feelings of heavy physical fatigue.',
    exerciseRelief: {
      name: 'Oxygen-Rich Grounding Walk',
      description: 'A 20-minute gentle outdoor walk floods your lungs with oxygen, helping to distribute clean energy across sleepy organ groups.',
      icon: '🚶'
    },
    nutritionRelief: {
      name: 'Lemon Lemony Lentils / Ground Beef',
      description: 'Combining iron-dense foods with fresh Vitamin C (lemon juice) speeds up red-blood-cell oxygen carrying capacity to beat fatigue.',
      icon: '🥩'
    }
  },
  {
    id: 'bloating',
    name: 'Bloating & Fluid Retention',
    icon: '🎈',
    explanation: 'Shifting progesterone ratios in your late luteal phase makes cells retain excess sodium, leading to cyclic bloating and swelling.',
    exerciseRelief: {
      name: 'Fluid-Regulating Cycling or Swim',
      description: 'Gentle cycling or swimming pumps blood back to your heart without adding heavy joint pressure, stimulating sluggish lymphatic flow.',
      icon: '🏊'
    },
    nutritionRelief: {
      name: 'Dandelion Tea & Cucumber Water',
      description: 'Dandelion acts as a natural diuretic to filter extra sodium, while potassium in cucumbers flushes out stored water.',
      icon: '🥒'
    }
  },
  {
    id: 'acne',
    name: 'Hormonal Acne & Breakouts',
    icon: '😶',
    explanation: 'As estrogen declines before your period, corporate testosterone becomes dominant, triggering excess sebum (oil) production in skin pores.',
    exerciseRelief: {
      name: 'Slightly Sweat Sweaty Workout & Prompt Shower',
      description: 'Sweat helps flush out tikked pores, but you must wash your face immediately afterward to keep the oil from setting.',
      icon: '🤸'
    },
    nutritionRelief: {
      name: 'Cruciferous Greens & Pumpkin Seeds',
      description: 'Broccoli supports liver filtering of estrogen, while zinc in pumpkin seeds controls excess sebum production to soothe breakouts.',
      icon: '🥦'
    }
  },
  {
    id: 'anxiety',
    name: 'Premenstrüel Tension & Anxiety',
    icon: '😰',
    explanation: 'Progesterone withdrawal can affect GABA receptivity in your brain, causing anxiety, moodiness, and sudden emotional unrest.',
    exerciseRelief: {
      name: 'Deep Diaphragmatic Breath & Meditation',
      description: 'Extended mindful breathing tones the vagus nerve, calming your sympathetic nervous system to slow down a racing pulse.',
      icon: '🧘'
    },
    nutritionRelief: {
      name: 'Bananas, Walnuts & Lemon Balm Tea',
      description: 'Vitamin B6 in bananas and walnuts supports serotonin production, while lemon balm tea calms sensory excitability.',
      icon: '🍵'
    }
  },
  {
    id: 'cravings',
    name: 'Sweet Cravings & Food Spikes',
    icon: '🍫',
    explanation: 'Basal metabolism runs 100-200 calories faster now, while insulin sensitivity naturally lowers, prompting cravings.',
    exerciseRelief: {
      name: 'Resistance-Band Muscle Activation',
      description: 'Light resistance work opens glucose gates in muscle tissues, helping to naturally stabilize insulin levels and silence sugar cravings.',
      icon: '🏋️'
    },
    nutritionRelief: {
      name: 'Cinnamon Pumpkin / Sweet Potato Porridge',
      description: 'Cinnamon helps control insulin spikes, while slow-digesting carbs in pumpkin supply steady glucose to keep you full.',
      icon: '🍠'
    }
  }
];
