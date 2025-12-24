import type { StageConfig } from "./types";

export const stagesConfig: StageConfig[] = [
  // AŞAMA 1: Deprem - Çök-Kapan-Tutun
  {
    id: 1,
    title: "Çök-Kapan-Tutun",
    description: "Deprem anında güvenli pozisyon alın",
    disasterType: "earthquake",
    instruction: "Deprem anında saklanılacak EN GÜVENLİ yeri seçin ve karakteri oraya sürükleyin.",
    timeLimit: 30,
    baseScore: 100,
    requiredCorrect: 1,
    items: [
      { id: "person", label: "Kişi", icon: "🧑", isCorrect: true },
    ],
    dropZones: [
      { id: "desk", label: "Sağlam Masa Altı", acceptsIds: ["person"], icon: "🪑" },
      { id: "window", label: "Pencere Kenarı", acceptsIds: [], icon: "🪟" },
      { id: "elevator", label: "Asansör", acceptsIds: [], icon: "🛗" },
      { id: "balcony", label: "Balkon", acceptsIds: [], icon: "🏠" },
      { id: "doorframe", label: "Kapı Eşiği", acceptsIds: [], icon: "🚪" },
    ],
  },

  // AŞAMA 2: Deprem - Bina Tahliyesi
  {
    id: 2,
    title: "Acil Durum Çantası",
    description: "Deprem sonrası tahliye için gerekli eşyaları seçin",
    disasterType: "earthquake",
    instruction: "Tahliye sırasında yanınıza alacağınız DOĞRU eşyaları çantaya sürükleyin.",
    timeLimit: 45,
    baseScore: 150,
    requiredCorrect: 4,
    items: [
      { id: "phone", label: "Cep Telefonu", icon: "📱", isCorrect: true },
      { id: "id", label: "Kimlik", icon: "🪪", isCorrect: true },
      { id: "water", label: "Su Şişesi", icon: "💧", isCorrect: true },
      { id: "flashlight", label: "El Feneri", icon: "🔦", isCorrect: true },
      { id: "tv", label: "Televizyon", icon: "📺", isCorrect: false },
      { id: "fridge", label: "Buzdolabı", icon: "🧊", isCorrect: false },
      { id: "plant", label: "Saksı Çiçeği", icon: "🪴", isCorrect: false },
      { id: "chair", label: "Sandalye", icon: "🪑", isCorrect: false },
    ],
    dropZones: [
      { id: "bag", label: "Acil Durum Çantası", acceptsIds: ["phone", "id", "water", "flashlight"], icon: "🎒" },
    ],
  },

  // AŞAMA 3: Yangın - Söndürme Ekipmanı
  {
    id: 3,
    title: "Yangın Söndürücü Seçimi",
    description: "Yangın türüne uygun söndürücüyü seçin",
    disasterType: "fire",
    instruction: "Her yangın türü için DOĞRU söndürücüyü eşleştirin.",
    timeLimit: 40,
    baseScore: 150,
    requiredCorrect: 3,
    items: [
      { id: "co2", label: "CO2 Söndürücü", icon: "🧯", isCorrect: true, category: "electric" },
      { id: "foam", label: "Köpüklü Söndürücü", icon: "🫧", isCorrect: true, category: "kitchen" },
      { id: "water-ext", label: "Sulu Söndürücü", icon: "💦", isCorrect: true, category: "wood" },
    ],
    dropZones: [
      { id: "electric", label: "Elektrik Yangını", acceptsIds: ["co2"], icon: "⚡" },
      { id: "kitchen", label: "Mutfak Yangını", acceptsIds: ["foam"], icon: "🍳" },
      { id: "wood", label: "Ahşap Yangını", acceptsIds: ["water-ext"], icon: "🪵" },
    ],
  },

  // AŞAMA 4: Yangın - Tahliye
  {
    id: 4,
    title: "Yangın Tahliyesi",
    description: "Güvenli tahliye kurallarını uygulayın",
    disasterType: "fire",
    instruction: "Yangın tahliyesinde yapılması DOĞRU olanları seçin.",
    timeLimit: 35,
    baseScore: 120,
    requiredCorrect: 4,
    items: [
      { id: "crawl", label: "Eğilerek İlerle", icon: "🧎", isCorrect: true },
      { id: "touch-door", label: "Kapıya Dokunarak Kontrol Et", icon: "✋", isCorrect: true },
      { id: "use-stairs", label: "Merdiven Kullan", icon: "🪜", isCorrect: true },
      { id: "cover-mouth", label: "Ağzını Kapat", icon: "😷", isCorrect: true },
      { id: "use-elevator", label: "Asansör Kullan", icon: "🛗", isCorrect: false },
      { id: "open-window", label: "Pencere Aç", icon: "🪟", isCorrect: false },
      { id: "collect-items", label: "Eşyalarını Topla", icon: "📦", isCorrect: false },
      { id: "run-fast", label: "Koşarak Kaç", icon: "🏃", isCorrect: false },
    ],
    dropZones: [
      { id: "correct-actions", label: "Doğru Davranışlar", acceptsIds: ["crawl", "touch-door", "use-stairs", "cover-mouth"], icon: "✅" },
    ],
  },

  // AŞAMA 5: Sel - Acil Durum Çantası
  {
    id: 5,
    title: "72 Saat Hayatta Kalma",
    description: "Sel felaketi için hayatta kalma çantası hazırlayın",
    disasterType: "flood",
    instruction: "72 saatlik hayatta kalma çantasına DOĞRU malzemeleri koyun.",
    timeLimit: 50,
    baseScore: 180,
    requiredCorrect: 6,
    items: [
      { id: "water-bottle", label: "Su (3 litre)", icon: "💧", isCorrect: true },
      { id: "canned-food", label: "Konserve Yiyecek", icon: "🥫", isCorrect: true },
      { id: "medicine", label: "İlaçlar", icon: "💊", isCorrect: true },
      { id: "flashlight2", label: "El Feneri", icon: "🔦", isCorrect: true },
      { id: "whistle", label: "Düdük", icon: "📣", isCorrect: true },
      { id: "radio", label: "Pilli Radyo", icon: "📻", isCorrect: true },
      { id: "laptop", label: "Laptop", icon: "💻", isCorrect: false },
      { id: "hair-dryer", label: "Saç Kurutma", icon: "💨", isCorrect: false },
      { id: "book", label: "Roman", icon: "📚", isCorrect: false },
      { id: "perfume", label: "Parfüm", icon: "🧴", isCorrect: false },
    ],
    dropZones: [
      { id: "survival-bag", label: "Hayatta Kalma Çantası", acceptsIds: ["water-bottle", "canned-food", "medicine", "flashlight2", "whistle", "radio"], icon: "🎒" },
    ],
  },

  // AŞAMA 6: Sel - Güvenli Bölge
  {
    id: 6,
    title: "Güvenli Bölgeye Ulaş",
    description: "Sel anında güvenli yüksek bölgeye gidin",
    disasterType: "flood",
    instruction: "Sel baskını sırasında gidilmesi DOĞRU olan bölgeyi seçin.",
    timeLimit: 25,
    baseScore: 100,
    requiredCorrect: 1,
    items: [
      { id: "person2", label: "Kişi", icon: "🧑", isCorrect: true },
    ],
    dropZones: [
      { id: "hill", label: "Yüksek Tepe", acceptsIds: ["person2"], icon: "⛰️" },
      { id: "bridge", label: "Köprü Altı", acceptsIds: [], icon: "🌉" },
      { id: "basement", label: "Bodrum Kat", acceptsIds: [], icon: "🏚️" },
      { id: "car", label: "Arabada Kal", acceptsIds: [], icon: "🚗" },
      { id: "river", label: "Dere Kenarı", acceptsIds: [], icon: "🏞️" },
    ],
  },

  // AŞAMA 7: Heyelan - Tehlike İşaretleri
  {
    id: 7,
    title: "Heyelan Belirtileri",
    description: "Heyelan öncesi tehlike işaretlerini tanıyın",
    disasterType: "landslide",
    instruction: "Heyelan öncesi görülen DOĞRU tehlike işaretlerini seçin.",
    timeLimit: 40,
    baseScore: 140,
    requiredCorrect: 4,
    items: [
      { id: "cracks", label: "Zeminde Çatlaklar", icon: "⚡", isCorrect: true },
      { id: "tilted-trees", label: "Eğilen Ağaçlar", icon: "🌳", isCorrect: true },
      { id: "water-leak", label: "Yeni Su Sızıntıları", icon: "💦", isCorrect: true },
      { id: "rumbling", label: "Gürültü Sesleri", icon: "🔊", isCorrect: true },
      { id: "sunny", label: "Güneşli Hava", icon: "☀️", isCorrect: false },
      { id: "birds", label: "Kuş Sesleri", icon: "🐦", isCorrect: false },
      { id: "rainbow", label: "Gökkuşağı", icon: "🌈", isCorrect: false },
      { id: "butterfly", label: "Kelebekler", icon: "🦋", isCorrect: false },
    ],
    dropZones: [
      { id: "danger-signs", label: "Tehlike İşaretleri", acceptsIds: ["cracks", "tilted-trees", "water-leak", "rumbling"], icon: "⚠️" },
    ],
  },

  // AŞAMA 8: Heyelan - Kaçış Yönü
  {
    id: 8,
    title: "Heyelan Kaçış Rotası",
    description: "Heyelan anında doğru yöne kaçın",
    disasterType: "landslide",
    instruction: "Heyelan geliyorsa hangi YÖNE kaçmanız gerekir?",
    timeLimit: 20,
    baseScore: 100,
    requiredCorrect: 1,
    items: [
      { id: "person3", label: "Kişi", icon: "🧑", isCorrect: true },
    ],
    dropZones: [
      { id: "perpendicular", label: "Yanlara Doğru (Dik Açı)", acceptsIds: ["person3"], icon: "↔️" },
      { id: "downhill", label: "Aşağı Doğru", acceptsIds: [], icon: "⬇️" },
      { id: "uphill", label: "Yukarı Doğru", acceptsIds: [], icon: "⬆️" },
      { id: "same-direction", label: "Heyelan Yönünde", acceptsIds: [], icon: "➡️" },
    ],
  },

  // AŞAMA 9: İlk Yardım
  {
    id: 9,
    title: "Temel İlk Yardım",
    description: "ABC kuralını uygulayın",
    disasterType: "earthquake",
    instruction: "İlk yardım ABC kuralının DOĞRU sırasını oluşturun.",
    timeLimit: 35,
    baseScore: 150,
    requiredCorrect: 3,
    items: [
      { id: "airway", label: "Hava Yolu Aç", icon: "💨", isCorrect: true, category: "1" },
      { id: "breathing", label: "Solunum Kontrol", icon: "🫁", isCorrect: true, category: "2" },
      { id: "circulation", label: "Dolaşım Kontrol", icon: "❤️", isCorrect: true, category: "3" },
    ],
    dropZones: [
      { id: "step1", label: "1. Adım (A)", acceptsIds: ["airway"], icon: "1️⃣" },
      { id: "step2", label: "2. Adım (B)", acceptsIds: ["breathing"], icon: "2️⃣" },
      { id: "step3", label: "3. Adım (C)", acceptsIds: ["circulation"], icon: "3️⃣" },
    ],
  },

  // AŞAMA 10: Final - Karma
  {
    id: 10,
    title: "Final Sınavı",
    description: "Tüm öğrendiklerinizi test edin",
    disasterType: "earthquake",
    instruction: "Her acil durumu DOĞRU müdahale yöntemiyle eşleştirin.",
    timeLimit: 60,
    baseScore: 250,
    requiredCorrect: 5,
    items: [
      { id: "drop-cover", label: "Çök-Kapan-Tutun", icon: "🛡️", isCorrect: true, category: "earthquake" },
      { id: "evacuate-low", label: "Eğil ve Çık", icon: "🧎", isCorrect: true, category: "fire" },
      { id: "go-high", label: "Yükseğe Çık", icon: "⛰️", isCorrect: true, category: "flood" },
      { id: "go-sideways", label: "Yana Kaç", icon: "↔️", isCorrect: true, category: "landslide" },
      { id: "abc-rule", label: "ABC Kuralı", icon: "🏥", isCorrect: true, category: "firstaid" },
    ],
    dropZones: [
      { id: "eq-response", label: "Deprem", acceptsIds: ["drop-cover"], icon: "🏚️" },
      { id: "fire-response", label: "Yangın", acceptsIds: ["evacuate-low"], icon: "🔥" },
      { id: "flood-response", label: "Sel", acceptsIds: ["go-high"], icon: "🌊" },
      { id: "landslide-response", label: "Heyelan", acceptsIds: ["go-sideways"], icon: "⛰️" },
      { id: "firstaid-response", label: "İlk Yardım", acceptsIds: ["abc-rule"], icon: "🏥" },
    ],
  },
];

export const TOTAL_STAGES = stagesConfig.length;

export function getStageConfig(stageId: number): StageConfig | undefined {
  return stagesConfig.find((s) => s.id === stageId);
}
