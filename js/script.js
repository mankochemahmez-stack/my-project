// ============================================
// SSTEEL TOOLS - Complete Store Script (1254.zip)
// ============================================

const FORMSPREE_ENDPOINT = 'https://formspree.io/f/xaejydrb';

// ---------- All 58 Algerian Wilayas & Communes ----------
const algeriaWilayas = {
  "01 - أدرار": ["أدرار", "أولاد أحمد تيمي", "تسابيت", "تيمي", "أقبلي", "زاوية كنتة", "رقان", "إن زغمير", "تيت", "سالي"],
  "02 - الشلف": ["الشلف", "تنس", "بني حواء", "أبو الحسن", "تاجنة", "بني راشد", "المرسى", "الكريمية", "وادي الفضة", "بوقادير", "الزبوجة", "أولاد فارس", "الظهرة"],
  "03 - الأغواط": ["الأغواط", "آفلو", "قصر الحيران", "بن ناصر بن شهرة", "سيدي مخلوف", "حاسي الرمل", "عين ماضي", "تاجموت", "القلتة", "بريدة"],
  "04 - أم البواقي": ["أم البواقي", "عين البيضاء", "عين مليلة", "عين كرشة", "مسكيانة", "فكيرينة", "سوق نعمان", "قصر الصباحي", "الرحية", "الضلعة"],
  "05 - باتنة": ["باتنة", "بريكة", "أريس", "مروانة", "عين التوتة", "نقاوس", "تازولت", "رأس العيون", "معافة", "سريانة", "الشمرة", "ثنية العابد"],
  "06 - بجاية": ["بجاية", "أقبو", "صدوق", "تازملت", "خراطة", "سيدي عيش", "أميزور", "إغيل علي", "أوقاس", "تالة حمزة", "بارباشا"],
  "07 - بسكرة": ["بسكرة", "سيدي عقبة", "طولقة", "أولاد جلال", "سيدي خالد", "زريبة الوادي", "القنطرة", "مشونش", "لشانة", "فوغالة"],
  "08 - بشار": ["بشار", "العبادلة", "القنادسة", "بني ونيف", "لحمر", "تاغيت", "إقلي", "مشرع هواري بومدين", "بني عباس", "كرزاز"],
  "09 - البليدة": ["البليدة", "بوفاريك", "الأربعاء", "موزاية", "بني تامو", "بوقرة", "وادي العلايق", "الشريعة", "العفرون", "بني مراد"],
  "10 - البويرة": ["البويرة", "الأخضرية", "سور الغزلان", "بشلول", "الهاشمية", "عين بسام", "مشدالة", "برج أوخريص", "قادرية", "بئر غبالو"],
  "11 - تمنراست": ["تمنراست", "أبلسة", "إدلس", "تازروك", "عين صالح", "إن غار", "تيدكلت", "فقارة الزوى"],
  "12 - تبسة": ["تبسة", "الشريعة", "بئر العاتر", "الونزة", "العقلة", "مرسط", "أم علي", "الحويجبات", "نقرين", "الماء الأبيض"],
  "13 - تلمسان": ["تلمسان", "مغنية", "الغزوات", "رمشي", "سبدو", "ندجمة", "هنين", "بني سنوس", "باب العسة", "صبرة"],
  "14 - تيارت": ["تيارت", "السوقر", "قصر الشلالة", "مهدية", "فرندة", "رحوية", "عين الذهب", "دحموني", "مدروسة", "مغيلة"],
  "15 - تيزي وزو": ["تيزي وزو", "عزازقة", "ذراع الميزان", "الأربعاء ناث إيراثن", "تيقزيرت", "بني دوالة", "واضية", "مكلا", "بوغني", "عين الحمام"],
  "16 - الجزائر": ["الجزائر الوسطى", "باب الوادي", "حسين داي", "بئر مراد رايس", "الحراش", "الدار البيضاء", "الرويبة", "براقي", "بوزريعة", "الشراقة", "زرالدة", "درارية", "عين البنيان", "المحمدية", "باش جراح"],
  "17 - الجلفة": ["الجلفة", "مسعد", "عين وسارة", "حاسي بحبح", "الشارف", "فيض البطمة", "دار الشيوخ", "حد الصحاري", "البيرين", "الإدريسية"],
  "18 - جيجل": ["جيجل", "الطاهير", "الميلية", "الشقفة", "زيامة منصورية", "العنصر", "سيدي معروف", "قوس", "جيملة", "الأمير عبد القادر"],
  "19 - سطيف": ["سطيف", "العلمة", "عين ولمان", "بوقاعة", "بني عزيز", "صالح باي", "حمام قرقور", "عين أرنات", "ماكلو", "بئر العرش"],
  "20 - سعيدة": ["سعيدة", "الحساسنة", "سيدي بوبكر", "يوب", "عين السلطان", "أولاد إبراهيم", "مولاي العربي", "تيرسين"],
  "21 - سكيكدة": ["سكيكدة", "عزابة", "القل", "تمالوس", "الحروش", "رمضان جمال", "بن عزوز", "سيدي مزغيش", "الحدائق", "زيتونة"],
  "22 - سيدي بلعباس": ["سيدي بلعباس", "تلاغ", "بن باديس", "سفيزف", "رأس الماء", "مرحوم", "مولاي سليسن", "تسالة", "عين البرد", "مصطفى بن إبراهيم"],
  "23 - عنابة": ["عنابة", "البوني", "الحجار", "عين الباردة", "شطايبي", "برحال", "سرايدي", "التريعات", "واد العنب"],
  "24 - قالمة": ["قالمة", "بوشقوف", "هيليوبوليس", "وادي الزناتي", "قلعة بوصبع", "حمام دباغ", "عين مخلوف", "تاملوكة", "لخزارة"],
  "25 - قسنطينة": ["قسنطينة", "الخروب", "عين عبيد", "زيغود يوسف", "حامة بوزيان", "ديدوش مراد", "ابن زياد", "مسعود بوجريو", "عين السمارة", "أولاد رحمون"],
  "26 - المدية": ["المدية", "البرواقية", "قصر البخاري", "بني سليمان", "تابلاط", "العزيزية", "سي المحجوب", "وادي حربيل", "شلالة العذاورة", "عوامري"],
  "27 - مستغانم": ["مستغانم", "سيدي لخضر", "عشعاشة", "ماسرة", "سيدي علي", "بوقيراط", "حاسي ماماش", "عين تادلس", "خير الدين", "مزغران"],
  "28 - المسيلة": ["المسيلة", "بوسعادة", "سيدي عيسى", "مقرة", "حمام الضلعة", "عين الملح", "بن سرور", "أولاد دراج", "جبل مساعد", "الهامل"],
  "29 - معسكر": ["معسكر", "المحمدية", "سيق", "تيغنيف", "غريس", "وادي الأبطال", "عقاز", "علاءمية", "زهانة", "بوحنيفية"],
  "30 - ورقلة": ["ورقلة", "حاسي مسعود", "الرويسات", "أنقوسة", "سيدي خويلد", "تقرت", "تماسين", "المقارين", "الطيبات", "البرمة"],
  "31 - وهران": ["وهران", "بئر الجير", "السانية", "أرزيو", "بطيوة", "عين الترك", "وادي تليلات", "قديل", "الكرمة", "مسرغين"],
  "32 - البيض": ["البيض", "الأبيض سيدي الشيخ", "بوقطب", "بريزينة", "الرقاصة", "توسمولين", "شلالة", "بوسمغون"],
  "33 - إليزي": ["إليزي", "إن أمناس", "جانت", "برج الحواس", "الدبداب", "برج عمر إدريس"],
  "34 - برج بوعريريج": ["برج بوعريريج", "رأس الوادي", "المنصورة", "مجانة", "برج الغدير", "بئر قاصد علي", "عين تاغروت", "الجعافرة", "تقلعيت"],
  "35 - بومرداس": ["بومرداس", "الثنية", "برج منايل", "دلس", "خميس الخشنة", "بودواو", "يسر", "أولاد موسى", "تجلين", "بغلية"],
  "36 - الطارف": ["الطارف", "القالة", "البسباس", "الذرعان", "بن مهيدي", "بوثلجة", "العصفور", "الشط", "العيون"],
  "37 - تندوف": ["تندوف", "أم العسل"],
  "38 - تيسمسيلت": ["تيسمسيلت", "ثنية الحد", "برج الأمير عبد القادر", "الأزهرية", "لرجام", "عماري", "خميستي", "سيدي عابد"],
  "39 - الوادي": ["الوادي", "الرباح", "الدبيلة", "البياضة", "جامعة", "المغير", "أم الطيور", "سيدي عمران", "الطالب العربي", "حساني عبد الكريم"],
  "40 - خنشلة": ["خنشلة", "قايس", "الحامة", "أولاد رشاش", "ششار", "بابار", "بوحمامة", "متوسة"],
  "41 - سوق أهراس": ["سوق أهراس", "سدراتة", "تاورة", "الحدادة", "مداوروش", "المشروحة", "أولاد إدريس", "الرقاعية"],
  "42 - تيبازة": ["تيبازة", "القليعة", "شرشال", "حجوط", "فوكة", "بواسماعيل", "سيدي غيلاس", "الداموس", "أحمر العين", "الحطاطبة"],
  "43 - ميلة": ["ميلة", "شلغوم العيد", "فرجيوة", "تاجنانت", "وادي النجاء", "تلاغمة", "بوحاتم", "ترعي باينان", "زغاية", "سيدي مروان"],
  "44 - عين الدفلى": ["عين الدفلى", "مليانة", "خميس مليانة", "العطاف", "الروينة", "جندل", "برج الأمير خالد", "عريب", "بطحية", "طيب"],
  "45 - النعامة": ["النعامة", "المشرية", "عين الصفراء", "مغرار", "عسلة", "تيوت", "سفيسيفة"],
  "46 - عين تموشنت": ["عين تموشنت", "بني صاف", "حمام بوحجر", "العامرية", "ولهاصة الغرابة", "تارقة", "أغلال", "المالح"],
  "47 - غرداية": ["غرداية", "متليلي", "بريان", "القرارة", "العطف", "المنيعة", "حاسي الفحل", "سبسب", "ضاية بن ضحوة"],
  "48 - غليزان": ["غليزان", "وادي رهيو", "مازونة", "الحمادنة", "يلل", "عمي موسى", "زمورة", "منداس", "سيدي خطاب", "جديوية"],
  "49 - تيميمون": ["تيميمون", "أولاد السعيد", "شروين", "تينركوك", "أوقروت", "قصر قدور"],
  "50 - برج باجي مختار": ["برج باجي مختار", "تيمياوين"],
  "51 - أولاد جلال": ["أولاد جلال", "سيدي خالد", "الدوسن", "راس الميعاد", "البسباس", "الشعيبة"],
  "52 - بني عباس": ["بني عباس", "إقلي", "كرزاز", "تامترت", "بني يخلف", "الواتة", "أولاد خضير"],
  "53 - إن صالح": ["إن صالح", "إن غار", "فقارة الزوى"],
  "54 - إن قزام": ["إن قزام", "تين زواتين"],
  "55 - تقرت": ["تقرت", "تماسين", "المقارين", "الطيبات", "البرمة", "المنقر", "نزلة", "سيدي سليمان"],
  "56 - جانت": ["جانت", "برج الحواس"],
  "57 - المغير": ["المغير", "جامعة", "أم الطيور", "سيدي عمران", "سيدي خليل", "سطيل"],
  "58 - المنيعة": ["المنيعة", "حاسي القارة", "حاسي الفحل"]
};

// ---------- Full Translations (Arabic Default) ----------
const translations = {
  ar: {
    tagline: "متجر الأدوات الكهربائية",
    navHome: "الرئيسية",
    navProducts: "المنتجات",
    navAbout: "من نحن",
    navOrder: "اطلب الآن",
    slide1Badge: "🔥 الأكثر مبيعاً",
    slide1Title: "مثاقب احترافية بأفضل الأسعار",
    slide1Desc: "توصيل سريع خلال 48 ساعة لجميع الولايات",
    slide2Badge: "⚡ عرض خاص",
    slide2Title: "مناشير ومثاقب لاسلكية قوية",
    slide2Desc: "بطاريات ليثيوم مزدوجة وضمان حقيقي",
    slide3Badge: "✅ تخفيضات حصرية",
    slide3Title: "طقم كامل مع جميع الملحقات",
    slide3Desc: "كل ما تحتاجه في حقيبة واحدة",
    heroBadge: "أدوات احترافية بأسعار منافسة",
    heroTitlePrefix: "مرحباً بكم في متجر",
    heroDesc: "نوفر لكم أفضل المثاقب الكهربائية والمناشير ولواحقها بجودة عالية وأسعار مخفّضة. اطلب الآن!",
    btnProducts: "تصفح المنتجات",
    btnOrder: "اطلب مباشرة",
    feat1Title: "طلب فوري",
    feat1Desc: "اطلب عبر النموذج واحصل على تأكيد فوري",
    feat2Title: "جودة مضمونة",
    feat2Desc: "منتجات أصلية بضمان حقيقي",
    feat3Title: "تواصل سريع",
    feat3Desc: "نتواصل معك عبر الهاتف فور الطلب",
    productsTitle: "منتجاتنا المميزة",
    productsDesc: "اضغط على أي منتج لعرض صوره ومواصفاته الكاملة والطلب مباشرة",
    filterAll: "الكل",
    filterDrill: "مثاقب",
    filterSaw: "مناشير",
    filterAcc: "لواحق",
    aboutTitle: "من نحن؟",
    aboutP1: "نحن متجر متخصص في بيع الأدوات الكهربائية الاحترافية، وخاصة المثاقب والمناشير ولواحقها. نسعى لتوفير أفضل المنتجات بأسعار مناسبة مع خدمة عملاء ممتازة.",
    aboutP2: "طلبك يصلنا مباشرة، ونتواصل معك فوراً عبر رقم هاتفك لتأكيد الطلب وترتيب التسليم.",
    statProducts: "منتج متوفر",
    statClients: "عميل راضٍ",
    statSupport: "دعم فني",
    welcomeTitle: "مرحباً بك في عائلتنا!",
    welcomeText: "سواء كنت محترفاً أو هاوياً، ستجد لدينا الأدوات التي تحتاجها لإنجاز مشاريعك بأعلى جودة.",
    welcome1: "منتجات أصلية 100%",
    welcome2: "أسعار تنافسية وتخفيضات حقيقية",
    welcome3: "خدمة ما بعد البيع وتوصيل سريع",
    orderTitle: "اطلب الآن مباشرة",
    orderDesc: "املأ النموذج وسنتواصل معك فوراً عبر الهاتف لتأكيد طلبك",
    labelName: "الاسم الكامل *",
    labelPhone: "رقم الهاتف *",
    labelProduct: "المنتج المطلوب *",
    selectProduct: "اختر المنتج",
    labelWilaya: "الولاية *",
    selectWilaya: "اختر الولاية",
    labelCommune: "البلدية *",
    selectCommune: "اختر البلدية",
    labelDeliveryType: "نوع التوصيل *",
    deliveryHome: "للمنزل",
    deliveryOffice: "للمكتب",
    labelQty: "الكمية",
    totalLabel: "السعر الكلي:",
    plusDelivery: "+ التوصيل",
    labelNotes: "ملاحظات إضافية / العنوان",
    btnConfirmOrder: "تأكيد الطلب",
    successTitle: "تم إرسال طلبك بنجاح!",
    successDesc: "سنتواصل معك قريباً عبر رقم الهاتف الذي أدخلته لتأكيد التفاصيل.",
    footerDesc: "متجرك الموثوق للأدوات الكهربائية الاحترافية. مثاقب، مناشير، ولواحق بجودة عالية.",
    footerLinks: "روابط سريعة",
    footerContact: "تواصل معنا",
    footerRights: "جميع الحقوق محفوظة.",
    currency: "د.ج",
    viewDetails: "اطلب / التفاصيل",
    deliveryBar: "⚡ التوصيل خلال 48 ساعة فقط | توصيل سريع وآمن إلى باب منزلك",
    callUs: "اتصل بنا",
    adviceTitle: "محتاج نصيحة قبل ما تطلب؟",
    adviceDesc: "اترك رقمك وسنتصل بك للمساعدة في طلبك – بدون التزام",
    callMe: "كلمني",
    btnBack: "رجوع للمتجر",
    specsTitle: "معلومات ومواصفات المنتج",
    quickOrderHere: "اطلب هذا المنتج الآن",
    suggestedProducts: "منتجات مقترحة قد تعجبك",
    viewAllProducts: "عرض كل المنتجات",
    discountLabel: "تخفيض"
  },
  fr: {
    tagline: "Boutique d'outils électriques",
    navHome: "Accueil",
    navProducts: "Produits",
    navAbout: "À propos",
    navOrder: "Commander",
    slide1Badge: "🔥 Meilleures ventes",
    slide1Title: "Perceuses professionnelles aux meilleurs prix",
    slide1Desc: "Livraison rapide sous 48h dans 58 wilayas",
    slide2Badge: "⚡ Offre spéciale",
    slide2Title: "Scies et perceuses sans fil puissantes",
    slide2Desc: "Double batterie lithium et vraie garantie",
    slide3Badge: "✅ Remises exclusives",
    slide3Title: "Coffret complet avec tous les accessoires",
    slide3Desc: "Tout ce dont vous avez besoin dans une valise",
    heroBadge: "Outils professionnels à prix compétitifs",
    heroTitlePrefix: "Bienvenue chez",
    heroDesc: "Les meilleures perceuses électriques, scies et accessoires à prix réduits. Commandez maintenant !",
    btnProducts: "Voir les produits",
    btnOrder: "Commander",
    feat1Title: "Commande instantanée",
    feat1Desc: "Commandez via le formulaire avec confirmation rapide",
    feat2Title: "Qualité garantie",
    feat2Desc: "Produits originaux avec vraie garantie",
    feat3Title: "Contact rapide",
    feat3Desc: "Nous vous appelons dès réception de la commande",
    productsTitle: "Nos produits vedettes",
    productsDesc: "Cliquez sur un produit pour voir ses détails complets et commander",
    filterAll: "Tous",
    filterDrill: "Perceuses",
    filterSaw: "Scies",
    filterAcc: "Accessoires",
    aboutTitle: "Qui sommes-nous ?",
    aboutP1: "Boutique spécialisée dans la vente d'outils électriques professionnels : perceuses, scies et accessoires.",
    aboutP2: "Votre commande nous parvient directement et nous vous appelons immédiatement pour confirmer.",
    statProducts: "Produits disponibles",
    statClients: "Clients satisfaits",
    statSupport: "Support technique",
    welcomeTitle: "Bienvenue dans notre famille !",
    welcomeText: "Professionnel ou amateur, trouvez les outils idéaux pour vos projets.",
    welcome1: "Produits 100% originaux",
    welcome2: "Prix réduits et compétitifs",
    welcome3: "Service après-vente rapide",
    orderTitle: "Commandez maintenant",
    orderDesc: "Remplissez le formulaire et nous vous appellerons rapidement",
    labelName: "Nom complet *",
    labelPhone: "Numéro de téléphone *",
    labelProduct: "Produit souhaité *",
    selectProduct: "Choisir un produit",
    labelWilaya: "Wilaya *",
    selectWilaya: "Choisir la wilaya",
    labelCommune: "Commune *",
    selectCommune: "Choisir la commune",
    labelDeliveryType: "Type de livraison *",
    deliveryHome: "À domicile",
    deliveryOffice: "Au bureau",
    labelQty: "Quantité",
    totalLabel: "Prix total :",
    plusDelivery: "+ Livraison",
    labelNotes: "Notes supplémentaires / Adresse",
    btnConfirmOrder: "Confirmer la commande",
    successTitle: "Commande envoyée avec succès !",
    successDesc: "Nous vous contacterons très vite par téléphone.",
    footerDesc: "Votre boutique de confiance pour les outils électriques professionnels.",
    footerLinks: "Liens rapides",
    footerContact: "Contactez-nous",
    footerRights: "Tous droits réservés.",
    currency: "DZD",
    viewDetails: "Commander / Détails",
    deliveryBar: "⚡ Livraison sous 48h seulement | Livraison rapide à votre porte",
    callUs: "Appelez-nous",
    adviceTitle: "Besoin d'un conseil ?",
    adviceDesc: "Laissez votre numéro, nous vous appelons – sans engagement",
    callMe: "Appelez-moi",
    btnBack: "Retour à la boutique",
    specsTitle: "Informations et caractéristiques",
    quickOrderHere: "Commander ce produit",
    suggestedProducts: "Produits suggérés",
    viewAllProducts: "Voir tous les produits",
    discountLabel: "Remise"
  },
  en: {
    tagline: "Electric Power Tools Store",
    navHome: "Home",
    navProducts: "Products",
    navAbout: "About Us",
    navOrder: "Order Now",
    slide1Badge: "🔥 Best Sellers",
    slide1Title: "Professional Drills at Best Prices",
    slide1Desc: "Fast delivery within 48h across 58 wilayas",
    slide2Badge: "⚡ Special Offer",
    slide2Title: "Powerful Cordless Saws & Drills",
    slide2Desc: "Dual lithium batteries and real warranty",
    slide3Badge: "✅ Exclusive Discounts",
    slide3Title: "Complete Kit with Full Accessories",
    slide3Desc: "Everything you need in one heavy-duty case",
    heroBadge: "Professional tools at competitive prices",
    heroTitlePrefix: "Welcome to",
    heroDesc: "We offer high-quality electric drills, saws and accessories at discounted prices. Order now!",
    btnProducts: "Browse Products",
    btnOrder: "Order Now",
    feat1Title: "Instant Order",
    feat1Desc: "Order via form and get immediate confirmation",
    feat2Title: "Guaranteed Quality",
    feat2Desc: "Original products with real warranty",
    feat3Title: "Fast Contact",
    feat3Desc: "We call you immediately after your order",
    productsTitle: "Featured Products",
    productsDesc: "Click any product to view full specifications and order directly",
    filterAll: "All",
    filterDrill: "Drills",
    filterSaw: "Saws",
    filterAcc: "Accessories",
    aboutTitle: "About Us",
    aboutP1: "We specialize in professional electric power tools: drills, saws and accessories.",
    aboutP2: "Your order reaches us directly and we call you immediately to confirm delivery.",
    statProducts: "Products available",
    statClients: "Happy clients",
    statSupport: "Tech support",
    welcomeTitle: "Welcome to our family!",
    welcomeText: "Whether pro or DIYer, find the exact tools you need.",
    welcome1: "100% Original products",
    welcome2: "Competitive discounted prices",
    welcome3: "Fast after-sales support",
    orderTitle: "Order Now Directly",
    orderDesc: "Fill out the form and we will call you immediately",
    labelName: "Full Name *",
    labelPhone: "Phone Number *",
    labelProduct: "Desired Product *",
    selectProduct: "Select a product",
    labelWilaya: "Wilaya *",
    selectWilaya: "Select Wilaya",
    labelCommune: "Commune *",
    selectCommune: "Select Commune",
    labelDeliveryType: "Delivery Type *",
    deliveryHome: "Home",
    deliveryOffice: "Office",
    labelQty: "Quantity",
    totalLabel: "Total Price:",
    plusDelivery: "+ Delivery",
    labelNotes: "Additional notes / Address",
    btnConfirmOrder: "Confirm Order",
    successTitle: "Your order was sent successfully!",
    successDesc: "We will contact you shortly via phone.",
    footerDesc: "Your trusted store for professional electric power tools.",
    footerLinks: "Quick Links",
    footerContact: "Contact Us",
    footerRights: "All rights reserved.",
    currency: "DZD",
    viewDetails: "Order / Details",
    deliveryBar: "⚡ Delivery within 48 hours only | Fast & safe delivery to your door",
    callUs: "Call Us",
    adviceTitle: "Need advice before ordering?",
    adviceDesc: "Leave your number and we will call you – no commitment",
    callMe: "Call Me",
    btnBack: "Back to Store",
    specsTitle: "Product Information & Specs",
    quickOrderHere: "Order This Product Now",
    suggestedProducts: "Suggested Products",
    viewAllProducts: "View All Products",
    discountLabel: "OFF"
  }
};

// ---------- State (Always defaults to Arabic on entry) ----------
let currentLang = 'ar';
let currentFilter = 'all';
let selectedProductId = null;
let activePageProductId = null;
let isDarkMode = localStorage.getItem('darkMode') === 'true';

// ---------- DOM Elements ----------
const langSwitcher = document.getElementById('langSwitcher');
const productsGrid = document.getElementById('productsGrid');
const suggestedProductsGrid = document.getElementById('suggestedProductsGrid');
const productSelect = document.getElementById('productSelect');
const wilayaSelect = document.getElementById('wilayaSelect');
const communeSelect = document.getElementById('communeSelect');
const orderForm = document.getElementById('orderForm');
const successMessage = document.getElementById('successMessage');
const mobileMenuBtn = document.getElementById('mobileMenuBtn');
const mobileNav = document.getElementById('mobileNav');
const darkModeBtn = document.getElementById('darkModeBtn');

const mainStoreView = document.getElementById('mainStoreView');
const productPageView = document.getElementById('productPageView');
const backToHomeBtn = document.getElementById('backToHomeBtn');
const brandHomeBtn = document.getElementById('brandHomeBtn');
const suggestedAllBtn = document.getElementById('suggestedAllBtn');

// ---------- Discount Helper (Generates Original Strikethrough Price) ----------
function getProductPricing(product) {
  const currentPrice = Number(product.price) || 0;
  const originalPrice = product.oldPrice
    ? Number(product.oldPrice)
    : Math.round((currentPrice * 1.2) / 100) * 100;
  const discountPercent = originalPrice > currentPrice
    ? Math.round(((originalPrice - currentPrice) / originalPrice) * 100)
    : 0;
  return { currentPrice, originalPrice, discountPercent };
}

// ---------- Dark Mode ----------
function applyDarkMode(enable) {
  isDarkMode = enable;
  localStorage.setItem('darkMode', enable);
  document.documentElement.classList.toggle('dark', enable);

  if (darkModeBtn) {
    darkModeBtn.innerHTML = enable
      ? `<svg xmlns="http://www.w3.org/2000/svg" class="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707M16 12a4 4 0 11-8 0 4 4 0 018 0z" /></svg>`
      : `<svg xmlns="http://www.w3.org/2000/svg" class="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z" /></svg>`;
  }
}

// ---------- Wilayas & Communes Populate ----------
function populateWilayaDropdown(selectEl, communeEl) {
  if (!selectEl) return;
  const currentVal = selectEl.value;
  const t = translations[currentLang];

  selectEl.innerHTML = `<option value="">${t.selectWilaya}</option>` +
    Object.keys(algeriaWilayas).map(w => `<option value="${w}">${w}</option>`).join('');

  if (currentVal && algeriaWilayas[currentVal]) {
    selectEl.value = currentVal;
    populateCommuneDropdown(communeEl, currentVal);
  } else {
    populateCommuneDropdown(communeEl, '');
  }
}

function populateCommuneDropdown(communeEl, wilayaName) {
  if (!communeEl) return;
  const t = translations[currentLang];
  const communes = algeriaWilayas[wilayaName] || [];

  communeEl.innerHTML = `<option value="">${t.selectCommune}</option>` +
    communes.map(c => `<option value="${c}">${c}</option>`).join('');
}

// ---------- Language Functions ----------
function setLanguage(lang) {
  currentLang = lang;
  document.documentElement.lang = lang;
  document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';

  document.querySelectorAll('[data-i18n]').forEach(el => {
    const key = el.getAttribute('data-i18n');
    if (translations[lang][key]) {
      el.textContent = translations[lang][key];
    }
  });

  document.querySelectorAll('.carousel-overlay').forEach(overlay => {
    overlay.classList.remove('bg-gradient-to-l', 'bg-gradient-to-r');
    overlay.classList.add(lang === 'ar' ? 'bg-gradient-to-l' : 'bg-gradient-to-r');
  });

  const nameInput = document.getElementById('customerName');
  const phoneInput = document.getElementById('customerPhone');
  const notesInput = document.getElementById('notes');
  const pageNameInput = document.getElementById('pageCustomerName');
  const pagePhoneInput = document.getElementById('pageCustomerPhone');

  if (lang === 'ar') {
    if (nameInput) nameInput.placeholder = 'أدخل اسمك الكامل';
    if (phoneInput) phoneInput.placeholder = '05xxxxxxxx';
    if (notesInput) notesInput.placeholder = 'الحي، الشارع، أو أي تفاصيل إضافية...';
    if (pageNameInput) pageNameInput.placeholder = 'أدخل اسمك الكامل';
    if (pagePhoneInput) pagePhoneInput.placeholder = '05xxxxxxxx';
  } else if (lang === 'fr') {
    if (nameInput) nameInput.placeholder = 'Entrez votre nom complet';
    if (phoneInput) phoneInput.placeholder = '06xxxxxxxx';
    if (notesInput) notesInput.placeholder = 'Quartier, rue, ou détails...';
    if (pageNameInput) pageNameInput.placeholder = 'Entrez votre nom complet';
    if (pagePhoneInput) pagePhoneInput.placeholder = '06xxxxxxxx';
  } else {
    if (nameInput) nameInput.placeholder = 'Enter your full name';
    if (phoneInput) phoneInput.placeholder = '05xxxxxxxx';
    if (notesInput) notesInput.placeholder = 'Neighborhood, street, or details...';
    if (pageNameInput) pageNameInput.placeholder = 'Enter your full name';
    if (pagePhoneInput) pagePhoneInput.placeholder = '05xxxxxxxx';
  }

  renderProducts();
  populateProductSelect();
  populateWilayaDropdown(wilayaSelect, communeSelect);
  populateWilayaDropdown(document.getElementById('pageWilayaSelect'), document.getElementById('pageCommuneSelect'));
  updateHomeOrderTotal();

  if (activePageProductId) {
    renderProductPageContent(activePageProductId);
  }
  if (langSwitcher) langSwitcher.value = lang;
}

// ---------- Product Specifications Builder ----------
function buildProductSpecs(product) {
  const titleText = `${product.names.ar} ${product.descs.ar}`;
  const isSaw = product.category === 'saw';
  const isAcc = product.category === 'accessory';

  let batterySpec = isSaw || isAcc
    ? 'حسب الطقم / شاحن مرفق'
    : 'بطاريتان (2x Li-ion) + شاحن';

  if (titleText.includes('36V')) {
    batterySpec = 'بطاريتان (2x 36V) + شاحن سريع';
  } else if (titleText.includes('21V')) {
    batterySpec = 'بطاريتان (2x 21V) + شاحن';
  }

  const voltageSpec = titleText.includes('36V')
    ? '36V عالية العزم'
    : titleText.includes('21V')
      ? '21V احترافي'
      : isSaw
        ? 'محرك عالي السرعة للقطع'
        : 'مواصفات عملية موثوقة';

  const accessoriesSpec = isSaw
    ? 'منشار + بطارية/شاحن + ملحقات القطع'
    : isAcc
      ? 'ملحقات ولواحق أصلية لمتجر SSTEEL TOOLS'
      : 'جهاز + بطاريات + شاحن + لقم وملحقات';

  const categorySpec = product.category === 'drill'
    ? 'مثقاب كهربائي / لاسلكي'
    : product.category === 'saw'
      ? 'منشار كهربائي / لاسلكي'
      : 'ملحقات ولواحق أدوات';

  if (currentLang === 'fr') {
    return [
      `Catégorie : ${categorySpec}`,
      `Batteries : ${isSaw || isAcc ? 'Selon pack / chargeur inclus' : '2 batteries Li-ion + chargeur'}`,
      `Tension / Puissance : ${voltageSpec}`,
      `Accessoires inclus : ${accessoriesSpec}`,
      `Livraison : À domicile ou au bureau (58 wilayas)`
    ];
  }

  if (currentLang === 'en') {
    return [
      `Category: ${categorySpec}`,
      `Batteries: ${isSaw || isAcc ? 'Per kit / charger included' : '2x Li-ion batteries + charger'}`,
      `Voltage / Power: ${voltageSpec}`,
      `Included accessories: ${accessoriesSpec}`,
      `Delivery: Home or Office (58 wilayas)`
    ];
  }

  return [
    `الفئة: ${categorySpec}`,
    `البطاريات: ${batterySpec}`,
    `الفولتية / الأداء: ${voltageSpec}`,
    `الملحقات والمحتويات: ${accessoriesSpec}`,
    `التوصيل: متوفر للمنزل أو للمكتب (58 ولاية)`
  ];
}

// ---------- Card HTML Generator (Used in Grid & Suggested) ----------
function createProductCardHTML(product) {
  const { currentPrice, originalPrice, discountPercent } = getProductPricing(product);
  const t = translations[currentLang];
  const isSelected = selectedProductId === product.id;

  const catLabel = product.category === 'drill'
    ? (currentLang === 'ar' ? 'مثقاب' : currentLang === 'fr' ? 'Perceuse' : 'Drill')
    : product.category === 'saw'
      ? (currentLang === 'ar' ? 'منشار' : currentLang === 'fr' ? 'Scie' : 'Saw')
      : (currentLang === 'ar' ? 'لاحق' : currentLang === 'fr' ? 'Accessoire' : 'Accessory');

  return `
    <div class="product-card glass-card rounded-2xl overflow-hidden cursor-pointer flex flex-col justify-between ${isSelected ? 'is-selected' : ''}" data-id="${product.id}">
      <div>
        <div class="relative overflow-hidden img-glow-container border-b border-gray-100 dark:border-slate-700">
          <img src="${encodeURI(product.image)}" alt="${product.names[currentLang]}"
               class="product-img"
               loading="lazy"
               onerror="this.src='https://images.unsplash.com/photo-1504148455328-c376907d081c?w=600&h=600&fit=crop'">
          <span class="absolute top-2 left-2 badge ${product.category === 'drill' ? 'badge-new' : product.category === 'saw' ? 'badge-sale' : 'badge-acc'}">
            ${catLabel}
          </span>
          ${discountPercent > 0 ? `<span class="absolute top-2 right-2 bg-red-600 text-white text-[10px] sm:text-xs font-extrabold px-2 py-0.5 rounded-full">-${discountPercent}%</span>` : ''}
        </div>

        <div class="p-2.5 sm:p-4 pb-1.5">
          <h3 class="font-bold text-xs sm:text-base mb-1 line-clamp-2 text-gray-900">${product.names[currentLang]}</h3>
          <p class="text-gray-500 text-[11px] sm:text-xs line-clamp-2">${product.descs[currentLang]}</p>
        </div>
      </div>

      <div class="p-2.5 sm:p-4 pt-1">
        <div class="flex flex-wrap items-baseline gap-1.5 mb-2">
          <span class="text-emerald-600 font-extrabold text-sm sm:text-lg">${currentPrice.toLocaleString()} ${t.currency}</span>
          ${originalPrice > currentPrice ? `<span class="text-red-600 font-bold text-[11px] sm:text-xs line-through">${originalPrice.toLocaleString()} ${t.currency}</span>` : ''}
          ${discountPercent > 0 ? `<span class="bg-red-100 text-red-700 text-[10px] font-extrabold px-1.5 py-0.5 rounded">${t.discountLabel} ${discountPercent}%</span>` : ''}
        </div>
        <button type="button" class="open-product-btn w-full bg-[#00B7EB] hover:bg-[#0099c7] text-white text-xs sm:text-sm font-bold py-2 rounded-xl transition" data-id="${product.id}">
          ${t.viewDetails}
        </button>
      </div>
    </div>
  `;
}

// ---------- Render Products Grid ----------
function renderProducts() {
  if (typeof products === 'undefined' || !productsGrid) return;

  const filtered = currentFilter === 'all'
    ? products
    : products.filter(p => p.category === currentFilter);

  productsGrid.innerHTML = filtered.map(createProductCardHTML).join('');

  productsGrid.querySelectorAll('.product-card').forEach(card => {
    card.addEventListener('click', () => {
      openFullProductPage(parseInt(card.dataset.id));
    });
  });
}

function populateProductSelect() {
  if (typeof products === 'undefined' || !productSelect) return;
  const t = translations[currentLang];
  productSelect.innerHTML = `<option value="">${t.selectProduct}</option>` +
    products.map(p => `<option value="${p.id}">${p.names[currentLang]} - ${p.price.toLocaleString()} ${t.currency}</option>`).join('');

  if (selectedProductId) {
    productSelect.value = selectedProductId;
  }
}

// ---------- Home Order Total Calculator ----------
function updateHomeOrderTotal() {
  const totalEl = document.getElementById('homeOrderTotalPrice');
  const deliveryTagEl = document.getElementById('homeDeliveryTag');
  if (!totalEl || typeof products === 'undefined') return;

  const prodId = parseInt(productSelect.value);
  const product = products.find(p => p.id === prodId);
  const qty = Math.max(1, parseInt(document.getElementById('quantity').value) || 1);
  const deliveryRadio = document.querySelector('input[name="deliveryType"]:checked');
  const isHome = !deliveryRadio || deliveryRadio.value === 'home';

  const unitPrice = product ? Number(product.price) : 0;
  const total = unitPrice * qty;

  totalEl.textContent = `${total.toLocaleString()} ${translations[currentLang].currency}`;
  if (deliveryTagEl) {
    deliveryTagEl.textContent = isHome ? translations[currentLang].plusDelivery : '';
  }
}

// ---------- Full-Page Product View Navigation ----------
function openFullProductPage(id) {
  const product = products.find(p => p.id === id);
  if (!product) return;

  activePageProductId = id;
  selectedProductId = id;
  renderProductPageContent(id);

  mainStoreView.classList.add('hidden');
  productPageView.classList.remove('hidden');
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

function closeFullProductPage(scrollToSectionId = null) {
  activePageProductId = null;
  productPageView.classList.add('hidden');
  mainStoreView.classList.remove('hidden');

  if (scrollToSectionId) {
    const target = document.getElementById(scrollToSectionId);
    if (target) target.scrollIntoView({ behavior: 'smooth' });
  } else {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }
}

function renderProductPageContent(id) {
  const product = products.find(p => p.id === id);
  if (!product) return;

  const t = translations[currentLang];
  const { currentPrice, originalPrice, discountPercent } = getProductPricing(product);

  const badgeEl = document.getElementById('pageCategoryBadge');
  const catLabel = product.category === 'drill'
    ? (currentLang === 'ar' ? 'مثقاب' : currentLang === 'fr' ? 'Perceuse' : 'Drill')
    : product.category === 'saw'
      ? (currentLang === 'ar' ? 'منشار' : currentLang === 'fr' ? 'Scie' : 'Saw')
      : (currentLang === 'ar' ? 'لاحق' : currentLang === 'fr' ? 'Accessoire' : 'Accessory');

  if (badgeEl) {
    badgeEl.textContent = catLabel;
    badgeEl.className = `badge ${product.category === 'drill' ? 'badge-new' : product.category === 'saw' ? 'badge-sale' : 'badge-acc'}`;
  }

  const discountBadge = document.getElementById('pageDiscountBadge');
  if (discountBadge) {
    if (discountPercent > 0) {
      discountBadge.textContent = `${t.discountLabel} ${discountPercent}%`;
      discountBadge.classList.remove('hidden');
    } else {
      discountBadge.classList.add('hidden');
    }
  }

  document.getElementById('pageProductImage').src = encodeURI(product.image);
  document.getElementById('pageProductImage').alt = product.names[currentLang];
  document.getElementById('pageProductTitle').textContent = product.names[currentLang];
  document.getElementById('pageProductPrice').textContent = `${currentPrice.toLocaleString()} ${t.currency}`;

  const oldPriceEl = document.getElementById('pageProductOldPrice');
  if (oldPriceEl) {
    oldPriceEl.textContent = originalPrice > currentPrice ? `${originalPrice.toLocaleString()} ${t.currency}` : '';
  }

  document.getElementById('pageProductDesc').textContent = product.descs[currentLang];

  const specsEl = document.getElementById('pageProductSpecs');
  if (specsEl) {
    specsEl.innerHTML = buildProductSpecs(product)
      .map(s => `<li class="flex items-start gap-2"><span class="text-[#00B7EB] font-bold">✓</span><span>${s}</span></li>`)
      .join('');
  }

  document.getElementById('pageQuantity').value = 1;
  updatePageOrderTotal();

  if (suggestedProductsGrid) {
    const others = products.filter(p => p.id !== id);
    suggestedProductsGrid.innerHTML = others.map(createProductCardHTML).join('');
    suggestedProductsGrid.querySelectorAll('.product-card').forEach(card => {
      card.addEventListener('click', () => {
        openFullProductPage(parseInt(card.dataset.id));
      });
    });
  }
}

function updatePageOrderTotal() {
  if (!activePageProductId) return;
  const product = products.find(p => p.id === activePageProductId);
  if (!product) return;

  const qty = Math.max(1, parseInt(document.getElementById('pageQuantity').value) || 1);
  const deliveryRadio = document.querySelector('input[name="pageDeliveryType"]:checked');
  const isHome = !deliveryRadio || deliveryRadio.value === 'home';
  const total = Number(product.price) * qty;

  document.getElementById('pageTotalPrice').textContent = `${total.toLocaleString()} ${translations[currentLang].currency}`;
  document.getElementById('pageDeliveryTag').textContent = isHome ? translations[currentLang].plusDelivery : '';
}

// ---------- Submit Helper to Formspree ----------
async function sendOrderToFormspree(payload) {
  const response = await fetch(FORMSPREE_ENDPOINT, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'Accept': 'application/json'
    },
    body: JSON.stringify(payload)
  });

  if (!response.ok) {
    throw new Error('Formspree failed');
  }

  const orders = JSON.parse(localStorage.getItem('orders') || '[]');
  orders.push(payload);
  localStorage.setItem('orders', JSON.stringify(orders));
}

// ---------- Home Order Form Submit ----------
if (orderForm) {
  orderForm.addEventListener('submit', async (e) => {
    e.preventDefault();
    const submitBtn = document.getElementById('submitBtn');
    const originalHTML = submitBtn.innerHTML;
    const deliveryRadio = document.querySelector('input[name="deliveryType"]:checked');
    const deliveryType = deliveryRadio ? deliveryRadio.value : 'home';

    submitBtn.classList.add('btn-loading');
    submitBtn.innerHTML = `<span>${currentLang === 'ar' ? 'جاري الإرسال...' : 'Sending...'}</span>`;

    const payload = {
      name: document.getElementById('customerName').value.trim(),
      phone: document.getElementById('customerPhone').value.trim(),
      productId: productSelect.value,
      productName: productSelect.options[productSelect.selectedIndex]?.text || '',
      wilaya: wilayaSelect.value,
      commune: communeSelect.value,
      deliveryType: deliveryType === 'home' ? 'للمنزل' : 'للمكتب',
      quantity: document.getElementById('quantity').value,
      totalPrice: document.getElementById('homeOrderTotalPrice').textContent,
      notes: document.getElementById('notes').value.trim(),
      timestamp: new Date().toISOString()
    };

    try {
      await sendOrderToFormspree(payload);
      orderForm.classList.add('hidden');
      successMessage.classList.remove('hidden');

      setTimeout(() => {
        orderForm.reset();
        populateCommuneDropdown(communeSelect, '');
        updateHomeOrderTotal();
        orderForm.classList.remove('hidden');
        successMessage.classList.add('hidden');
      }, 6000);
    } catch (err) {
      alert(currentLang === 'ar' ? 'حدث خطأ أثناء الإرسال.' : 'Submission error.');
    } finally {
      submitBtn.classList.remove('btn-loading');
      submitBtn.innerHTML = originalHTML;
    }
  });
}

// ---------- Product Page Order Form Submit ----------
const pageOrderForm = document.getElementById('pageOrderForm');
if (pageOrderForm) {
  pageOrderForm.addEventListener('submit', async (e) => {
    e.preventDefault();
    const product = products.find(p => p.id === activePageProductId);
    if (!product) return;

    const btn = document.getElementById('pageSubmitBtn');
    const originalHTML = btn.innerHTML;
    const deliveryRadio = document.querySelector('input[name="pageDeliveryType"]:checked');
    const deliveryType = deliveryRadio ? deliveryRadio.value : 'home';

    btn.classList.add('btn-loading');
    btn.innerHTML = `<span>${currentLang === 'ar' ? 'جاري الإرسال...' : 'Sending...'}</span>`;

    const payload = {
      name: document.getElementById('pageCustomerName').value.trim(),
      phone: document.getElementById('pageCustomerPhone').value.trim(),
      productId: product.id,
      productName: `${product.names[currentLang]} - ${product.price} د.ج`,
      wilaya: document.getElementById('pageWilayaSelect').value,
      commune: document.getElementById('pageCommuneSelect').value,
      deliveryType: deliveryType === 'home' ? 'للمنزل' : 'للمكتب',
      quantity: document.getElementById('pageQuantity').value,
      totalPrice: document.getElementById('pageTotalPrice').textContent,
      notes: document.getElementById('pageNotes').value.trim(),
      timestamp: new Date().toISOString()
    };

    try {
      await sendOrderToFormspree(payload);
      pageOrderForm.classList.add('hidden');
      document.getElementById('pageSuccessMessage').classList.remove('hidden');

      setTimeout(() => {
        pageOrderForm.reset();
        document.getElementById('pageQuantity').value = 1;
        updatePageOrderTotal();
        pageOrderForm.classList.remove('hidden');
        document.getElementById('pageSuccessMessage').classList.add('hidden');
      }, 6000);
    } catch (err) {
      alert(currentLang === 'ar' ? 'حدث خطأ أثناء الإرسال.' : 'Submission error.');
    } finally {
      btn.classList.remove('btn-loading');
      btn.innerHTML = originalHTML;
    }
  });
}

// ---------- Event Listeners ----------
langSwitcher.addEventListener('change', (e) => setLanguage(e.target.value));

wilayaSelect.addEventListener('change', (e) => populateCommuneDropdown(communeSelect, e.target.value));

const pageWilayaSelect = document.getElementById('pageWilayaSelect');
const pageCommuneSelect = document.getElementById('pageCommuneSelect');
if (pageWilayaSelect) {
  pageWilayaSelect.addEventListener('change', (e) => populateCommuneDropdown(pageCommuneSelect, e.target.value));
}

productSelect.addEventListener('change', updateHomeOrderTotal);
document.querySelectorAll('input[name="deliveryType"]').forEach(r => r.addEventListener('change', updateHomeOrderTotal));
document.querySelectorAll('input[name="pageDeliveryType"]').forEach(r => r.addEventListener('change', updatePageOrderTotal));

document.getElementById('homeQtyMinus').addEventListener('click', () => {
  const input = document.getElementById('quantity');
  input.value = Math.max(1, (parseInt(input.value) || 1) - 1);
  updateHomeOrderTotal();
});
document.getElementById('homeQtyPlus').addEventListener('click', () => {
  const input = document.getElementById('quantity');
  input.value = (parseInt(input.value) || 1) + 1;
  updateHomeOrderTotal();
});

document.getElementById('pageQtyMinus').addEventListener('click', () => {
  const input = document.getElementById('pageQuantity');
  input.value = Math.max(1, (parseInt(input.value) || 1) - 1);
  updatePageOrderTotal();
});
document.getElementById('pageQtyPlus').addEventListener('click', () => {
  const input = document.getElementById('pageQuantity');
  input.value = (parseInt(input.value) || 1) + 1;
  updatePageOrderTotal();
});

document.querySelectorAll('.filter-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    currentFilter = btn.dataset.filter;
    renderProducts();
  });
});

mobileMenuBtn.addEventListener('click', () => mobileNav.classList.toggle('hidden'));
document.querySelectorAll('.mobile-nav-link, .nav-link').forEach(link => {
  link.addEventListener('click', (e) => {
    if (mobileNav) mobileNav.classList.add('hidden');
    if (!productPageView.classList.contains('hidden')) {
      e.preventDefault();
      const targetId = link.getAttribute('href')?.replace('#', '');
      closeFullProductPage(targetId);
    }
  });
});

backToHomeBtn.addEventListener('click', () => closeFullProductPage());
brandHomeBtn.addEventListener('click', () => closeFullProductPage());
suggestedAllBtn.addEventListener('click', () => closeFullProductPage('products'));

if (darkModeBtn) {
  darkModeBtn.addEventListener('click', () => applyDarkMode(!isDarkMode));
}

// ---------- Init + Auto-scroll to Products after 1 second ----------
document.addEventListener('DOMContentLoaded', () => {
  applyDarkMode(isDarkMode);
  setLanguage('ar');

  setTimeout(() => {
    const productsSection = document.getElementById('products');
    if (productsSection && productPageView.classList.contains('hidden') && window.scrollY < 40) {
      productsSection.scrollIntoView({ behavior: 'smooth' });
    }
  }, 1000);
});

// ========== Interactive Banner Carousel (Auto + Arrows + Touch/Mouse Swipe) ==========
(function initCarousel() {
  const carousel = document.getElementById('bannerCarousel');
  const track = document.querySelector('.carousel-track');
  const dots = document.querySelectorAll('.carousel-dot');
  const prevBtn = document.getElementById('carouselPrev');
  const nextBtn = document.getElementById('carouselNext');
  if (!carousel || !track || dots.length === 0) return;

  let current = 0;
  const total = dots.length;
  let startX = 0;
  let isDragging = false;

  function goTo(index) {
    current = (index + total) % total;
    track.style.transform = `translateX(-${current * 100}%)`;
    dots.forEach((d, i) => d.classList.toggle('active', i === current));
  }

  let autoTimer = setInterval(() => goTo(current + 1), 4000);

  function resetTimer() {
    clearInterval(autoTimer);
    autoTimer = setInterval(() => goTo(current + 1), 4000);
  }

  dots.forEach(dot => {
    dot.addEventListener('click', () => {
      goTo(parseInt(dot.dataset.slide));
      resetTimer();
    });
  });

  if (prevBtn) {
    prevBtn.addEventListener('click', () => {
      goTo(current - 1);
      resetTimer();
    });
  }

  if (nextBtn) {
    nextBtn.addEventListener('click', () => {
      goTo(current + 1);
      resetTimer();
    });
  }

  carousel.addEventListener('touchstart', (e) => {
    startX = e.touches[0].clientX;
    isDragging = true;
  }, { passive: true });

  carousel.addEventListener('touchend', (e) => {
    if (!isDragging) return;
    const diff = e.changedTouches[0].clientX - startX;
    if (Math.abs(diff) > 40) {
      goTo(diff < 0 ? current + 1 : current - 1);
      resetTimer();
    }
    isDragging = false;
  });

  carousel.addEventListener('mousedown', (e) => {
    startX = e.clientX;
    isDragging = true;
  });

  carousel.addEventListener('mouseup', (e) => {
    if (!isDragging) return;
    const diff = e.clientX - startX;
    if (Math.abs(diff) > 40) {
      goTo(diff < 0 ? current + 1 : current - 1);
      resetTimer();
    }
    isDragging = false;
  });

  goTo(0);
})();

// ========== Advice Form ==========
const adviceForm = document.getElementById('adviceForm');
if (adviceForm) {
  adviceForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const phone = document.getElementById('advicePhone').value.trim();
    const notes = document.getElementById('adviceNotes').value.trim();

    const requests = JSON.parse(localStorage.getItem('advice_requests') || '[]');
    requests.push({ phone, notes, time: new Date().toISOString() });
    localStorage.setItem('advice_requests', JSON.stringify(requests));

    adviceForm.classList.add('hidden');
    document.getElementById('adviceSuccess').classList.remove('hidden');

    setTimeout(() => {
      adviceForm.reset();
      adviceForm.classList.remove('hidden');
      document.getElementById('adviceSuccess').classList.add('hidden');
    }, 5000);
  });
}
