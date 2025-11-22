// ===========================
// 1) CATEGORIES (ANA KATEGORİLER)
// ===========================

export const categories = [
  { id: 1, name: "Emlak", icon: "Home", slug: "emlak", color: "#3b82f6" },
  { id: 2, name: "Vasıta", icon: "Car", slug: "vasita", color: "#10b981" },
  { id: 3, name: "İkinci El & Sıfır Alışveriş", icon: "ShoppingBag", slug: "alisveris", color: "#f59e0b" },
  { id: 4, name: "İş İlanları", icon: "Briefcase", slug: "is-ilanlari", color: "#8b5cf6" },
  { id: 5, name: "Hizmetler", icon: "Wrench", slug: "hizmetler", color: "#ec4899" },
  { id: 6, name: "Özel Ders", icon: "GraduationCap", slug: "ozel-ders", color: "#06b6d4" },
  { id: 7, name: "Hayvanlar Alemi", icon: "Dog", slug: "hayvanlar", color: "#84cc16" },
  { id: 8, name: "Yedek Parça & Aksesuar", icon: "Cog", slug: "yedek-parca", color: "#6366f1" },
  { id: 9, name: "Eğlence & Hobiler", icon: "PartyPopper", slug: "eglence-hobi", color: "#14b8a6" },
  { id: 10, name: "Konut & Yaşam", icon: "Building", slug: "konut-yasam", color: "#22c55e" },
];


// ===========================
// 2) SUB CATEGORIES (ALT KATEGORİLER)
// ===========================

export const subCategories = {
  emlak: [
    { id: 11, name: "Satılık Konut", slug: "satilik-konut" },
    { id: 12, name: "Kiralık Konut", slug: "kiralik-konut" },
    { id: 13, name: "Günlük Kiralık", slug: "gunluk-kiralik" },
    { id: 14, name: "Satılık Villa", slug: "satilik-villa" },
    { id: 15, name: "Kiralık Villa", slug: "kiralik-villa" },
    { id: 16, name: "Satılık Müstakil Ev", slug: "satilik-mustakil-ev" },
    { id: 17, name: "Kiralık Müstakil Ev", slug: "kiralik-mustakil-ev" },
    { id: 18, name: "Satılık Yazlık", slug: "satilik-yazlik" },
    { id: 19, name: "Kiralık Yazlık", slug: "kiralik-yazlik" },

    { id: 21, name: "İş Yeri - Satılık", slug: "is-yeri-satilik" },
    { id: 22, name: "İş Yeri - Kiralık", slug: "is-yeri-kiralik" },
    { id: 23, name: "Plaza & Ofis", slug: "plaza-ofis" },
    { id: 24, name: "Dükkan & Mağaza", slug: "dukkan-magaza" },
    { id: 25, name: "Depo & Antrepo", slug: "depo-antrepo" },
    { id: 26, name: "Atölye", slug: "atolye" },

    { id: 31, name: "Arsa", slug: "arsa" },
    { id: 32, name: "Tarla", slug: "tarla" },
    { id: 33, name: "Bağ & Bahçe", slug: "bag-bahce" },
    { id: 34, name: "Zeytinlik", slug: "zeytinlik" },
    { id: 35, name: "Sanayi Arsası", slug: "sanayi-arsasi" },

    { id: 41, name: "Yurt", slug: "yurt" },
    { id: 42, name: "Prefabrik Ev", slug: "prefabrik-ev" },
    { id: 43, name: "Tiny House", slug: "tiny-house" },
    { id: 44, name: "Dağ Evi", slug: "dag-evi" },
    { id: 45, name: "Konut Projeleri", slug: "konut-projeleri" },
  ],

  vasita: [
    { id: 51, name: "Otomobil", slug: "otomobil" },
    { id: 52, name: "Arazi & SUV", slug: "arazi-suv" },
    { id: 53, name: "Pickup", slug: "pickup" },
    { id: 54, name: "Motosiklet", slug: "motosiklet" },
    { id: 55, name: "ATV & UTV", slug: "atv-utv" },
    { id: 56, name: "Kamyon", slug: "kamyon" },
    { id: 57, name: "Tır", slug: "tir" },
    { id: 58, name: "Otobüs & Minibüs", slug: "otobus-minibus" },
    { id: 59, name: "Tekne & Yat", slug: "tekne-yat" },
    { id: 60, name: "Kiralık Araçlar", slug: "kiralik-araclar" },
  ],

  alisveris: [
    { id: 101, name: "Elektronik", slug: "elektronik" },
    { id: 102, name: "Bilgisayar", slug: "bilgisayar" },
    { id: 103, name: "Cep Telefonu", slug: "cep-telefonu" },
    { id: 104, name: "Tablet", slug: "tablet" },
    { id: 105, name: "Televizyon", slug: "televizyon" },
    { id: 106, name: "Ev & Bahçe", slug: "ev-bahce" },
    { id: 107, name: "Oyun Konsolu", slug: "oyun-konsolu" },
    { id: 108, name: "Giyim & Aksesuar", slug: "giyim-aksesuar" },
    { id: 109, name: "Bebek Ürünleri", slug: "bebek-urunleri" },
    { id: 110, name: "Koleksiyon", slug: "koleksiyon" },
  ],

  "is-ilanlari": [
    { id: 121, name: "Tam Zamanlı", slug: "tam-zamanli" },
    { id: 122, name: "Yarı Zamanlı", slug: "yari-zamanli" },
    { id: 123, name: "Uzaktan Çalışma", slug: "uzaktan-calisma" },
    { id: 124, name: "Staj İlanları", slug: "staj" },
    { id: 125, name: "Serbest Çalışma", slug: "freelance" },
  ],

  hizmetler: [
    { id: 141, name: "Temizlik", slug: "temizlik" },
    { id: 142, name: "Tamirat & Tadilat", slug: "tamirat-tadilat" },
    { id: 143, name: "Nakliye", slug: "nakliye" },
    { id: 144, name: "Boyacı", slug: "boyaci" },
    { id: 145, name: "Özel Şoför", slug: "ozel-sofor" },
    { id: 146, name: "Evde Bakım", slug: "evde-bakim" },
    { id: 147, name: "Organizasyon", slug: "organizasyon" },
  ],

  "ozel-ders": [
    { id: 161, name: "Matematik", slug: "matematik" },
    { id: 162, name: "İngilizce", slug: "ingilizce" },
    { id: 163, name: "Fizik", slug: "fizik" },
    { id: 164, name: "Kimya", slug: "kimya" },
    { id: 165, name: "Müzik", slug: "muzik" },
    { id: 166, name: "Spor", slug: "spor" },
  ],

  hayvanlar: [
    { id: 181, name: "Köpek", slug: "kopek" },
    { id: 182, name: "Kedi", slug: "kedi" },
    { id: 183, name: "Kuş", slug: "kus" },
    { id: 184, name: "Balık", slug: "balik" },
    { id: 185, name: "Sürüngen", slug: "surungen" },
    { id: 186, name: "Çiftlik Hayvanları", slug: "ciftlik-hayvanlari" },
  ],

  "yedek-parca": [
    { id: 201, name: "Otomobil Parçaları", slug: "otomobil-parcalari" },
    { id: 202, name: "Motosiklet Parçaları", slug: "motosiklet-parcalari" },
    { id: 203, name: "Lastik & Jant", slug: "lastik-jant" },
    { id: 204, name: "Ses Sistemleri", slug: "ses-sistemleri" },
    { id: 205, name: "Aksesuar", slug: "aksesuar" },
  ],
};


// ===========================
// 3) CITIES (ALFABETİK 81 ŞEHİR)
// ===========================

export const cities = [
  "Adana","Adıyaman","Afyonkarahisar","Ağrı","Aksaray","Amasya","Ankara","Antalya","Ardahan",
  "Artvin","Aydın","Balıkesir","Bartın","Batman","Bayburt","Bilecik","Bingöl","Bitlis","Bolu",
  "Burdur","Bursa","Çanakkale","Çankırı","Çorum","Denizli","Diyarbakır","Düzce","Edirne","Elazığ",
  "Erzincan","Erzurum","Eskişehir","Gaziantep","Giresun","Gümüşhane","Hakkari","Hatay","Iğdır",
  "Isparta","İstanbul","İzmir","Kahramanmaraş","Karabük","Karaman","Kars","Kastamonu","Kayseri",
  "Kırıkkale","Kırklareli","Kırşehir","Kilis","Kocaeli","Konya","Kütahya","Malatya","Manisa",
  "Mardin","Mersin","Muğla","Muş","Nevşehir","Niğde","Ordu","Osmaniye","Rize","Sakarya","Samsun",
  "Siirt","Sinop","Sivas","Şanlıurfa","Şırnak","Tekirdağ","Tokat","Trabzon","Tunceli","Uşak",
  "Van","Yalova","Yozgat","Zonguldak"
];


// ===========================
// 4) LISTINGS (BOŞ - HATA YAPMAMASI İÇİN ZORUNLU)
// ===========================

export const listings = [];