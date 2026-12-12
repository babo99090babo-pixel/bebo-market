// ============================================
// ببو ماركت - التطبيق الرئيسي
// Bebo Market - Main Application + Sliding Pill UI
// ============================================

// === Safe Storage Helpers ===
function loadSavedCart() {
    try {
        const raw = localStorage.getItem('beboCart');
        return raw ? JSON.parse(raw) : [];
    } catch (e) {
        return [];
    }
}

function saveCartToStorage(cartData) {
    try {
        localStorage.setItem('beboCart', JSON.stringify(cartData));
    } catch (e) {
        // Ignore storage errors in restricted environments
    }
}

// === GSAP Fallback Engine (يعمل حتى بدون إنترنت بنفس فيزياء الفيديو) ===
(function ensureGsap() {
    if (typeof window.gsap !== 'undefined') return;
    const eases = {
        'power3.out': (t) => 1 - Math.pow(1 - t, 3),
        'power3.inOut': (t) => t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2
    };
    const activeTweens = new WeakMap();

    window.gsap = {
        set(target, vars) {
            if (!target) return;
            if (vars.clipPath !== undefined && target.style) {
                target.style.clipPath = vars.clipPath;
                target.style.webkitClipPath = vars.clipPath;
            } else {
                Object.assign(target, vars);
            }
        },
        to(target, vars) {
            if (!target) return;
            const duration = (vars.duration || 0.4) * 1000;
            const easeFn = eases[vars.ease] || eases['power3.out'];
            const onUpdate = vars.onUpdate;
            const keys = Object.keys(vars).filter(
                k => !['duration', 'ease', 'onUpdate', 'onComplete'].includes(k)
            );
            let targetMap = activeTweens.get(target);
            if (!targetMap) {
                targetMap = {};
                activeTweens.set(target, targetMap);
            }
            const startVals = {};
            keys.forEach(k => {
                if (targetMap[k]) cancelAnimationFrame(targetMap[k]);
                startVals[k] = Number(target[k]) || 0;
            });
            const startTime = performance.now();
            function tick(now) {
                const elapsed = now - startTime;
                const progress = Math.min(1, elapsed / duration);
                const eased = easeFn(progress);
                keys.forEach(k => {
                    target[k] = startVals[k] + (vars[k] - startVals[k]) * eased;
                });
                if (onUpdate) onUpdate();
                if (progress < 1) {
                    const id = requestAnimationFrame(tick);
                    keys.forEach(k => { targetMap[k] = id; });
                } else if (vars.onComplete) {
                    vars.onComplete();
                }
            }
            const id = requestAnimationFrame(tick);
            keys.forEach(k => { targetMap[k] = id; });
        }
    };
})();

// ============================================
// الدالة الأصلية من الفيديو لحركة الحبة المنزلقة (slidePill)
// ============================================
function slidePill(pill, box, target, animate = true) {
    if (!pill || !box || !target) return;
    const W = pill.offsetWidth;
    const H = pill.offsetHeight;
    if (!W || !H) return;

    const L = target.offsetLeft;
    const R = W - (L + target.offsetWidth);
    const T = target.offsetTop;
    const B = H - (T + target.offsetHeight);

    const clip = (l, r, t = T, b = B) =>
        `inset(${t}px ${r}px ${b}px ${l}px round 999px)`;

    const prev = pill.__lr;
    pill.__lr = [L, R, T, B];
    box.classList.add('pill-ready');

    if (!animate || !prev) {
        return gsap.set(pill, { clipPath: clip(L, R, T, B) });
    }

    const o = { l: prev[0], r: prev[1], t: prev[2] ?? T, b: prev[3] ?? B };
    const right = L > prev[0];
    const down = T > (prev[2] ?? T);
    const draw = () => gsap.set(pill, { clipPath: clip(o.l, o.r, o.t, o.b) });

    gsap.to(o, {
        l: L,
        duration: right ? 0.55 : 0.36,
        ease: right ? 'power3.inOut' : 'power3.out',
        onUpdate: draw
    });
    gsap.to(o, {
        r: R,
        duration: right ? 0.36 : 0.55,
        ease: right ? 'power3.out' : 'power3.inOut',
        onUpdate: draw
    });
    if (Math.abs(T - o.t) > 1 || Math.abs(B - o.b) > 1) {
        gsap.to(o, {
            t: T,
            duration: down ? 0.55 : 0.36,
            ease: down ? 'power3.inOut' : 'power3.out',
            onUpdate: draw
        });
        gsap.to(o, {
            b: B,
            duration: down ? 0.36 : 0.55,
            ease: down ? 'power3.out' : 'power3.inOut',
            onUpdate: draw
        });
    }
}

// === Setup Interactive Pill Box ===
function setupPillBox(boxId, pillId, itemSelector) {
    const box = document.getElementById(boxId);
    const pill = document.getElementById(pillId);
    if (!box || !pill) return null;

    const getItems = () => Array.from(box.querySelectorAll(itemSelector));
    const syncActive = (animate = false) => {
        const active = box.querySelector(itemSelector + '.active') || getItems()[0];
        if (active) slidePill(pill, box, active, animate);
    };

    getItems().forEach(item => {
        item.addEventListener('mouseenter', () => {
            slidePill(pill, box, item, true);
        });
    });

    box.addEventListener('mouseleave', () => {
        syncActive(true);
    });

    window.addEventListener('resize', () => syncActive(false));
    if (document.fonts && document.fonts.ready) {
        document.fonts.ready.then(() => syncActive(false));
    }
    setTimeout(() => syncActive(false), 60);

    return { syncActive, box, pill };
}

// === State ===
let cart = loadSavedCart();
let currentStoreId = null;
let currentFilter = 'all';
let tempCart = {};
let isTabbedMode = false;
let navPillController = null;
let filterPillController = null;

// === Initialize ===
document.addEventListener('DOMContentLoaded', () => {
    renderStores(STORE_DATA);
    updateCartUI();
    initNavbar();
    initPillSystems();
    initScrollAnimations();
});

function initPillSystems() {
    navPillController = setupPillBox('navPillBox', 'navPillLayer', '.nav-tab-link');
    filterPillController = setupPillBox('filterPillBox', 'filterPillLayer', '.filter-pill-btn');
}

// === Navbar & Section Navigation ===
function initNavbar() {
    const navbar = document.getElementById('navbar');

    window.addEventListener('scroll', () => {
        if (window.scrollY > 40) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }

        if (isTabbedMode) return;

        // Scroll spy for full-scroll mode
        const sections = document.querySelectorAll('section.page-section');
        const navLinks = document.querySelectorAll('.nav-tab-link');
        let current = 'home';

        sections.forEach(section => {
            const sectionTop = section.offsetTop - 160;
            if (window.scrollY >= sectionTop) {
                current = section.getAttribute('id');
            }
        });

        let changed = false;
        navLinks.forEach(link => {
            const isMatch = link.getAttribute('href') === '#' + current;
            if (isMatch && !link.classList.contains('active')) {
                changed = true;
            }
            link.classList.toggle('active', isMatch);
        });

        if (changed && navPillController) {
            navPillController.syncActive(true);
        }
        syncDockActive(current);
    });
}

function navigateToSection(sectionId, linkEl, evt) {
    if (evt) evt.preventDefault();
    const targetSection = document.getElementById(sectionId);
    if (!targetSection) return;

    // Update active state on nav links
    const navLinks = document.querySelectorAll('.nav-tab-link');
    navLinks.forEach(link => {
        const match = link.getAttribute('href') === '#' + sectionId;
        link.classList.toggle('active', match);
    });

    if (navPillController) {
        const activeLink = linkEl || document.querySelector(`.nav-tab-link[href="#${sectionId}"]`);
        if (activeLink) {
            slidePill(navPillController.pill, navPillController.box, activeLink, true);
        }
    }

    syncDockActive(sectionId);

    // Close mobile menu if open
    const wrapper = document.getElementById('navLinks');
    if (wrapper && wrapper.classList.contains('active')) {
        wrapper.classList.remove('active');
    }

    if (isTabbedMode) {
        document.querySelectorAll('section.page-section').forEach(sec => {
            sec.classList.toggle('active-section', sec.id === sectionId);
        });
        window.scrollTo({ top: 0, behavior: 'smooth' });
    } else {
        targetSection.scrollIntoView({ behavior: 'smooth' });
    }
}

function syncDockActive(sectionId) {
    document.querySelectorAll('.dock-btn[data-section]').forEach(btn => {
        btn.classList.toggle('active', btn.getAttribute('data-section') === sectionId);
    });
}

function toggleViewMode() {
    isTabbedMode = !isTabbedMode;
    document.body.classList.toggle('tabbed-mode', isTabbedMode);
    const btn = document.getElementById('viewModeBtn');
    if (btn) {
        btn.classList.toggle('active-mode', isTabbedMode);
        btn.innerHTML = isTabbedMode
            ? '<span>📜</span> <span class="mode-label">عرض التمرير</span>'
            : '<span>🗂️</span> <span class="mode-label">وضع التطبيق</span>';
    }

    if (isTabbedMode) {
        const activeLink = document.querySelector('.nav-tab-link.active');
        const activeId = activeLink ? activeLink.getAttribute('href').replace('#', '') : 'home';
        document.querySelectorAll('section.page-section').forEach(sec => {
            sec.classList.toggle('active-section', sec.id === activeId);
        });
        window.scrollTo({ top: 0, behavior: 'smooth' });
        showToast('🗂️ تم تفعيل وضع تنقل التطبيق (كما في الفيديو)');
    } else {
        document.querySelectorAll('section.page-section').forEach(sec => {
            sec.classList.add('active-section');
        });
        showToast('📜 تم تفعيل وضع التمرير الكامل');
    }

    if (navPillController) {
        setTimeout(() => navPillController.syncActive(true), 50);
    }
}

function focusStoreSearch() {
    navigateToSection('stores');
    setTimeout(() => {
        const input = document.getElementById('searchInput');
        if (input) input.focus();
    }, 350);
}

function toggleMenu() {
    const wrapper = document.getElementById('navLinks');
    if (!wrapper) return;
    wrapper.classList.toggle('active');
    if (wrapper.classList.contains('active') && navPillController) {
        setTimeout(() => navPillController.syncActive(false), 30);
    }
}

// === Render Stores ===
function renderStores(stores) {
    const grid = document.getElementById('storesGrid');
    if (!grid) return;

    if (stores.length === 0) {
        grid.innerHTML = `
            <div style="grid-column: 1/-1; text-align: center; padding: 60px 20px; color: #95a5a6;">
                <span style="font-size: 4rem; display: block; margin-bottom: 15px;">🔍</span>
                <h3>لا توجد نتائج</h3>
                <p>جرب البحث بكلمة مختلفة</p>
            </div>
        `;
        return;
    }

    grid.innerHTML = stores.map(store => `
        <div class="store-card" onclick="openStore(${store.id})">
            <div class="store-card-image ${store.category}">
                <span>${store.icon}</span>
                <span class="store-status ${store.isOpen ? 'open' : 'closed'}">
                    ${store.isOpen ? '🟢 مفتوح' : '🔴 مغلق'}
                </span>
            </div>
            <div class="store-card-body">
                <h3>${store.name}</h3>
                <p class="store-desc">${store.description}</p>
                <div class="store-meta">
                    <span>⭐ ${store.rating}</span>
                    <span>⏱️ ${store.deliveryTime}</span>
                </div>
            </div>
        </div>
    `).join('');
}

// === Filter & Search ===
function filterStores(category, btn) {
    currentFilter = category;

    // Find matching button if called from category cards or dock
    const targetBtn = btn || document.querySelector(`.filter-pill-btn[data-category="${category}"]`);
    document.querySelectorAll('.filter-pill-btn').forEach(p => p.classList.remove('active'));
    if (targetBtn) {
        targetBtn.classList.add('active');
        if (filterPillController) {
            slidePill(filterPillController.pill, filterPillController.box, targetBtn, true);
        }
    }

    const filtered = category === 'all'
        ? STORE_DATA
        : STORE_DATA.filter(s => s.category === category);

    renderStores(filtered);

    // Navigate to stores section
    navigateToSection('stores');
    if (filterPillController) {
        setTimeout(() => filterPillController.syncActive(true), 80);
    }
}

function searchStores() {
    const query = document.getElementById('searchInput').value.trim().toLowerCase();

    let filtered = STORE_DATA;

    if (currentFilter !== 'all') {
        filtered = filtered.filter(s => s.category === currentFilter);
    }

    if (query) {
        filtered = filtered.filter(s =>
            s.name.toLowerCase().includes(query) ||
            s.description.toLowerCase().includes(query) ||
            s.products.some(p => p.name.toLowerCase().includes(query))
        );
    }

    renderStores(filtered);
}

// === Store Modal ===
function openStore(storeId) {
    const store = STORE_DATA.find(s => s.id === storeId);
    if (!store) return;

    currentStoreId = storeId;
    tempCart = {};

    document.getElementById('modalStoreName').textContent = store.icon + ' ' + store.name;
    document.getElementById('modalStoreCategory').textContent = '📂 ' + getCategoryName(store.category);
    document.getElementById('modalStoreRating').textContent = '⭐ ' + store.rating;
    document.getElementById('modalStoreTime').textContent = '⏱️ ' + store.deliveryTime;

    renderProducts(store.products);
    updateModalTotal();

    document.getElementById('storeModal').classList.add('active');
    document.body.style.overflow = 'hidden';
}

function closeModal() {
    document.getElementById('storeModal').classList.remove('active');
    document.body.style.overflow = '';
}

function getCategoryName(category) {
    const names = {
        restaurants: 'مطاعم',
        grocery: 'بقالات',
        pharmacy: 'صيدليات',
        butcher: 'ملاحم',
        vegetables: 'خضار وفواكه',
        other: 'أخرى'
    };
    return names[category] || category;
}

function renderProducts(products) {
    const list = document.getElementById('productsList');
    list.innerHTML = products.map(product => `
        <div class="product-item" id="product-${product.id}">
            <div class="product-info">
                <h4>${product.emoji} ${product.name}</h4>
                <span class="product-price">${formatPrice(product.price)}</span>
            </div>
            <div class="product-actions">
                <button class="qty-btn" onclick="changeQty(${product.id}, -1)">−</button>
                <span class="qty-value" id="qty-${product.id}">0</span>
                <button class="qty-btn" onclick="changeQty(${product.id}, 1)">+</button>
            </div>
        </div>
    `).join('');
}

function changeQty(productId, delta) {
    if (!tempCart[productId]) tempCart[productId] = 0;
    tempCart[productId] = Math.max(0, tempCart[productId] + delta);

    document.getElementById(`qty-${productId}`).textContent = tempCart[productId];
    updateModalTotal();
}

function updateModalTotal() {
    const store = STORE_DATA.find(s => s.id === currentStoreId);
    if (!store) return;

    let total = 0;
    for (const [productId, qty] of Object.entries(tempCart)) {
        if (qty > 0) {
            const product = store.products.find(p => p.id === parseInt(productId));
            if (product) total += product.price * qty;
        }
    }

    document.getElementById('modalTotal').textContent = formatPrice(total);
}

function addAllToCart() {
    const store = STORE_DATA.find(s => s.id === currentStoreId);
    if (!store) return;

    let addedAny = false;

    for (const [productId, qty] of Object.entries(tempCart)) {
        if (qty > 0) {
            const product = store.products.find(p => p.id === parseInt(productId));
            if (product) {
                const existingItem = cart.find(item => item.productId === product.id);
                if (existingItem) {
                    existingItem.qty += qty;
                } else {
                    cart.push({
                        productId: product.id,
                        storeId: store.id,
                        storeName: store.name,
                        name: product.name,
                        emoji: product.emoji,
                        price: product.price,
                        qty: qty
                    });
                }
                addedAny = true;
            }
        }
    }

    if (addedAny) {
        saveCart();
        updateCartUI();
        closeModal();
        showToast('✅ تمت الإضافة للسلة');
    } else {
        showToast('⚠️ اختر منتج واحد على الأقل');
    }
}

// === Cart ===
function toggleCart() {
    const sidebar = document.getElementById('cartSidebar');
    const overlay = document.getElementById('cartOverlay');

    sidebar.classList.toggle('active');
    overlay.classList.toggle('active');

    if (sidebar.classList.contains('active')) {
        document.body.style.overflow = 'hidden';
    } else {
        document.body.style.overflow = '';
    }
}

function updateCartUI() {
    const count = cart.reduce((sum, item) => sum + item.qty, 0);
    document.getElementById('cartCount').textContent = count;

    const itemsContainer = document.getElementById('cartItems');
    const footer = document.getElementById('cartFooter');

    if (cart.length === 0) {
        itemsContainer.innerHTML = `
            <div class="cart-empty">
                <span class="cart-empty-icon">🛒</span>
                <p>السلة فارغة</p>
                <small>أضف منتجات من المتاجر</small>
            </div>
        `;
        footer.style.display = 'none';
        return;
    }

    footer.style.display = 'block';

    itemsContainer.innerHTML = cart.map((item, index) => `
        <div class="cart-item">
            <div class="cart-item-info">
                <h4>${item.emoji} ${item.name}</h4>
                <small>${item.storeName} • ${item.qty} × ${formatPrice(item.price)}</small>
            </div>
            <div style="display:flex; align-items:center; gap:10px;">
                <span class="cart-item-price">${formatPrice(item.price * item.qty)}</span>
                <button class="cart-item-remove" onclick="removeFromCart(${index})">✕</button>
            </div>
        </div>
    `).join('');

    const subtotal = cart.reduce((sum, item) => sum + (item.price * item.qty), 0);
    const total = subtotal + DELIVERY_FEE;

    document.getElementById('cartSubtotal').textContent = formatPrice(subtotal);
    document.getElementById('cartDelivery').textContent = formatPrice(DELIVERY_FEE);
    document.getElementById('cartTotal').textContent = formatPrice(total);
}

function removeFromCart(index) {
    cart.splice(index, 1);
    saveCart();
    updateCartUI();
}

function clearCart() {
    const confirmModal = document.getElementById('confirmModal');
    if (confirmModal) {
        confirmModal.classList.add('active');
    }
}

function confirmClearCart() {
    cart = [];
    saveCart();
    updateCartUI();
    closeConfirmModal();
    showToast('🗑️ تم تفريغ السلة');
}

function closeConfirmModal() {
    const confirmModal = document.getElementById('confirmModal');
    if (confirmModal) {
        confirmModal.classList.remove('active');
    }
}

function saveCart() {
    saveCartToStorage(cart);
}

// === WhatsApp Order ===
function sendWhatsAppOrder() {
    if (cart.length === 0) {
        showToast('⚠️ السلة فارغة');
        return;
    }

    const name = document.getElementById('customerName').value.trim();
    const phone = document.getElementById('customerPhone').value.trim();
    const address = document.getElementById('customerAddress').value.trim();
    const notes = document.getElementById('orderNotes').value.trim();

    if (!name || !phone || !address) {
        showToast('⚠️ يرجى ملء الاسم ورقم الهاتف والعنوان');
        return;
    }

    const subtotal = cart.reduce((sum, item) => sum + (item.price * item.qty), 0);
    const total = subtotal + DELIVERY_FEE;

    // Group items by store
    const grouped = {};
    cart.forEach(item => {
        if (!grouped[item.storeName]) grouped[item.storeName] = [];
        grouped[item.storeName].push(item);
    });

    let message = `🛒 *طلب جديد من ببو ماركت*\n`;
    message += `━━━━━━━━━━━━━━━\n\n`;
    message += `👤 *الاسم:* ${name}\n`;
    message += `📞 *الهاتف:* ${phone}\n`;
    message += `📍 *العنوان:* ${address}\n`;
    if (notes) message += `📝 *ملاحظات:* ${notes}\n`;
    message += `\n━━━━━━━━━━━━━━━\n`;
    message += `📦 *تفاصيل الطلب:*\n\n`;

    for (const [storeName, items] of Object.entries(grouped)) {
        message += `🏪 *${storeName}:*\n`;
        items.forEach(item => {
            message += `  ${item.emoji} ${item.name} × ${item.qty} = ${formatPrice(item.price * item.qty)}\n`;
        });
        message += `\n`;
    }

    message += `━━━━━━━━━━━━━━━\n`;
    message += `💰 المنتجات: ${formatPrice(subtotal)}\n`;
    message += `🛵 التوصيل: ${formatPrice(DELIVERY_FEE)}\n`;
    message += `✅ *الإجمالي: ${formatPrice(total)}*\n`;
    message += `━━━━━━━━━━━━━━━\n`;
    message += `\nشكراً لاستخدامك ببو ماركت! 🧡`;

    const encodedMessage = encodeURIComponent(message);
    const whatsappUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodedMessage}`;

    window.open(whatsappUrl, '_blank');

    // Clear cart after sending
    cart = [];
    saveCart();
    updateCartUI();
    toggleCart();
    showToast('✅ تم إرسال الطلب عبر واتساب');
}

// === Utility Functions ===
function formatPrice(price) {
    return price.toLocaleString('ar-SA') + ' ' + CURRENCY;
}

function showToast(message) {
    const existing = document.querySelector('.toast');
    if (existing) existing.remove();

    const toast = document.createElement('div');
    toast.className = 'toast';
    toast.textContent = message;
    toast.style.cssText = `
        position: fixed;
        bottom: 100px;
        left: 50%;
        transform: translateX(-50%);
        background: #2c3e50;
        color: white;
        padding: 14px 28px;
        border-radius: 50px;
        font-family: 'Cairo', sans-serif;
        font-weight: 700;
        font-size: 1rem;
        z-index: 9999;
        animation: toastIn 0.3s ease, toastOut 0.3s ease 2.5s forwards;
        box-shadow: 0 5px 20px rgba(0,0,0,0.2);
    `;

    if (!document.getElementById('toastStyles')) {
        const style = document.createElement('style');
        style.id = 'toastStyles';
        style.textContent = `
            @keyframes toastIn {
                from { opacity: 0; transform: translateX(-50%) translateY(20px); }
                to { opacity: 1; transform: translateX(-50%) translateY(0); }
            }
            @keyframes toastOut {
                from { opacity: 1; transform: translateX(-50%) translateY(0); }
                to { opacity: 0; transform: translateX(-50%) translateY(20px); }
            }
        `;
        document.head.appendChild(style);
    }

    document.body.appendChild(toast);
    setTimeout(() => toast.remove(), 3000);
}

// === Scroll Animations ===
function initScrollAnimations() {
    if (!('IntersectionObserver' in window)) return;
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, { threshold: 0.08 });

    document.querySelectorAll('.category-card, .store-card, .step, .contact-card').forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(24px)';
        el.style.transition = 'all 0.55s cubic-bezier(0.22, 1, 0.36, 1)';
        observer.observe(el);
    });
}

// === Service Worker Registration (PWA) ===
if ('serviceWorker' in navigator) {
    window.addEventListener('load', () => {
        navigator.serviceWorker.register('sw.js')
            .then(reg => console.log('ببو ماركت SW registered'))
            .catch(err => console.log('SW registration failed:', err));
    });
}
