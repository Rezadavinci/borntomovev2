/**
 * BORN TO MOVE - OFFICIAL BRAND & MULTI-CATEGORY PRODUCT DATABASE
 * Mengelompokkan sepatu berdasarkan Brand Ternama (NIKE, ADIDAS, NEW BALANCE, PUMA, HOKA, ASICS)
 * dan setiap brand memiliki 6 kategori lengkap:
 * 1. Road Running
 * 2. Gym & Training
 * 3. Trail Running
 * 4. Sneakers Casual
 * 5. Basketball Shoes
 * 6. Futsal Shoes
 */

const BTM_BRANDS = [
  { 
    id: "nike", 
    name: "NIKE", 
    slug: "nike",
    tagline: "Just Do It – World Class Athletic Performance",
    desc: "Inovasi bantalan Air Zoom, busa responsif ReactX, dan traksi presisi untuk performa puncak.",
    logoText: "NIKE",
    color: "from-slate-900 to-black",
    badgeColor: "bg-black text-white"
  },
  { 
    id: "adidas", 
    name: "ADIDAS", 
    slug: "adidas",
    tagline: "Impossible Is Nothing – 3-Stripes Innovation",
    desc: "Bantalan legendaris Lightstrike Pro, Continental Rubber outsole, dan siluet streetwear abadi.",
    logoText: "ADIDAS",
    color: "from-blue-900 to-slate-900",
    badgeColor: "bg-blue-600 text-white"
  },
  { 
    id: "new-balance", 
    name: "NEW BALANCE", 
    slug: "new-balance",
    tagline: "Fearlessly Independent Since 1906",
    desc: "Kenyamanan maksimal Fresh Foam X, FuelCell propulsi tinggi, dan ikon retro modern 550 & 1906R.",
    logoText: "NEW BALANCE",
    color: "from-red-900 to-slate-900",
    badgeColor: "bg-red-600 text-white"
  },
  { 
    id: "puma", 
    name: "PUMA", 
    slug: "puma",
    tagline: "Forever Faster – Explosive Agility & Style",
    desc: "Teknologi busa Nitro yang super ringan dan berdaya tolak tinggi dipadukan traksi PUMAGRIP agresif.",
    logoText: "PUMA",
    color: "from-amber-900 to-slate-900",
    badgeColor: "bg-amber-600 text-white"
  },
  { 
    id: "hoka", 
    name: "HOKA", 
    slug: "hoka",
    tagline: "Fly Human Fly – The World's Most Cushioned Shoes",
    desc: "Bantalan maksimalis ultra-empuk, Meta-Rocker halus pelindung sendi, dan kenyamanan lari tak tertandingi.",
    logoText: "HOKA",
    color: "from-cyan-900 to-slate-900",
    badgeColor: "bg-cyan-600 text-white"
  },
  { 
    id: "asics", 
    name: "ASICS", 
    slug: "asics",
    tagline: "Sound Mind, Sound Body – Japanese Biomechanical Precision",
    desc: "Peredam getaran PureGEL termutakhir, FF BLAST+ foam, dan kestabilan anatomis kaki nomor satu di dunia.",
    logoText: "ASICS",
    color: "from-indigo-900 to-slate-900",
    badgeColor: "bg-indigo-600 text-white"
  }
];

const BTM_CATEGORIES = [
  { id: "running", name: "Road Running", label: "Road Running", icon: "activity", desc: "Jalan aspal, marathon, latihan harian" },
  { id: "training", name: "Gym & Training", label: "Gym & Training", icon: "dumbbell", desc: "Crossfit, angkat beban, HIIT & kelincahan" },
  { id: "trail", name: "Trail Running", label: "Trail Running", icon: "mountain", desc: "Lintas alam, tanjakan tanah, batu & lumpur" },
  { id: "sneakers", name: "Sneakers Casual", label: "Sneakers Casual", icon: "sparkles", desc: "Gaya streetwear, kenyamanan harian & nongkrong" },
  { id: "basketball", name: "Basketball Shoes", label: "Basketball Shoes", icon: "target", desc: "Tapak herringbone anti-slip & pelindung ankle" },
  { id: "futsal", name: "Futsal Shoes", label: "Futsal Shoes", icon: "shield", desc: "Sol karet mentah non-marking datar & sentuhan bola" }
];

const BTM_PRODUCTS = [
  // ========================================================
  // 1. BRAND: NIKE (6 Kategori Lengkap)
  // ========================================================
  {
    id: 1,
    name: "Nike Air Zoom Pegasus 41",
    slug: "nike-air-zoom-pegasus-41",
    brand: "Nike",
    brandSlug: "nike",
    category: "running",
    categoryLabel: "Road Running",
    price: 2099000,
    originalPrice: 2399000,
    discountPercent: 12,
    tag: "Best Daily Runner",
    rating: 4.9,
    reviewsCount: 184,
    mainImage: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=800&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1595950653106-6c9ebd614d3a?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1460353581641-37baddab0fa2?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1552674605-db6ffd4facb5?auto=format&fit=crop&w=800&q=80"
    ],
    tagline: "Bantalan responsif ganda ReactX foam dengan Air Zoom unit untuk kenyamanan maraton harian.",
    description: "Seri legendaris 'workhorse with wings' hadir kembali dengan inovasi busa ReactX baru yang 13% lebih responsif dan ramah lingkungan. Dilengkapi unit Air Zoom di tumit dan depan untuk dorongan langkah bertenaga di setiap kilometer jalan aspal.",
    sizes: ["39", "40", "41", "42", "43", "44", "45"],
    stock: { "39": 6, "40": 8, "41": 12, "42": 9, "43": 7, "44": 5, "45": 3 },
    specs: {
      brand: "Nike",
      tipe: "Road Running / Daily Distance",
      berat: "251 gram (Size 42)",
      heelDrop: "10 mm",
      stackHeight: "37 mm / 27 mm",
      upperMaterial: "Engineered Breathable Mesh",
      midsole: "Nike ReactX Foam + Dual Air Zoom Units",
      outsole: "Waffle-Inspired Durable Rubber",
      jarakRekomendasi: "5 km - 42 km (Full Marathon)"
    },
    features: [
      "Busa ReactX terbaru menawarkan pengembalian energi lebih tinggi.",
      "Unit Air Zoom di forefoot dan tumit meredam benturan aspal keras.",
      "Outsole karet bermotif waffle klasik memberikan cengkeraman kokoh.",
      "Upper jaring sirkulasi optimal menjaga kaki tetap sejuk."
    ],
    reviews: [
      { user: "Rian Kurniawan", location: "Jakarta", rating: 5, date: "15 November 2026", comment: "Pegasus 41 paling pas di kaki, empuknya pas dan tahan buat long run 20 km." }
    ]
  },
  {
    id: 2,
    name: "Nike Metcon 9 Pro Trainer",
    slug: "nike-metcon-9-pro-trainer",
    brand: "Nike",
    brandSlug: "nike",
    category: "training",
    categoryLabel: "Gym & Training",
    price: 2199000,
    originalPrice: 2499000,
    discountPercent: 12,
    tag: "CrossFit & Lifting",
    rating: 4.8,
    reviewsCount: 142,
    mainImage: "https://images.unsplash.com/photo-1595950653106-6c9ebd614d3a?auto=format&fit=crop&w=800&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1595950653106-6c9ebd614d3a?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1517838277536-f5f99be501cd?auto=format&fit=crop&w=800&q=80"
    ],
    tagline: "Plat Hyperlift tumit lebih lebar untuk kestabilan deadlift, squat berat, dan panjat tali.",
    description: "Standar emas sepatu training dunia. Metcon 9 dilengkapi pelat Hyperlift tumit berdimensi ekstra lebar untuk stabilitas solid saat mengangkat beban maksimal, ditambah pelindung karet samping untuk latihan rope climbing intensif.",
    sizes: ["39", "40", "41", "42", "43", "44"],
    stock: { "39": 5, "40": 7, "41": 10, "42": 8, "43": 4, "44": 3 },
    specs: {
      brand: "Nike",
      tipe: "Strength / CrossFit / Gym",
      berat: "340 gram",
      heelDrop: "4 mm",
      stackHeight: "22 mm / 18 mm",
      upperMaterial: "Reinforced Haptic Print Textile",
      midsole: "Dual-Density Cushioning Core",
      outsole: "Full-Wrap Gripping Gum Rubber",
      jarakRekomendasi: "HIIT, Powerlifting, Rope Climb"
    },
    features: [
      "Plat Hyperlift tumit lebih kokoh mencegah goncangan saat angkat beban.",
      "Karet samping yang membungkus hingga tali untuk perlindungan panjat tali.",
      "Lace lock strap menjaga tali tidak terlepas saat sesi HIIT cepat.",
      "Outsole datar dengan traksi multi-arah anti-selip di lantai gym."
    ],
    reviews: [
      { user: "Bima Arya", location: "Surakarta", rating: 5, date: "10 November 2026", comment: "Tumit super kokoh pas squat 140kg, gak goyang sama sekali. Terbaik buat gym." }
    ]
  },
  {
    id: 3,
    name: "Nike Pegasus Trail 5 GORE-TEX",
    slug: "nike-pegasus-trail-5-gtx",
    brand: "Nike",
    brandSlug: "nike",
    category: "trail",
    categoryLabel: "Trail Running",
    price: 2499000,
    originalPrice: 2799000,
    discountPercent: 11,
    tag: "Waterproof Trail",
    rating: 4.9,
    reviewsCount: 115,
    mainImage: "https://images.unsplash.com/photo-1461896836934-ffe607ba8211?auto=format&fit=crop&w=800&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1461896836934-ffe607ba8211?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1551107696-a4b0c5a0d9a2?auto=format&fit=crop&w=800&q=80"
    ],
    tagline: "Membran GORE-TEX tahan air dengan sol All-Terrain ATC untuk jalur gunung terjal.",
    description: "Dirancang untuk transisi mulus dari jalan aspal kota langsung ke jalur tanah dan batuan basah pegunungan. Lapisan GORE-TEX menjaga kaki tetap kering sempurna dari hujan lebat dan genangan lumpur.",
    sizes: ["40", "41", "42", "43", "44", "45"],
    stock: { "40": 6, "41": 8, "42": 11, "43": 6, "44": 4, "45": 2 },
    specs: {
      brand: "Nike",
      tipe: "Technical Trail Running",
      berat: "288 gram",
      heelDrop: "9.5 mm",
      stackHeight: "37 mm / 27.5 mm",
      upperMaterial: "Waterproof GORE-TEX Invisible Fit",
      midsole: "Nike ReactX High-Cushion Foam",
      outsole: "Nike Trail All-Terrain Compound Rubber",
      jarakRekomendasi: "Gunung, Trail 10 km - 50 km Ultra"
    },
    features: [
      "Lapisan tahan air GORE-TEX menjaga kaki kering di segala cuaca.",
      "Outsole ATC dengan lug multi-arah anti-tergelincir di tanah basah.",
      "Kerah pergelangan kaki tinggi mencegah kerikil dan ranting masuk.",
      "Busa ReactX meredam guncangan di turunan tajam bebatuan."
    ],
    reviews: [
      { user: "Fajar Nugroho", location: "Bandung", rating: 5, date: "12 November 2026", comment: "Dipakai nanjak Gunung Lawu waktu hujan, kaki tetep kering dan cengkeraman solnya gahar!" }
    ]
  },
  {
    id: 4,
    name: "Nike Air Force 1 '07 Triple White",
    slug: "nike-air-force-1-07-white",
    brand: "Nike",
    brandSlug: "nike",
    category: "sneakers",
    categoryLabel: "Sneakers Casual",
    price: 1549000,
    originalPrice: 1799000,
    discountPercent: 14,
    tag: "Iconic Streetwear",
    rating: 4.9,
    reviewsCount: 320,
    mainImage: "https://images.unsplash.com/photo-1595950653106-6c9ebd614d3a?auto=format&fit=crop&w=800&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1595950653106-6c9ebd614d3a?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=800&q=80"
    ],
    tagline: "Sepatu sneakers legendaris sepanjang masa dengan kulit premium putih bersih dan unit Nike Air tersembunyi.",
    description: "Ikon budaya pop dan gaya kasual dunia. Dibuat dengan material kulit asli yang lembut, jahitan rapi kuat, serta bantalan udara Nike Air tersembunyi yang memberi kenyamanan ekstra untuk dipakai seharian penuh.",
    sizes: ["39", "40", "41", "42", "43", "44", "45"],
    stock: { "39": 10, "40": 15, "41": 20, "42": 18, "43": 12, "44": 8, "45": 4 },
    specs: {
      brand: "Nike",
      tipe: "Lifestyle / Casual Heritage",
      berat: "390 gram",
      heelDrop: "10 mm",
      stackHeight: "30 mm / 20 mm",
      upperMaterial: "100% Premium Smooth Leather",
      midsole: "Encapsulated Nike Air Cushion",
      outsole: "Non-Marking Pivot-Circle Solid Rubber",
      jarakRekomendasi: "Daily Walk, Streetwear, Lifestyle"
    },
    features: [
      "Kulit halus premium yang mudah dibersihkan dan semakin keren seiring waktu.",
      "Bantalan Nike Air tersembunyi untuk kenyamanan langkah harian.",
      "Kerah empuk berpotongan rendah (low-cut) yang elegan dan nyaman di pergelangan kaki.",
      "Titik pivot lingkaran legendaris di sol luar untuk mobilitas optimal."
    ],
    reviews: [
      { user: "Andi Wijaya", location: "Surabaya", rating: 5, date: "08 November 2026", comment: "Sepatu wajib punya! Dipadukan celana apa aja selalu masuk dan kelihatan ganteng." }
    ]
  },
  {
    id: 5,
    name: "Nike LeBron XXI (21) Queen City",
    slug: "nike-lebron-xxi-queen-city",
    brand: "Nike",
    brandSlug: "nike",
    category: "basketball",
    categoryLabel: "Basketball Shoes",
    price: 2899000,
    originalPrice: 3299000,
    discountPercent: 12,
    tag: "King of the Court",
    rating: 4.9,
    reviewsCount: 98,
    mainImage: "https://images.unsplash.com/photo-1579338559194-a162d19bf842?auto=format&fit=crop&w=800&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1579338559194-a162d19bf842?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=800&q=80"
    ],
    tagline: "Dukungan kabel 360-derajat dengan unit Air Zoom ganda untuk ledakan lompatan dan proteksi benturan.",
    description: "Diciptakan untuk kekuatan eksplosif LeBron James. Dilengkapi sistem penahan kabel 360-derajat yang mengunci kaki secara presisi, unit Air Zoom Turbo di forefoot, dan pelat serat karbon untuk stabilitas transisi serangan balik cepat.",
    sizes: ["40", "41", "42", "43", "44", "45"],
    stock: { "40": 4, "41": 7, "42": 9, "43": 6, "44": 4, "45": 2 },
    specs: {
      brand: "Nike",
      tipe: "Basketball / Court Pro",
      berat: "395 gram",
      heelDrop: "8 mm",
      stackHeight: "28 mm / 20 mm",
      upperMaterial: "Dimensional Mesh with 360 Zonal Cabling",
      midsole: "Cushlon 2.0 Foam + Zoom Turbo Forefoot + Bottom-Loaded Zoom Air",
      outsole: "Multi-Directional Herringbone Court Rubber",
      jarakRekomendasi: "Indoor Wood & Outdoor Hardwood Court"
    },
    features: [
      "Air Zoom ganda memberikan pantulan instan saat melompat mencetak angka.",
      "Kabel zonal 360 derajat mengunci kaki aman tanpa rasa sesak.",
      "Pola traksi herringbone mencengkeram lantai kayu indoor tanpa selip.",
      "Profil low-to-mid yang fleksibel untuk manuver crossover kilat."
    ],
    reviews: [
      { user: "Kevin Pratama", location: "Jakarta", rating: 5, date: "16 November 2026", comment: "Bantalannya gila empuknya, mendarat setelah rebound lutut aman banget. Traksi lantai kayu mantul!" }
    ]
  },
  {
    id: 6,
    name: "Nike Tiempo Legend 10 Academy IC",
    slug: "nike-tiempo-legend-10-academy-ic",
    brand: "Nike",
    brandSlug: "nike",
    category: "futsal",
    categoryLabel: "Futsal Shoes",
    price: 1199000,
    originalPrice: 1399000,
    discountPercent: 14,
    tag: "Touch Master IC",
    rating: 4.8,
    reviewsCount: 135,
    mainImage: "https://images.unsplash.com/photo-1511556532299-8f662fc26c06?auto=format&fit=crop&w=800&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1511556532299-8f662fc26c06?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=800&q=80"
    ],
    tagline: "Kulit sintetis rekayasa FlyTouch Lite yang empuk untuk kontrol bola presisi di lapangan vinyl dan semen.",
    description: "Lebih ringan dan ramping dibanding seri Tiempo sebelumnya. Menggunakan bahan FlyTouch Lite sintetis yang membentuk pas dengan kaki Anda tanpa melar berlebihan, memberi sentuhan bola mikroskopis saat dribel dan passing di lapangan futsal.",
    sizes: ["39", "40", "41", "42", "43", "44"],
    stock: { "39": 6, "40": 9, "41": 11, "42": 8, "43": 5, "44": 3 },
    specs: {
      brand: "Nike",
      tipe: "Futsal / Indoor Court (IC)",
      berat: "235 gram",
      heelDrop: "5 mm",
      stackHeight: "18 mm / 13 mm",
      upperMaterial: "FlyTouch Lite Engineered Leather",
      midsole: "Low-Profile Resilient EVA Foam",
      outsole: "Non-Marking Gum Rubber Traction Outsole",
      jarakRekomendasi: "Lapangan Futsal Semen, Parquet & Vinyl"
    },
    features: [
      "Bahan FlyTouch Lite lebih lembut dari kulit alami dan tidak menyerap air.",
      "Mikrodots pada zona tendang memperkuat kontrol bola saat mengontrol umpan cepat.",
      "Sol karet mentah non-marking tidak meninggalkan bekas di lapangan vinyl.",
      "Kerah lidah sepatu empuk memberi kenyamanan ekstra saat menembak."
    ],
    reviews: [
      { user: "Raka Danu", location: "Semarang", rating: 5, date: "11 November 2026", comment: "First touch bola enak banget, solnya gak licin sama sekali di lapangan vinyl Solo!" }
    ]
  },

  // ========================================================
  // 2. BRAND: ADIDAS (6 Kategori Lengkap)
  // ========================================================
  {
    id: 7,
    name: "Adidas Adizero Boston 12",
    slug: "adidas-adizero-boston-12",
    brand: "Adidas",
    brandSlug: "adidas",
    category: "running",
    categoryLabel: "Road Running",
    price: 2300000,
    originalPrice: 2600000,
    discountPercent: 12,
    tag: "Speed Marathon Trainer",
    rating: 4.9,
    reviewsCount: 167,
    mainImage: "https://images.unsplash.com/photo-1584735935682-2f2b69dff9d2?auto=format&fit=crop&w=800&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1584735935682-2f2b69dff9d2?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=800&q=80"
    ],
    tagline: "Kombinasi busa balap Lightstrike Pro dan batang energi fiberglass EnergyRods 2.0 untuk transisi super cepat.",
    description: "Sepatu latihan maraton berkecepatan tinggi yang membawa sensasi hari perlombaan ke rutinitas harian Anda. Dilengkapi batang EnergyRods 2.0 berbahan serat kaca yang mendorong setiap langkah maju dengan efisiensi energi optimal.",
    sizes: ["39", "40", "41", "42", "43", "44", "45"],
    stock: { "39": 5, "40": 8, "41": 10, "42": 7, "43": 6, "44": 4, "45": 2 },
    specs: {
      brand: "Adidas",
      tipe: "Speed / Marathon Tempo",
      berat: "260 gram (Size 42)",
      heelDrop: "6.5 mm",
      stackHeight: "37 mm / 30.5 mm",
      upperMaterial: "Engineered Lightweight Mesh (50% Daur Ulang)",
      midsole: "Lightstrike Pro + Lightstrike 2.0 EVA",
      outsole: "Continental Premium Rubber Outsole",
      jarakRekomendasi: "10 km - 42 km Marathon"
    },
    features: [
      "EnergyRods 2.0 membatasi kehilangan energi di setiap dorongan ujung jari kaki.",
      "Kombinasi dual-foam: Lightstrike Pro di atas dan Lightstrike 2.0 di bawah.",
      "Outsole karet ban Continental mencengkeram aspal basah secara sempurna.",
      "Upper ultra-tipis yang sangat sejuk untuk iklim tropis Indonesia."
    ],
    reviews: [
      { user: "Gilang Ramadhan", location: "Solo", rating: 5, date: "14 November 2026", comment: "Dipakai tempo run pace 4:30 enteng banget, dorongan EnergyRods kerasa banget!" }
    ]
  },
  {
    id: 8,
    name: "Adidas Dropset 2 Trainer",
    slug: "adidas-dropset-2-trainer",
    brand: "Adidas",
    brandSlug: "adidas",
    category: "training",
    categoryLabel: "Gym & Training",
    price: 1800000,
    originalPrice: 2100000,
    discountPercent: 14,
    tag: "Strength & Squat",
    rating: 4.8,
    reviewsCount: 110,
    mainImage: "https://images.unsplash.com/photo-1517838277536-f5f99be501cd?auto=format&fit=crop&w=800&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1517838277536-f5f99be501cd?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=800&q=80"
    ],
    tagline: "Sol dual-density dengan ventilasi sirkulasi udara di bawah telapak kaki untuk stabilitas angkat beban sejuk.",
    description: "Dirancang bersama atlet angkat besi dunia. Dropset 2 menawarkan tumit padat 6mm drop yang menjaga postur punggung tetap lurus saat squat dan deadlift, ditambah lubang ventilasi di sol tengah agar telapak kaki tetap kering.",
    sizes: ["40", "41", "42", "43", "44"],
    stock: { "40": 6, "41": 8, "42": 10, "43": 5, "44": 3 },
    specs: {
      brand: "Adidas",
      tipe: "Strength / CrossFit / Gym",
      berat: "330 gram",
      heelDrop: "6 mm",
      stackHeight: "24 mm / 18 mm",
      upperMaterial: "Breathable Textile Upper with TPU Overlays",
      midsole: "Dual-Density EVA Foam (Firm Heel / Soft Forefoot)",
      outsole: "Traxion Rubber with Airflow Window",
      jarakRekomendasi: "Powerlifting, Dumbbell Training, HIIT"
    },
    features: [
      "Tumit padat kaku mendistribusikan beban secara merata ke seluruh telapak.",
      "Sistem sirkulasi udara telapak mencegah telapak kaki berkeringat basah.",
      "Pengunci TPU dinding samping menjaga kaki tidak meluncur ke samping.",
      "Outsole Traxion mengunci di atas karet lantai gym."
    ],
    reviews: [
      { user: "Hendra Setiawan", location: "Yogyakarta", rating: 5, date: "09 November 2026", comment: "Solnya stabil abis buat angkat beban, ga ada rasa melorot sama sekali." }
    ]
  },
  {
    id: 9,
    name: "Adidas Terrex Agravic Speed Ultra",
    slug: "adidas-terrex-agravic-speed-ultra",
    brand: "Adidas",
    brandSlug: "adidas",
    category: "trail",
    categoryLabel: "Trail Running",
    price: 2600000,
    originalPrice: 2950000,
    discountPercent: 12,
    tag: "Ultra Mountain Racer",
    rating: 4.9,
    reviewsCount: 88,
    mainImage: "https://images.unsplash.com/photo-1461896836934-ffe607ba8211?auto=format&fit=crop&w=800&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1461896836934-ffe607ba8211?auto=format&fit=crop&w=800&q=80"
    ],
    tagline: "Sepatu trail ultra-distance berdaya tolak tinggi dengan bantalan Lightstrike Pro dan sol Continental bergigi 5mm.",
    description: "Karya inovasi puncak divisi lari alam Terrex. Dibuat khusus untuk pelari ultramaraton lintas gunung yang membutuhkan kecepatan tanpa mengorbankan kenyamanan sendi lutut selama 50k hingga 100k di jalur alam liar.",
    sizes: ["40", "41", "42", "43", "44", "45"],
    stock: { "40": 4, "41": 7, "42": 8, "43": 5, "44": 3, "45": 2 },
    specs: {
      brand: "Adidas",
      tipe: "Ultra Trail Race",
      berat: "270 gram",
      heelDrop: "8 mm",
      stackHeight: "38 mm / 30 mm",
      upperMaterial: "Abrasion-Resistant Engineered Mesh",
      midsole: "Full Lightstrike Pro Superfoam",
      outsole: "Continental Lugged Rubber (5mm Cleats)",
      jarakRekomendasi: "Jalur Alam, Rinjani / Merbabu Trail 20k - 100k"
    },
    features: [
      "Sol luar Continental mencengkeram tanah basah, lumut, dan kerikil licin.",
      "Bantalan Lightstrike Pro memberikan perlindungan benturan ultra empuk.",
      "Bentuk lengkung rocker mendorong langkah otomatis menanjak bukit.",
      "Lapisan pelindung ujung jari (toe bumper) melindungi benturan batu tajam."
    ],
    reviews: [
      { user: "Satria Mahardika", location: "Malang", rating: 5, date: "07 November 2026", comment: "Sol Continental Terrex beneran juara, jalan lumpur turunan ga kepeleset." }
    ]
  },
  {
    id: 10,
    name: "Adidas Samba OG Classic White Black",
    slug: "adidas-samba-og-white-black",
    brand: "Adidas",
    brandSlug: "adidas",
    category: "sneakers",
    categoryLabel: "Sneakers Casual",
    price: 1700000,
    originalPrice: 1950000,
    discountPercent: 13,
    tag: "Timeless Classic",
    rating: 5.0,
    reviewsCount: 380,
    mainImage: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=800&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=800&q=80"
    ],
    tagline: "Sepatu casual paling dicari di dunia dengan upper kulit premium, toe suede berbentuk T, dan sol karet cokelat.",
    description: "Lahir di lapangan sepak bola tahun 1950, kini menjelma menjadi raja tren mode streetwear global. Dibuat dari kulit premium lentur dengan aksen suede abu-abu di ujung depan dan sol karet gum khas vintage yang tak lekang oleh waktu.",
    sizes: ["39", "40", "41", "42", "43", "44"],
    stock: { "39": 8, "40": 14, "41": 18, "42": 15, "43": 9, "44": 5 },
    specs: {
      brand: "Adidas",
      tipe: "Lifestyle / Streetwear Heritage",
      berat: "320 gram",
      heelDrop: "8 mm",
      stackHeight: "22 mm / 14 mm",
      upperMaterial: "Full-Grain Leather with Suede T-Toe Overlay",
      midsole: "Low-Profile Die-Cut EVA Insole",
      outsole: "Classic Gum Rubber Textured Cupsole",
      jarakRekomendasi: "Daily Casual, Cafe Hangout, Urban Walk"
    },
    features: [
      "Desain T-toe suede klasik yang ikonik dan elegan.",
      "Sol karet mentah (gum rubber) berdaya cengkeram tinggi khas lapangan futsal retro.",
      "Aksen 3-Stripes kulit hitam kontras bertekstur gerigi.",
      "Siluet ramping yang sangat fleksibel dipadukan dengan berbagai gaya pakaian."
    ],
    reviews: [
      { user: "Naufal Hadi", location: "Surakarta", rating: 5, date: "16 November 2026", comment: "Samba OG original ini cakep banget, dipakai jalan ke mall atau CFD Solo pas banget!" }
    ]
  },
  {
    id: 11,
    name: "Adidas Harden Vol. 8 Pioneer",
    slug: "adidas-harden-vol-8-pioneer",
    brand: "Adidas",
    brandSlug: "adidas",
    category: "basketball",
    categoryLabel: "Basketball Shoes",
    price: 2500000,
    originalPrice: 2800000,
    discountPercent: 11,
    tag: "Stepback Mastery",
    rating: 4.8,
    reviewsCount: 92,
    mainImage: "https://images.unsplash.com/photo-1579338559194-a162d19bf842?auto=format&fit=crop&w=800&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1579338559194-a162d19bf842?auto=format&fit=crop&w=800&q=80"
    ],
    tagline: "Desain sangkar futuristik dengan bantalan Boost + Lightstrike untuk manuver stepback James Harden.",
    description: "Sepatu basket khas sang MVP James Harden. Mengusung sangkar busa berkontur teardrop yang mengunci kaki saat akselerasi lateral mendadak, dipadukan bantalan responsif Boost di dalam inti sol untuk pendaratan lembut.",
    sizes: ["40", "41", "42", "43", "44", "45"],
    stock: { "40": 4, "41": 6, "42": 8, "43": 5, "44": 3, "45": 2 },
    specs: {
      brand: "Adidas",
      tipe: "Basketball Signature Pro",
      berat: "410 gram",
      heelDrop: "8 mm",
      stackHeight: "26 mm / 18 mm",
      upperMaterial: "Textile Sock Bootie with Sculpted EVA Cage",
      midsole: "Full-Length Jet Boost Core + Lightstrike Enclosure",
      outsole: "Radial Traction Pattern Court Rubber",
      jarakRekomendasi: "Indoor Basketball, Streetball Tournament"
    },
    features: [
      "Bantalan Boost penuh mengembalikan energi dorongan secara instan.",
      "Sangkar samping unik mengunci kaki dari pergeseran saat gerakan step-back.",
      "Sistem bootie kaus kaki dalam memberi sensasi pelukan nyaman dan pas.",
      "Sol radial anti-slip memberikan daya henti seketika di lantai lapangan."
    ],
    reviews: [
      { user: "Teguh Santoso", location: "Jakarta", rating: 5, date: "05 November 2026", comment: "Stepback jadi makin pede, grip solnya ngegigit lapangan indoor tanpa bunyi licin." }
    ]
  },
  {
    id: 12,
    name: "Adidas Predator Club IN Futsal",
    slug: "adidas-predator-club-in-futsal",
    brand: "Adidas",
    brandSlug: "adidas",
    category: "futsal",
    categoryLabel: "Futsal Shoes",
    price: 850000,
    originalPrice: 999000,
    discountPercent: 15,
    tag: "Striker Precision",
    rating: 4.8,
    reviewsCount: 140,
    mainImage: "https://images.unsplash.com/photo-1511556532299-8f662fc26c06?auto=format&fit=crop&w=800&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1511556532299-8f662fc26c06?auto=format&fit=crop&w=800&q=80"
    ],
    tagline: "Tekstur Strikeprint 3D pada upper sintetis untuk tembakan melengkung akurat di lapangan indoor.",
    description: "Predator legendaris versi futsal indoor. Dilengkapi elemen cengkeram Strikeprint di bagian punggung kaki untuk akurasi tembakan gol maksimal, ditambah sol karet non-marking datar yang stabil di lapangan semen dan vinyl.",
    sizes: ["39", "40", "41", "42", "43", "44"],
    stock: { "39": 7, "40": 10, "41": 12, "42": 9, "43": 6, "44": 4 },
    specs: {
      brand: "Adidas",
      tipe: "Futsal / Indoor Court (IN)",
      berat: "245 gram",
      heelDrop: "6 mm",
      stackHeight: "19 mm / 13 mm",
      upperMaterial: "Synthetic Leather with Strikeprint 3D Grip Zones",
      midsole: "Comfort EVA Foam Wedge",
      outsole: "Non-Marking Flat Rubber Court Soles",
      jarakRekomendasi: "Futsal Vinyl, Parquet, Lapangan Semen"
    },
    features: [
      "Tekstur Strikeprint membantu memutar bola (curl shot) lebih tajam.",
      "Lidah sepatu mesh empuk dan fleksibel mengikuti bentuk kaki.",
      "Sol karet mentah khusus indoor tidak meninggalkan goresan di lantai.",
      "Konstruksi ujung depan diperkuat jahitan ganda agar tahan gesekan."
    ],
    reviews: [
      { user: "Bayu Pradana", location: "Solo", rating: 5, date: "10 November 2026", comment: "Sepatu futsal paling awet, passing dan shooting jadi lebih berbobot!" }
    ]
  },

  // ========================================================
  // 3. BRAND: NEW BALANCE (6 Kategori Lengkap)
  // ========================================================
  {
    id: 13,
    name: "New Balance Fresh Foam X 1080v13",
    slug: "new-balance-fresh-foam-x-1080v13",
    brand: "New Balance",
    brandSlug: "new-balance",
    category: "running",
    categoryLabel: "Road Running",
    price: 2699000,
    originalPrice: 2999000,
    discountPercent: 10,
    tag: "Ultimate Cloud Comfort",
    rating: 5.0,
    reviewsCount: 215,
    mainImage: "https://images.unsplash.com/photo-1608231387042-66d1773070a5?auto=format&fit=crop&w=800&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1608231387042-66d1773070a5?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=800&q=80"
    ],
    tagline: "Puncak keempukan lari jalan raya dengan busa Fresh Foam X termutakhir berprofil rocker mulus.",
    description: "Jika Anda mencari satu sepatu lari paling empuk untuk melindungi lutut dan sendi saat berlari di aspal, 1080v13 adalah jawabannya. Formula busa Fresh Foam X terbaru memberi sensasi empuk seperti melayang di atas awan.",
    sizes: ["39", "40", "41", "42", "43", "44", "45"],
    stock: { "39": 6, "40": 9, "41": 14, "42": 11, "43": 8, "44": 5, "45": 3 },
    specs: {
      brand: "New Balance",
      tipe: "Max Cushion Road Running",
      berat: "262 gram (Size 42)",
      heelDrop: "6 mm",
      stackHeight: "38 mm / 32 mm",
      upperMaterial: "Engineered Breathable Hypoknit Mesh",
      midsole: "Fresh Foam X Super-Soft Compound",
      outsole: "Solid NDurance Blown Rubber Forefoot",
      jarakRekomendasi: "Daily Easy Run, Recovery Run, 42 km Marathon"
    },
    features: [
      "Busa Fresh Foam X paling lembut dalam sejarah New Balance.",
      "Upper Hypoknit elastis menyesuaikan dengan bentuk punggung kaki lebar (wide foot friendly).",
      "Rocker depan yang halus membantu transisi melangkah lebih hemat energi.",
      "Karet NDurance di area rawan gesekan untuk keawetan sol bertahun-tahun."
    ],
    reviews: [
      { user: "Hendra Gunawan", location: "Semarang", rating: 5, date: "12 November 2026", comment: "Beneran kayak nginjak kasur busa empuk, lari 15 km sendi lutut sama sekali gak ngilu." }
    ]
  },
  {
    id: 14,
    name: "New Balance Minimus TR v2 Trainer",
    slug: "new-balance-minimus-tr-v2",
    brand: "New Balance",
    brandSlug: "new-balance",
    category: "training",
    categoryLabel: "Gym & Training",
    price: 1799000,
    originalPrice: 1999000,
    discountPercent: 10,
    tag: "Natural Stability",
    rating: 4.8,
    reviewsCount: 75,
    mainImage: "https://images.unsplash.com/photo-1595950653106-6c9ebd614d3a?auto=format&fit=crop&w=800&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1595950653106-6c9ebd614d3a?auto=format&fit=crop&w=800&q=80"
    ],
    tagline: "Desain low-drop natural dengan sol luar terarah untuk stabilitas beban bebas dan mobilitas sendi kaki.",
    description: "Pendekatan latihan alami dengan ruang jari kaki leluasa. Minimus TR v2 memberi sensasi barefoot terkontrol dengan bantalan responsif tipis agar Anda merasakan koneksi langsung dengan lantai latihan saat kettlebell swing dan lunges.",
    sizes: ["40", "41", "42", "43", "44"],
    stock: { "40": 5, "41": 7, "42": 8, "43": 4, "44": 3 },
    specs: {
      brand: "New Balance",
      tipe: "Functional Fitness / Barefoot Trainer",
      berat: "240 gram",
      heelDrop: "4 mm",
      stackHeight: "16 mm / 12 mm",
      upperMaterial: "Lightweight Breathable Mesh with TPU Film",
      midsole: "Responsive Cushioning Foam Core",
      outsole: "Full Rubber Multi-Directional Hexagonal Lugs",
      jarakRekomendasi: "Kettlebell, Calisthenics, Plyometrics"
    },
    features: [
      "Heel drop rendah 4mm melatih keseimbangan alami postur tubuh.",
      "Toe box luas memberi ruang bagi jari kaki untuk mencengkeram lantai.",
      "Bahan super ringan anti gerah saat sesi latihan interval tinggi.",
      "Karet sol anti-abrasi awet untuk latihan indoor maupun outdoor."
    ],
    reviews: [
      { user: "Ahmad Zaki", location: "Surakarta", rating: 5, date: "03 November 2026", comment: "Enak banget buat calisthenics dan angkat beban, jari kaki ga kejepit!" }
    ]
  },
  {
    id: 15,
    name: "New Balance Fresh Foam X Hierro v8",
    slug: "new-balance-hierro-v8-trail",
    brand: "New Balance",
    brandSlug: "new-balance",
    category: "trail",
    categoryLabel: "Trail Running",
    price: 2299000,
    originalPrice: 2599000,
    discountPercent: 12,
    tag: "Vibram All-Terrain",
    rating: 4.9,
    reviewsCount: 104,
    mainImage: "https://images.unsplash.com/photo-1461896836934-ffe607ba8211?auto=format&fit=crop&w=800&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1461896836934-ffe607ba8211?auto=format&fit=crop&w=800&q=80"
    ],
    tagline: "Outsole Vibram Megagrip dengan bantalan tebal Fresh Foam X untuk ekspedisi lintasan gunung jarak jauh.",
    description: "Hierro v8 memadukan keempukan khas jalan raya New Balance dengan ketangguhan tapak sol legendaris Vibram Megagrip. Melindungi kaki dari bebatuan tajam tanpa kehilangan kenyamanan pijakan sepanjang hari di alam bebas.",
    sizes: ["40", "41", "42", "43", "44", "45"],
    stock: { "40": 5, "41": 8, "42": 10, "43": 6, "44": 4, "45": 2 },
    specs: {
      brand: "New Balance",
      tipe: "Long-Distance Trail Running",
      berat: "318 gram",
      heelDrop: "8 mm",
      stackHeight: "36 mm / 28 mm",
      upperMaterial: "Tightly Woven Mesh with Toe Protect Overlay",
      midsole: "Fresh Foam X Soft Compound",
      outsole: "Vibram Megagrip Lugged Rubber (4.5mm)",
      jarakRekomendasi: "Jalur Gunung, Hutan, Ultra Trail 20k - 80k"
    },
    features: [
      "Sol Vibram Megagrip memberi cengkeraman superior di batuan licin.",
      "Fitur Toe Protect melindungi jari kaki dari benturan batu dan akar pohon.",
      "Bantalan Fresh Foam X tebal meredam getaran keras di turunan curam.",
      "Bahan upper bernapas rapat mencegah debu dan pasir masuk ke dalam sepatu."
    ],
    reviews: [
      { user: "Wahyu Tri", location: "Yogyakarta", rating: 5, date: "09 November 2026", comment: "Hierro v8 empuk banget buat trail, sol Vibram nya gak ada lawan di batu basah." }
    ]
  },
  {
    id: 16,
    name: "New Balance 550 White Green Vintage",
    slug: "new-balance-550-white-green",
    brand: "New Balance",
    brandSlug: "new-balance",
    category: "sneakers",
    categoryLabel: "Sneakers Casual",
    price: 1999000,
    originalPrice: 2299000,
    discountPercent: 13,
    tag: "Retro Court Hype",
    rating: 4.9,
    reviewsCount: 290,
    mainImage: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=800&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=800&q=80"
    ],
    tagline: "Kelahiran kembali legenda basket tahun 1989 dengan kulit berpori premium dan aksen hijau botol vintage.",
    description: "Sepatu yang merebut perhatian para pecinta sneakers dan streetwear dunia. Siluet retro basket low-top dengan kulit tebal berkualitas tinggi, aksen warna hijau klasik, dan sol berprofil kokoh yang sangat fotogenik untuk gaya harian.",
    sizes: ["39", "40", "41", "42", "43", "44"],
    stock: { "39": 7, "40": 11, "41": 15, "42": 12, "43": 8, "44": 4 },
    specs: {
      brand: "New Balance",
      tipe: "Heritage Basketball / Casual Lifestyle",
      berat: "410 gram",
      heelDrop: "10 mm",
      stackHeight: "26 mm / 16 mm",
      upperMaterial: "Heavyweight Leather with Perforated Midfoot Panels",
      midsole: "EVA Foam Core",
      outsole: "Two-Tone Solid Rubber Cupsole",
      jarakRekomendasi: "Streetwear, Daily Lifestyle, Casual Fashion"
    },
    features: [
      "Konstruksi kulit asli berpori yang kokoh dan tahan lama.",
      "Logo 'N' timbul dan angka '550' ikonik di bagian samping.",
      "Outsole karet dua warna memberikan traksi dan estetika retro otentik.",
      "Bantalan kerah pergelangan kaki tebal menjaga kenyamanan saat dipakai seharian."
    ],
    reviews: [
      { user: "Rizky Pratama", location: "Jakarta", rating: 5, date: "15 November 2026", comment: "Warna white green-nya cakep parah! Kulitnya solid dan tebal, mantap!" }
    ]
  },
  {
    id: 17,
    name: "New Balance TWO WXY v4 Dual-Fuel",
    slug: "new-balance-two-wxy-v4",
    brand: "New Balance",
    brandSlug: "new-balance",
    category: "basketball",
    categoryLabel: "Basketball Shoes",
    price: 2199000,
    originalPrice: 2499000,
    discountPercent: 12,
    tag: "Positionless Play",
    rating: 4.8,
    reviewsCount: 82,
    mainImage: "https://images.unsplash.com/photo-1579338559194-a162d19bf842?auto=format&fit=crop&w=800&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1579338559194-a162d19bf842?auto=format&fit=crop&w=800&q=80"
    ],
    tagline: "Teknologi gabungan busa FuelCell berdaya tolak tinggi dan Fresh Foam X peredam benturan di lapangan basket.",
    description: "Didesain untuk pemain serba bisa yang bergerak cepat di kedua sisi lapangan (offense dan defense). Kombinasi dua teknologi busa terbaik New Balance memberi daya lompat responsif sekaligus perlindungan tumit saat mendarat keras.",
    sizes: ["40", "41", "42", "43", "44", "45"],
    stock: { "40": 4, "41": 7, "42": 8, "43": 5, "44": 3, "45": 2 },
    specs: {
      brand: "New Balance",
      tipe: "Basketball Court Pro",
      berat: "375 gram",
      heelDrop: "7 mm",
      stackHeight: "26 mm / 19 mm",
      upperMaterial: "Split-Construction Engineered Mesh & Synthetic Film",
      midsole: "Dual-Density FuelCell + Fresh Foam X",
      outsole: "Generative Data-Informed Court Rubber",
      jarakRekomendasi: "Indoor Basketball & Outdoor Court"
    },
    features: [
      "FuelCell di bagian depan memberi dorongan ledakan langkah pertama yang cepat.",
      "Fresh Foam X di tumit meredam benturan saat rebound keras.",
      "Pola traksi sol berbasis data ilmiah menghentikan selip saat pergantian arah kilat.",
      "Konstruksi upper fleksibel dan sangat ringan untuk sepatu basket modern."
    ],
    reviews: [
      { user: "Fikri Maulana", location: "Bandung", rating: 5, date: "04 November 2026", comment: "Bantalan FuelCell-nya enak banget pas drive ke ring. Ringan buat ukuran sepatu basket." }
    ]
  },
  {
    id: 18,
    name: "New Balance Audazo v6 Pro Futsal IN",
    slug: "new-balance-audazo-v6-pro-futsal",
    brand: "New Balance",
    brandSlug: "new-balance",
    category: "futsal",
    categoryLabel: "Futsal Shoes",
    price: 1499000,
    originalPrice: 1749000,
    discountPercent: 14,
    tag: "Pro Futsal Control",
    rating: 4.8,
    reviewsCount: 96,
    mainImage: "https://images.unsplash.com/photo-1511556532299-8f662fc26c06?auto=format&fit=crop&w=800&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1511556532299-8f662fc26c06?auto=format&fit=crop&w=800&q=80"
    ],
    tagline: "Kulit full-grain empuk dengan busa Fresh Foam di sol tengah untuk sentuhan bola kelas profesional.",
    description: "Sepatu futsal resmi pilihan para bintang futsal dunia. Audazo v6 Pro dirancang khusus dengan bahan kulit lembut di zona sentuhan bola depan, dipadukan busa Fresh Foam peredam hentakan lantai keras lapangan futsal.",
    sizes: ["39", "40", "41", "42", "43", "44"],
    stock: { "39": 5, "40": 8, "41": 10, "42": 7, "43": 5, "44": 3 },
    specs: {
      brand: "New Balance",
      tipe: "Professional Futsal (IN)",
      berat: "250 gram",
      heelDrop: "6 mm",
      stackHeight: "20 mm / 14 mm",
      upperMaterial: "Full-Grain Leather Vamp with Breathable Mesh Quarters",
      midsole: "Fresh Foam Midsole Cushioning",
      outsole: "Non-Marking Indoor Rubber with Directional Wave Tread",
      jarakRekomendasi: "Futsal Vinyl, Parquet Kayu, Karpet Semen"
    },
    features: [
      "Bahan kulit asli di ujung depan memberi sentuhan bola yang sangat lengket dan akurat.",
      "Bantalan Fresh Foam mencegah telapak kaki pegal di lapangan semen keras.",
      "Toe cap pelindung khusus untuk teknik tendangan cungkil (toe-poke).",
      "Sol karet non-marking berdaya cengkeram instan untuk manuver tipuan badan."
    ],
    reviews: [
      { user: "Irfan Hakim", location: "Solo", rating: 5, date: "11 November 2026", comment: "Kulitnya empuk banget! Buat kontrol bola-bola atas di futsal langsung nempel." }
    ]
  },

  // ========================================================
  // 4. BRAND: PUMA (6 Kategori Lengkap)
  // ========================================================
  {
    id: 19,
    name: "Puma Velocity Nitro 3 Road Runner",
    slug: "puma-velocity-nitro-3",
    brand: "Puma",
    brandSlug: "puma",
    category: "running",
    categoryLabel: "Road Running",
    price: 1899000,
    originalPrice: 2199000,
    discountPercent: 14,
    tag: "High Energy Daily",
    rating: 4.8,
    reviewsCount: 128,
    mainImage: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=800&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=800&q=80"
    ],
    tagline: "Busa Nitro Foam dengan infus nitrogen super responsif dan outsole karet PUMAGRIP paling mencengkeram di kelasnya.",
    description: "Kombinasi sempurna antara bantalan empuk dan daya dorong bertenaga. Velocity Nitro 3 menggunakan busa berinfus gas nitrogen yang memberi pantulan langkah responsif di aspal, didukung sol karet PUMAGRIP yang terkenal anti-licin di jalanan basah.",
    sizes: ["39", "40", "41", "42", "43", "44", "45"],
    stock: { "39": 6, "40": 9, "41": 12, "42": 8, "43": 6, "44": 4, "45": 2 },
    specs: {
      brand: "Puma",
      tipe: "Road Running / All-Round Daily",
      berat: "245 gram (Size 42)",
      heelDrop: "8 mm",
      stackHeight: "36 mm / 28 mm",
      upperMaterial: "Engineered Mesh with PWRTAPE Reinforcement",
      midsole: "NITRO Foam + PROFOAMLITE Base",
      outsole: "PUMAGRIP All-Weather Durable Rubber",
      jarakRekomendasi: "5 km - 21 km Half Marathon"
    },
    features: [
      "Busa NITRO berinfus nitrogen memberikan sensasi pantulan langkah yang lincah.",
      "Outsole PUMAGRIP terbukti salah satu karet lari jalan raya paling mencengkeram di dunia.",
      "PWRTAPE di sisi atas memberi topangan ekstra pada struktur kaki.",
      "Tumit berkontur TPU menjaga pendaratan kaki tetap stabil lurus."
    ],
    reviews: [
      { user: "Doni Prasetyo", location: "Surakarta", rating: 5, date: "14 November 2026", comment: "PUMAGRIP beneran gak ada obat cengkeramannya pas lari pagi hujan-hujanan di Solo!" }
    ]
  },
  {
    id: 20,
    name: "Puma Fuse 2.0 Strength Trainer",
    slug: "puma-fuse-2-trainer",
    brand: "Puma",
    brandSlug: "puma",
    category: "training",
    categoryLabel: "Gym & Training",
    price: 1599000,
    originalPrice: 1799000,
    discountPercent: 11,
    tag: "Heavy Lifting Base",
    rating: 4.8,
    reviewsCount: 86,
    mainImage: "https://images.unsplash.com/photo-1595950653106-6c9ebd614d3a?auto=format&fit=crop&w=800&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1595950653106-6c9ebd614d3a?auto=format&fit=crop&w=800&q=80"
    ],
    tagline: "Desain sol luar rata berprofil lebar dengan drop 4mm untuk landasan kokoh saat angkat beban maksimal.",
    description: "Dibangun dari saran komunitas atlet functional fitness dunia. Fuse 2.0 menghadirkan tapak lebar dengan ruang jari leluasa, sol karet pembungkus samping untuk proteksi tali, dan bantalan internal yang tidak mudah kempes di bawah tekanan barbell berat.",
    sizes: ["40", "41", "42", "43", "44"],
    stock: { "40": 5, "41": 7, "42": 9, "43": 5, "44": 3 },
    specs: {
      brand: "Puma",
      tipe: "Strength / CrossFit / Gym",
      berat: "325 gram",
      heelDrop: "4 mm",
      stackHeight: "18 mm / 14 mm",
      upperMaterial: "High-Tenacity Mesh with FuseFlex Grooves",
      midsole: "Internal Shock-Absorption EVA Midsole",
      outsole: "PUMAGRIP Rubber with Vertical Flex Grooves",
      jarakRekomendasi: "Deadlift, Clean & Jerk, Box Jumps"
    },
    features: [
      "Drop rendah 4mm memberikan postur angkat beban yang solid dan kokoh.",
      "Lekukan FuseFlex di sol depan membantu kelenturan saat lari sprint pendek dan push-up.",
      "Karet sol luar PUMAGRIP mengunci posisi kaki di karpet gym tanpa goyang.",
      "Upper tahan abrasi melindungi kaki dari gesekan alat-alat gym."
    ],
    reviews: [
      { user: "Bagus Setiawan", location: "Yogyakarta", rating: 5, date: "08 November 2026", comment: "Bagus banget buat deadlift dan squat, telapak nempel mantap di lantai." }
    ]
  },
  {
    id: 21,
    name: "Puma Fast-Trac Nitro 2 All-Terrain",
    slug: "puma-fast-trac-nitro-2-trail",
    brand: "Puma",
    brandSlug: "puma",
    category: "trail",
    categoryLabel: "Trail Running",
    price: 1799000,
    originalPrice: 2099000,
    discountPercent: 14,
    tag: "Door-to-Trail Hybrid",
    rating: 4.8,
    reviewsCount: 78,
    mainImage: "https://images.unsplash.com/photo-1461896836934-ffe607ba8211?auto=format&fit=crop&w=800&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1461896836934-ffe607ba8211?auto=format&fit=crop&w=800&q=80"
    ],
    tagline: "Sepatu trail ringan hybrid dengan lug 4mm dan lapisan busa ganda Nitro untuk jalur campuran aspal ke tanah.",
    description: "Pilihan ideal bagi pelari yang ingin berlari dari depan pintu rumah di jalan aspal dan langsung masuk ke jalur alam terbuka. Busa Nitro di bagian atas meredam benturan jalanan, sementara sol karet PUMAGRIP-ATR bergigi 4mm mencengkeram tanah becek.",
    sizes: ["40", "41", "42", "43", "44"],
    stock: { "40": 4, "41": 7, "42": 8, "43": 5, "44": 3 },
    specs: {
      brand: "Puma",
      tipe: "Door-to-Trail Hybrid",
      berat: "260 gram",
      heelDrop: "8 mm",
      stackHeight: "34 mm / 26 mm",
      upperMaterial: "Ripstop Mesh with Drainage Ports",
      midsole: "NITRO Foam + PROFOAMLITE Layer",
      outsole: "PUMAGRIP-ATR All-Terrain Rubber (4mm Lugs)",
      jarakRekomendasi: "Gravel, Tanah Hutan, Aspal Kasar 5k - 25k"
    },
    features: [
      "Sol PUMAGRIP-ATR khusus jalur alam tidak cepat aus saat diinjak di aspal.",
      "Saluran drainase air di sol depan membuang air dengan cepat jika terendam.",
      "Upper bahan ripstop anti sobek dari duri dan semak belukar.",
      "Bobot sangat ringan di kelas sepatu trail serbaguna."
    ],
    reviews: [
      { user: "Agus Widodo", location: "Solo", rating: 5, date: "06 November 2026", comment: "Cocok banget buat lari dari jalan raya terus nyambung ke bukit, enteng dan ga licin." }
    ]
  },
  {
    id: 22,
    name: "Puma Suede Classic XXI Iconic",
    slug: "puma-suede-classic-xxi",
    brand: "Puma",
    brandSlug: "puma",
    category: "sneakers",
    categoryLabel: "Sneakers Casual",
    price: 1199000,
    originalPrice: 1399000,
    discountPercent: 14,
    tag: "Retro B-Boy Icon",
    rating: 4.9,
    reviewsCount: 340,
    mainImage: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=800&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=800&q=80"
    ],
    tagline: "Sepatu suede paling legendaris sejak tahun 1968 dengan Formstrip khas dan sentuhan gaya retro autentik.",
    description: "Dari panggung atletik Olimpiade 1968 hingga lantai breakdance New York, Puma Suede adalah legenda sejati. Dibalut bahan suede beludru tebal premium dengan siluet klasik yang nyaman dipadukan dengan celana jeans, jogger, maupun celana pendek santai.",
    sizes: ["39", "40", "41", "42", "43", "44"],
    stock: { "39": 8, "40": 12, "41": 15, "42": 11, "43": 7, "44": 4 },
    specs: {
      brand: "Puma",
      tipe: "Heritage Lifestyle / Streetwear",
      berat: "350 gram",
      heelDrop: "8 mm",
      stackHeight: "22 mm / 14 mm",
      upperMaterial: "100% Premium Suede Leather",
      midsole: "Comfort Cushioned Sockliner",
      outsole: "Solid Textured Rubber Outsole",
      jarakRekomendasi: "Daily Walk, Cafe Hangout, Lifestyle"
    },
    features: [
      "Bahan suede berkualitas tinggi yang halus dan memberi karakter mewah.",
      "Logo Puma Formstrip putih di samping dan lambang foil emas berkilau.",
      "Kerah busa empuk di pergelangan kaki untuk kenyamanan sepanjang hari.",
      "Sol karet kokoh anti-selip di trotoar perkotaan."
    ],
    reviews: [
      { user: "Dian Permana", location: "Jakarta", rating: 5, date: "13 November 2026", comment: "Puma Suede gak pernah salah. Bahannya tebel, warnanya awet, dipake nongkrong keren abis." }
    ]
  },
  {
    id: 23,
    name: "Puma MB.03 LaMelo Ball 'Toxic'",
    slug: "puma-mb03-lamelo-ball",
    brand: "Puma",
    brandSlug: "puma",
    category: "basketball",
    categoryLabel: "Basketball Shoes",
    price: 2299000,
    originalPrice: 2599000,
    discountPercent: 12,
    tag: "Not From Here",
    rating: 4.9,
    reviewsCount: 112,
    mainImage: "https://images.unsplash.com/photo-1579338559194-a162d19bf842?auto=format&fit=crop&w=800&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1579338559194-a162d19bf842?auto=format&fit=crop&w=800&q=80"
    ],
    tagline: "Sepatu basket khas LaMelo Ball dengan bantalan busa NITRO dan desain motif cakar antariksa eksplosif.",
    description: "Dirancang untuk gaya bermain tidak terduga dan penuh kreativitas LaMelo Ball di NBA. Sepatu ini menggabungkan busa berinfus nitrogen NITRO di seluruh sol untuk lompatan tinggi dan mendarat mulus, dibungkus pola sayatan cakar liar yang mencuri perhatian.",
    sizes: ["40", "41", "42", "43", "44", "45"],
    stock: { "40": 4, "41": 7, "42": 8, "43": 5, "44": 3, "45": 2 },
    specs: {
      brand: "Puma",
      tipe: "Basketball Signature Performance",
      berat: "390 gram",
      heelDrop: "8 mm",
      stackHeight: "26 mm / 18 mm",
      upperMaterial: "Seamless Engineered Mesh with Slime Claw Cutaways",
      midsole: "Full-Length NITRO Infused Foam",
      outsole: "High-Abrasion Full-Coverage Rubber with Rare Wings Tread",
      jarakRekomendasi: "Indoor Hardwood & Outdoor Basketball Court"
    },
    features: [
      "Busa NITRO berinfus nitrogen memberikan daya dorong lompat yang instan.",
      "Outsole karet membungkus hingga dinding samping untuk manuver crossover ekstrem.",
      "Struktur upper bernapas menjaga kaki tetap dingin di kuarter penentuan.",
      "Desain grafis 'RARE' khas LaMelo yang sangat unik di lapangan."
    ],
    reviews: [
      { user: "Reza Pahlevi", location: "Surabaya", rating: 5, date: "10 November 2026", comment: "Sepatu basket paling empuk dan traksinya berdecit kencang di lapangan! Keren banget." }
    ]
  },
  {
    id: 24,
    name: "Puma Future Match IT Indoor Pro",
    slug: "puma-future-match-it-futsal",
    brand: "Puma",
    brandSlug: "puma",
    category: "futsal",
    categoryLabel: "Futsal Shoes",
    price: 1199000,
    originalPrice: 1399000,
    discountPercent: 14,
    tag: "Agility Playmaker",
    rating: 4.8,
    reviewsCount: 102,
    mainImage: "https://images.unsplash.com/photo-1511556532299-8f662fc26c06?auto=format&fit=crop&w=800&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1511556532299-8f662fc26c06?auto=format&fit=crop&w=800&q=80"
    ],
    tagline: "Teknologi rajut FUZIONFIT360 yang adaptif dengan sol karet tipis indoor untuk kelincahan playmaker.",
    description: "Terinspirasi oleh gaya bermain lincah Neymar Jr. Menggunakan upper rajutan elastis FUZIONFIT360 yang mengunci punggung kaki dengan nyaman (bisa dipakai dengan atau tanpa tali), serta sol indoor datar non-marking untuk akselerasi instan.",
    sizes: ["39", "40", "41", "42", "43", "44"],
    stock: { "39": 6, "40": 8, "41": 10, "42": 7, "43": 5, "44": 3 },
    specs: {
      brand: "Puma",
      tipe: "Futsal / Indoor Trainer (IT)",
      berat: "240 gram",
      heelDrop: "5 mm",
      stackHeight: "18 mm / 13 mm",
      upperMaterial: "FUZIONFIT360 Dual-Mesh & Stretch Knit",
      midsole: "Low-Profile EVA Midsole",
      outsole: "Non-Marking Indoor Rubber Sole",
      jarakRekomendasi: "Lapangan Futsal Vinyl, Parquet, Semen Halus"
    },
    features: [
      "Upper FUZIONFIT360 beradaptasi sempurna dengan lekukan punggung kaki Anda.",
      "Tekstur mikro 3D di area sentuh utama untuk akurasi umpan satu sentuhan.",
      "Sol karet datar berdaya cengkeram instan untuk gerakan pivot tipuan.",
      "Kerah elastis yang mudah dipasang dan menopang pergelangan kaki."
    ],
    reviews: [
      { user: "Fajar Sidik", location: "Solo", rating: 5, date: "07 November 2026", comment: "Rajutannya nempel banget di kaki kayak kaos kaki, pas dipake nendang bola akurat!" }
    ]
  },

  // ========================================================
  // 5. BRAND: HOKA (6 Kategori Lengkap)
  // ========================================================
  {
    id: 25,
    name: "Hoka Clifton 9 Ultra Plush",
    slug: "hoka-clifton-9-ultra-plush",
    brand: "Hoka",
    brandSlug: "hoka",
    category: "running",
    categoryLabel: "Road Running",
    price: 2599000,
    originalPrice: 2899000,
    discountPercent: 10,
    tag: "Maximum Cloud Runner",
    rating: 5.0,
    reviewsCount: 260,
    mainImage: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=800&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1595950653106-6c9ebd614d3a?auto=format&fit=crop&w=800&q=80"
    ],
    tagline: "Sepatu lari sol tebal paling populer di dunia dengan penambahan busa 3mm namun berbobot lebih ringan.",
    description: "Standar tertinggi kenyamanan lari jalan aspal harian. Menghadirkan tumpukan busa EVA kompresi tebal yang menyerap guncangan benturan hingga 90%, dipadukan teknologi lengkungan Meta-Rocker yang membuat setiap langkah bergulir mulus tanpa beban.",
    sizes: ["39", "40", "41", "42", "43", "44", "45"],
    stock: { "39": 7, "40": 11, "41": 15, "42": 12, "43": 9, "44": 6, "45": 3 },
    specs: {
      brand: "Hoka",
      tipe: "Max Cushion Road Running",
      berat: "248 gram (Size 42)",
      heelDrop: "5 mm",
      stackHeight: "32 mm / 27 mm",
      upperMaterial: "Breathable Engineered Knit Upper",
      midsole: "Compression Molded EVA Foam",
      outsole: "Durabrasion High-Wear Rubber Zones",
      jarakRekomendasi: "Daily Run, Long Run, 42 km Marathon"
    },
    features: [
      "Busa tebal maksimalis menyerap hentakan benturan aspal jalanan secara sempurna.",
      "Early Stage Meta-Rocker memberikan dorongan guling langkah yang hemat tenaga.",
      "Tumit empuk berkontur melindungi tendon achilles dari tekanan.",
      "Sangat ringan untuk ukuran sepatu dengan bantalan setebal ini."
    ],
    reviews: [
      { user: "dr. Tirta Wijaya", location: "Surakarta", rating: 5, date: "15 November 2026", comment: "Hoka Clifton 9 penyelamat lutut pelari! Mau lari 21 km aspal Solo tetep berasa empuk dan ga pegal." }
    ]
  },
  {
    id: 26,
    name: "Hoka Kawana 2 Multi-Fitness",
    slug: "hoka-kawana-2-trainer",
    brand: "Hoka",
    brandSlug: "hoka",
    category: "training",
    categoryLabel: "Gym & Training",
    price: 2399000,
    originalPrice: 2699000,
    discountPercent: 11,
    tag: "Gym & Treadmill",
    rating: 4.8,
    reviewsCount: 94,
    mainImage: "https://images.unsplash.com/photo-1595950653106-6c9ebd614d3a?auto=format&fit=crop&w=800&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1595950653106-6c9ebd614d3a?auto=format&fit=crop&w=800&q=80"
    ],
    tagline: "Geometri tumit SwallowTail yang stabil untuk transisi mulus dari treadmill, angkat beban, hingga kelas aerobik.",
    description: "Sepatu serbaguna yang dirancang untuk transisi mulus antara sesi lari treadmill di gym dan latihan beban fungsional. Dilengkapi tumit bercabang SwallowTail yang memecah benturan saat mendarat dan menjaga postur kaki tetap tegak seimbang.",
    sizes: ["40", "41", "42", "43", "44"],
    stock: { "40": 5, "41": 8, "42": 10, "43": 6, "44": 3 },
    specs: {
      brand: "Hoka",
      tipe: "Gym / Treadmill / Cross-Training",
      berat: "295 gram",
      heelDrop: "5 mm",
      stackHeight: "30 mm / 25 mm",
      upperMaterial: "Single-Layer Creel Jacquard Knit",
      midsole: "CMEVA Balanced Cushion Foam",
      outsole: "Durabrasion Rubber with Flat Stability Pods",
      jarakRekomendasi: "Treadmill Run, Kettlebell, Bodyweight HIIT"
    },
    features: [
      "Tumit SwallowTail bercabang memberikan stabilitas ekstra saat melangkah.",
      "Bantalan empuk seimbang nyaman untuk lari treadmill maupun jalan santai.",
      "Upper rajut fleksibel yang memeluk kaki tanpa titik tekanan sakit.",
      "Sol karet datar tidak licin di permukaan lantai fitness center."
    ],
    reviews: [
      { user: "Siti Rahmawati", location: "Semarang", rating: 5, date: "09 November 2026", comment: "Enak banget buat olahraga campur-campur di gym, treadmill oke angkat beban juga stabil." }
    ]
  },
  {
    id: 27,
    name: "Hoka Speedgoat 6 Vibram Megagrip",
    slug: "hoka-speedgoat-6-trail",
    brand: "Hoka",
    brandSlug: "hoka",
    category: "trail",
    categoryLabel: "Trail Running",
    price: 2799000,
    originalPrice: 3099000,
    discountPercent: 10,
    tag: "King of the Mountain",
    rating: 5.0,
    reviewsCount: 195,
    mainImage: "https://images.unsplash.com/photo-1461896836934-ffe607ba8211?auto=format&fit=crop&w=800&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1461896836934-ffe607ba8211?auto=format&fit=crop&w=800&q=80"
    ],
    tagline: "Sepatu trail nomor satu di dunia dengan sol Vibram Megagrip lug 5mm berteknologi Traction Lug.",
    description: "Dinamai dari atlet legenda ultramaraton Karl Meltzer 'The Speedgoat'. Menghadirkan formula busa sol tengah yang lebih ringan dan responsif, dibekali sol luar Vibram Megagrip bergigi 5mm mikro yang mencengkeram medan tanah gembur, lumpur, dan batuan terjal pegunungan.",
    sizes: ["40", "41", "42", "43", "44", "45"],
    stock: { "40": 5, "41": 8, "42": 11, "43": 7, "44": 4, "45": 2 },
    specs: {
      brand: "Hoka",
      tipe: "Technical Trail Running",
      berat: "278 gram",
      heelDrop: "5 mm",
      stackHeight: "40 mm / 35 mm",
      upperMaterial: "Lightweight Woven Textile with Protective Rand",
      midsole: "Updated Light CMEVA High-Rebound Foam",
      outsole: "Vibram Megagrip with Traction Lug (5mm Cleats)",
      jarakRekomendasi: "Jalur Lintas Gunung, Ultra Trail 20k - 100k"
    },
    features: [
      "Sol luar Vibram Megagrip dengan Traction Lug meningkatkan cengkeraman hingga 20%.",
      "Bantalan super tebal melindungi tapak kaki dari bebatuan tajam tanpa perlu plat kaku.",
      "Lidah sepatu ganda yang nyaman tidak bergeser saat menuruni lereng gunung.",
      "Bahan upper bernapas cepat kering saat melintasi sungai dangkal."
    ],
    reviews: [
      { user: "Bambang Pamungkas", location: "Bandung", rating: 5, date: "11 November 2026", comment: "Speedgoat 6 gak pernah ngecewain. Naik turun gunung Merbabu batuan licin tetep nempel!" }
    ]
  },
  {
    id: 28,
    name: "Hoka Transport Lifestyle Commuter",
    slug: "hoka-transport-lifestyle",
    brand: "Hoka",
    brandSlug: "hoka",
    category: "sneakers",
    categoryLabel: "Sneakers Casual",
    price: 2499000,
    originalPrice: 2799000,
    discountPercent: 11,
    tag: "Urban Commuter",
    rating: 4.9,
    reviewsCount: 165,
    mainImage: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=800&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=800&q=80"
    ],
    tagline: "Sepatu komuter kasual perkotaan dengan sistem tali cepat quick-toggle dan sol Vibram EcoStep.",
    description: "Didesain di persimpangan antara performa lari dan gaya hidup perkotaan. Hoka Transport menawarkan keempukan legendaris Hoka dalam balutan desain minimalis modern yang tahan air ringan (Cordura abrasion-resistant), lengkap dengan tali elastis serut tanpa perlu repot mengikat.",
    sizes: ["39", "40", "41", "42", "43", "44"],
    stock: { "39": 6, "40": 9, "41": 13, "42": 10, "43": 6, "44": 3 },
    specs: {
      brand: "Hoka",
      tipe: "Urban Commuter / Casual Lifestyle",
      berat: "318 gram",
      heelDrop: "5 mm",
      stackHeight: "29 mm / 24 mm",
      upperMaterial: "Cordura Abrasion-Resistant Textile with 360-degree Reflectivity",
      midsole: "30% Sugarcane EVA Sustainable Foam",
      outsole: "Vibram EcoStep Natural High-Traction Rubber",
      jarakRekomendasi: "Daily Commute, Traveling, 10,000 Steps Daily Walk"
    },
    features: [
      "Sistem tali elastis quick-toggle memudahkan pasang lepas sepatu dalam 2 detik.",
      "Kain Cordura tahan gores dan tidak mudah robek terkena gesekan perkotaan.",
      "Sol Vibram EcoStep memberikan daya cengkeram kuat di lantai ubin licin.",
      "Reflektif 360 derajat bercahaya terang saat tersorot lampu kendaraan malam hari."
    ],
    reviews: [
      { user: "Alvin Chandra", location: "Jakarta", rating: 5, date: "13 November 2026", comment: "Sepatu jalan paling nyaman di dunia. Buat jalan 20.000 langkah di liburan kaki ga pegel sama sekali." }
    ]
  },
  {
    id: 29,
    name: "Hoka Mach X High-Energy Court",
    slug: "hoka-mach-x-court",
    brand: "Hoka",
    brandSlug: "hoka",
    category: "basketball",
    categoryLabel: "Basketball Shoes",
    price: 2899000,
    originalPrice: 3299000,
    discountPercent: 12,
    tag: "High Energy Court",
    rating: 4.8,
    reviewsCount: 72,
    mainImage: "https://images.unsplash.com/photo-1579338559194-a162d19bf842?auto=format&fit=crop&w=800&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1579338559194-a162d19bf842?auto=format&fit=crop&w=800&q=80"
    ],
    tagline: "Sepatu performa court berplat Pebax dengan bantalan PEBA super empuk untuk pantulan lompatan tanpa batas.",
    description: "Inovasi plat propulsi Pebax yang disematkan di antara lapisan busa PEBA super empuk. Diciptakan bagi pemain basket dan olahraga lapangan yang mendambakan tolakan lompatan instan dan perlindungan sendi maksimal saat mendarat berkali-kali.",
    sizes: ["40", "41", "42", "43", "44", "45"],
    stock: { "40": 4, "41": 6, "42": 8, "43": 5, "44": 3, "45": 2 },
    specs: {
      brand: "Hoka",
      tipe: "Court Performance / Explosive Bounce",
      berat: "266 gram",
      heelDrop: "5 mm",
      stackHeight: "39 mm / 34 mm",
      upperMaterial: "Creel Jacquard Breathable Engineered Mesh",
      midsole: "ProFlyX Structure: PEBA Superfoam + Pebax Plate + EVA Base",
      outsole: "Zonal High-Traction Sticky Court Rubber",
      jarakRekomendasi: "Indoor Basketball, Court Agility, Jump Training"
    },
    features: [
      "Pelat Pebax mendorong energi langkah dan lompatan dengan pengembalian tenaga 85%.",
      "Busa PEBA super empuk mengurangi beban benturan di lutut dan tumit.",
      "Tapak sol karet berpola cengkeram multi-sudut anti-selip.",
      "Kerah pergelangan kaki empuk mengunci pergelangan dengan pas."
    ],
    reviews: [
      { user: "Joshua Tan", location: "Surabaya", rating: 5, date: "08 November 2026", comment: "Bantalannya tebal tapi membal banget! Buat main basket lutut rasanya aman banget." }
    ]
  },
  {
    id: 30,
    name: "Hoka Bondi Indoor Speed Flex",
    slug: "hoka-bondi-indoor-speed-flex",
    brand: "Hoka",
    brandSlug: "hoka",
    category: "futsal",
    categoryLabel: "Futsal Shoes",
    price: 1799000,
    originalPrice: 2099000,
    discountPercent: 14,
    tag: "Indoor Protection",
    rating: 4.8,
    reviewsCount: 68,
    mainImage: "https://images.unsplash.com/photo-1511556532299-8f662fc26c06?auto=format&fit=crop&w=800&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1511556532299-8f662fc26c06?auto=format&fit=crop&w=800&q=80"
    ],
    tagline: "Sepatu indoor futsal beralas datar dengan perlindungan bantalan maksimal untuk mencegah tumit sakit di lantai keras.",
    description: "Kabar gembira untuk pemain futsal yang sering mengeluhkan nyeri tumit (plantar fasciitis) akibat sol futsal biasa yang terlalu tipis. Bondi Indoor menghadirkan busa tebal berprofil rendah dengan sol karet mentah non-marking yang aman di lantai keras.",
    sizes: ["39", "40", "41", "42", "43", "44"],
    stock: { "39": 5, "40": 7, "41": 9, "42": 8, "43": 4, "44": 3 },
    specs: {
      brand: "Hoka",
      tipe: "Indoor Court / Cushioned Futsal",
      berat: "275 gram",
      heelDrop: "4 mm",
      stackHeight: "24 mm / 20 mm",
      upperMaterial: "Reinforced Microfiber Leather with Breathable Mesh Panels",
      midsole: "Plush Hoka EVA Cushioning Midsole",
      outsole: "Non-Marking Gum Rubber Indoor Tread",
      jarakRekomendasi: "Lapangan Futsal Semen, Parquet & Vinyl"
    },
    features: [
      "Bantalan paling empuk di kategori sepatu futsal melindungi tumit dari benturan lantai keras.",
      "Sol karet mentah tidak meninggalkan noda dan memiliki daya cengkeram presisi.",
      "Ujung sepatu diperkuat bantalan mikro untuk sentuhan dan umpan bola terarah.",
      "Konstruksi dalam empuk mencegah lecet saat bermanuver cepat."
    ],
    reviews: [
      { user: "Rudi Hartono", location: "Solo", rating: 5, date: "10 November 2026", comment: "Solusinya buat yang suka futsal tapi tumit sering ngilu. Ini empuk banget dan gak bikin licin!" }
    ]
  },

  // ========================================================
  // 6. BRAND: ASICS (6 Kategori Lengkap)
  // ========================================================
  {
    id: 31,
    name: "Asics Gel-Nimbus 26 PureGEL",
    slug: "asics-gel-nimbus-26-puregel",
    brand: "Asics",
    brandSlug: "asics",
    category: "running",
    categoryLabel: "Road Running",
    price: 2699000,
    originalPrice: 2999000,
    discountPercent: 10,
    tag: "Japanese Cushion Mastery",
    rating: 5.0,
    reviewsCount: 230,
    mainImage: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=800&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1584735935682-2f2b69dff9d2?auto=format&fit=crop&w=800&q=80"
    ],
    tagline: "Teknologi PureGEL termutakhir 65% lebih lembut dipadukan busa FF BLAST+ ECO untuk pendaratan selembut sutra.",
    description: "Raja kenyamanan lari jalan raya dari Jepang. Gel-Nimbus 26 menyempurnakan peredaman getaran melalui unit PureGEL tersembunyi di tumit yang 65% lebih empuk dari GEL konvensional, serta sol hibrida HYBRID ASICSGRIP yang sangat mencengkeram.",
    sizes: ["39", "40", "41", "42", "43", "44", "45"],
    stock: { "39": 6, "40": 10, "41": 14, "42": 11, "43": 8, "44": 5, "45": 3 },
    specs: {
      brand: "Asics",
      tipe: "Maximum Cushion Road Running",
      berat: "304 gram (Size 42)",
      heelDrop: "8 mm",
      stackHeight: "41.5 mm / 33.5 mm",
      upperMaterial: "Engineered Knit Collar & Breathable Vamp",
      midsole: "FF BLAST+ ECO (20% Bio-based) + Internal PureGEL Technology",
      outsole: "HYBRID ASICSGRIP Compound Rubber",
      jarakRekomendasi: "Daily Easy Run, Recovery, 42 km Marathon"
    },
    features: [
      "PureGEL di bagian tumit meredam 95% getaran keras aspal saat mendarat.",
      "Busa FF BLAST+ ECO memberi dorongan langkah yang elastis dan hemat tenaga.",
      "Kerah rajut lembut memeluk pergelangan kaki tanpa gesekan penyebab lecet.",
      "Outsole hibrida tahan aus dengan traksi maksimal di aspal basah."
    ],
    reviews: [
      { user: "Budi Santoso", location: "Surakarta", rating: 5, date: "16 November 2026", comment: "Nimbus 26 juara kenyamanan! Dipakai lari marathon Manahan Solo lutut dan telapak adem ayem." }
    ]
  },
  {
    id: 32,
    name: "Asics Gel-Contend 8 Multi-Sport",
    slug: "asics-gel-contend-8-training",
    brand: "Asics",
    brandSlug: "asics",
    category: "training",
    categoryLabel: "Gym & Training",
    price: 999000,
    originalPrice: 1199000,
    discountPercent: 17,
    tag: "Reliable Fitness",
    rating: 4.8,
    reviewsCount: 155,
    mainImage: "https://images.unsplash.com/photo-1595950653106-6c9ebd614d3a?auto=format&fit=crop&w=800&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1595950653106-6c9ebd614d3a?auto=format&fit=crop&w=800&q=80"
    ],
    tagline: "Bantalan GEL tumit dengan teknologi sol AMPLIFOAM untuk ketahanan latihan gym harian yang awet dan terjangkau.",
    description: "Sepatu latihan kebugaran serbaguna yang menawarkan daya tahan luar biasa dan kenyamanan ergonomis. Menggunakan bantalan GEL di bagian belakang untuk meredam hentakan saat latihan aerobik dan lari treadmill di gym.",
    sizes: ["39", "40", "41", "42", "43", "44"],
    stock: { "39": 7, "40": 10, "41": 13, "42": 9, "43": 6, "44": 4 },
    specs: {
      brand: "Asics",
      tipe: "Gym / Multi-Sport Fitness",
      berat: "280 gram",
      heelDrop: "10 mm",
      stackHeight: "26 mm / 16 mm",
      upperMaterial: "Jacquard Mesh with Synthetic Overlays",
      midsole: "AMPLIFOAM Midsole + Rearfoot GEL Technology",
      outsole: "Solid Rubber Outsole with Flex Grooves",
      jarakRekomendasi: "Treadmill, Senam Fitness, Latihan Dumbbell"
    },
    features: [
      "Rearfoot GEL Technology menyerap benturan pendaratan kaki dengan lembut.",
      "Sol tengah AMPLIFOAM fleksibel dan tahan kempes untuk pemakaian harian.",
      "Jahitan ujung kaki yang diperkuat memperpanjang usia pemakaian sepatu.",
      "Insole OrthoLite menjaga kaki tetap sejuk bebas bau lembap."
    ],
    reviews: [
      { user: "Iwan Setiawan", location: "Yogyakarta", rating: 5, date: "05 November 2026", comment: "Harga terjangkau dengan kualitas Asics asli. Dipakai ngegym setiap hari mantap dan awet!" }
    ]
  },
  {
    id: 33,
    name: "Asics Gel-Trabuco 12 Rock Protection",
    slug: "asics-gel-trabuco-12-trail",
    brand: "Asics",
    brandSlug: "asics",
    category: "trail",
    categoryLabel: "Trail Running",
    price: 2299000,
    originalPrice: 2599000,
    discountPercent: 12,
    tag: "Mountain Armor",
    rating: 4.9,
    reviewsCount: 118,
    mainImage: "https://images.unsplash.com/photo-1461896836934-ffe607ba8211?auto=format&fit=crop&w=800&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1461896836934-ffe607ba8211?auto=format&fit=crop&w=800&q=80"
    ],
    tagline: "Plat pelindung batu Rock Protection Plate dengan sol ASICSGRIP untuk keamanan melintasi jalur teknis curam.",
    description: "Benteng pelindung bagi pelari alam bebas. Gel-Trabuco 12 dilengkapi pelat pelindung bebatuan lentur yang melindungi telapak kaki dari batu tajam, serta sol luar ASICSGRIP bermotif khusus yang mencengkeram tanah licin dan lumpur tanjakan secara agresif.",
    sizes: ["40", "41", "42", "43", "44", "45"],
    stock: { "40": 5, "41": 8, "42": 10, "43": 6, "44": 4, "45": 2 },
    specs: {
      brand: "Asics",
      tipe: "Technical Trail Running",
      berat: "314 gram",
      heelDrop: "8 mm",
      stackHeight: "36 mm / 28 mm",
      upperMaterial: "Breathable Mesh with 3D Print Overlays",
      midsole: "FF BLAST Foam + Rearfoot GEL + Rock Protection Plate",
      outsole: "ASICSGRIP Proprietary Compound Rubber (4.5mm Lugs)",
      jarakRekomendasi: "Jalur Gunung Berbatu, Hutan, 20k - 70k Ultra"
    },
    features: [
      "Plat pelindung batu (Rock Protection Plate) fleksibel melindungi dari tusukan batu tajam.",
      "Outsole ASICSGRIP salah satu karet trail paling lengket di permukaan basah.",
      "Kantung tali di lidah sepatu (lace garage) mencegah tali tersangkut ranting pohon.",
      "Rearfoot GEL menyerap guncangan keras saat menuruni lereng berbatu."
    ],
    reviews: [
      { user: "Wisnu Pradana", location: "Malang", rating: 5, date: "12 November 2026", comment: "Trabuco 12 beneran kokoh! Ngelibas jalur bebatuan tajam telapak kaki aman gak berasa sakit." }
    ]
  },
  {
    id: 34,
    name: "Asics Gel-Kayano 14 Silver Cream",
    slug: "asics-gel-kayano-14-silver-cream",
    brand: "Asics",
    brandSlug: "asics",
    category: "sneakers",
    categoryLabel: "Sneakers Casual",
    price: 2399000,
    originalPrice: 2699000,
    discountPercent: 11,
    tag: "Y2K Aesthetic King",
    rating: 5.0,
    reviewsCount: 310,
    mainImage: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=800&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=800&q=80"
    ],
    tagline: "Sneakers paling dicari pecinta mode global dengan siluet retro running Y2K, jaring perak mengilap, dan bantalan GEL terekspos.",
    description: "Fenomena streetwear dunia yang menyapu panggung mode internasional. Membawa kembali estetika lari era tahun 2008 dengan lapisan kulit sintetis silver mengilap, jaring breathable berpori besar, dan unit GEL legendaris yang nyaman luar biasa untuk dipakai jalan kaki seharian.",
    sizes: ["39", "40", "41", "42", "43", "44"],
    stock: { "39": 7, "40": 11, "41": 15, "42": 12, "43": 8, "44": 4 },
    specs: {
      brand: "Asics",
      tipe: "Heritage Running / Streetwear Lifestyle",
      berat: "340 gram",
      heelDrop: "10 mm",
      stackHeight: "28 mm / 18 mm",
      upperMaterial: "Layered Metallic Synthetic Leather with Open Mesh",
      midsole: "Original GEL Technology Cushioning + TRUSSTIC Support System",
      outsole: "Durable Rubber Compound Outsole",
      jarakRekomendasi: "Streetwear Fashion, Cafe Hopping, City Walk"
    },
    features: [
      "Desain Y2K vintage autentik yang menjadi tren teratas di seluruh dunia.",
      "Unit bantalan GEL di tumit dan forefoot memberi kenyamanan jalan kaki tak tertandingi.",
      "Sistem TRUSSTIC di tengah sol menjaga stabilitas langkah agar tidak mudah lelah.",
      "Bahan mesh berpori menjaga sirkulasi udara tetap sejuk di cuaca panas."
    ],
    reviews: [
      { user: "Dimas Anggara", location: "Jakarta", rating: 5, date: "15 November 2026", comment: "Gel-Kayano 14 Silver Cream bener-bener sepatu tercakep tahun ini! Nyaman parah dan ganteng maksimal." }
    ]
  },
  {
    id: 35,
    name: "Asics Nova Surge 2 High Bounce",
    slug: "asics-nova-surge-2-basketball",
    brand: "Asics",
    brandSlug: "asics",
    category: "basketball",
    categoryLabel: "Basketball Shoes",
    price: 2599000,
    originalPrice: 2899000,
    discountPercent: 10,
    tag: "High Jump & Lockdown",
    rating: 4.9,
    reviewsCount: 85,
    mainImage: "https://images.unsplash.com/photo-1579338559194-a162d19bf842?auto=format&fit=crop&w=800&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1579338559194-a162d19bf842?auto=format&fit=crop&w=800&q=80"
    ],
    tagline: "Busa FLYTEFOAM Propel tebal dengan kerah kerah penopang ankle tinggi untuk atlet basket berdaya lompat tinggi.",
    description: "Sepatu basket performa tinggi andalan atlet liga profesional Jepang (B.League). Menggunakan sol tengah tebal FLYTEFOAM Propel yang memberi pantulan lonjakan vertikal maksimal, dibalut kerah kerah tinggi yang mengunci engkel kaki dari risiko terkilir.",
    sizes: ["40", "41", "42", "43", "44", "45"],
    stock: { "40": 4, "41": 7, "42": 8, "43": 5, "44": 3, "45": 2 },
    specs: {
      brand: "Asics",
      tipe: "Basketball High-Cut / Vertical Bounce",
      berat: "420 gram",
      heelDrop: "10 mm",
      stackHeight: "32 mm / 22 mm",
      upperMaterial: "Reinforced Jacquard Mesh with TPU Ankle Stabilizer",
      midsole: "FLYTEFOAM Propel High-Energy Midsole + Rearfoot GEL",
      outsole: "N.C. RUBBER High-Grip Court Outsole",
      jarakRekomendasi: "Indoor Basketball, Rebound & Jump Training"
    },
    features: [
      "FLYTEFOAM Propel menghasilkan daya lenting tinggi saat melompat mengambil rebound.",
      "Kerah tinggi berbusa empuk mengunci pergelangan kaki secara aman.",
      "Karet N.C. RUBBER khusus lapangan basket memiliki cengkeraman anti-debu yang lengket.",
      "Struktur sol lebar mencegah kaki tergelincir ke samping saat mendarat miring."
    ],
    reviews: [
      { user: "Arya Perkasa", location: "Bandung", rating: 5, date: "07 November 2026", comment: "Sepatu basket Asics kualitasnya luar biasa. Engkel aman banget dan traksinya lengket parah di lapangan!" }
    ]
  },
  {
    id: 36,
    name: "Asics Calcetto WD 8 Wide Futsal",
    slug: "asics-calcetto-wd-8-futsal",
    brand: "Asics",
    brandSlug: "asics",
    category: "futsal",
    categoryLabel: "Futsal Shoes",
    price: 1099000,
    originalPrice: 1299000,
    discountPercent: 15,
    tag: "Wide Foot Specialist",
    rating: 4.9,
    reviewsCount: 125,
    mainImage: "https://images.unsplash.com/photo-1511556532299-8f662fc26c06?auto=format&fit=crop&w=800&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1511556532299-8f662fc26c06?auto=format&fit=crop&w=800&q=80"
    ],
    tagline: "Sepatu futsal berprofil lebar (Wide Fit) dengan bantalan GEL di tumit untuk kenyamanan kaki orang Indonesia.",
    description: "Solusi terbaik bagi pemilik bentuk telapak kaki lebar (wide foot) yang sering merasa terjepit di sepatu futsal standar. Calcetto WD 8 dirancang dengan lekukan anatomi kaki Asia, kulit sintetis lembut tahan gores, dan sol karet mentah non-marking.",
    sizes: ["39", "40", "41", "42", "43", "44"],
    stock: { "39": 6, "40": 9, "41": 12, "42": 8, "43": 5, "44": 3 },
    specs: {
      brand: "Asics",
      tipe: "Wide-Fit Futsal / Indoor Court",
      berat: "245 gram",
      heelDrop: "6 mm",
      stackHeight: "20 mm / 14 mm",
      upperMaterial: "Soft Synthetic Leather with Breathable Mesh Side Panels",
      midsole: "EVA Midsole with Rearfoot GEL Cushioning",
      outsole: "Non-Marking Natural Gum Rubber Court Tread",
      jarakRekomendasi: "Futsal Vinyl, Parquet Kayu, Karpet Semen"
    },
    features: [
      "Fit khusus Wide-Fit (lebar) mencegah kelingking dan punggung kaki terjepit sakit.",
      "Bantalan GEL di tumit meredam benturan di lapangan semen keras.",
      "Ujung sol depan memiliki jahitan kuat tahan tendangan keras.",
      "Sol karet mentah fleksibel mencengkeram lantai tanpa selip."
    ],
    reviews: [
      { user: "Taufik Hidayat", location: "Solo", rating: 5, date: "12 November 2026", comment: "Buat kaki lebar kayak saya ini penyelamat banget! Futsal 2 jam kaki ga lecet sama sekali." }
    ]
  }
];

// Helper: Format Rupiah
function formatRupiah(amount) {
  return new Intl.NumberFormat('id-ID', { style: 'currency', currency: 'IDR', minimumFractionDigits: 0 }).format(amount);
}
