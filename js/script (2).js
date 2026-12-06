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
    const response = await fetch('https://formspree.io/f/xaejydrb', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Accept': 'application/json'
      },
      body: JSON.stringify(formData)
    });

    if (!response.ok) {
      throw new Error('Formspree submission failed');
    }
    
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
    alert(currentLang === 'ar' ? 'حدث خطأ أثناء الإرسال.' : 'An error occurred.');
  } finally {
    submitBtn.classList.remove('btn-loading');
    submitBtn.innerHTML = originalText;
  }
});