/* ============================================
   STEEL Tools - Lightweight Styles
   ============================================ */

/* Font handling */
html[dir="rtl"] body {
  font-family: 'Cairo', 'Inter', sans-serif;
}

html[dir="ltr"] body {
  font-family: 'Inter', 'Cairo', sans-serif;
}

html {
  scroll-behavior: smooth;
}

/* ---------- Dark Mode Base ---------- */
html.dark body {
  background-color: #0f172a;
  color: #e2e8f0;
}

html.dark .bg-white {
  background-color: #1e293b !important;
}

html.dark .bg-gray-50 {
  background-color: #0f172a !important;
}

html.dark .bg-gray-100 {
  background-color: #1e293b !important;
}

html.dark .text-gray-800,
html.dark .text-gray-900 {
  color: #e2e8f0 !important;
}

html.dark .text-gray-600,
html.dark .text-gray-500 {
  color: #94a3b8 !important;
}

html.dark .border-gray-100,
html.dark .border-gray-200,
html.dark .border-gray-300 {
  border-color: #334155 !important;
}

html.dark header {
  background-color: #1e293b !important;
  border-bottom: 1px solid #334155;
}

html.dark .bg-primary-50 {
  background-color: rgba(37, 99, 235, 0.15) !important;
}

html.dark .bg-amber-50 {
  background-color: rgba(245, 158, 11, 0.15) !important;
}

html.dark .bg-green-50 {
  background-color: rgba(34, 197, 94, 0.15) !important;
}

html.dark footer {
  background-color: #020617 !important;
}

/* ---------- Cards & Smart Floating Shadow ---------- */
.glass-card {
  background-color: #ffffff;
  border: 1px solid #e5e7eb;
  box-shadow: 0 2px 8px rgba(15, 23, 42, 0.06);
  transition: transform 0.22s ease, box-shadow 0.22s ease, border-color 0.22s ease, background-color 0.22s ease;
  will-change: transform, box-shadow;
}

html.dark .glass-card {
  background-color: #1e293b;
  border: 1px solid #334155;
  box-shadow: 0 4px 12px rgba(2, 6, 23, 0.35);
}

.product-card:hover {
  transform: translateY(-5px);
  border-color: #93c5fd;
  box-shadow: 0 14px 26px -6px rgba(15, 23, 42, 0.14), 0 4px 10px -4px rgba(37, 99, 235, 0.12);
}

html.dark .product-card:hover {
  transform: translateY(-5px);
  border-color: #3b82f6;
  box-shadow: 0 16px 28px -6px rgba(2, 6, 23, 0.65), 0 4px 12px -4px rgba(59, 130, 246, 0.2);
}

/* ---------- Selected Product State (Clear & Floating) ---------- */
.product-card.is-selected {
  transform: translateY(-5px);
  border-color: #2563eb !important;
  background-color: #eff6ff !important;
  box-shadow: 0 16px 28px -6px rgba(37, 99, 235, 0.2), 0 6px 12px -4px rgba(15, 23, 42, 0.1);
}

html.dark .product-card.is-selected {
  transform: translateY(-5px);
  border-color: #3b82f6 !important;
  background-color: #172554 !important;
  box-shadow: 0 16px 30px -6px rgba(2, 6, 23, 0.75), 0 6px 14px -4px rgba(59, 130, 246, 0.28);
}

.product-card.is-selected .order-product-btn {
  background-color: #16a34a !important;
}

/* ---------- Product Images (Clean & Fast) ---------- */
.img-glow-container {
  position: relative;
  overflow: hidden;
  background-color: #f1f5f9;
}

html.dark .img-glow-container {
  background-color: #0f172a;
}

.product-img {
  object-fit: contain !important;
  background-color: #f8fafc;
  padding: 8px;
}

html.dark .product-img {
  background-color: #1e293b;
}

/* ---------- Filter Buttons ---------- */
.filter-btn {
  background-color: #f3f4f6;
  color: #4b5563;
  border: 1px solid #e5e7eb;
}

html.dark .filter-btn {
  background-color: #1e293b;
  color: #94a3b8;
  border-color: #334155;
}

.filter-btn:hover {
  background-color: #e5e7eb;
}

html.dark .filter-btn:hover {
  background-color: #334155;
}

.filter-btn.active {
  background-color: #2563eb;
  color: #ffffff;
  border-color: #2563eb;
}

/* ---------- Badges (No Backdrop Blur) ---------- */
.badge {
  display: inline-block;
  padding: 0.25rem 0.75rem;
  font-size: 0.75rem;
  font-weight: 600;
  border-radius: 9999px;
}

.badge-new {
  background-color: #dcfce7;
  color: #166534;
}

.badge-sale {
  background-color: #fef3c7;
  color: #92400e;
}

.badge-acc {
  background-color: #dbeafe;
  color: #1e40af;
}

html.dark .badge-new {
  background-color: #14532d;
  color: #86efac;
}

html.dark .badge-sale {
  background-color: #78350f;
  color: #fcd34d;
}

html.dark .badge-acc {
  background-color: #1e3a8a;
  color: #93c5fd;
}

/* ---------- Modal (No Backdrop Blur) ---------- */
#productModal {
  background-color: rgba(0, 0, 0, 0.55);
}

html.dark #productModal .bg-white {
  background-color: #1e293b !important;
}

/* ---------- Form ---------- */
html.dark input,
html.dark select,
html.dark textarea {
  background-color: #0f172a !important;
  border-color: #334155 !important;
  color: #e2e8f0 !important;
}

html.dark input::placeholder,
html.dark textarea::placeholder {
  color: #64748b !important;
}

/* ---------- Loading ---------- */
.btn-loading {
  opacity: 0.7;
  pointer-events: none;
}

/* ---------- Scrollbar ---------- */
::-webkit-scrollbar {
  width: 8px;
}

::-webkit-scrollbar-track {
  background: #f1f1f1;
}

html.dark ::-webkit-scrollbar-track {
  background: #0f172a;
}

::-webkit-scrollbar-thumb {
  background: #94a3b8;
  border-radius: 4px;
}

html.dark ::-webkit-scrollbar-thumb {
  background: #475569;
}

/* ---------- Banner Carousel ---------- */
#bannerCarousel {
  direction: ltr;
}

.carousel-track {
  height: 100%;
}

.carousel-slide {
  flex-shrink: 0;
}

.carousel-dot.active {
  background-color: #ffffff !important;
}

/* Top delivery bar */
.top-delivery-bar {
  font-size: 0.875rem;
}
