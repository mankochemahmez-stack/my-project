// ============================================
// PowerTools Pro - Multi-language Store Script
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
    currency: "د.م",
    addToOrder: "أضف للطلب"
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
    currency: "MAD",
    addToOrder: "Ajouter à la commande"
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
    currency: "MAD",
    addToOrder: "Add to Order"
  }
};

// ---------- Products Data ----------
const products = [
  {
    id: 1,
    category: "drill",
    image: "https://images.unsplash.com/photo-1504148455328-c376907d081c?w=600&h=400&fit=crop",
    price: 450,
    names: {
      ar: "مثقاب كهربائي احترافي 850 واط",
      fr: "Perceuse électrique pro 850W",
      en: "Professional Electric Drill 850W"
    },
    descs: {
      ar: "مثقاب قوي متعدد السرعات مع مقبض جانبي وصندوق لقم. مثالي للأعمال المنزلية والمهنية.",
      fr: "Perceuse puissante multi-vitesses avec poignée latérale et coffret de mèches. Idéale pour travaux domestiques et pro.",
      en: "Powerful multi-speed drill with side handle and bit set. Perfect for home and professional use."
    }
  },
  {
    id: 2,
    category: "drill",
    image: "https://images.unsplash.com/photo-1572981779307-38b8cabb2407?w=600&h=400&fit=crop",
    price: 680,
    names: {
      ar: "مثقاب لاسلكي 18 فولت مع بطارية",
      fr: "Perceuse sans fil 18V avec batterie",
      en: "Cordless Drill 18V with Battery"
    },
    descs: {
      ar: "مثقاب لاسلكي خفيف وقوي مع بطارية ليثيوم وشاحن سريع. حرية حركة كاملة.",
      fr: "Perceuse sans fil légère et puissante avec batterie lithium et chargeur rapide. Liberté totale de mouvement.",
      en: "Lightweight powerful cordless drill with lithium battery and fast charger. Full freedom of movement."
    }
  },
  {
    id: 3,
    category: "saw",
    image: "https://images.unsplash.com/photo-1504917595217-d4dc5ebe6122?w=600&h=400&fit=crop",
    price: 890,
    names: {
      ar: "منشار دائري كهربائي 1400 واط",
      fr: "Scie circulaire électrique 1400W",
      en: "Circular Electric Saw 1400W"
    },
    descs: {
      ar: "منشار دائري قوي لقطع الخشب والبلاستيك. شفرة 185 مم مع دليل قطع دقيق.",
      fr: "Scie circulaire puissante pour bois et plastique. Lame 185 mm avec guide de coupe précis.",
      en: "Powerful circular saw for wood and plastic. 185mm blade with precise cutting guide."
    }
  },
  {
    id: 4,
    category: "saw",
    image: "https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?w=600&h=400&fit=crop",
    price: 720,
    names: {
      ar: "منشار ترددي كهربائي",
      fr: "Scie sabre électrique",
      en: "Reciprocating Electric Saw"
    },
    descs: {
      ar: "منشار ترددي متعدد الاستخدامات لقطع المعادن والخشب والأنابيب. تصميم مريح.",
      fr: "Scie sabre polyvalente pour métal, bois et tuyaux. Design ergonomique.",
      en: "Versatile reciprocating saw for metal, wood and pipes. Ergonomic design."
    }
  },
  {
    id: 5,
    category: "accessory",
    image: "https://images.unsplash.com/photo-1530124566582-a618bc2615dc?w=600&h=400&fit=crop",
    price: 120,
    names: {
      ar: "طقم لقم حفر احترافي 50 قطعة",
      fr: "Coffret de 50 mèches professionnelles",
      en: "Professional Drill Bit Set 50 pcs"
    },
    descs: {
      ar: "طقم شامل من لقم الحفر للخشب والمعادن والخرسانة. علبة منظمة عالية الجودة.",
      fr: "Coffret complet de mèches pour bois, métal et béton. Boîte organisée de haute qualité.",
      en: "Complete set of drill bits for wood, metal and concrete. High-quality organized case."
    }
  },
  {
    id: 6,
    category: "accessory",
    image: "https://images.unsplash.com/photo-1581092160562-40aa08e78837?w=600&h=400&fit=crop",
    price: 95,
    names: {
      ar: "شفرات منشار دائري (طقم 3)",
      fr: "Lames de scie circulaire (lot de 3)",
      en: "Circular Saw Blades (Set of 3)"
    },
    descs: {
      ar: "شفرات عالية الجودة لقطع الخشب والمواد المركبة. تناسب معظم المناشير الدائرية.",
      fr: "Lames de haute qualité pour bois et matériaux composites. Convient à la plupart des scies circulaires.",
      en: "High-quality blades for wood and composite materials. Fits most circular saws."
    }
  },
  {
    id: 7,
    category: "drill",
    image: "https://images.unsplash.com/photo-1581092918056-0c4c3acd3789?w=600&h=400&fit=crop",
    price: 1250,
    names: {
      ar: "مثقاب دقاق SDS-Plus احترافي",
      fr: "Perceuse à percussion SDS-Plus pro",
      en: "Professional SDS-Plus Hammer Drill"
    },
    descs: {
      ar: "مثقاب دقاق قوي للأعمال الشاقة في الخرسانة والطوب. نظام SDS-Plus سريع التغيير.",
      fr: "Perceuse à percussion puissante pour travaux lourds dans le béton et la brique. Système SDS-Plus à changement rapide.",
      en: "Powerful hammer drill for heavy work in concrete and brick. Quick-change SDS-Plus system."
    }
  },
  {
    id: 8,
    category: "accessory",
    image: "https://images.unsplash.com/photo-1504328345606-18bbc8c9d7d1?w=600&h=400&fit=crop",
    price: 180,
    names: {
      ar: "حقيبة أدوات احترافية مع ملحقات",
      fr: "Sac à outils professionnel avec accessoires",
      en: "Professional Tool Bag with Accessories"
    },
    descs: {
      ar: "حقيبة متينة مقاومة للماء مع جيوب متعددة وملحقات أساسية للمثقاب.",
      fr: "Sac robuste et étanche avec multiples poches et accessoires essentiels pour perceuse.",
      en: "Durable waterproof bag with multiple pockets and essential drill accessories."
    }
  }
];

// ---------- State ----------
let currentLang = localStorage.getItem('preferredLang') || 'ar';
let currentFilter = 'all';
let selectedProductId = null;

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

// ---------- Language Functions ----------
function setLanguage(lang) {
  currentLang = lang;
  localStorage.setItem('preferredLang', lang);
  
  // Update HTML attributes
  document.documentElement.lang = lang;
  document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';
  
  // Update all elements with data-i18n
  document.querySelectorAll('[data-i18n]').forEach(el => {
    const key = el.getAttribute('data-i18n');
    if (translations[lang][key]) {
      el.textContent = translations[lang][key];
    }
  });
  
  // Update placeholders
  const nameInput = document.getElementById('customerName');
  const phoneInput = document.getElementById('customerPhone');
  const cityInput = document.getElementById('city');
  const notesInput = document.getElementById('notes');
  
  if (lang === 'ar') {
    nameInput.placeholder = 'أدخل اسمك الكامل';
    phoneInput.placeholder = '05xxxxxxxx';
    cityInput.placeholder = 'مثال: الدار البيضاء';
    notesInput.placeholder = 'أي تفاصيل إضافية عن طلبك...';
  } else if (lang === 'fr') {
    nameInput.placeholder = 'Entrez votre nom complet';
    phoneInput.placeholder = '06xxxxxxxx';
    cityInput.placeholder = 'Ex: Casablanca';
    notesInput.placeholder = 'Détails supplémentaires sur votre commande...';
  } else {
    nameInput.placeholder = 'Enter your full name';
    phoneInput.placeholder = '05xxxxxxxx';
    cityInput.placeholder = 'e.g. Casablanca';
    notesInput.placeholder = 'Any additional details about your order...';
  }
  
  // Re-render products and select options
  renderProducts();
  populateProductSelect();
  
  // Update select value
  langSwitcher.value = lang;
}

// ---------- Products Rendering ----------
function renderProducts() {
  const filtered = currentFilter === 'all' 
    ? products 
    : products.filter(p => p.category === currentFilter);
  
  productsGrid.innerHTML = filtered.map(product => `
    <div class="product-card bg-white rounded-2xl overflow-hidden shadow-md border border-gray-100 cursor-pointer" data-id="${product.id}">
      <div class="relative overflow-hidden">
        <img src="${product.image}" alt="${product.names[currentLang]}" 
             class="w-full h-48 object-cover transition duration-300 hover:scale-105"
             loading="lazy">
        <span class="absolute top-3 left-3 badge ${product.category === 'drill' ? 'badge-new' : 'badge-sale'}">
          ${product.category === 'drill' ? (currentLang === 'ar' ? 'مثقاب' : currentLang === 'fr' ? 'Perceuse' : 'Drill') : 
            product.category === 'saw' ? (currentLang === 'ar' ? 'منشار' : currentLang === 'fr' ? 'Scie' : 'Saw') :
            (currentLang === 'ar' ? 'لاحق' : currentLang === 'fr' ? 'Accessoire' : 'Accessory')}
        </span>
      </div>
      <div class="p-5">
        <h3 class="font-bold text-lg mb-2 line-clamp-2">${product.names[currentLang]}</h3>
        <p class="text-gray-500 text-sm mb-3 line-clamp-2">${product.descs[currentLang]}</p>
        <div class="flex items-center justify-between">
          <span class="text-primary-600 font-bold text-xl">${product.price} ${translations[currentLang].currency}</span>
          <button class="order-product-btn bg-primary-600 hover:bg-primary-700 text-white text-sm font-semibold px-4 py-2 rounded-lg transition"
                  data-id="${product.id}">
            ${translations[currentLang].addToOrder}
          </button>
        </div>
      </div>
    </div>
  `).join('');
  
  // Add click listeners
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
    products.map(p => `<option value="${p.id}">${p.names[currentLang]} - ${p.price} ${t.currency}</option>`).join('');
  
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
  document.getElementById('modalPrice').textContent = `${product.price} ${translations[currentLang].currency}`;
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
  
  // Loading state
  submitBtn.classList.add('btn-loading');
  submitBtn.innerHTML = `<svg class="animate-spin h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
    <circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"></circle>
    <path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
  </svg> <span>${currentLang === 'ar' ? 'جاري الإرسال...' : currentLang === 'fr' ? 'Envoi...' : 'Sending...'}</span>`;
  
  // Collect form data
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
  
  // Simulate sending (replace with real service later)
  // For real notifications: use Formspree, EmailJS, or your backend
  try {
    // Example: Uncomment and add your Formspree endpoint
    /*
    const response = await fetch('https://formspree.io/f/YOUR_FORM_ID', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(formData)
    });
    if (!response.ok) throw new Error('Network error');
    */
    
    // Simulate delay
    await new Promise(resolve => setTimeout(resolve, 1200));
    
    // Store locally for demo
    const orders = JSON.parse(localStorage.getItem('orders') || '[]');
    orders.push(formData);
    localStorage.setItem('orders', JSON.stringify(orders));
    
    // Show success
    orderForm.classList.add('hidden');
    successMessage.classList.remove('hidden');
    
    // Reset after 8 seconds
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
langSwitcher.addEventListener('change', (e) => {
  setLanguage(e.target.value);
});

// Filter buttons
document.querySelectorAll('.filter-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    currentFilter = btn.dataset.filter;
    renderProducts();
  });
});

// Mobile menu
mobileMenuBtn.addEventListener('click', () => {
  mobileNav.classList.toggle('hidden');
});

// Close mobile menu on link click
document.querySelectorAll('.mobile-nav-link').forEach(link => {
  link.addEventListener('click', () => {
    mobileNav.classList.add('hidden');
  });
});

// Modal
closeModal.addEventListener('click', closeProductModal);
productModal.addEventListener('click', (e) => {
  if (e.target === productModal) closeProductModal();
});

modalOrderBtn.addEventListener('click', () => {
  closeProductModal();
  if (selectedProductId) {
    productSelect.value = selectedProductId;
  }
  document.getElementById('order').scrollIntoView({ behavior: 'smooth' });
});

// ---------- Init ----------
document.addEventListener('DOMContentLoaded', () => {
  setLanguage(currentLang);
});
