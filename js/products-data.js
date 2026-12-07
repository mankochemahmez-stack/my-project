// ============================================
// SSTEEL Tools - Products Data (Matched to images/products/)
// ============================================

const products = [
  {
    id: 1,
    category: "drill",
    price: 7900,
    oldPrice: 9500,
    image: "images/products/1.jpg",
    names: {
      ar: "مثقاب دقاق لاسلكي 21V مع بطاريتين",
      fr: "Perceuse à percussion sans fil 21V + 2 batteries",
      en: "21V Cordless Impact Drill with 2 Batteries"
    },
    descs: {
      ar: "مثقاب دقاق قوي مع بطاريتين وشاحن وصندوق أدوات كامل.",
      fr: "Perceuse puissante avec deux batteries, chargeur et coffret complet.",
      en: "Powerful impact drill with dual batteries, charger, and full case."
    }
  },
  {
    id: 2,
    category: "drill",
    price: 8900,
    oldPrice: 10800,
    image: "images/products/3.jpg",
    names: {
      ar: "مثقاب فيسوز احترافي 21V مع ملحقات",
      fr: "Perceuse visseuse professionnelle 21V avec accessoires",
      en: "21V Professional Drill Driver with Accessories"
    },
    descs: {
      ar: "مثقاب فيسوز متعدد الاستخدامات مع طقم لقم وملحقات عملية.",
      fr: "Perceuse polyvalente livrée avec coffret d'embouts et accessoires.",
      en: "Versatile drill driver supplied with drill bits and practical accessories."
    }
  },
  {
    id: 3,
    category: "drill",
    price: 6500,
    oldPrice: 7900,
    image: "images/products/2.jpg",
    names: {
      ar: "طقم مثقاب كامل في صندوق",
      fr: "Coffret perceuse complet en mallette",
      en: "Complete Drill Kit in Carrying Case"
    },
    descs: {
      ar: "طقم مثقاب لاسلكي كامل مع ملحقات متعددة في صندوق صلب.",
      fr: "Kit de perçage sans fil complet avec accessoires dans mallette rigide.",
      en: "Complete cordless drill kit with accessories in a rigid case."
    }
  },
  {
    id: 4,
    category: "drill",
    price: 9800,
    oldPrice: 11800,
    image: "images/products/Ssteel cirtameca Caisse a outils Avec Perceuse à percussion + 2 batteries 21 V 2 Ah  + Chargeur Fast +75 Outils sans fil, 21V 2Ah, 21PD-26A.jpg",
    names: {
      ar: "حقيبة أدوات متكاملة مع مثقاب دقاق 21V + 75 قطعة",
      fr: "Caisse à outils avec perceuse à percussion 21V + 75 outils",
      en: "Tool Box with 21V Impact Drill + 75 Pieces"
    },
    descs: {
      ar: "حقيبة احترافية تضم مثقاب دقاق مع بطاريتين 21V وشاحن سريع و75 أداة.",
      fr: "Mallette professionnelle avec perceuse 21V, 2 batteries, chargeur rapide et 75 outils.",
      en: "Professional case with 21V drill, 2 batteries, fast charger and 75 tools."
    }
  },
  {
    id: 5,
    category: "saw",
    price: 9400,
    oldPrice: 11200,
    image: "images/products/10.jpg",
    names: {
      ar: "منشار سلسلة كهربائي محمول مع بطاريتين",
      fr: "Tronçonneuse électrique portable + 2 batteries",
      en: "Portable Electric Chainsaw with 2 Batteries"
    },
    descs: {
      ar: "منشار عملي لقطع الأخشاب والأغصان بسرعة عالية وسهولة تحكم.",
      fr: "Scie pratique pour la coupe du bois avec prise en main facile.",
      en: "Practical saw for wood and branch cutting with easy handling."
    }
  },
  {
    id: 6,
    category: "saw",
    price: 11500,
    oldPrice: 13800,
    image: "images/products/TRONÇONNEUSE A CHAÎNE ÉLECTROPORTATIF PROFESSIONNELLE 12, 2 BATTERIES LITHIUM 21 V 4AH.jpg",
    names: {
      ar: "منشار سلسلة احترافي 12 بوصة مع بطاريتين 21V 4Ah",
      fr: "Tronçonneuse à chaîne professionnelle 12\" + 2 batteries 21V 4Ah",
      en: "12-Inch Professional Chainsaw + 2x 21V 4Ah Batteries"
    },
    descs: {
      ar: "منشار سلسلة قوي ببطاريتين عاليتي السعة 4Ah للعمل الشاق والمستمر.",
      fr: "Tronçonneuse puissante avec deux batteries haute capacité 4Ah.",
      en: "Heavy-duty chainsaw with dual high-capacity 4Ah lithium batteries."
    }
  },
  {
    id: 7,
    category: "accessory",
    price: 8500,
    oldPrice: 10200,
    image: "images/products/Ssteel cirtameca  Niveau laser portable 16 lignes 4D avec 2 batteries, faisceau vert, nivellement automatique.jpg",
    names: {
      ar: "ميزان ليزر 16 خط 4D أخضر مع بطاريتين",
      fr: "Niveau laser portable 16 lignes 4D faisceau vert + 2 batteries",
      en: "16-Line 4D Green Laser Level with 2 Batteries"
    },
    descs: {
      ar: "ميزان ليزر 16 خط 4D ذاتي التسوية بشعاع أخضر واضح وبطاريتين.",
      fr: "Niveau laser 16 lignes 4D à nivellement automatique et faisceau vert.",
      en: "Self-leveling 16-line 4D green beam laser level with 2 batteries."
    }
  },
  {
    id: 8,
    category: "accessory",
    price: 7600,
    oldPrice: 9200,
    image: "images/products/Ssteel cirtameca  VIBREUR ÉLECTROPORTATIF VENTOUSE PORTE CARRELAGES A VITESSE VARIABLE 21V 2AH.jpg",
    names: {
      ar: "هزاز ورافعة بلاط كهربائية 21V بسرعات متغيرة",
      fr: "Vibreur ventouse porte-carrelages à vitesse variable 21V 2Ah",
      en: "21V Variable Speed Tile Vibration Suction Cup"
    },
    descs: {
      ar: "جهاز تركيب واهتزاز البلاط بشفط قوي وسرعة قابلة للتعديل 21V.",
      fr: "Ventouse vibrante pour carrelage à vitesse variable 21V 2Ah.",
      en: "Electric tile suction vibrator with variable speed control 21V."
    }
  },
  {
    id: 9,
    category: "accessory",
    price: 4800,
    oldPrice: 5800,
    image: "images/products/24.jpg",
    names: {
      ar: "طقم لوازم وملحقات أدوات متكامل",
      fr: "Coffret complet d'accessoires d'outillage",
      en: "Complete Power Tools Accessories Kit"
    },
    descs: {
      ar: "مجموعة لقم وقطع غيار وملحقات عملية متوافقة مع الأدوات الكهربائية.",
      fr: "Ensemble d'embouts et accessoires compatibles avec vos outils.",
      en: "Set of bits and accessories compatible with your power tools."
    }
  }
];
