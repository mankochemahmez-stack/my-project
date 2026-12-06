// ============================================
// STEEL Tools - Multi-language Store Script (Version 1 Base)
// ============================================

const FORMSPREE_ENDPOINT = 'https://formspree.io/f/xaejydrb';

// ---------- All 58 Algerian Wilayas & Communes ----------
const algeriaWilayas = {
  "01 - أدرار": ["أدرار", "أولاد أحمد تيمي", "تسابيت", "تيمي", "أقبلي", "زاوية كنتة", "رقان", "إن زغمير", "تيت", "سالي"],
  "02 - الشلف": ["الشلف", "تنس", "بني حواء", "أبو الحسن", "تاجنة", "بني راشد", "المرسى", "الكريمية", "وادي الفضة", "بوقادير", "الزبوجة", "أولاد فارس", "الظهرة"],
  "03 - الأغواط": ["الأغواط", "آفلو", "قصر الحيران", "بن ناصر بن شهرة", "سيدي مخلوف", "حاسي الرمل", "عين ماضي", "تاجموت", "القلتة", "بريدة"],
  "04 - أم البواقي": ["أم البواقي", "عين البيضاء", "عين مليلة", "عين كرشة", "مسكيانة", "فكيرينة", "سوق نعمان", "قصر الصباحي", "الرحية", "الضلعة"],
  "05 - باتنة": ["باتنة", "بريكة", "أريس", "مروانة", "عين التوتة", "نقاوس", "تازولت", "رأس العيون", "معافة", "سريانة", "الشمرة", "ثنية العابد"],
  "06 - بجاية": ["بجاية", "أقبو", "صدوق", "تازmalt", "خراطة", "سيدي عيش", "أميزور", "إغيل علي", "أوقاس", "تالة حمزة", "بارباشا"],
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
  "49 - المنيعة": ["المنيعة", "حاسي القارة", "حاسي الفحل"],
  "50 - برج باجي مختار": ["برج باجي مختار", "تيمياوين"],
  "51 - أولاد جلال": ["أولاد جلال", "سيدي خالد", "الدوسن", "راس الميعاد", "البسباس", "الشعيبة"],
  "52 - بني عباس": ["بني عباس", "إقلي", "كرزاز", "تامترت", "بني يخلف", "الواتة", "أولاد خضير"],
  "53 - إن صالح": ["إن صالح", "إن غار", "فقارة الزوى"],
  "54 - إن قزام": ["إن قزام", "تين زواتين"],
  "55 - تقرت": ["تقرت", "تماسين", "المقارين", "الطيبات", "البرمة", "المنقر", "نزلة", "سيدي سليمان"],
  "56 - جانت": ["جانت", "برج الحواس"],
  "57 - المغير": ["المغير", "جامعة", "أم الطيور", "سيدي عمران", "سيدي خليل", "سطيل"],
  "58 - المنيعة (الجنوب)": ["المنيعة", "حاسي القارة"]
};

// ---------- Translations ----------
const translations = {
  ar: {
    siteName: "STEEL Tools",
    tagline: "متجر الأدوات الكهربائية",
    navHome: "الرئيسية",
    navProducts: "المنتجات",
    navAbout: "من نحن",
    navOrder: "اطلب الآن",
    heroBadge: "أدوات احترافية بأسعار منافسة",
    heroTitle: "مرحباً بكم في متجر STEEL Tools",
    heroDesc: "نوفر لكم أفضل المثاقب الكهربائية والمناشير ولواحقها بجودة عالية وأسعار مناسبة. اطلب الآن واستلم إشعاراً فورياً!",
    btnProducts: "تصفح المنتجات",
    btnOrder: "اطلب مباشرة",
    feat1Title: "طلب فوري",
    feat1Desc: "اطلب عبر النموذج واحصل على تأكيد فوري",
    feat2Title: "جودة مضمونة",
    feat2Desc: "منتجات أصلية بضمان حقيقي",
    feat3Title: "تواصل سريع",
    feat3Desc: "نتواصل معك عبر الهاتف فور الطلب",
    productsTitle: "منتجاتنا المميزة",
    productsDesc: "اختر من مجموعة واسعة من المثاقب والمناشير الكهربائية ولواحقها عالية الجودة",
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
    welcome2: "أسعار تنافسية",
    welcome3: "خدمة ما بعد البيع",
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
    deliveryOffice: "للمكتب (Stop Desk)",
    labelQty: "الكمية",
    labelNotes: "ملاحظات إضافية / العنوان التفصيلي",
    btnSubmit: "إرسال الطلب",
    formNote: "* الحقول المطلوبة. سنتصل بك خلال دقائق لتأكيد الطلب.",
    successTitle: "تم إرسال طلبك بنجاح!",
    successDesc: "سنتواصل معك قريباً عبر رقم الهاتف الذي أدخلته لتأكيد التفاصيل.",
    footerDesc: "متجرك الموثوق للأدوات الكهربائية الاحترافية. مثاقب، مناشير، ولواحق بجودة عالية.",
    footerLinks: "روابط سريعة",
    footerContact: "تواصل معنا",
    footerRights: "جميع الحقوق محفوظة.",
    btnOrderThis: "اطلب هذا المنتج",
    currency: "د.ج",
    addToOrder: "أضف للطلب",
    selectedProduct: "✓ محدَّد",
    deliveryBar: "⚡ التوصيل خلال 48 ساعة فقط | توصيل سريع وآمن إلى باب منزلك",
    callUs: "اتصل بنا",
    adviceTitle: "محتاج نصيحة قبل ما تطلب؟",
    adviceDesc: "اترك رقمك وسنتصل بك للمساعدة في طلبك – بدون التزام",
    callMe: "كلمني"
  },
  fr: {
    siteName: "STEEL Tools",
    tagline: "Boutique d'outils électriques",
    navHome: "Accueil",
    navProducts: "Produits",
    navAbout: "À propos",
    navOrder: "Commander",
    heroBadge: "Outils professionnels à prix compétitifs",
    heroTitle: "Bienvenue chez STEEL Tools",
    heroDesc: "Nous vous proposons les meilleures perceuses électriques, scies et accessoires de haute qualité à des prix abordables. Commandez maintenant et recevez une notification immédiate !",
    btnProducts: "Voir les produits",
    btnOrder: "Commander directement",
    feat1Title: "Commande instantanée",
    feat1Desc: "Commandez via le formulaire et obtenez une confirmation immédiate",
    feat2Title: "Qualité garantie",
    feat2Desc: "Produits originaux avec vraie garantie",
    feat3Title: "Contact rapide",
    feat3Desc: "Nous vous contactons par téléphone dès la commande",
    productsTitle: "Nos produits vedettes",
    productsDesc: "Choisissez parmi une large gamme de perceuses, scies électriques et accessoires de haute qualité",
    filterAll: "Tous",
    filterDrill: "Perceuses",
    filterSaw: "Scies",
    filterAcc: "Accessoires",
    aboutTitle: "Qui sommes-nous ?",
    aboutP1: "Nous sommes une boutique spécialisée dans la vente d'outils électriques professionnels, notamment des perceuses, scies et leurs accessoires.",
    aboutP2: "Votre commande nous parvient directement et nous vous contactons immédiatement par téléphone pour confirmer et organiser la livraison.",
    statProducts: "Produits disponibles",
    statClients: "Clients satisfaits",
    statSupport: "Support technique",
    welcomeTitle: "Bienvenue dans notre famille !",
    welcomeText: "Que vous soyez professionnel ou amateur, vous trouverez chez nous les outils dont vous avez besoin.",
    welcome1: "Produits 100% originaux",
    welcome2: "Prix compétitifs",
    welcome3: "Service après-vente",
    orderTitle: "Commandez maintenant",
    orderDesc: "Remplissez le formulaire et nous vous contacterons immédiatement par téléphone",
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
    deliveryOffice: "Au bureau (Stop Desk)",
    labelQty: "Quantité",
    labelNotes: "Notes supplémentaires / Adresse détaillée",
    btnSubmit: "Envoyer la commande",
    formNote: "* Champs obligatoires. Nous vous appellerons dans quelques minutes.",
    successTitle: "Commande envoyée avec succès !",
    successDesc: "Nous vous contacterons bientôt au numéro que vous avez fourni.",
    footerDesc: "Votre boutique de confiance pour les outils électriques professionnels.",
    footerLinks: "Liens rapides",
    footerContact: "Contactez-nous",
    footerRights: "Tous droits réservés.",
    btnOrderThis: "Commander ce produit",
    currency: "DZD",
    addToOrder: "Ajouter à la commande",
    selectedProduct: "✓ Sélectionné",
    deliveryBar: "⚡ Livraison sous 48h seulement | Livraison rapide et sécurisée",
    callUs: "Appelez-nous",
    adviceTitle: "Besoin d'un conseil avant de commander ?",
    adviceDesc: "Laissez votre numéro, nous vous appellerons pour vous aider – sans engagement",
    callMe: "Appelez-moi"
  },
  en: {
    siteName: "STEEL Tools",
    tagline: "Electric Power Tools Store",
    navHome: "Home",
    navProducts: "Products",
    navAbout: "About Us",
    navOrder: "Order Now",
    heroBadge: "Professional tools at competitive prices",
    heroTitle: "Welcome to STEEL Tools",
    heroDesc: "We offer the best electric drills, saws and accessories with high quality and fair prices. Order now and get instant notification!",
    btnProducts: "Browse Products",
    btnOrder: "Order Directly",
    feat1Title: "Instant Order",
    feat1Desc: "Order via the form and get immediate confirmation",
    feat2Title: "Guaranteed Quality",
    feat2Desc: "Original products with real warranty",
    feat3Title: "Fast Contact",
    feat3Desc: "We contact you by phone right after the order",
    productsTitle: "Featured Products",
    productsDesc: "Choose from a wide range of high-quality electric drills, saws and accessories",
    filterAll: "All",
    filterDrill: "Drills",
    filterSaw: "Saws",
    filterAcc: "Accessories",
    aboutTitle: "About Us",
    aboutP1: "We are a store specialized in selling professional electric tools, especially drills, saws and their accessories.",
    aboutP2: "Your order reaches us directly, and we contact you immediately via your phone number.",
    statProducts: "Products available",
    statClients: "Happy clients",
    statSupport: "Tech support",
    welcomeTitle: "Welcome to our family!",
    welcomeText: "Whether you are a professional or a hobbyist, you will find the tools you need.",
    welcome1: "100% Original products",
    welcome2: "Competitive prices",
    welcome3: "After-sales service",
    orderTitle: "Order Now Directly",
    orderDesc: "Fill out the form and we will contact you immediately by phone",
    labelName: "Full Name *",
    labelPhone: "Phone Number *",
    labelProduct: "Desired Product *",
    selectProduct: "Select a product",
    labelWilaya: "Wilaya *",
    selectWilaya: "Select Wilaya",
    labelCommune: "Commune *",
    selectCommune: "Select Commune",
    labelDeliveryType: "Delivery Type *",
    deliveryHome: "Home Delivery",
    deliveryOffice: "Office / Stop Desk",
    labelQty: "Quantity",
    labelNotes: "Additional notes / Detailed address",
    btnSubmit: "Submit Order",
    formNote: "* Required fields. We will call you within minutes.",
    successTitle: "Your order was sent successfully!",
    successDesc: "We will contact you soon via the phone number you entered.",
    footerDesc: "Your trusted store for professional electric tools.",
    footerLinks: "Quick Links",
    footerContact: "Contact Us",
    footerRights: "All rights reserved.",
    btnOrderThis: "Order this product",
    currency: "DZD",
    addToOrder: "Add to Order",
    selectedProduct: "✓ Selected",
    deliveryBar: "⚡ Delivery within 48 hours only | Fast & safe delivery to your door",
    callUs: "Call Us",
    adviceTitle: "Need advice before ordering?",
    adviceDesc: "Leave your number and we will call you to help with your order – no commitment",
    callMe: "Call Me"
  }
};

// ---------- State ----------
let currentLang = localStorage.getItem('preferredLang') || 'ar';
let currentFilter = 'all';
let selectedProductId = null;
let isDarkMode = localStorage.getItem('darkMode') === 'true';

// ---------- DOM Elements ----------
const langSwitcher = document.getElementById('langSwitcher');
const productsGrid = document.getElementById('productsGrid');
const productSelect = document.getElementById('productSelect');
const wilayaSelect = document.getElementById('wilayaSelect');
const communeSelect = document.getElementById('communeSelect');
const orderForm = document.getElementById('orderForm');
const successMessage = document.getElementById('successMessage');
const mobileMenuBtn = document.getElementById('mobileMenuBtn');
const mobileNav = document.getElementById('mobileNav');
const productModal = document.getElementById('productModal');
const closeModal = document.getElementById('closeModal');
const modalOrderBtn = document.getElementById('modalOrderBtn');
const darkModeBtn = document.getElementById('darkModeBtn');

// ---------- Dark Mode ----------
function applyDarkMode(enable) {
  isDarkMode = enable;
  localStorage.setItem('darkMode', enable);
  document.documentElement.classList.toggle('dark', enable);
  
  if (darkModeBtn) {
    darkModeBtn.innerHTML = enable 
      ? `<svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707M16 12a4 4 0 11-8 0 4 4 0 018 0z" /></svg>`
      : `<svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z" /></svg>`;
  }
}

// ---------- Wilayas & Communes Populate ----------
function populateWilayas() {
  if (!wilayaSelect) return;
  const currentWilaya = wilayaSelect.value;
  const t = translations[currentLang];

  wilayaSelect.innerHTML = `<option value="">${t.selectWilaya}</option>` +
    Object.keys(algeriaWilayas)
      .map(w => `<option value="${w}">${w}</option>`)
      .join('');

  if (currentWilaya && algeriaWilayas[currentWilaya]) {
    wilayaSelect.value = currentWilaya;
    populateCommunes(currentWilaya);
  } else {
    populateCommunes('');
  }
}

function populateCommunes(wilayaName, selectedCommune = '') {
  if (!communeSelect) return;
  const t = translations[currentLang];
  const communes = algeriaWilayas[wilayaName] || [];

  communeSelect.innerHTML = `<option value="">${t.selectCommune}</option>` +
    communes.map(c => `<option value="${c}">${c}</option>`).join('');

  if (selectedCommune && communes.includes(selectedCommune)) {
    communeSelect.value = selectedCommune;
  }
}

// ---------- Language Functions ----------
function setLanguage(lang) {
  currentLang = lang;
  localStorage.setItem('preferredLang', lang);
  
  document.documentElement.lang = lang;
  document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';
  
  document.querySelectorAll('[data-i18n]').forEach(el => {
    const key = el.getAttribute('data-i18n');
    if (translations[lang][key]) {
      el.textContent = translations[lang][key];
    }
  });
  
  const nameInput = document.getElementById('customerName');
  const phoneInput = document.getElementById('customerPhone');
  const notesInput = document.getElementById('notes');
  
  if (lang === 'ar') {
    if (nameInput) nameInput.placeholder = 'أدخل اسمك الكامل';
    if (phoneInput) phoneInput.placeholder = '05xxxxxxxx';
    if (notesInput) notesInput.placeholder = 'الحي، الشارع، أو أي تفاصيل إضافية...';
  } else if (lang === 'fr') {
    if (nameInput) nameInput.placeholder = 'Entrez votre nom complet';
    if (phoneInput) phoneInput.placeholder = '06xxxxxxxx';
    if (notesInput) notesInput.placeholder = 'Quartier, rue, ou détails supplémentaires...';
  } else {
    if (nameInput) nameInput.placeholder = 'Enter your full name';
    if (phoneInput) phoneInput.placeholder = '05xxxxxxxx';
    if (notesInput) notesInput.placeholder = 'Neighborhood, street, or additional details...';
  }
  
  renderProducts();
  populateProductSelect();
  populateWilayas();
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
    ? 'منشار سلسلة + بطارية/شاحن + ملحقات القطع'
    : isAcc
      ? 'ملحقات ولواحق أصلية لمتجر STEEL Tools'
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
      `Delivery: Home or Office / Stop Desk (58 wilayas)`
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

// ---------- Products Rendering ----------
function renderProducts() {
  if (typeof products === 'undefined') {
    productsGrid.innerHTML = '<p class="col-span-full text-center text-red-500">خطأ: ملف المنتجات غير محمل</p>';
    return;
  }

  const filtered = currentFilter === 'all' 
    ? products 
    : products.filter(p => p.category === currentFilter);
  
  productsGrid.innerHTML = filtered.map(product => {
    const isSelected = selectedProductId === product.id;
    const btnText = isSelected ? translations[currentLang].selectedProduct : translations[currentLang].addToOrder;

    return `
    <div class="product-card glass-card rounded-2xl overflow-hidden cursor-pointer group ${isSelected ? 'is-selected' : ''}" data-id="${product.id}">
      <div class="relative overflow-hidden img-glow-container">
        <img src="${product.image}" alt="${product.names[currentLang]}" 
             class="product-img"
             loading="lazy"
             onerror="this.src='https://images.unsplash.com/photo-1504148455328-c376907d081c?w=600&h=600&fit=crop'">
        <span class="absolute top-3 left-3 badge ${product.category === 'drill' ? 'badge-new' : product.category === 'saw' ? 'badge-sale' : 'badge-acc'}">
          ${product.category === 'drill' ? (currentLang === 'ar' ? 'مثقاب' : currentLang === 'fr' ? 'Perceuse' : 'Drill') : 
            product.category === 'saw' ? (currentLang === 'ar' ? 'منشار' : currentLang === 'fr' ? 'Scie' : 'Saw') :
            (currentLang === 'ar' ? 'لاحق' : currentLang === 'fr' ? 'Accessoire' : 'Accessory')}
        </span>
      </div>
      <div class="p-5">
        <h3 class="font-bold text-lg mb-2 line-clamp-2 group-hover:text-primary-500 transition">${product.names[currentLang]}</h3>
        <p class="text-gray-500 dark:text-gray-400 text-sm mb-3 line-clamp-2">${product.descs[currentLang]}</p>
        <div class="flex items-center justify-between gap-2">
          <span class="text-primary-600 dark:text-primary-400 font-bold text-xl">${product.price.toLocaleString()} ${translations[currentLang].currency}</span>
          <button class="order-product-btn bg-primary-600 hover:bg-primary-700 text-white text-sm font-semibold px-4 py-2 rounded-lg transition"
                  data-id="${product.id}">
            ${btnText}
          </button>
        </div>
      </div>
    </div>
  `;
  }).join('');
  
  document.querySelectorAll('.product-card').forEach(card => {
    card.addEventListener('click', (e) => {
      if (!e.target.classList.contains('order-product-btn')) {
        openProductModal(parseInt(card.dataset.id));
      }
    });
  });
  
  document.querySelectorAll('.order-product-btn').forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.stopPropagation();
      const id = parseInt(btn.dataset.id);
      selectedProductId = id;
      productSelect.value = id;
      renderProducts();
      document.getElementById('order').scrollIntoView({ behavior: 'smooth' });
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

// ---------- Modal with Full Specs & Square Image ----------
function openProductModal(id) {
  const product = products.find(p => p.id === id);
  if (!product || !productModal) return;

  const badgeEl = document.getElementById('modalCategoryBadge');
  if (badgeEl) {
    const catLabel = product.category === 'drill'
      ? (currentLang === 'ar' ? 'مثقاب' : currentLang === 'fr' ? 'Perceuse' : 'Drill')
      : product.category === 'saw'
        ? (currentLang === 'ar' ? 'منشار' : currentLang === 'fr' ? 'Scie' : 'Saw')
        : (currentLang === 'ar' ? 'لاحق' : currentLang === 'fr' ? 'Accessoire' : 'Accessory');

    badgeEl.textContent = catLabel;
    badgeEl.className = `badge ${product.category === 'drill' ? 'badge-new' : product.category === 'saw' ? 'badge-sale' : 'badge-acc'}`;
  }

  const modalImg = document.getElementById('modalImage');
  if (modalImg) {
    modalImg.src = product.image;
    modalImg.alt = product.names[currentLang];
  }

  document.getElementById('modalTitle').textContent = product.names[currentLang];
  document.getElementById('modalPrice').textContent = `${product.price.toLocaleString()} ${translations[currentLang].currency}`;
  document.getElementById('modalDesc').textContent = product.descs[currentLang];

  const specsList = document.getElementById('modalSpecsList');
  if (specsList) {
    specsList.innerHTML = buildProductSpecs(product)
      .map(spec => `<li class="flex items-start gap-2"><span>•</span><span>${spec}</span></li>`)
      .join('');
  }

  selectedProductId = id;
  productModal.classList.remove('hidden');
  productModal.classList.add('flex');
}

function closeProductModal() {
  if (!productModal) return;
  productModal.classList.add('hidden');
  productModal.classList.remove('flex');
}

// ---------- Form Handling ----------
if (orderForm) {
  orderForm.addEventListener('submit', async (e) => {
    e.preventDefault();
    
    const submitBtn = document.getElementById('submitBtn');
    const originalText = submitBtn ? submitBtn.innerHTML : '';
    const deliveryRadio = document.querySelector('input[name="deliveryType"]:checked');
    const deliveryTypeValue = deliveryRadio ? deliveryRadio.value : 'home';
    const deliveryTypeLabel = deliveryTypeValue === 'office'
      ? translations[currentLang].deliveryOffice
      : translations[currentLang].deliveryHome;
    
    if (submitBtn) {
      submitBtn.classList.add('btn-loading');
      submitBtn.innerHTML = `<span>${currentLang === 'ar' ? 'جاري الإرسال...' : currentLang === 'fr' ? 'Envoi...' : 'Sending...'}</span>`;
    }
    
    const formData = {
      name: document.getElementById('customerName').value.trim(),
      phone: document.getElementById('customerPhone').value.trim(),
      productId: productSelect ? productSelect.value : '',
      productName: productSelect && productSelect.options[productSelect.selectedIndex] ? productSelect.options[productSelect.selectedIndex].text : '',
      wilaya: wilayaSelect ? wilayaSelect.value : '',
      commune: communeSelect ? communeSelect.value : '',
      deliveryType: deliveryTypeValue,
      deliveryTypeLabel: deliveryTypeLabel,
      quantity: document.getElementById('quantity').value,
      notes: document.getElementById('notes').value.trim(),
      language: currentLang,
      timestamp: new Date().toISOString()
    };
    
    try {
      const response = await fetch(FORMSPREE_ENDPOINT, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Accept': 'application/json'
        },
        body: JSON.stringify(formData)
      });

      if (!response.ok) {
        throw new Error('Formspree request failed');
      }
      
      const orders = JSON.parse(localStorage.getItem('orders') || '[]');
      orders.push(formData);
      localStorage.setItem('orders', JSON.stringify(orders));
      
      orderForm.classList.add('hidden');
      if (successMessage) successMessage.classList.remove('hidden');
      
      setTimeout(() => {
        orderForm.reset();
        populateCommunes('');
        orderForm.classList.remove('hidden');
        if (successMessage) successMessage.classList.add('hidden');
        selectedProductId = null;
        if (productSelect) productSelect.value = '';
        renderProducts();
      }, 8000);
      
    } catch (error) {
      alert(currentLang === 'ar' ? 'حدث خطأ أثناء الإرسال.' : 'An error occurred.');
    } finally {
      if (submitBtn) {
        submitBtn.classList.remove('btn-loading');
        submitBtn.innerHTML = originalText;
      }
    }
  });
}

// ---------- Event Listeners ----------
if (langSwitcher) {
  langSwitcher.addEventListener('change', (e) => setLanguage(e.target.value));
}

if (wilayaSelect) {
  wilayaSelect.addEventListener('change', (e) => {
    populateCommunes(e.target.value);
  });
}

document.querySelectorAll('.filter-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    currentFilter = btn.dataset.filter;
    renderProducts();
  });
});

if (mobileMenuBtn && mobileNav) {
  mobileMenuBtn.addEventListener('click', () => mobileNav.classList.toggle('hidden'));
}

document.querySelectorAll('.mobile-nav-link').forEach(link => {
  link.addEventListener('click', () => {
    if (mobileNav) mobileNav.classList.add('hidden');
  });
});

if (closeModal) {
  closeModal.addEventListener('click', closeProductModal);
}

if (productModal) {
  productModal.addEventListener('click', (e) => {
    if (e.target === productModal) closeProductModal();
  });
}

if (modalOrderBtn) {
  modalOrderBtn.addEventListener('click', () => {
    closeProductModal();
    if (selectedProductId && productSelect) {
      productSelect.value = selectedProductId;
      renderProducts();
    }
    const orderSec = document.getElementById('order');
    if (orderSec) orderSec.scrollIntoView({ behavior: 'smooth' });
  });
}

if (darkModeBtn) {
  darkModeBtn.addEventListener('click', () => applyDarkMode(!isDarkMode));
}

// ---------- Init ----------
document.addEventListener('DOMContentLoaded', () => {
  applyDarkMode(isDarkMode);
  setLanguage(currentLang);
});

// ========== Banner Carousel ==========
(function initCarousel() {
  const track = document.querySelector('.carousel-track');
  const dots = document.querySelectorAll('.carousel-dot');
  if (!track || dots.length === 0) return;

  let current = 0;
  const total = dots.length;

  function goTo(index) {
    current = index;
    track.style.transform = `translateX(-${current * 100}%)`;
    dots.forEach((d, i) => d.classList.toggle('active', i === current));
  }

  dots.forEach(dot => {
    dot.addEventListener('click', () => goTo(parseInt(dot.dataset.slide)));
  });

  setInterval(() => {
    goTo((current + 1) % total);
  }, 4500);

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
