export type CyclePhaseType = 'menstruation' | 'follicular' | 'ovulatory' | 'luteal';

export type SymptomType = 'cramps' | 'fatigue' | 'bloating' | 'acne' | 'anxiety' | 'cravings';

export interface User {
  name: string;
  email: string;
  age: number;
  cycleLength: number;
  periodLength: number;
  lastPeriodDate: string;
  avatar: string;
  isPremium?: boolean;
}

export interface DailyLog {
  date: string;
  flow: 'none' | 'light' | 'medium' | 'heavy';
  symptoms: string[];
  mood: string;
  weight?: number;
  temp?: number;
  water?: number;
  sleep?: number;
  painLevel?: number; // 1-5
  energyLevel?: number; // 1-5
  notes?: string;
}

export interface Medication {
  id: string;
  name: string;
  type: 'Hap' | 'Doğum Kontrol Hapı' | 'Vitamin' | 'Ağrı Kesici' | 'Diğer';
  dosage: string;
  time: string; // e.g. "09:00"
  frequency: string; // "Hergün" | "Regl Döneminde" | "Haftada Bir"
  color: string; // e.g. "rose", "amber", "emerald", "indigo"
  active: boolean;
  takenDates?: string[]; // list of ISO-dates (YYYY-MM-DD) when taken
}

export interface ChatRoomDef {
  id: string;
  name: string;
  description: string;
  icon: string;
  symptomsRelated: string[];
}

export interface ChatMessage {
  id: string;
  room: string;
  username: string;
  text: string;
  timestamp: string;
  avatar: string;
  isUser: boolean;
  imageUrl?: string;
}

export interface Article {
  id: string;
  title: string;
  summary: string;
  content: string;
  category: 'Döngü Senkronizasyonu' | 'Kadın Sağlığı' | 'Beslenme & Egzersiz' | 'Zihinsel İyi Oluş';
  readTime: string;
  date: string;
  author: {
    name: string;
    role: string;
    avatar: string;
  };
  tags: string[];
}

export interface NutritionItem {
  name: string;
  benefit: string;
  icon: string;
  reasons: string;
}

export interface AvoidNutritionItem {
  name: string;
  warning: string;
  alternative: string;
  icon: string;
  reasons: string;
}

export interface RecipeItem {
  name: string;
  type: 'Kahvaltı' | 'Ana Yemek (Öğle / Akşam)' | 'Ara Öğün veya Bitki Çayı';
  ingredients: string[];
  steps: string[];
  icon: string;
  recipeLink?: string;
  sourceName?: string;
}

export interface ExerciseItem {
  name: string;
  duration: string;
  intensity: 'Düşük' | 'Orta' | 'Yüksek';
  benefit: string;
  instructions: string[];
  icon: string;
}

export interface AvoidExerciseItem {
  name: string;
  warning: string;
  reasons: string;
  safeAlternative: string;
  icon: string;
}

export interface PhaseData {
  id: CyclePhaseType;
  title: string;
  subtitle: string;
  days: string;
  colorHex: string;
  accentColor: string;
  bgGradient: string;
  summary: string;
  hormones: string;
  nutrition: {
    toEat: NutritionItem[];
    toAvoid: AvoidNutritionItem[];
    recipes: RecipeItem[];
  };
  exercise: {
    toDo: ExerciseItem[];
    toAvoid: AvoidExerciseItem[];
  };
  shoppingList: string[];
}

export interface SymptomRelief {
  id: SymptomType;
  name: string;
  icon: string;
  explanation: string;
  exerciseRelief: {
    name: string;
    description: string;
    icon: string;
  };
  nutritionRelief: {
    name: string;
    description: string;
    icon: string;
  };
}
