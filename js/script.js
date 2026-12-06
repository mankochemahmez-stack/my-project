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
    const selectedLabel = isSelected
      ? (currentLang === 'ar' ? '✓ محدَّد' : currentLang === 'fr' ? '✓ Sélectionné' : '✓ Selected')
      : translations[currentLang].addToOrder;

    return `
    <div class="product-card glass-card rounded-2xl overflow-hidden cursor-pointer group ${isSelected ? 'is-selected' : ''}" data-id="${product.id}">
      <div class="relative overflow-hidden img-glow-container">
        <img src="${product.image}" alt="${product.names[currentLang]}" 
             class="w-full h-52 object-cover product-img"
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
          <button class="order-product-btn bg-primary-600 hover:bg-primary-700 text-white text-sm font-semibold px-4 py-2 rounded-lg transition"
                  data-id="${product.id}">
            ${selectedLabel}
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
