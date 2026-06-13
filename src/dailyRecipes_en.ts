import { RecipeItem, CyclePhaseType } from './types';

// Pool A for Menstruation (Even Days)
const menstruationPoolA: RecipeItem[] = [
  {
    name: 'Warming Ginger & Cinnamon Oatmeal',
    type: 'Kahvaltı',
    ingredients: [
      '4 tbsp rolled oats',
      '1 cup unsweetened almond or hazelnut milk',
      '1/2 ripe banana (potassium source)',
      '1 tsp cinnamon (stabilizes blood sugar)',
      '1 tbsp chia or ground flaxseed',
      '1/2 tsp fresh grated ginger'
    ],
    steps: [
      'Combine oats, grated ginger, and almond milk in a small saucepan.',
      'Simmer on low heat, stirring continuously, until a thick porridge forms.',
      'Transfer to a bowl. Garnish with banana slices, cinnamon, and chia seeds before eating.'
    ],
    icon: '🥣',
    recipeLink: 'https://yemek.com/tarif/yulaf-lapasi/',
    sourceName: 'Yemek.com'
  },
  {
    name: 'Iron Booster Sautéed Spinach with Lentils',
    type: 'Ana Yemek (Öğle / Akşam)',
    ingredients: [
      '500g fresh baby spinach',
      '1/2 cup boiled green lentils',
      '1 medium onion and 1 minced garlic clove',
      '2 tbsp extra virgin olive oil',
      'Squeeze of 1/2 fresh lemon to multiply iron absorption',
      'A pinch of sea salt and black pepper'
    ],
    steps: [
      'Sauté the finely chopped onion and garlic in olive oil until aromatic.',
      'Add washed spinaches and cook for 2-3 minutes until wilted.',
      'Add boiled lentils and cook on low heat for 5 minutes.',
      'Squeeze fresh lemon over the dish right before serving (Vitamin C maximizes iron uptake).'
    ],
    icon: '🥬',
    recipeLink: 'https://www.nefisyemektarifleri.com/ispanak-yemegi-tarifi/',
    sourceName: 'Nefis Yemek Tarifleri'
  },
  {
    name: 'Muscle Relaxing Fresh Ginger & Cinnamon Tea',
    type: 'Ara Öğün veya Bitki Çayı',
    ingredients: [
      '3-4 thin slices of fresh ginger',
      '1 cinnamon stick',
      '1 fresh lemon slice',
      '1 tsp raw organic honey',
      '2 cups hot water'
    ],
    steps: [
      'Add fresh ginger slices and cinnamon stick to a teapot or pot.',
      'Add 2 cups of boiling water, simmer on very low heat for 5 minutes.',
      'Remove from heat and let steep for 8-10 minutes.',
      'Strain into a cup. Once slightly cooled, add lemon slice and honey to enjoy.'
    ],
    icon: '☕',
    recipeLink: 'https://www.lezzet.com.tr/yemek-tarifleri/icecek-tarifleri/sicak-icecekler/taze-zencefil-cayi',
    sourceName: 'Lezzet.com.tr'
  }
];

// Pool B for Menstruation (Odd Days)
const menstruationPoolB: RecipeItem[] = [
  {
    name: 'Magnesium Pumpkin Seed Pancakes',
    type: 'Kahvaltı',
    ingredients: [
      '1 cup gluten-free oat flour',
      '1 small ripe banana',
      '1/2 cup almond milk or water',
      '2 tbsp crushed raw pumpkin seeds',
      '20g melted dark chocolate (80%+ cacao)'
    ],
    steps: [
      'Mash the ripe banana with a fork until smooth.',
      'Mix oat flour, mashed banana, and almond milk inside a bowl until a smooth batter forms.',
      'Pour small circles on a hot, non-stick pan and cook both sides.',
      'Serve topped with melted dark chocolate and crushed pumpkin seeds to boost magnesium.'
    ],
    icon: '🥞',
    recipeLink: 'https://yemek.com/tarif/yulafli-pankek/',
    sourceName: 'Yemek.com'
  },
  {
    name: 'Baked Salmon with Green Lentil Salad',
    type: 'Ana Yemek (Öğle / Akşam)',
    ingredients: [
      '1 salmon fillet (rich in omega-3)',
      '1/2 cup boiled green lentils',
      '1/2 bunch fresh arugula and 1/4 bunch dill',
      '1/2 grated carrot',
      'Dressing: 1 tbsp olive oil, apple cider vinegar, and fresh lemon'
    ],
    steps: [
      'Season salmon with salt, pepper, and olive oil, then bake at 180°C for 15-18 minutes.',
      'Mix boiled lentils, chopped arugula, dill, and grated carrot in a salad bowl.',
      'Whisk dressing ingredients, toss with the salad.',
      'Flake cooked salmon on top and serve.'
    ],
    icon: '🐟',
    recipeLink: 'https://www.lezzet.com.tr/yemek-tarifleri/balik-ve-deniz-urunleri/somon-tarifleri/firinlanmis-mercimekli-somon-salatasi',
    sourceName: 'Lezzet.com.tr'
  },
  {
    name: 'Calming Chamomile & Fennel Infusion',
    type: 'Ara Öğün veya Bitki Çayı',
    ingredients: [
      '1 tsp lightly crushed fennel seeds',
      '1 chamomile tea flower heads',
      '1 cup boiling water'
    ],
    steps: [
      'Lightly crush fennel seeds in a mortar to release precious aromatic oils.',
      'Put seeds and chamomile flower in a cup, pour boiling water over them.',
      'Cover and let steep for 8-10 minutes.',
      'Strain and sip slowly. Drink up to two cups a day to ease cramping.'
    ],
    icon: '🍵',
    recipeLink: 'https://www.lezzet.com.tr/yemek-tarifleri/icecek-tarifleri/sicak-icecekler/rezene-cayi-nasil-hazirlanir',
    sourceName: 'Lezzet.com.tr'
  }
];

// Pool A for Follicular (Even Days)
const follicularPoolA: RecipeItem[] = [
  {
    name: 'Avocado & Spinach Cell-Regenerating Omelet',
    type: 'Kahvaltı',
    ingredients: [
      '2 organic free-range eggs',
      '1/2 ripe avocado (healthy fats for hormone synthesis)',
      '1 handful fresh baby spinach leaves',
      '1 tbsp crumbled goat or curd cheese',
      '1 tsp cold-pressed olive oil'
    ],
    steps: [
      'Whisk eggs in a bowl with a pinch of sea salt.',
      'Sauté spinach in olive oil for 1-2 minutes until wilted, then pour in whisked eggs.',
      'Cook on low heat. Garnish with avocado slices and crumbled cheese before serving.'
    ],
    icon: '🍳',
    recipeLink: 'https://www.nefisyemektarifleri.com/avokadolu-omlet-tarifi/',
    sourceName: 'Nefis Yemek Tarifleri'
  },
  {
    name: 'Steamed Broccoli & Carrots with Yogurt Dressing',
    type: 'Ana Yemek (Öğle / Akşam)',
    ingredients: [
      '300g broccoli florets (active DIM for estrogen metabolism)',
      '2 medium carrots, sliced',
      '1/2 cup organic probiotic yogurt or kefir',
      '1 minced garlic clove',
      '1 tbsp extra virgin olive oil'
    ],
    steps: [
      'Steam broccoli florets and carrot slices for 6-8 minutes until crisp-tender.',
      'Transfer steamed vegetables to a salad bowl.',
      'Whisk yogurt, garlic, olive oil, and salt until smooth. Drizzle over vegetables and toss.'
    ],
    icon: '🥦',
    recipeLink: 'https://yemek.com/tarif/kefir-soslu-brokoli-salatasi/',
    sourceName: 'Yemek.com'
  },
  {
    name: 'Estrogen-Balancing Green Probiotic Smoothie',
    type: 'Ara Öğün veya Bitki Çayı',
    ingredients: [
      '1 cup fresh unsweetened kefir',
      '1/2 green apple (quercetin antioxidant)',
      '4-5 fresh baby spinach leaves',
      '1 tsp ground flaxseed',
      '1/4 tsp fresh grated ginger'
    ],
    steps: [
      'Add kefir, green apple, spinach, flaxseeds, and ginger into a blender.',
      'Blend on high speed for 1-2 minutes until completely smooth.',
      'Enjoy this refreshing drink to support thyroid and liver clearance of estrogen.'
    ],
    icon: '🥤',
    recipeLink: 'https://yemek.com/tarif/yesil-smoothie/',
    sourceName: 'Yemek.com'
  }
];

// Pool B for Follicular (Odd Days)
const follicularPoolB: RecipeItem[] = [
  {
    name: 'Fiber-Rich Blueberry & Quinoa Breakfast Bowl',
    type: 'Kahvaltı',
    ingredients: [
      '1/2 cup well-washed quinoa',
      '1 cup unsweetened almond or coconut milk',
      '4-5 fresh strawberries, sliced',
      '2 tbsp raw pumpkin seeds',
      '1 tsp raw organic honey'
    ],
    steps: [
      'Bring quinoa and almond milk to a boil in a small saucepan.',
      'Reduce heat to low, cover, and cook for 12-15 minutes until milk is completely absorbed.',
      'Let cool slightly, transfer to a bowl, and top with strawberries, pumpkin seeds, and a drizzle of honey.'
    ],
    icon: '🥣',
    recipeLink: 'https://yemek.com/tarif/kinoa-lapasi/',
    sourceName: 'Yemek.com'
  },
  {
    name: 'Golden-Spiced Chicken & Zucchini Stir-Fry',
    type: 'Ana Yemek (Öğle / Akşam)',
    ingredients: [
      '300g organic chicken breast, cubed',
      '1 red and 1 green bell pepper, sliced',
      '1 small zucchini, sliced',
      '1 tsp white sesame seeds',
      '1 garlic clove, grated ginger, and olive oil'
    ],
    steps: [
      'Sauté chicken breast in olive oil with garlic and ginger on high heat.',
      'Add sliced bell peppers and zucchini once chicken is mostly cooked.',
      'Stir-fry until vegetables are crisp-tender. Sprinkle white sesame seeds on top and serve hot.'
    ],
    icon: '🍗',
    recipeLink: 'https://www.nefisyemektarifleri.com/tavuk-sote-tarifi/',
    sourceName: 'Nefis Yemek Tarifleri'
  },
  {
    name: 'Antioxidant Matcha Latte',
    type: 'Ara Öğün veya Bitki Çayı',
    ingredients: [
      '1 tsp ceremonial matcha powder',
      '1/2 cup warm water (80°C, not boiling)',
      '1/2 cup warm coconut or oat milk',
      '1/2 tsp honey'
    ],
    steps: [
      'Add matcha powder to a bowl, pour 80°C water on it.',
      'Whisk rapidly with a bamboo whisk (chasen) in a zigzag motion until a frothy layer forms.',
      'Add warm plant milk to frothed matcha. Sweeten with a touch of honey if desired.'
    ],
    icon: '🍵',
    recipeLink: 'https://www.lezzet.com.tr/yemek-tarifleri/icecek-tarifleri/sicak-icecekler/matcha-cayinin-faydalari-ve-yapilisi',
    sourceName: 'Lezzet.com.tr'
  }
];

// Pool A for Ovulatory (Even Days)
const ovulatoryPoolA: RecipeItem[] = [
  {
    name: 'Antioxidant Blueberry-Chia Pudding',
    type: 'Kahvaltı',
    ingredients: [
      '3 tbsp chia seeds (rich in prebiotic fiber)',
      '1 cup coconut or almond milk',
      '1 handful fresh blueberries (egg development support)',
      '1 tbsp raw pumpkin seeds',
      '1/2 banana, sliced'
    ],
    steps: [
      'Whisk chia seeds and coconut milk thoroughly in a jar.',
      'Cover and let sit in the fridge for 3-4 hours or overnight to set.',
      'Serve chilled, topped with blueberries, sliced bananas, and pumpkin seeds.'
    ],
    icon: '🍧',
    recipeLink: 'https://yemek.com/tarif/chia-tohumlu-puding/',
    sourceName: 'Yemek.com'
  },
  {
    name: 'Baked Zesty Turkey and Bell Peppers',
    type: 'Ana Yemek (Öğle / Akşam)',
    ingredients: [
      '200g turkey breast strips (rich in selenium & zinc)',
      '1 yellow and 1 red bell pepper, sliced',
      '1 tbsp extra virgin olive oil',
      'Thyme, chili flakes, and black pepper'
    ],
    steps: [
      'Preheat oven to 190°C.',
      'Mix turkey strips and sliced bell peppers in a baking dish with olive oil and spices.',
      'Bake for 20-25 minutes until turkey is tender and bell peppers are golden.'
    ],
    icon: '🍢',
    recipeLink: 'https://www.nefisyemektarifleri.com/sebzeli-hindi-sote-tarifi/',
    sourceName: 'Nefis Yemek Tarifleri'
  },
  {
    name: 'Refreshing Hibiscus & Rosehip Iced Tea',
    type: 'Ara Öğün veya Bitki Çayı',
    ingredients: [
      '1 tbsp dried hibiscus flowers',
      '1 tsp dried rosehip',
      '2 cups water',
      'Ice cubes and fresh mint leaves'
    ],
    steps: [
      'Brew hibiscus and rosehips in boiling water for 12-15 minutes.',
      'Strain into a pitcher and let cool, then place in the fridge.',
      'Serve over ice with fresh mint leaves for a lymphatic fluid-regulating iced summer tea.'
    ],
    icon: '🥤',
    recipeLink: 'https://www.lezzet.com.tr/yemek-tarifleri/icecek-tarifleri/sicak-icecekler/kusburnu-cayi-nasil-demlenir',
    sourceName: 'Lezzet.com.tr'
  }
];

// Pool B for Ovulatory (Odd Days)
const ovulatoryPoolB: RecipeItem[] = [
  {
    name: 'Sautéed Curd Cheese & Dill Eggs',
    type: 'Kahvaltı',
    ingredients: [
      '2 organic eggs',
      '3 tbsp unsalted curd cheese',
      '1/2 bunch finely chopped fresh dill',
      '1 tsp olive oil',
      '1/2 tsp black seed'
    ],
    steps: [
      'Warm olive oil in a pan, add curd cheese, and cook for 30 seconds.',
      'Crack eggs directly into the pan.',
      'Add chopped dill and black seed on top while egg whites set. Serve warm with cucumber slices.'
    ],
    icon: '🍳',
    recipeLink: 'https://www.nefisyemektarifleri.com/lor-peynirli-yumurta-tarifi/',
    sourceName: 'Nefis Yemek Tarifleri'
  },
  {
    name: 'Avocado Quinoa Energy Salad',
    type: 'Ana Yemek (Öğle / Akşam)',
    ingredients: [
      '1/2 cup boiled quinoa',
      '1/2 ripe avocado, diced',
      '1 cucumber, diced',
      '1/4 red onion, finely chopped',
      'Dressing: Fresh lemon juice, apple cider vinegar, and olive oil'
    ],
    steps: [
      'Add boiled, cooled quinoa to a salad bowl.',
      'Stir in diced avocado, cucumber, and red onion.',
      'Whisk dressing ingredients, pour over salad, and toss lightly before enjoying.'
    ],
    icon: '🥗',
    recipeLink: 'https://yemek.com/tarif/kinoa-salatasi/',
    sourceName: 'Yemek.com'
  },
  {
    name: 'Refreshing Cucumber Mint Detox Brew',
    type: 'Ara Öğün veya Bitki Çayı',
    ingredients: [
      '1 organic cucumber, sliced (with skin)',
      '8-10 fresh mint leaves',
      'Squeeze of fresh lemon juice',
      '2 cups cold water',
      'Ice'
    ],
    steps: [
      'Add sliced cucumber, mint, lemon juice, and cold water to a blender.',
      'Blend for 2 minutes on high speed until completely liquid.',
      'Strain into a glass over ice to soothe pelvic heat and support hydration.'
    ],
    icon: '🥒',
    recipeLink: 'https://www.lezzet.com.tr/yemek-tarifleri/icecek-tarifleri/soguk-icecekler/detoks-suyu',
    sourceName: 'Lezzet.com.tr'
  }
];

// Pool A for Luteal (Even Days)
const lutealPoolA: RecipeItem[] = [
  {
    name: 'Turmeric & Sweet Pumpkin Pancake-Omelet',
    type: 'Kahvaltı',
    ingredients: [
      '2 organic eggs',
      '2 tbsp boiled mashed pumpkin or sweet potato',
      '1/2 tsp turmeric powder (anti-inflammatory)',
      'A pinch of black pepper (enhances curcumin absorption)',
      '1 tsp ghee or coconut oil'
    ],
    steps: [
      'Whisk eggs, pumpkin puree, turmeric, and black pepper inside a bowl until smooth.',
      'Warm ghee in a pan and pour in batter; cook both sides on low heat.',
      'Serve warm; helps support natural melatonin pathways for restorative sleep.'
    ],
    icon: '🍳',
    recipeLink: 'https://yemek.com/tarif/balkabakli-omlet/',
    sourceName: 'Yemek.com'
  },
  {
    name: 'Warming Roasted Pumpkin Cream Soup',
    type: 'Ana Yemek (Öğle / Akşam)',
    ingredients: [
      '3-4 slices of peeled pumpkin',
      '1 small sweet potato, cubed',
      '1 cup unsweetened light coconut milk',
      '2 garlic cloves & 1/2 tsp turmeric',
      'Raw pumpkin seeds for garnish'
    ],
    steps: [
      'Boil pumpkin cubes, sweet potato, and garlic in water until completely tender.',
      'Add coconut milk, turmeric, sea salt, and a pinch of black pepper.',
      'Puree with an immersion blender until velvety. Serve warm, sprinkled with raw seeds.'
    ],
    icon: '🥣',
    recipeLink: 'https://yemek.com/tarif/firinlanmis-bal-kabagi-corbasi/',
    sourceName: 'Yemek.com'
  },
  {
    name: 'PMS-Soothing Golden Turmeric Milk',
    type: 'Ara Öğün veya Bitki Çayı',
    ingredients: [
      '1 cup warm almond or hazelnut milk',
      '1 tsp turmeric powder',
      '1/2 tsp ground cinnamon (suppresses intense sugar cravings)',
      '1/4 tsp ginger powder and 1 pinch black pepper',
      '1 tsp organic raw honey'
    ],
    steps: [
      'Add plant milk, turmeric, cinnamon, ginger, and black pepper to a small pot.',
      'Heat on low-medium heat, whisking until hot but not boiling.',
      'Pour into a mug, let cool slightly, then stir in honey. Drink 30 minutes before bed.'
    ],
    icon: '🥛',
    recipeLink: 'https://www.lezzet.com.tr/yemek-tarifleri/icecek-tarifleri/sicak-icecekler/altin-sut-tarifi',
    sourceName: 'Lezzet.com.tr'
  }
];

// Pool B for Luteal (Odd Days)
const lutealPoolB: RecipeItem[] = [
  {
    name: 'Serotonin-Boosting Banana Peanut Butter Oats',
    type: 'Kahvaltı',
    ingredients: [
      '4 tbsp rolled oats, 1 cup plant milk',
      '1/2 banana, sliced (tryptophan-rich)',
      '1 tbsp natural unsweetened peanut butter',
      '1 tsp raw cacao nibs (natural magnesium)'
    ],
    steps: [
      'Simmer oats and milk in a pan on low heat until creamy.',
      'Transfer to a breakfast bowl.',
      'Top with banana slices, a dollop of peanut butter, and cacao nibs to boost serotonin.'
    ],
    icon: '🥣',
    recipeLink: 'https://yemek.com/tarif/muzlu-yulaf-lapasi/',
    sourceName: 'Yemek.com'
  },
  {
    name: 'Steady-Glucose Mung Bean & Quinoa Salad',
    type: 'Ana Yemek (Öğle / Akşam)',
    ingredients: [
      '1 cup boiled mung beans (high in complex carbs & prebiotic fiber)',
      '1/2 cup boiled quinoa',
      '1/4 bunch finely chopped fresh parsley',
      '4-5 crushed raw walnuts',
      'Dressing: 1 tbsp olive oil, sea salt, and fresh lemon juice'
    ],
    steps: [
      'Combine boiled mung beans and quinoa in a deep bowl.',
      'Stir in parsley and walnut pieces.',
      'Whisk dressing ingredients, pour on top, and toss. Helps slow down digestion and stabilize blood sugar.'
    ],
    icon: '🥗',
    recipeLink: 'https://yemek.com/tarif/mas-fasulyesi-salatasi/',
    sourceName: 'Yemek.com'
  },
  {
    name: 'Anxiety-Relieving Pure Cacao Hot Chocolate',
    type: 'Ara Öğün veya Bitki Çayı',
    ingredients: [
      '1 cup warm almond or oat milk',
      '1 tbsp pure raw cacao powder (highly bioavailable antioxidants)',
      '1 Medjool date (pitted and pre-softened in hot water)',
      '1/2 tsp natural vanilla extract'
    ],
    steps: [
      'Blend warmed date and plant milk in a blender until smooth.',
      'Pour into a pot, stir in cocoa powder and vanilla extract.',
      'Whisk over low heat until hot. Serve in your favorite mug to calm late luteal stress.'
    ],
    icon: '☕',
    recipeLink: 'https://yemek.com/tarif/sicak-cikolata/',
    sourceName: 'Yemek.com'
  }
];

export function getDailyRecipesEn(phase: CyclePhaseType, targetDateStr?: string): RecipeItem[] {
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
