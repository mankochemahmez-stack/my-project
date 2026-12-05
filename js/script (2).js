// ============================================
// STEEL Tools Pro - Multi-language Store Script
// Updated with local ./images/ paths + Dark Mode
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

// ---------- Products Data (Local ./images/ files) ----------
const products = [
  {
    id: 1,
    category: "drill",
    image: "images/1.jpg",
    price: 7900,
    names: {
      ar: "مثقاب دقاق لاسلكي STEEL",
      fr: "Perceuse à percussion STEEL",
      en: "STEEL Cordless Hammer Drill"
    },
    descs: {
      ar: "مثقاب دقاق عملي من STEEL للاستخدام المنزلي والمهني مع أداء قوي.",
      fr: "Perceuse à percussion pratique STEEL pour usage domestique et professionnel.",
      en: "Practical STEEL hammer drill for home and professional use."
    }
  },
  {
    id: 2,
    category: "drill",
    image: "images/2.jpg",
    price: 6500,
    names: {
      ar: "مثقاب فيسوز لاسلكي STEEL",
      fr: "Perceuse-visseuse sans fil STEEL",
      en: "STEEL Cordless Drill-Driver"
    },
    descs: {
      ar: "مثقاب فيسوز سهل التحكم من STEEL لأعمال الفك والتركيب والثقب.",
      fr: "Perceuse-visseuse maniable STEEL pour vissage et perçage.",
      en: "Easy-to-handle STEEL drill-driver for fastening and drilling."
    }
  },
  {
    id: 3,
    category: "drill",
    image: "images/3.jpg",
    price: 8900,
    names: {
      ar: "مثقاب احترافي STEEL",
      fr: "Perceuse professionnelle STEEL",
      en: "STEEL Professional Drill"
    },
    descs: {
      ar: "مثقاب متين من STEEL للأعمال اليومية والورشات.",
      fr: "Perceuse robuste STEEL pour travaux quotidiens et ateliers.",
      en: "Durable STEEL drill for daily work and workshops."
    }
  },
  {
    id: 4,
    category: "saw",
    image: "images/7.jpg",
    price: 11200,
    names: {
      ar: "أداة قطع ومناشير STEEL",
      fr: "Outil de coupe et scie STEEL",
      en: "STEEL Cutting & Saw Tool"
    },
    descs: {
      ar: "أداة عملية من STEEL لأعمال القطع المتنوعة بجودة جيدة.",
      fr: "Outil pratique STEEL pour divers travaux de coupe.",
      en: "Practical STEEL tool for various cutting tasks."
    }
  },
  {
    id: 5,
    category: "saw",
    image: "images/8.jpg",
    price: 9800,
    names: {
      ar: "معدات ورشة وقطع STEEL",
      fr: "Équipement d'atelier et coupe STEEL",
      en: "STEEL Workshop & Cutting Gear"
    },
    descs: {
      ar: "معدات موثوقة من STEEL لتسهيل الأعمال الحرفية.",
      fr: "Équipement fiable STEEL pour faciliter les travaux artisanaux.",
      en: "Reliable STEEL equipment for craft and workshop tasks."
    }
  },
  {
    id: 6,
    category: "accessory",
    image: "images/10.jpg",
    price: 3500,
    names: {
      ar: "طقم ملحقات وبطاريات STEEL",
      fr: "Kit accessoires et batteries STEEL",
      en: "STEEL Accessories & Battery Kit"
    },
    descs: {
      ar: "ملحقات ولواحق أصلية من STEEL متوافقة مع الأدوات.",
      fr: "Accessoires et pièces compatibles STEEL.",
      en: "Compatible STEEL accessories and attachments."
    }
  },
  {
    id: 7,
    category: "accessory",
    image: "images/18.jpg",
    price: 12500,
    names: {
      ar: "عدة متكاملة STEEL",
      fr: "Coffret complet STEEL",
      en: "STEEL Complete Kit"
    },
    descs: {
      ar: "عدة متكاملة من STEEL جاهزة للاستخدام المباشر.",
      fr: "Coffret complet STEEL prêt à l'emploi.",
      en: "Complete STEEL kit ready for immediate use."
    }
  },
  {
    id: 8,
    category: "accessory",
    image: "images/21RS-2.jpg",
    price: 4200,
    names: {
      ar: "طقم 21RS من STEEL",
      fr: "Pack 21RS STEEL",
      en: "STEEL 21RS Pack"
    },
    descs: {
      ar: "طقم عملي من فئة 21RS من STEEL بتصميم مريح.",
      fr: "Pack pratique série 21RS STEEL au design ergonomique.",
      en: "Practical 21RS series pack from STEEL with ergonomic design."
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
             onerror="this.src='images/Ssteel.jpg'">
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
