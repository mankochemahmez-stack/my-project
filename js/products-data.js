// ======================================================
//  STEEL Tools - ملف المنتجات (جاهز للنسخ)
// ======================================================
// 
//  كيف تستخدمه:
//  1. انسخ كل محتوى هذا الملف
//  2. افتح ملف js/products-data.js في مجلد الموقع عندك
//  3. احذف كل شيء والصق هذا المحتوى مكانه
//  4. احفظ الملف ثم حدّث الصفحة (F5)
//
// ======================================================

const products = [
  {
    id: 1,
    category: "drill",
    image: "images/products/2.jpg",
    price: 7900,
    names: {
      ar: "مثقاب دقاق لاسلكي 21V مع بطاريتين",
      fr: "Perceuse à percussion 21V 2 batteries",
      en: "Cordless Hammer Drill 21V 2 Batteries"
    },
    descs: {
      ar: "مثقاب دقاق قوي مع بطاريتين وشاحن وصندوق أدوات كامل.",
      fr: "Perceuse puissante avec 2 batteries, chargeur et coffret complet.",
      en: "Powerful hammer drill with 2 batteries, charger and full case."
    }
  },
  {
    id: 2,
    category: "drill",
    image: "images/products/3.jpg",
    price: 8900,
    names: {
      ar: "مثقاب فيسوز احترافي 21V مع ملحقات",
      fr: "Perceuse-visseuse pro 21V avec accessoires",
      en: "Professional Drill-Driver 21V with Accessories"
    },
    descs: {
      ar: "مثقاب فيسوز متعدد الاستخدامات مع طقم لقم وملحقات كاملة.",
      fr: "Perceuse-visseuse polyvalente avec jeu de mèches et accessoires.",
      en: "Versatile drill-driver with full bit set and accessories."
    }
  },
  {
    id: 3,
    category: "drill",
    image: "images/products/7.jpg",
    price: 6500,
    names: {
      ar: "طقم مثقاب كامل في صندوق",
      fr: "Coffret perceuse complet",
      en: "Complete Drill Kit in Case"
    },
    descs: {
      ar: "طقم مثقاب لاسلكي كامل مع ملحقات متعددة في صندوق صلب.",
      fr: "Coffret complet de perceuse sans fil avec nombreux accessoires.",
      en: "Complete cordless drill kit with multiple accessories in hard case."
    }
  },
  {
    id: 4,
    category: "drill",
    image: "images/products/8.jpg",
    price: 7200,
    names: {
      ar: "مثقاب لاسلكي 21V أزرق احترافي",
      fr: "Perceuse sans fil 21V professionnelle",
      en: "Professional Cordless Drill 21V"
    },
    descs: {
      ar: "مثقاب لاسلكي قوي بتصميم مريح وإضاءة LED مدمجة.",
      fr: "Perceuse sans fil puissante avec design ergonomique et LED intégrée.",
      en: "Powerful cordless drill with ergonomic design and built-in LED."
    }
  },
  {
    id: 5,
    category: "drill",
    image: "images/products/10.jpg",
    price: 9800,
    names: {
      ar: "مثقاب دقاق 36V مع بطاريتين",
      fr: "Perceuse à percussion 36V 2 batteries",
      en: "Hammer Drill 36V with 2 Batteries"
    },
    descs: {
      ar: "مثقاب دقاق عالي الطاقة 36V مثالي للأعمال الشاقة.",
      fr: "Perceuse à percussion haute puissance 36V idéale pour travaux lourds.",
      en: "High-power 36V hammer drill ideal for heavy-duty work."
    }
  },
  {
    id: 6,
    category: "drill",
    image: "images/products/12 - Copie.jpg",
    price: 8500,
    names: {
      ar: "مثقاب فيسوز 21V مع طقم كامل",
      fr: "Perceuse-visseuse 21V coffret complet",
      en: "Drill-Driver 21V Full Kit"
    },
    descs: {
      ar: "طقم متكامل يحتوي مثقاب وملحقات عديدة في علبة منظمة.",
      fr: "Kit complet contenant perceuse et nombreux accessoires dans un coffret.",
      en: "Complete kit with drill and many accessories in organized case."
    }
  },
  {
    id: 7,
    category: "drill",
    image: "images/products/18.jpg",
    price: 6900,
    names: {
      ar: "مثقاب لاسلكي مدمج 21V",
      fr: "Perceuse compacte sans fil 21V",
      en: "Compact Cordless Drill 21V"
    },
    descs: {
      ar: "مثقاب خفيف ومدمج مثالي للاستخدام اليومي والأماكن الضيقة.",
      fr: "Perceuse légère et compacte idéale pour usage quotidien.",
      en: "Lightweight compact drill ideal for everyday use and tight spaces."
    }
  },
  {
    id: 8,
    category: "drill",
    image: "images/products/21.jpg",
    price: 9200,
    names: {
      ar: "مثقاب دقاق احترافي مع ملحقات",
      fr: "Perceuse à percussion pro avec accessoires",
      en: "Professional Hammer Drill with Accessories"
    },
    descs: {
      ar: "مثقاب دقاق قوي مع مجموعة كبيرة من اللقم والملحقات.",
      fr: "Perceuse à percussion puissante avec grand jeu de mèches.",
      en: "Powerful hammer drill with large set of bits and accessories."
    }
  },
  {
    id: 9,
    category: "drill",
    image: "images/products/21RS-2.jpg",
    price: 7800,
    names: {
      ar: "مثقاب فيسوز 21V موديل RS",
      fr: "Perceuse-visseuse 21V modèle RS",
      en: "Drill-Driver 21V RS Model"
    },
    descs: {
      ar: "موديل RS عملي مع بطاريتين وشاحن سريع.",
      fr: "Modèle RS pratique avec 2 batteries et chargeur rapide.",
      en: "Practical RS model with 2 batteries and fast charger."
    }
  },
  {
    id: 10,
    category: "drill",
    image: "images/products/21RS-4.jpg",
    price: 8100,
    names: {
      ar: "مثقاب فيسوز 21V مع صندوق",
      fr: "Perceuse-visseuse 21V avec coffret",
      en: "Drill-Driver 21V with Case"
    },
    descs: {
      ar: "مثقاب مع صندوق صلب وملحقات أساسية.",
      fr: "Perceuse avec coffret rigide et accessoires de base.",
      en: "Drill with hard case and essential accessories."
    }
  },
  {
    id: 11,
    category: "drill",
    image: "images/products/24.jpg",
    price: 10500,
    names: {
      ar: "مثقاب دقاق عالي الأداء 21V",
      fr: "Perceuse à percussion haute performance 21V",
      en: "High Performance Hammer Drill 21V"
    },
    descs: {
      ar: "أداء عالي مع عزم دوران قوي ومناسب للأعمال المهنية.",
      fr: "Haute performance avec couple élevé, adaptée aux travaux pro.",
      en: "High performance with strong torque, suitable for professional work."
    }
  },
  {
    id: 12,
    category: "drill",
    image: "images/products/HM-1.jpg",
    price: 11500,
    names: {
      ar: "مثقاب دقاق SDS احترافي",
      fr: "Perceuse à percussion SDS professionnelle",
      en: "Professional SDS Hammer Drill"
    },
    descs: {
      ar: "مثقاب SDS للأعمال الشاقة في الخرسانة والطوب.",
      fr: "Perceuse SDS pour travaux lourds dans le béton et la brique.",
      en: "SDS drill for heavy work in concrete and brick."
    }
  },
  {
    id: 13,
    category: "drill",
    image: "images/products/1.jpg",
    price: 7500,
    names: {
      ar: "مثقاب لاسلكي أساسي 21V",
      fr: "Perceuse sans fil basique 21V",
      en: "Basic Cordless Drill 21V"
    },
    descs: {
      ar: "مثقاب عملي بسعر مناسب للاستخدام المنزلي.",
      fr: "Perceuse pratique à prix abordable pour usage domestique.",
      en: "Practical affordable drill for home use."
    }
  },
  {
    id: 14,
    category: "saw",
    image: "images/products/TRONÇONNEUSE A CHAÎNE ÉLECTROPORTATIF PROFESSIONN....jpg",
    price: 12500,
    names: {
      ar: "منشار سلسلة لاسلكي احترافي",
      fr: "Tronçonneuse à chaîne sans fil professionnelle",
      en: "Professional Cordless Chainsaw"
    },
    descs: {
      ar: "منشار سلسلة قوي لقطع الخشب وأعمال الحديقة.",
      fr: "Tronçonneuse puissante pour découpe de bois et jardin.",
      en: "Powerful chainsaw for wood cutting and garden work."
    }
  },
  {
    id: 15,
    category: "accessory",
    image: "images/products/Ssteel.jpg",
    price: 3500,
    names: {
      ar: "منتجات STEEL Tools متنوعة",
      fr: "Produits STEEL Tools variés",
      en: "STEEL Tools Brand Products"
    },
    descs: {
      ar: "مجموعة متنوعة من أدوات STEEL Tools عالية الجودة.",
      fr: "Gamme variée d'outils STEEL Tools de haute qualité.",
      en: "Wide range of high-quality STEEL Tools products."
    }
  },
  {
    id: 16,
    category: "drill",
    image: "images/products/perceuses-electriques.jpg",
    price: 6800,
    names: {
      ar: "مجموعة مثاقب كهربائية",
      fr: "Ensemble de perceuses électriques",
      en: "Electric Drills Collection"
    },
    descs: {
      ar: "مجموعة من المثاقب الكهربائية بمواصفات مختلفة.",
      fr: "Ensemble de perceuses électriques de différentes spécifications.",
      en: "Collection of electric drills with different specifications."
    }
  }
];
