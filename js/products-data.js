// ======================================================
//  STEEL Tools - ملف المنتجات (سهل التعديل)
//  ------------------------------------------------------
//  كيف تضيف منتج جديد بسهولة (بدون برمجة):
//
//  1. ضع صورة المنتج داخل المجلد:  images/products/
//     مثال: images/products/drill-36v.jpg
//
//  2. انسخ أحد المنتجات الموجودة بالأسفل وألصقه في النهاية
//  3. غيّر فقط القيم التالية:
//     - id          ← رقم جديد (مثل 9 ثم 10 ...)
//     - category    ← "drill" أو "saw" أو "accessory"
//     - image       ← "images/products/اسم-الصورة.jpg"
//     - price       ← السعر بالدينار الجزائري
//     - names.ar    ← الاسم بالعربية
//     - names.fr    ← الاسم بالفرنسية
//     - names.en    ← الاسم بالإنجليزية
//     - descs.ar / fr / en  ← الوصف
//
//  4. احفظ الملف وحدّث الصفحة (F5)
// ======================================================

const products = [
  {
    id: 1,
    category: "drill",
    image: "https://ssteel-tools.com/421-large_default/perceuse-a-percussion-sans-fil-avec-2-batteries-36-v-21PD-26A.jpg",
    // إذا وضعت صورة محلية استبدل السطر فوق بهذا الشكل:
    // image: "images/products/drill-36v.jpg",
    price: 7900,
    names: {
      ar: "مثقاب دقاق لاسلكي 36V مع بطاريتين + 25 قطعة",
      fr: "Perceuse à percussion 36V 2 batteries + 25 Pcs",
      en: "Cordless Hammer Drill 36V 2 Batteries + 25 Pcs"
    },
    descs: {
      ar: "مثقاب دقاق قوي 42 N.m مع بطاريتين ليثيوم 1.5Ah، شاحن سريع، وإضاءة LED. صندوق كامل بالملحقات.",
      fr: "Perceuse puissante 42 N.m avec 2 batteries Li-ion 1.5Ah, chargeur rapide et LED. Coffret complet d'accessoires.",
      en: "Powerful 42 N.m hammer drill with 2×1.5Ah Li-ion batteries, fast charger and LED. Full accessory case."
    }
  },
  {
    id: 2,
    category: "drill",
    image: "https://ssteel-tools.com/122-home_default/caisse-a-outil-perceuse-visseuse-21PD-28.jpg",
    price: 6500,
    names: {
      ar: "صندوق أدوات + مثقاب فيسوز 21V",
      fr: "Caisse à outils + Perceuse-visseuse 21V",
      en: "Tool Case + Cordless Drill-Driver 21V"
    },
    descs: {
      ar: "طقم كامل في صندوق صلب يحتوي مثقاب لاسلكي 21V وملحقات متعددة للاستخدام المنزلي والمهني.",
      fr: "Coffret complet avec perceuse-visseuse 21V et nombreux accessoires pour usage domestique et pro.",
      en: "Complete hard case kit with 21V cordless drill-driver and multiple accessories for home & pro use."
    }
  },
  {
    id: 3,
    category: "drill",
    image: "https://images.unsplash.com/photo-1504148455328-c376907d081c?w=600&h=400&fit=crop",
    price: 8900,
    names: {
      ar: "مثقاب دقاق SDS احترافي 21V",
      fr: "Perceuse à percussion SDS pro 21V",
      en: "Professional SDS Hammer Drill 21V"
    },
    descs: {
      ar: "مثقاب دقاق احترافي للأعمال الشاقة في الخرسانة والطوب. نظام تغيير سريع وبطاريتين.",
      fr: "Perceuse à percussion professionnelle pour béton et brique. Système de changement rapide + 2 batteries.",
      en: "Professional hammer drill for heavy concrete and brick work. Quick-change system + 2 batteries."
    }
  },
  {
    id: 4,
    category: "saw",
    image: "https://images.unsplash.com/photo-1504917595217-d4dc5ebe6122?w=600&h=400&fit=crop",
    price: 11200,
    names: {
      ar: "منشار ترددي لاسلكي 21V قوي",
      fr: "Scie alternative sabre sans fil 21V",
      en: "Powerful Cordless Reciprocating Saw 21V"
    },
    descs: {
      ar: "منشار ترددي لاسلكي لقطع الخشب والمعادن والأنابيب. شفرات متعددة وبطارية عالية السعة.",
      fr: "Scie sabre sans fil pour bois, métal et tuyaux. Lames multiples et batterie haute capacité.",
      en: "Cordless reciprocating saw for wood, metal and pipes. Multiple blades and high-capacity battery."
    }
  },
  {
    id: 5,
    category: "saw",
    image: "https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?w=600&h=400&fit=crop",
    price: 9800,
    names: {
      ar: "منشار سلسلة لاسلكي (ترنكوس)",
      fr: "Tronçonneuse à chaîne sans fil",
      en: "Cordless Chain Saw"
    },
    descs: {
      ar: "منشار سلسلة كهربائي لاسلكي مثالي لقطع الخشب وأعمال الحديقة. خفيف وقوي مع أمان عالي.",
      fr: "Tronçonneuse électrique sans fil idéale pour le bois et l'entretien du jardin. Légère, puissante et sécurisée.",
      en: "Cordless electric chainsaw ideal for wood cutting and garden work. Lightweight, powerful and safe."
    }
  },
  {
    id: 6,
    category: "accessory",
    image: "https://images.unsplash.com/photo-1530124566582-a618bc2615dc?w=600&h=400&fit=crop",
    price: 3500,
    names: {
      ar: "طقم لقم حفر احترافي 50 قطعة",
      fr: "Coffret 50 mèches professionnelles",
      en: "Professional 50-Piece Drill Bit Set"
    },
    descs: {
      ar: "طقم شامل من لقم الحفر للخشب والمعادن والخرسانة في علبة منظمة عالية الجودة.",
      fr: "Coffret complet de mèches pour bois, métal et béton dans une boîte organisée de haute qualité.",
      en: "Complete set of bits for wood, metal and concrete in a high-quality organized case."
    }
  },
  {
    id: 7,
    category: "accessory",
    image: "https://images.unsplash.com/photo-1581092160562-40aa08e78837?w=600&h=400&fit=crop",
    price: 12500,
    names: {
      ar: "مفتاح ربط بالصدمات لاسلكي عالي العزم",
      fr: "Clé à chocs sans fil couple élevé",
      en: "High-Torque Cordless Impact Wrench"
    },
    descs: {
      ar: "مفتاح ربط بالصدمات بدون فرش عالي العزم. مثالي لفك وتركيب البراغي الكبيرة.",
      fr: "Clé à chocs brushless à couple élevé. Idéale pour dévisser et serrer les gros boulons.",
      en: "Brushless high-torque impact wrench. Perfect for removing and installing large bolts."
    }
  },
  {
    id: 8,
    category: "accessory",
    image: "https://images.unsplash.com/photo-1504328345606-18bbc8c9d7d1?w=600&h=400&fit=crop",
    price: 4200,
    names: {
      ar: "رشاش طلاء لاسلكي 21V",
      fr: "Pistolet pulvérisateur de peinture 21V",
      en: "Cordless Paint Sprayer 21V"
    },
    descs: {
      ar: "رشاش طلاء لاسلكي لأسطح صغيرة ومتوسطة. سهل الاستخدام مع بطاريتين.",
      fr: "Pistolet à peinture sans fil pour petites et moyennes surfaces. Facile à utiliser avec 2 batteries.",
      en: "Cordless paint sprayer for small to medium surfaces. Easy to use with 2 batteries."
    }
  }

  // ======================================================
  //  أضف منتجك الجديد هنا (انسخ منتج من فوق وغيّر القيم)
  // ======================================================
  /*
  ,{
    id: 9,
    category: "drill",                          // drill أو saw أو accessory
    image: "images/products/my-new-product.jpg", // ضع صورتك هنا
    price: 5500,
    names: {
      ar: "اسم المنتج بالعربية",
      fr: "Nom du produit en français",
      en: "Product name in English"
    },
    descs: {
      ar: "وصف المنتج بالعربية...",
      fr: "Description en français...",
      en: "Description in English..."
    }
  }
  */
];
