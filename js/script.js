// ============================================
// PowerTools Pro - Multi-language Store Script
// Updated with SSTEEL-inspired products + Dark Mode
// ============================================

// ---------- Translations ----------
const translations = {
  ar: {
    siteName: "PowerTools Pro",
    tagline: "متجر الأدوات الكهربائية",
    navHome: "الرئيسية",
    navProducts: "المنتجات",
    navAbout: "من نحن",
    navOrder: "اطلب الآن",
    heroBadge: "🔧 أدوات احترافية بأسعار منافسة",
    heroTitle: "مرحباً بكم في متجر PowerTools Pro",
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
    labelQty: "الكمية",
    labelCity: "المدينة / المنطقة",
    labelNotes: "ملاحظات إضافية",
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
    darkMode: "الوضع الداكن",
    lightMode: "الوضع الفاتح"
  },
  fr: {
    siteName: "PowerTools Pro",
    tagline: "Boutique d'outils électriques",
    navHome: "Accueil",
    navProducts: "Produits",
    navAbout: "À propos",
    navOrder: "Commander",
    heroBadge: "🔧 Outils professionnels à prix compétitifs",
    heroTitle: "Bienvenue chez PowerTools Pro",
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
    aboutP1: "Nous sommes une boutique spécialisée dans la vente d'outils électriques professionnels, notamment des perceuses, scies et leurs accessoires. Nous visons à fournir les meilleurs produits à des prix abordables avec un excellent service client.",
    aboutP2: "Votre commande nous parvient directement et nous vous contactons immédiatement par téléphone pour confirmer et organiser la livraison.",
    statProducts: "Produits disponibles",
    statClients: "Clients satisfaits",
    statSupport: "Support technique",
    welcomeTitle: "Bienvenue dans notre famille !",
    welcomeText: "Que vous soyez professionnel ou amateur, vous trouverez chez nous les outils dont vous avez besoin pour réaliser vos projets avec la plus haute qualité.",
    welcome1: "Produits 100% originaux",
    welcome2: "Prix compétitifs",
    welcome3: "Service après-vente",
    orderTitle: "Commandez maintenant",
    orderDesc: "Remplissez le formulaire et nous vous contacterons immédiatement par téléphone pour confirmer votre commande",
    labelName: "Nom complet *",
    labelPhone: "Numéro de téléphone *",
    labelProduct: "Produit souhaité *",
    selectProduct: "Choisir un produit",
    labelQty: "Quantité",
    labelCity: "Ville / Région",
    labelNotes: "Notes supplémentaires",
    btnSubmit: "Envoyer la commande",
    formNote: "* Champs obligatoires. Nous vous appellerons dans quelques minutes pour confirmer.",
    successTitle: "Commande envoyée avec succès !",
    successDesc: "Nous vous contacterons bientôt au numéro de téléphone que vous avez fourni pour confirmer les détails.",
    footerDesc: "Votre boutique de confiance pour les outils électriques professionnels. Perceuses, scies et accessoires de haute qualité.",
    footerLinks: "Liens rapides",
    footerContact: "Contactez-nous",
    footerRights: "Tous droits réservés.",
    btnOrderThis: "Commander ce produit",
    currency: "DZD",
    addToOrder: "Ajouter à la commande",
    darkMode: "Mode sombre",
    lightMode: "Mode clair"
  },
  en: {
    siteName: "PowerTools Pro",
    tagline: "Electric Power Tools Store",
    navHome: "Home",
    navProducts: "Products",
    navAbout: "About Us",
    navOrder: "Order Now",
    heroBadge: "🔧 Professional tools at competitive prices",
    heroTitle: "Welcome to PowerTools Pro",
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
    aboutP1: "We are a store specialized in selling professional electric tools, especially drills, saws and their accessories. We aim to provide the best products at fair prices with excellent customer service.",
    aboutP2: "Your order reaches us directly, and we contact you immediately via your phone number to confirm the order and arrange delivery.",
    statProducts: "Products available",
    statClients: "Happy clients",
    statSupport: "Tech support",
    welcomeTitle: "Welcome to our family!",
    welcomeText: "Whether you are a professional or a hobbyist, you will find the tools you need to complete your projects with the highest quality.",
    welcome1: "100% Original products",
    welcome2: "Competitive prices",
    welcome3: "After-sales service",
    orderTitle: "Order Now Directly",
    orderDesc: "Fill out the form and we will contact you immediately by phone to confirm your order",
    labelName: "Full Name *",
    labelPhone: "Phone Number *",
    labelProduct: "Desired Product *",
    selectProduct: "Select a product",
    labelQty: "Quantity",
    labelCity: "City / Region",
    labelNotes: "Additional notes",
    btnSubmit: "Submit Order",
    formNote: "* Required fields. We will call you within minutes to confirm the order.",
    successTitle: "Your order was sent successfully!",
    successDesc: "We will contact you soon via the phone number you entered to confirm the details.",
    footerDesc: "Your trusted store for professional electric tools. Drills, saws and high-quality accessories.",
    footerLinks: "Quick Links",
    footerContact: "Contact Us",
    footerRights: "All rights reserved.",
    btnOrderThis: "Order this product",
    currency: "DZD",
    addToOrder: "Add to Order",
    darkMode: "Dark Mode",
    lightMode: "Light Mode"
  }
};

// ---------- Products Data (inspired by SSTEEL tools) ----------
const products = [
  {
    id: 1,
    category: "drill",
    image: "https://ssteel-tools.com/421-large_default/perceuse-a-percussion-sans-fil-avec-2-batteries-36-v-21PD-26A.jpg",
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
];

// ---------- State ----------
let currentLang = localStorage.getItem('preferredLang') || 'ar';
let currentFilter = 'all';
let selectedProductId = null;
let isDarkMode = localStorage.getItem('darkMode') === 'true';

// ---------- DOM Elements ----------
const langSwitcher = document.getElementById('langSwitcher');
const productsGrid = document.getElementById('productsGrid');
const productSelect = document.getElementById('productSelect');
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
  
  // Placeholders
  const nameInput = document.getElementById('customerName');
  const phoneInput = document.getElementById('customerPhone');
  const cityInput = document.getElementById('city');
  const notesInput = document.getElementById('notes');
  
  if (lang === 'ar') {
    nameInput.placeholder = 'أدخل اسمك الكامل';
    phoneInput.placeholder = '05xxxxxxxx';
    cityInput.placeholder = 'مثال: الجزائر / قسنطينة';
    notesInput.placeholder = 'أي تفاصيل إضافية عن طلبك...';
  } else if (lang === 'fr') {
    nameInput.placeholder = 'Entrez votre nom complet';
    phoneInput.placeholder = '06xxxxxxxx';
    cityInput.placeholder = 'Ex: Alger / Constantine';
    notesInput.placeholder = 'Détails supplémentaires...';
  } else {
    nameInput.placeholder = 'Enter your full name';
    phoneInput.placeholder = '05xxxxxxxx';
    cityInput.placeholder = 'e.g. Algiers / Constantine';
    notesInput.placeholder = 'Any additional details...';
  }
  
  renderProducts();
  populateProductSelect();
  langSwitcher.value = lang;
}

// ---------- Products Rendering ----------
function renderProducts() {
  const filtered = currentFilter === 'all' 
    ? products 
    : products.filter(p => p.category === currentFilter);
  
  productsGrid.innerHTML = filtered.map(product => `
    <div class="product-card glass-card rounded-2xl overflow-hidden cursor-pointer group" data-id="${product.id}">
      <div class="relative overflow-hidden img-glow-container">
        <img src="${product.image}" alt="${product.names[currentLang]}" 
             class="w-full h-52 object-cover product-img transition-all duration-500"
             loading="lazy"
             onerror="this.src='https://images.unsplash.com/photo-1504148455328-c376907d081c?w=600&h=400&fit=crop'">
        <span class="absolute top-3 left-3 badge ${product.category === 'drill' ? 'badge-new' : product.category === 'saw' ? 'badge-sale' : 'badge-acc'}">
          ${product.category === 'drill' ? (currentLang === 'ar' ? 'مثقاب' : currentLang === 'fr' ? 'Perceuse' : 'Drill') : 
            product.category === 'saw' ? (currentLang === 'ar' ? 'منشار' : currentLang === 'fr' ? 'Scie' : 'Saw') :
            (currentLang === 'ar' ? 'لاحق' : currentLang === 'fr' ? 'Accessoire' : 'Accessory')}
        </span>
      </div>
      <div class="p-5">
        <h3 class="font-bold text-lg mb-2 line-clamp-2 group-hover:text-primary-500 transition">${product.names[currentLang]}</h3>
        <p class="text-gray-500 dark:text-gray-400 text-sm mb-3 line-clamp-2">${product.descs[currentLang]}</p>
        <div class="flex items-center justify-between">
          <span class="text-primary-600 dark:text-primary-400 font-bold text-xl">${product.price.toLocaleString()} ${translations[currentLang].currency}</span>
          <button class="order-product-btn bg-primary-600 hover:bg-primary-700 text-white text-sm font-semibold px-4 py-2 rounded-lg transition shadow-lg hover:shadow-primary-500/50"
                  data-id="${product.id}">
            ${translations[currentLang].addToOrder}
          </button>
        </div>
      </div>
    </div>
  `).join('');
  
  // Event listeners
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
      document.getElementById('order').scrollIntoView({ behavior: 'smooth' });
    });
  });
}

function populateProductSelect() {
  const t = translations[currentLang];
  productSelect.innerHTML = `<option value="">${t.selectProduct}</option>` +
    products.map(p => `<option value="${p.id}">${p.names[currentLang]} - ${p.price.toLocaleString()} ${t.currency}</option>`).join('');
  
  if (selectedProductId) {
    productSelect.value = selectedProductId;
  }
}

// ---------- Modal ----------
function openProductModal(id) {
  const product = products.find(p => p.id === id);
  if (!product) return;
  
  document.getElementById('modalImage').src = product.image;
  document.getElementById('modalTitle').textContent = product.names[currentLang];
  document.getElementById('modalPrice').textContent = `${product.price.toLocaleString()} ${translations[currentLang].currency}`;
  document.getElementById('modalDesc').textContent = product.descs[currentLang];
  
  selectedProductId = id;
  productModal.classList.remove('hidden');
  productModal.classList.add('flex');
}

function closeProductModal() {
  productModal.classList.add('hidden');
  productModal.classList.remove('flex');
}

// ---------- Form Handling ----------
orderForm.addEventListener('submit', async (e) => {
  e.preventDefault();
  
  const submitBtn = document.getElementById('submitBtn');
  const originalText = submitBtn.innerHTML;
  
  submitBtn.classList.add('btn-loading');
  submitBtn.innerHTML = `<svg class="animate-spin h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
    <circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"></circle>
    <path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
  </svg> <span>${currentLang === 'ar' ? 'جاري الإرسال...' : currentLang === 'fr' ? 'Envoi...' : 'Sending...'}</span>`;
  
  const formData = {
    name: document.getElementById('customerName').value.trim(),
    phone: document.getElementById('customerPhone').value.trim(),
    productId: productSelect.value,
    productName: productSelect.options[productSelect.selectedIndex]?.text || '',
    quantity: document.getElementById('quantity').value,
    city: document.getElementById('city').value.trim(),
    notes: document.getElementById('notes').value.trim(),
    language: currentLang,
    timestamp: new Date().toISOString()
  };
  
  try {
    // Uncomment below and add your Formspree ID for real email notifications
    /*
    const response = await fetch('https://formspree.io/f/YOUR_FORM_ID', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(formData)
    });
    if (!response.ok) throw new Error('Network error');
    */
    
    await new Promise(resolve => setTimeout(resolve, 1200));
    
    const orders = JSON.parse(localStorage.getItem('orders') || '[]');
    orders.push(formData);
    localStorage.setItem('orders', JSON.stringify(orders));
    
    orderForm.classList.add('hidden');
    successMessage.classList.remove('hidden');
    
    setTimeout(() => {
      orderForm.reset();
      orderForm.classList.remove('hidden');
      successMessage.classList.add('hidden');
      selectedProductId = null;
      productSelect.value = '';
    }, 8000);
    
  } catch (error) {
    alert(currentLang === 'ar' ? 'حدث خطأ أثناء الإرسال. حاول مرة أخرى.' : 
          currentLang === 'fr' ? 'Une erreur est survenue. Réessayez.' : 
          'An error occurred. Please try again.');
  } finally {
    submitBtn.classList.remove('btn-loading');
    submitBtn.innerHTML = originalText;
  }
});

// ---------- Event Listeners ----------
langSwitcher.addEventListener('change', (e) => setLanguage(e.target.value));

document.querySelectorAll('.filter-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    currentFilter = btn.dataset.filter;
    renderProducts();
  });
});

mobileMenuBtn.addEventListener('click', () => mobileNav.classList.toggle('hidden'));

document.querySelectorAll('.mobile-nav-link').forEach(link => {
  link.addEventListener('click', () => mobileNav.classList.add('hidden'));
});

closeModal.addEventListener('click', closeProductModal);
productModal.addEventListener('click', (e) => {
  if (e.target === productModal) closeProductModal();
});

modalOrderBtn.addEventListener('click', () => {
  closeProductModal();
  if (selectedProductId) productSelect.value = selectedProductId;
  document.getElementById('order').scrollIntoView({ behavior: 'smooth' });
});

if (darkModeBtn) {
  darkModeBtn.addEventListener('click', () => applyDarkMode(!isDarkMode));
}

// ---------- Init ----------
document.addEventListener('DOMContentLoaded', () => {
  applyDarkMode(isDarkMode);
  setLanguage(currentLang);
});
