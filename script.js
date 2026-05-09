// Cart management using localStorage
let cart = JSON.parse(localStorage.getItem('rathnaas_cart')) || {};

function saveCart() { 
    localStorage.setItem('rathnaas_cart', JSON.stringify(cart)); 
    updateCartCount(); 
}

function updateCartCount() {
    const totalItems = Object.values(cart).reduce((sum, item) => sum + item.quantity, 0);
    document.querySelectorAll('#cartCount').forEach(el => { el.textContent = totalItems; });
}

function addToCart(productId, productName, productPrice, quantity = 1) {
    if (cart[productId]) { 
        cart[productId].quantity += quantity; 
    } else { 
        cart[productId] = { id: productId, name: productName, price: productPrice, quantity: quantity }; 
    }
    saveCart();
    showNotification(`${productName} added to cart!`, 'success');
}

function removeFromCart(productId) { 
    delete cart[productId]; 
    saveCart(); 
    if (window.location.pathname.includes('cart.html')) loadCartPage(); 
    showNotification('Item removed', 'success'); 
}

function updateQuantity(productId, quantity) {
    if (quantity <= 0) { 
        removeFromCart(productId); 
    } else { 
        cart[productId].quantity = quantity; 
        saveCart(); 
        if (window.location.pathname.includes('cart.html')) loadCartPage(); 
    }
}

function showNotification(message, type = 'success') {
    const notif = document.createElement('div');
    notif.className = `notification ${type}`;
    notif.innerHTML = `<i class="fas fa-${type === 'success' ? 'check-circle' : 'exclamation-circle'}"></i> ${message}`;
    document.body.appendChild(notif);
    setTimeout(() => notif.remove(), 3000);
}

function getProductImage(productId) { 
    const product = products.find(p => p.id === productId); 
    return product ? product.image : 'placeholder.jpg'; 
}

function loadCartPage() {
    const container = document.getElementById('cart-container');
    if (!container) return;
    
    const cartItems = Object.values(cart);
    const subtotal = cartItems.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    const shipping = subtotal >= 999 ? 0 : 50;
    const total = subtotal + shipping;
    
    if (cartItems.length === 0) {
        container.innerHTML = `
            <div class="empty-cart">
                <i class="fas fa-shopping-cart"></i>
                <h2>Your cart is empty</h2>
                <p>Looks like you haven't added any items yet.</p>
                <a href="shop.html" class="btn-primary">Continue Shopping</a>
            </div>
        `;
        return;
    }
    
    let cartHtml = `
        <div class="cart-items">
            <div class="cart-header">
                <div>Product</div>
                <div>Price</div>
                <div>Quantity</div>
                <div>Total</div>
                <div></div>
            </div>
    `;
    
    cartItems.forEach(item => {
        const itemTotal = item.price * item.quantity;
        cartHtml += `
            <div class="cart-item">
                <div class="cart-product">
                    <img src="images/${getProductImage(item.id)}" alt="${item.name}" onerror="this.src='https://via.placeholder.com/80x80?text=Rathnaas'">
                    <div>
                        <h4>${item.name}</h4>
                    </div>
                </div>
                <div class="cart-price">₹${item.price}</div>
                <div class="cart-quantity">
                    <button class="qty-btn minus" data-id="${item.id}">-</button>
                    <input type="number" class="qty-input" data-id="${item.id}" value="${item.quantity}" min="1" max="99">
                    <button class="qty-btn plus" data-id="${item.id}">+</button>
                </div>
                <div class="cart-total">₹${itemTotal}</div>
                <div class="cart-remove">
                    <button class="remove-item" data-id="${item.id}"><i class="fas fa-trash"></i></button>
                </div>
            </div>
        `;
    });
    
    cartHtml += `
            <div class="cart-footer">
                <div class="cart-coupon">
                    <input type="text" placeholder="Coupon code" id="couponInput">
                    <button class="btn-outline" id="applyCoupon" style="padding:10px 20px;">Apply</button>
                </div>
                <div class="cart-summary">
                    <div class="summary-row">
                        <span>Subtotal:</span>
                        <span>₹${subtotal}</span>
                    </div>
                    <div class="summary-row">
                        <span>Shipping:</span>
                        <span>${shipping === 0 ? 'FREE' : '₹' + shipping}</span>
                    </div>
                    <div class="summary-row total">
                        <span>Total:</span>
                        <span>₹${total}</span>
                    </div>
                    <button class="btn-primary checkout-btn" style="width:100%; margin-top:20px;">
                        📱 Order on WhatsApp
                    </button>
                </div>
            </div>
        </div>
    `;
    
    container.innerHTML = cartHtml;
    attachCartEvents();
}

function attachCartEvents() {
    document.querySelectorAll('.qty-input').forEach(input => {
        input.addEventListener('change', function() {
            updateQuantity(this.dataset.id, parseInt(this.value));
        });
    });
    
    document.querySelectorAll('.minus').forEach(btn => {
        btn.addEventListener('click', function() {
            const input = document.querySelector(`.qty-input[data-id="${this.dataset.id}"]`);
            let qty = parseInt(input.value);
            if (qty > 1) updateQuantity(this.dataset.id, qty - 1);
        });
    });
    
    document.querySelectorAll('.plus').forEach(btn => {
        btn.addEventListener('click', function() {
            const input = document.querySelector(`.qty-input[data-id="${this.dataset.id}"]`);
            updateQuantity(this.dataset.id, parseInt(input.value) + 1);
        });
    });
    
    document.querySelectorAll('.remove-item').forEach(btn => {
        btn.addEventListener('click', function() {
            removeFromCart(this.dataset.id);
        });
    });
    
    document.querySelector('.checkout-btn')?.addEventListener('click', () => {
        window.location.href = 'checkout.html';
    });
    document.getElementById('applyCoupon')?.addEventListener('click', () => {
        showNotification('Use code WELCOME10 for 10% off on first order!', 'success');
    });
}

function loadProductDetails() {
    const productId = new URLSearchParams(window.location.search).get('id');
    if (!productId) return;

    const product = products.find(p => p.id === productId);
    const container = document.getElementById('product-detail-container');
    if (!container || !product) return;

    document.title = `${product.name} - Rathnaa's Sweets & Snacks`;

    container.innerHTML = `
        <div class="product-detail-layout">
            <div class="product-detail-image">
                <div class="detail-badges">
                    ${product.badges.map(badge => `<span class="badge">${badge}</span>`).join('')}
                </div>
                <img src="images/${product.image}" alt="${product.name}" onerror="this.src='https://via.placeholder.com/600x600?text=Rathnaas'">
            </div>
            <div class="product-detail-info">
                <nav class="breadcrumb">
                    <a href="index.html">Home</a> / <a href="shop.html">Shop</a> / <a href="shop.html?category=${product.category}">${categoryNames[product.category]}</a>
                </nav>
                <h1 class="serif">${product.name}</h1>
                <p class="product-tamil-large">${product.name_tamil}</p>
                <div class="product-meta">
                    <span class="product-unit-tag"><i class="fas fa-weight-hanging"></i> ${product.unit}</span>
                    <span class="product-stock-tag ${product.stock > 0 ? 'in-stock' : 'out-of-stock'}">
                        <i class="fas fa-${product.stock > 0 ? 'check-circle' : 'times-circle'}"></i> 
                        ${product.stock > 0 ? 'In Stock' : 'Out of Stock'}
                    </span>
                </div>
                <div class="product-price-large">
                    <span class="current-price">₹${product.price}</span>
                    <span class="mrp">₹${product.mrp}</span>
                </div>
                <p class="product-description">${product.description}</p>
                
                <div class="purchase-actions">
                    <div class="qty-selector">
                        <button class="qty-btn" id="detail-minus">-</button>
                        <input type="number" id="detail-qty" value="1" min="1" max="99">
                        <button class="qty-btn" id="detail-plus">+</button>
                    </div>
                    <button class="btn-primary add-to-cart-large" data-id="${product.id}" data-name="${product.name}" data-price="${product.price}">
                        <i class="fas fa-shopping-cart"></i> Add to Cart
                    </button>
                </div>

                <div class="product-features-mini">
                    <div class="f-item"><i class="fas fa-home"></i> 100% Homemade</div>
                    <div class="f-item"><i class="fas fa-ban"></i> No Preservatives</div>
                    <div class="f-item"><i class="fas fa-truck"></i> Fast Delivery</div>
                </div>
            </div>
        </div>
    `;

    // Related Products
    const relatedGrid = document.getElementById('relatedProducts');
    if (relatedGrid) {
        const related = products.filter(p => p.category === product.category && p.id !== product.id).slice(0, 4);
        if (related.length > 0) relatedGrid.innerHTML = related.map(p => createProductCard(p)).join('');
    }

    document.getElementById('detail-minus').addEventListener('click', () => {
        const input = document.getElementById('detail-qty');
        if (input.value > 1) input.value = parseInt(input.value) - 1;
    });
    document.getElementById('detail-plus').addEventListener('click', () => {
        const input = document.getElementById('detail-qty');
        input.value = parseInt(input.value) + 1;
    });
    document.querySelector('.add-to-cart-large').addEventListener('click', function() {
        const qty = parseInt(document.getElementById('detail-qty').value);
        addToCart(this.dataset.id, this.dataset.name, parseInt(this.dataset.price), qty);
    });
}

function initCheckoutPage() {
    const summaryContainer = document.getElementById('checkout-summary');
    if (!summaryContainer) return;

    const cartItems = Object.values(cart);
    if (cartItems.length === 0) {
        window.location.href = 'cart.html';
        return;
    }

    const subtotal = cartItems.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    const shipping = subtotal >= 999 ? 0 : 50;
    const total = subtotal + shipping;

    let summaryHtml = `<div class="checkout-items">${cartItems.map(item => `<div class="checkout-item"><span>${item.name} x ${item.quantity}</span><span>₹${item.price * item.quantity}</span></div>`).join('')}</div><div class="checkout-totals"><div class="total-row"><span>Subtotal</span><span>₹${subtotal}</span></div><div class="total-row"><span>Shipping</span><span>${shipping === 0 ? 'FREE' : '₹' + shipping}</span></div><div class="total-row grand-total"><span>Total</span><span>₹${total}</span></div></div>`;
    summaryContainer.innerHTML = summaryHtml;

    document.getElementById('checkoutForm')?.addEventListener('submit', function(e) {
        e.preventDefault();
        const formData = new FormData(this);
        processOrder(formData.get('name'), formData.get('phone'), formData.get('address'), formData.get('email'));
    });
}

function processOrder(name, phone, address, email) {
    const cartItems = Object.values(cart);
    const subtotal = cartItems.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    const shipping = subtotal >= 999 ? 0 : 50;
    const total = subtotal + shipping;
    
    let orderDetails = `🛍️ *NEW ORDER - Rathnaa's Sweets & Snacks*\n\n`;
    orderDetails += `👤 *Customer:* ${name}\n`;
    orderDetails += `📱 *Phone:* ${phone}\n`;
    if (email) orderDetails += `📧 *Email:* ${email}\n`;
    orderDetails += `📍 *Address:* ${address}\n\n`;
    orderDetails += `*📦 ORDER ITEMS:*\n`;
    cartItems.forEach((item, i) => { orderDetails += `${i+1}. ${item.name} x ${item.quantity} = ₹${item.price * item.quantity}\n`; });
    orderDetails += `\n*💰 BILL DETAILS:*\n`;
    orderDetails += `Subtotal: ₹${subtotal}\n`;
    orderDetails += `Shipping: ${shipping === 0 ? 'FREE' : '₹' + shipping}\n`;
    orderDetails += `*Total: ₹${total}*\n\n`;
    orderDetails += `🙏 *Thank you for ordering from Rathnaa's!*`;
    
    const whatsappUrl = `https://wa.me/916374791801?text=${encodeURIComponent(orderDetails)}`;
    window.open(whatsappUrl, '_blank');
    
    cart = {};
    saveCart();
    showNotification('Order sent! We will contact you soon.', 'success');
    setTimeout(() => { window.location.href = 'shop.html'; }, 2000);
}

function loadProducts() {
    const grid = document.getElementById('productsGrid');
    const featuredGrid = document.getElementById('featuredProducts');
    const category = new URLSearchParams(window.location.search).get('category');
    
    let productsToShow = products;
    if (category && category !== 'all') { productsToShow = products.filter(p => p.category === category); }
    
    if (grid) {
        const productCount = document.getElementById('productCount');
        if (productCount) productCount.textContent = productsToShow.length;
        if (productsToShow.length === 0) { 
            grid.innerHTML = '<div class="empty-cart" style="padding:40px;"><i class="fas fa-box-open"></i><h3>No products found</h3></div>'; 
        } else { 
            grid.innerHTML = productsToShow.map(product => createProductCard(product)).join(''); 
        }
        updateCategoryCounts();
    }
    
    if (featuredGrid) { 
        const featured = products.slice(0, 8); 
        featuredGrid.innerHTML = featured.map(product => createProductCard(product)).join(''); 
    }
    attachProductEvents();
}

function createProductCard(product) {
    return `
        <div class="product-card">
            <a href="product.html?id=${product.id}" class="product-link-wrapper">
                <div class="product-badges">${product.badges.map(b => `<span class="badge">${b}</span>`).join('')}</div>
                <div class="product-image">
                    <img src="images/${product.image}" alt="${product.name}" onerror="this.src='https://via.placeholder.com/300x300?text=Rathnaas'">
                </div>
                <div class="product-info">
                    <h3>${product.name}</h3>
                    <p class="product-tamil">${product.name_tamil}</p>
                    <p class="product-unit">${product.unit}</p>
                    <div class="product-price">
                        <span class="current-price">₹${product.price}</span>
                        <span class="mrp">₹${product.mrp}</span>
                    </div>
                </div>
            </a>
            <div class="product-actions">
                <div class="grid-qty-selector">
                    <button class="grid-qty-btn minus" data-id="${product.id}">-</button>
                    <input type="number" class="grid-qty-input" data-id="${product.id}" value="1" min="1" max="99">
                    <button class="grid-qty-btn plus" data-id="${product.id}">+</button>
                </div>
                <button class="add-to-cart grid-add-btn" data-id="${product.id}" data-name="${product.name}" data-price="${product.price}">
                    Add <i class="fas fa-plus"></i>
                </button>
            </div>
        </div>
    `;
}

function updateCategoryCounts() {
    const list = document.getElementById('categoryList');
    if (!list) return;
    const counts = products.reduce((acc, p) => { acc[p.category] = (acc[p.category] || 0) + 1; return acc; }, {});
    const currentCategory = new URLSearchParams(window.location.search).get('category') || 'all';
    
    const categories = [
        { id: 'all', name: 'All Products', icon: 'th-large', count: products.length },
        { id: 'kanji_mixes', name: 'Kanji Mixes', icon: 'utensils' },
        { id: 'pongal_mixes', name: 'Pongal Mixes', icon: 'plate-wheat' },
        { id: 'tiffin_mixes', name: 'Tiffin Mixes', icon: 'bread-slice' },
        { id: 'rice_powders', name: 'Rice & Idli Powders', icon: 'mortar-pestle' },
        { id: 'malts', name: 'Malts & Drink Mixes', icon: 'mug-hot' },
        { id: 'health_mixes', name: 'Health Mixes', icon: 'seedling' },
        { id: 'soups', name: 'Soup Powders', icon: 'bowl-hot' },
        { id: 'masalas', name: 'Masala Powders', icon: 'pepper-hot' },
        { id: 'laddus', name: 'Laddus', icon: 'circle-dot' }
    ];

    list.innerHTML = categories.map(cat => {
        const count = cat.count !== undefined ? cat.count : (counts[cat.id] || 0);
        return `<li><a href="shop.html?category=${cat.id}" class="${currentCategory === cat.id ? 'active-category' : ''}" data-category="${cat.id}"><i class="fas fa-${cat.icon}"></i> ${cat.name} (${count})</a></li>`;
    }).join('');
}

function attachProductEvents() {
    document.querySelectorAll('.grid-qty-btn.minus').forEach(btn => {
        btn.addEventListener('click', function(e) {
            e.preventDefault();
            const input = document.querySelector(`.grid-qty-input[data-id="${this.dataset.id}"]`);
            if (input.value > 1) input.value = parseInt(input.value) - 1;
        });
    });
    document.querySelectorAll('.grid-qty-btn.plus').forEach(btn => {
        btn.addEventListener('click', function(e) {
            e.preventDefault();
            const input = document.querySelector(`.grid-qty-input[data-id="${this.dataset.id}"]`);
            input.value = parseInt(input.value) + 1;
        });
    });
    document.querySelectorAll('.add-to-cart').forEach(btn => {
        btn.addEventListener('click', function(e) {
            e.preventDefault();
            const qtyInput = document.querySelector(`.grid-qty-input[data-id="${this.dataset.id}"]`);
            addToCart(this.dataset.id, this.dataset.name, parseInt(this.dataset.price), parseInt(qtyInput.value));
            qtyInput.value = 1;
        });
    });
}

document.querySelector('.mobile-menu')?.addEventListener('click', function() {
    const nav = document.querySelector('nav ul');
    if (nav) nav.classList.toggle('mobile-active');
});

// Hero Slider Logic
let currentSlide = 0;
function showSlide(index) {
    const slides = document.querySelectorAll('.slide');
    const dots = document.querySelectorAll('.dot');
    if (slides.length === 0) return;
    
    slides.forEach(s => s.classList.remove('active'));
    dots.forEach(d => d.classList.remove('active'));
    
    currentSlide = (index + slides.length) % slides.length;
    slides[currentSlide].classList.add('active');
    dots[currentSlide].classList.add('active');
}

function initSlider() {
    const slides = document.querySelectorAll('.slide');
    if (slides.length === 0) return;

    document.querySelector('.next-slide')?.addEventListener('click', () => showSlide(currentSlide + 1));
    document.querySelector('.prev-slide')?.addEventListener('click', () => showSlide(currentSlide - 1));
    
    document.querySelectorAll('.dot').forEach((dot, idx) => {
        dot.addEventListener('click', () => showSlide(idx));
    });

    setInterval(() => showSlide(currentSlide + 1), 5000);
}

document.addEventListener('DOMContentLoaded', function() {
    updateCartCount();
    initSlider();
    
    const path = window.location.pathname;
    if (path.includes('index.html') || path === '/' || path === '' || path.endsWith('/')) {
        loadProducts();
    } else if (path.includes('shop.html')) {
        loadProducts();
    } else if (path.includes('cart.html')) {
        loadCartPage();
    } else if (path.includes('product.html')) {
        loadProductDetails();
    } else if (path.includes('checkout.html')) {
        initCheckoutPage();
    }
});