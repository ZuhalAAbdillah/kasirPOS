// ========================================================
// StellarPOS - Aplikasi Kasir Premium (app.js)
// Semua logika SPA, Keranjang, Checkout, dan Tampilan Halaman
// ========================================================

document.addEventListener('DOMContentLoaded', () => {

    // ============================
    // DATA
    // ============================
    const products = [
        { id: 1, name: 'Sate Kambing Premium', price: 45000, category: 'Makanan', img: 'assets/img/sate_kambing.png' },
        { id: 2, name: 'Ayam Panggang', price: 55000, category: 'Makanan', img: 'assets/img/ayam_panggang.png' },
        { id: 3, name: 'Ayam Geprek Sambal Matah', price: 30000, category: 'Makanan', img: 'assets/img/ayam_geprek.png' },
        { id: 4, name: 'Nasi Goreng Spesial', price: 35000, category: 'Makanan', img: 'assets/img/nasi_goreng.png' },
        { id: 5, name: 'Pecel Lele Komplit', price: 25000, category: 'Makanan', img: 'assets/img/pecel_lele.png' },
        { id: 6, name: 'Es Kopi Gula Aren', price: 22000, category: 'Minuman', img: 'assets/img/es_kopi.png' },
        { id: 7, name: 'Es Teh Manis Lemon', price: 10000, category: 'Minuman', img: 'assets/img/es_teh.png' },
        { id: 8, name: 'Es Milo Dinosaurus', price: 18000, category: 'Minuman', img: 'assets/img/milo.png' },
        { id: 9, name: 'Chocolatos Dingin', price: 15000, category: 'Minuman', img: 'assets/img/chocolatos.png' },
        { id: 10, name: 'Air Mineral Premium', price: 8000, category: 'Minuman', img: 'assets/img/air_mineral.png' }
    ];

    const tables = [
        { id: 'T-01', seats: 4, status: 'occupied', time: '45m', bill: 'Rp 320.000', guest: '' },
        { id: 'T-02', seats: 2, status: 'empty', time: '', bill: '', guest: '' },
        { id: 'T-03', seats: 6, status: 'reserved', time: '19:30', bill: '', guest: 'Tamu VIP' },
        { id: 'T-04', seats: 8, status: 'empty', time: '', bill: '', guest: '', vip: true },
        { id: 'T-05', seats: 2, status: 'occupied', time: '1j 20m', bill: 'Rp 89.000', guest: '' },
        { id: 'T-06', seats: 4, status: 'empty', time: '', bill: '', guest: '' },
        { id: 'T-07', seats: 4, status: 'occupied', time: '30m', bill: 'Rp 150.000', guest: '' },
        { id: 'T-08', seats: 2, status: 'empty', time: '', bill: '', guest: '' },
        { id: 'T-09', seats: 6, status: 'reserved', time: '20:00', bill: '', guest: 'Keluarga Budi' },
        { id: 'T-10', seats: 4, status: 'empty', time: '', bill: '', guest: '' },
    ];

    const transactionHistory = [
        { id: '#TRX-8924', time: '10:45', total: 450000, method: 'Kartu Debit', methodIcon: 'credit_card', status: 'completed', items: '3x Sate Kambing, 2x Es Kopi' },
        { id: '#TRX-8923', time: '10:12', total: 1250000, method: 'QRIS', methodIcon: 'qr_code_scanner', status: 'completed', items: '5x Ayam Panggang, 3x Nasi Goreng' },
        { id: '#TRX-8922', time: '09:30', total: 320000, method: 'Tunai', methodIcon: 'payments', status: 'refunded', items: '2x Pecel Lele, 4x Es Teh' },
        { id: '#TRX-8921', time: '09:05', total: 175000, method: 'QRIS', methodIcon: 'qr_code_scanner', status: 'completed', items: '1x Ayam Geprek, 2x Es Milo' },
        { id: '#TRX-8920', time: '08:40', total: 88000, method: 'Tunai', methodIcon: 'payments', status: 'completed', items: '1x Nasi Goreng, 1x Es Kopi, 1x Air Mineral' },
    ];

    const customers = [
        { name: 'Andi Pratama', phone: '0812-3456-7890', points: 1250, visits: 34, lastVisit: '2 hari lalu', tier: 'Gold' },
        { name: 'Siti Nurhaliza', phone: '0856-1234-5678', points: 890, visits: 22, lastVisit: '1 minggu lalu', tier: 'Silver' },
        { name: 'Budi Santoso', phone: '0878-9012-3456', points: 2100, visits: 56, lastVisit: 'Hari ini', tier: 'Platinum' },
        { name: 'Dewi Lestari', phone: '0821-5678-1234', points: 450, visits: 12, lastVisit: '3 hari lalu', tier: 'Bronze' },
        { name: 'Rizki Firmansyah', phone: '0813-7890-4567', points: 1800, visits: 45, lastVisit: 'Kemarin', tier: 'Gold' },
    ];

    let cart = [];
    let orderNumber = 1042;
    let currentCategory = 'all';
    let selectedPayMethod = 'qris';

    // ============================
    // HELPER
    // ============================
    const fmt = (n) => 'Rp ' + n.toLocaleString('id-ID');

    // ============================
    // 1. SIDEBAR TOGGLE (smooth slide, semua resolusi)
    // ============================
    const sidebar = document.getElementById('main-sidebar');
    const sidebarOverlay = document.getElementById('sidebar-overlay');
    const btnToggleSidebar = document.getElementById('btn-toggle-sidebar');

    window.closeSidebar = () => {
        // Mobile: remove sidebar-open; Desktop: add sidebar-collapsed
        sidebar.classList.remove('sidebar-open');
        sidebar.classList.add('sidebar-collapsed');
        sidebarOverlay.classList.add('hidden', 'opacity-0');
    };

    window.openSidebar = () => {
        sidebar.classList.add('sidebar-open');
        sidebar.classList.remove('sidebar-collapsed');
        if (window.innerWidth < 768) {
            sidebarOverlay.classList.remove('hidden');
            requestAnimationFrame(() => sidebarOverlay.classList.remove('opacity-0'));
        }
    };

    btnToggleSidebar.addEventListener('click', () => {
        const isDesktop = window.innerWidth >= 768;
        if (isDesktop) {
            // Desktop: toggle sidebar-collapsed
            sidebar.classList.toggle('sidebar-collapsed');
        } else {
            // Mobile: toggle sidebar-open
            const isOpen = sidebar.classList.contains('sidebar-open');
            if (isOpen) {
                closeSidebar();
            } else {
                openSidebar();
            }
        }
    });

    // ============================
    // 2. CART SIDEBAR TOGGLE (smooth slide, semua resolusi)
    // ============================
    const cartSidebar = document.getElementById('cart-sidebar');
    const btnToggleCart = document.getElementById('btn-toggle-cart');
    const btnCloseCart = document.getElementById('btn-close-cart');

    function openCart() {
        cartSidebar.classList.remove('translate-x-full');
    }
    function closeCart() {
        cartSidebar.classList.add('translate-x-full');
    }

    btnToggleCart.addEventListener('click', () => {
        cartSidebar.classList.toggle('translate-x-full');
    });
    btnCloseCart.addEventListener('click', closeCart);

    // ============================
    // 3. SPA NAVIGATION
    // ============================
    const navLinks = document.querySelectorAll('.nav-link');
    const allViews = document.querySelectorAll('.spa-view');

    navLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            const targetId = link.dataset.view;

            // Update nav styles
            navLinks.forEach(n => {
                n.classList.remove('active', 'bg-[#006c49]/10', 'text-[#006c49]', 'font-medium');
                n.classList.add('text-[#475569]');
                const icon = n.querySelector('.material-symbols-outlined');
                if (icon) icon.style.fontVariationSettings = 'normal';
            });
            link.classList.add('active', 'bg-[#006c49]/10', 'text-[#006c49]', 'font-medium');
            link.classList.remove('text-[#475569]');
            const icon = link.querySelector('.material-symbols-outlined');
            if (icon) icon.style.fontVariationSettings = "'FILL' 1";

            // Show/hide views
            allViews.forEach(v => {
                v.classList.add('hidden');
                v.classList.remove('flex');
            });
            const target = document.getElementById(targetId);
            if (target) {
                target.classList.remove('hidden');
                target.classList.add('flex');
            }

            // Close sidebar on mobile
            if (window.innerWidth < 768) closeSidebar();
        });
    });

    // ============================
    // 4. PRODUCT CATALOG
    // ============================
    const productGrid = document.getElementById('product-grid');
    const searchInput = document.getElementById('search-input');
    const categoryBtns = document.querySelectorAll('.cat-btn');

    function renderProducts() {
        let filtered = products;
        if (currentCategory !== 'all') {
            filtered = filtered.filter(p => p.category === currentCategory);
        }
        const q = (searchInput?.value || '').toLowerCase();
        if (q) filtered = filtered.filter(p => p.name.toLowerCase().includes(q));

        productGrid.innerHTML = '';
        if (filtered.length === 0) {
            productGrid.innerHTML = '<div class="col-span-full text-center text-[#475569] py-16 text-sm">Menu tidak ditemukan.</div>';
            return;
        }
        filtered.forEach(p => {
            const inCart = cart.find(i => i.id === p.id);
            const div = document.createElement('div');
            div.className = `glass-panel rounded-2xl overflow-hidden group cursor-pointer active:scale-[0.98] transition-transform flex flex-col shadow-sm hover:shadow-lg ${inCart ? 'ring-2 ring-[#006c49]/40' : ''}`;
            div.innerHTML = `
                <div class="relative h-36 w-full overflow-hidden">
                    <img alt="${p.name}" class="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" src="${p.img}" loading="lazy"/>
                    <div class="absolute top-2 right-2 bg-white/90 backdrop-blur-md px-2.5 py-1 rounded-full border border-black/5 shadow-sm">
                        <span class="text-[11px] font-bold tracking-wider text-[#006c49]">${fmt(p.price)}</span>
                    </div>
                    ${inCart ? `<div class="absolute top-2 left-2 bg-[#006c49] text-white w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold shadow">${inCart.qty}</div>` : ''}
                </div>
                <div class="p-3 flex flex-col flex-1 justify-between bg-white">
                    <h3 class="font-medium text-sm text-[#0f172a] line-clamp-2">${p.name}</h3>
                    <div class="mt-2 flex items-center justify-between">
                        <span class="text-[10px] text-[#475569] bg-[#f1f5f9] px-2 py-0.5 rounded font-medium">${p.category}</span>
                        <span class="material-symbols-outlined text-[#006c49] bg-[#006c49]/10 rounded-full p-1 text-lg" style="font-variation-settings: 'FILL' 1;">${inCart ? 'check' : 'add'}</span>
                    </div>
                </div>`;
            div.addEventListener('click', () => addToCart(p));
            productGrid.appendChild(div);
        });
    }

    // Category filter
    categoryBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            currentCategory = btn.dataset.cat;
            categoryBtns.forEach(b => {
                b.classList.remove('bg-[#006c49]', 'text-white');
                b.classList.add('bg-white', 'text-[#0f172a]', 'border', 'border-black/5');
            });
            btn.classList.remove('bg-white', 'text-[#0f172a]', 'border', 'border-black/5');
            btn.classList.add('bg-[#006c49]', 'text-white');
            renderProducts();
        });
    });

    // Search
    if (searchInput) searchInput.addEventListener('input', renderProducts);

    // ============================
    // 5. CART LOGIC
    // ============================
    function addToCart(product) {
        const exist = cart.find(i => i.id === product.id);
        if (exist) { exist.qty++; }
        else { cart.push({ ...product, qty: 1 }); }
        renderCart();
        renderProducts(); // Update badge on product cards
        // Auto-open cart on mobile
        if (window.innerWidth < 768) openCart();
    }

    window.updateQty = (id, change) => {
        const item = cart.find(i => i.id === id);
        if (!item) return;
        item.qty += change;
        if (item.qty <= 0) cart = cart.filter(i => i.id !== id);
        renderCart();
        renderProducts();
    };
    window.removeItem = (id) => {
        cart = cart.filter(i => i.id !== id);
        renderCart();
        renderProducts();
    };

    const cartItemsEl = document.getElementById('cart-items');
    const cartSubtotalEl = document.getElementById('cart-subtotal');
    const cartTaxEl = document.getElementById('cart-tax');
    const cartTotalEl = document.getElementById('cart-total');
    const btnCheckout = document.getElementById('btn-checkout');
    const cartBadge = document.getElementById('cart-badge');

    function renderCart() {
        let subtotal = 0;
        const totalItems = cart.reduce((s, i) => s + i.qty, 0);

        // Badge
        if (totalItems > 0) {
            cartBadge.textContent = totalItems;
            cartBadge.classList.remove('hidden');
        } else {
            cartBadge.classList.add('hidden');
        }

        // Items
        if (cart.length === 0) {
            cartItemsEl.innerHTML = `<div class="text-center text-[#475569] mt-16 text-sm">
                <span class="material-symbols-outlined text-4xl text-[#cbd5e1] mb-2 block">shopping_cart</span>
                Keranjang kosong.<br>Klik menu untuk menambahkan.</div>`;
            btnCheckout.disabled = true;
        } else {
            cartItemsEl.innerHTML = '';
            cart.forEach(item => {
                subtotal += item.price * item.qty;
                const div = document.createElement('div');
                div.className = 'bg-white rounded-xl p-2.5 flex gap-2.5 border border-black/5 shadow-sm';
                div.innerHTML = `
                    <img alt="${item.name}" class="w-14 h-14 rounded-lg object-cover bg-[#f1f5f9] shrink-0" src="${item.img}"/>
                    <div class="flex-1 flex flex-col justify-between min-w-0">
                        <div class="flex justify-between items-start gap-1">
                            <h4 class="font-medium text-[#0f172a] text-sm line-clamp-1">${item.name}</h4>
                            <button onclick="removeItem(${item.id})" class="text-[#ba1a1a] hover:text-[#ba1a1a]/70 transition-colors shrink-0"><span class="material-symbols-outlined text-lg">delete</span></button>
                        </div>
                        <div class="flex justify-between items-center mt-1">
                            <span class="font-semibold text-[#006c49] text-sm">${fmt(item.price * item.qty)}</span>
                            <div class="flex items-center gap-2 bg-[#f1f5f9] rounded-lg border border-black/5 px-1.5 py-0.5">
                                <button onclick="updateQty(${item.id}, -1)" class="text-[#475569] hover:text-[#ba1a1a] w-5 h-5 flex items-center justify-center"><span class="material-symbols-outlined text-sm">remove</span></button>
                                <span class="text-sm font-semibold w-4 text-center">${item.qty}</span>
                                <button onclick="updateQty(${item.id}, 1)" class="text-[#475569] hover:text-[#006c49] w-5 h-5 flex items-center justify-center"><span class="material-symbols-outlined text-sm">add</span></button>
                            </div>
                        </div>
                    </div>`;
                cartItemsEl.appendChild(div);
            });
            btnCheckout.disabled = false;
        }

        // Totals
        const tax = Math.round(subtotal * 0.11);
        const total = subtotal + tax;
        cartSubtotalEl.textContent = fmt(subtotal);
        cartTaxEl.textContent = fmt(tax);
        cartTotalEl.textContent = fmt(total);
    }

    // ============================
    // 6. CHECKOUT MODAL
    // ============================
    const overlay = document.getElementById('modal-overlay');
    const checkoutModal = document.getElementById('checkout-modal');
    const receiptModal = document.getElementById('receipt-modal');
    const btnCancelCheckout = document.getElementById('btn-cancel-checkout');
    const btnSimulateSuccess = document.getElementById('btn-simulate-success');
    const btnCloseReceipt = document.getElementById('btn-close-receipt');
    const checkoutTotalEl = document.getElementById('checkout-total');
    const cashInput = document.getElementById('cash-input');
    const changeAmountEl = document.getElementById('change-amount');

    function openModal(el) {
        overlay.classList.remove('hidden');
        overlay.classList.add('flex');
        el.classList.remove('hidden');
        requestAnimationFrame(() => {
            el.classList.remove('scale-95', 'opacity-0');
            el.classList.add('scale-100', 'opacity-100');
        });
    }
    function closeModal(el, hideOverlay = true) {
        el.classList.remove('scale-100', 'opacity-100');
        el.classList.add('scale-95', 'opacity-0');
        setTimeout(() => {
            el.classList.add('hidden');
            if (hideOverlay) {
                overlay.classList.remove('flex');
                overlay.classList.add('hidden');
            }
        }, 300);
    }

    function getTotal() {
        const subtotal = cart.reduce((s, i) => s + i.price * i.qty, 0);
        return subtotal + Math.round(subtotal * 0.11);
    }

    btnCheckout.addEventListener('click', () => {
        if (cart.length === 0) return;
        checkoutTotalEl.textContent = fmt(getTotal());
        switchPayMethod('qris');
        openModal(checkoutModal);
    });
    btnCancelCheckout.addEventListener('click', () => closeModal(checkoutModal));

    // Payment method switching
    const payMethodBtns = document.querySelectorAll('.pay-method-btn');
    const payDisplays = { qris: document.getElementById('pay-qris'), tunai: document.getElementById('pay-tunai'), card: document.getElementById('pay-card') };

    function switchPayMethod(method) {
        selectedPayMethod = method;
        payMethodBtns.forEach(b => {
            b.classList.remove('bg-[#006c49]/10', 'border-[#006c49]', 'text-[#006c49]');
            b.classList.add('bg-white', 'border-black/5', 'text-[#0f172a]');
        });
        const activeBtn = document.querySelector(`.pay-method-btn[data-method="${method}"]`);
        if (activeBtn) {
            activeBtn.classList.add('bg-[#006c49]/10', 'border-[#006c49]', 'text-[#006c49]');
            activeBtn.classList.remove('bg-white', 'border-black/5', 'text-[#0f172a]');
        }
        Object.values(payDisplays).forEach(d => { d.classList.add('hidden'); d.classList.remove('flex'); });
        if (payDisplays[method]) { payDisplays[method].classList.remove('hidden'); payDisplays[method].classList.add('flex'); }
        if (method === 'tunai' && cashInput) { cashInput.value = ''; changeAmountEl.textContent = 'Rp 0'; }
    }

    payMethodBtns.forEach(btn => {
        btn.addEventListener('click', () => switchPayMethod(btn.dataset.method));
    });

    // Cash input
    window.setCash = (val) => {
        if (cashInput) { cashInput.value = val.toLocaleString('id-ID'); updateChange(); }
    };
    if (cashInput) cashInput.addEventListener('input', updateChange);
    function updateChange() {
        const val = parseInt((cashInput.value || '0').replace(/\D/g, ''), 10);
        const total = getTotal();
        const change = Math.max(0, val - total);
        changeAmountEl.textContent = fmt(change);
    }

    // Simulate success → show receipt
    btnSimulateSuccess.addEventListener('click', () => {
        generateReceipt();
        closeModal(checkoutModal, false);
        setTimeout(() => openModal(receiptModal), 350);
    });

    btnCloseReceipt.addEventListener('click', () => {
        closeModal(receiptModal);
        
        // Update table status if a table was selected
        const tableSelect = document.getElementById('table-select');
        if (tableSelect && tableSelect.value) {
            const selectedTable = tables.find(t => t.id === tableSelect.value);
            if (selectedTable && selectedTable.status !== 'occupied') {
                selectedTable.status = 'occupied';
                selectedTable.time = '0m';
                selectedTable.bill = fmt(getTotal());
            }
            tableSelect.value = ''; // Reset selection
        }

        cart = [];
        orderNumber++;
        document.getElementById('order-number').textContent = `Pesanan #${orderNumber}`;
        renderCart();
        renderProducts();
        renderTables(); // Update tables in case status changed
        closeCart();
    });

    function generateReceipt() {
        const receiptItems = document.getElementById('receipt-items');
        const receiptTotals = document.getElementById('receipt-totals');
        const receiptOrderId = document.getElementById('receipt-order-id');
        receiptOrderId.textContent = `Pesanan #${orderNumber} selesai`;

        let subtotal = 0;
        receiptItems.innerHTML = '';
        cart.forEach(item => {
            subtotal += item.price * item.qty;
            receiptItems.innerHTML += `<div class="flex justify-between"><span>${item.qty}x ${item.name}</span><span>${fmt(item.price * item.qty)}</span></div>`;
        });

        const tax = Math.round(subtotal * 0.11);
        const total = subtotal + tax;
        const methodLabels = { qris: 'QRIS', tunai: 'Tunai', card: 'Kartu Debit' };
        let paid = total;
        if (selectedPayMethod === 'tunai' && cashInput) {
            paid = parseInt((cashInput.value || '0').replace(/\D/g, ''), 10) || total;
        }

        receiptTotals.innerHTML = `
            <div class="flex justify-between text-[#475569] mb-1"><span>Subtotal</span><span>${fmt(subtotal)}</span></div>
            <div class="flex justify-between text-[#475569] mb-1"><span>Pajak (PPN 11%)</span><span>${fmt(tax)}</span></div>
            <div class="flex justify-between font-bold text-[#0f172a] text-base mt-2"><span>Total</span><span>${fmt(total)}</span></div>
            <div class="flex justify-between text-[#475569] mt-2"><span>Dibayar (${methodLabels[selectedPayMethod] || 'QRIS'})</span><span>${fmt(paid)}</span></div>
            ${paid > total ? `<div class="flex justify-between text-[#006c49] font-semibold"><span>Kembalian</span><span>${fmt(paid - total)}</span></div>` : ''}`;
    }

    // ============================
    // 7. TABLE MANAGEMENT
    // ============================
    function renderTables() {
        const grid = document.getElementById('table-grid');
        if (!grid) return;
        grid.innerHTML = '';
        tables.forEach(t => {
            const statusClass = t.status === 'occupied' ? 'table-status-occupied' : t.status === 'reserved' ? 'table-status-reserved' : 'table-status-empty';
            const statusColor = t.status === 'occupied' ? 'text-[#ba1a1a]' : t.status === 'reserved' ? 'text-[#7c5800]' : 'text-[#006c49]';
            const icon = t.status === 'occupied' ? 'group' : t.status === 'reserved' ? 'event_seat' : 'chair';
            const colSpan = t.vip ? 'col-span-2' : '';

            let footer = '';
            if (t.status === 'occupied') {
                footer = `<div class="text-xs text-[#475569] mb-0.5">Waktu: ${t.time}</div><div class="font-semibold text-sm text-[#0f172a]">${t.bill}</div>`;
            } else if (t.status === 'reserved') {
                footer = `<div class="text-[11px] font-bold tracking-wider ${statusColor} mb-0.5">${t.guest}</div><div class="text-xs text-[#475569]">${t.time}</div>`;
            } else {
                footer = `<span class="material-symbols-outlined ${statusColor} text-2xl opacity-50 group-hover:opacity-100 transition-opacity">add_circle</span>`;
            }

            const btn = document.createElement('button');
            btn.className = `relative group rounded-2xl p-5 flex flex-col items-center justify-center text-center transition-all duration-300 hover:scale-[1.02] active:scale-[0.98] ${statusClass} glass-panel border ${colSpan}`;
            btn.innerHTML = `
                <span class="text-2xl font-semibold text-[#0f172a] mb-1">${t.id}${t.vip ? ' (VIP)' : ''}</span>
                <div class="flex items-center gap-1.5 mb-3">
                    <span class="material-symbols-outlined ${statusColor} text-sm">${icon}</span>
                    <span class="text-[11px] font-bold tracking-wider ${statusColor}">${t.status === 'occupied' ? `${t.seats} / ${t.seats}` : `${t.seats} KURSI`}</span>
                </div>
                <div class="mt-auto pt-3 border-t border-[#e2e8f0] w-full flex flex-col items-center">${footer}</div>`;
            btn.addEventListener('click', () => {
                if (t.status === 'empty') { t.status = 'occupied'; t.time = '0m'; t.bill = 'Rp 0'; }
                else if (t.status === 'occupied') { t.status = 'empty'; t.time = ''; t.bill = ''; }
                renderTables();
            });
            grid.appendChild(btn);
        });

        // Update table select dropdown
        const select = document.getElementById('table-select');
        if (select) {
            const currentVal = select.value;
            let html = '<option value="" disabled selected>Pilih Meja</option>';
            tables.forEach(t => {
                let statusLabel = '';
                let color = '';
                if (t.status === 'occupied') {
                    statusLabel = '🔴 Terisi';
                    color = '#ba1a1a'; // Red
                } else if (t.status === 'reserved') {
                    statusLabel = '🟠 Reservasi';
                    color = '#7c5800'; // Orange/Brown
                } else {
                    statusLabel = '🟢 Kosong';
                    color = '#006c49'; // Green
                }
                html += `<option value="${t.id}" style="color: ${color}; font-weight: 500;">${t.id} - ${statusLabel}</option>`;
            });
            select.innerHTML = html;
            if (currentVal && tables.find(t => t.id === currentVal)) {
                select.value = currentVal;
            }
        }
    }

    // ============================
    // 8. TRANSACTION HISTORY
    // ============================
    function renderTransactions() {
        const container = document.getElementById('transaction-list');
        if (!container) return;
        let html = `
            <div class="hidden md:grid grid-cols-6 gap-3 px-5 py-3 border-b border-[#e2e8f0] bg-white">
                <div class="col-span-1 text-[11px] font-bold tracking-wider text-[#475569] uppercase">ID Transaksi</div>
                <div class="col-span-1 text-[11px] font-bold tracking-wider text-[#475569] uppercase">Waktu</div>
                <div class="col-span-1 text-[11px] font-bold tracking-wider text-[#475569] uppercase text-right">Total</div>
                <div class="col-span-1 text-[11px] font-bold tracking-wider text-[#475569] uppercase">Metode</div>
                <div class="col-span-1 text-[11px] font-bold tracking-wider text-[#475569] uppercase">Status</div>
                <div class="col-span-1 text-[11px] font-bold tracking-wider text-[#475569] uppercase text-right">Aksi</div>
            </div>
            <div class="flex flex-col bg-white">`;
        transactionHistory.forEach(tx => {
            const statusBg = tx.status === 'completed' ? 'bg-[#006c49]/10 text-[#006c49]' : 'bg-red-100 text-red-600';
            const statusText = tx.status === 'completed' ? 'Selesai' : 'Refund';
            const totalClass = tx.status === 'refunded' ? 'text-[#94a3b8] line-through' : 'text-[#006c49]';
            html += `
                <div class="grid grid-cols-2 md:grid-cols-6 gap-2 md:gap-3 px-5 py-3 items-center border-b border-[#f1f5f9] hover:bg-[#f8fafc] transition-colors">
                    <div class="font-medium text-sm text-[#0f172a]">${tx.id}</div>
                    <div class="text-sm text-[#475569]">${tx.time}</div>
                    <div class="font-semibold text-sm ${totalClass} md:text-right">${fmt(tx.total)}</div>
                    <div class="flex items-center gap-1.5"><span class="material-symbols-outlined text-[#475569] text-sm">${tx.methodIcon}</span><span class="text-sm text-[#0f172a]">${tx.method}</span></div>
                    <div><span class="inline-flex items-center px-2 py-0.5 rounded-full ${statusBg} text-[11px] font-bold tracking-wider">${statusText}</span></div>
                    <div class="flex md:justify-end"><button class="text-[#475569] hover:text-[#006c49] transition-colors flex items-center gap-1 text-sm border border-[#e2e8f0] px-2.5 py-1 rounded-lg hover:border-[#006c49]/50 bg-[#f8fafc]"><span class="material-symbols-outlined text-sm">receipt</span>Struk</button></div>
                </div>`;
        });
        html += '</div>';
        container.innerHTML = html;
    }

    // ============================
    // 9. FINANCIAL REPORTS
    // ============================
    function renderReports() {
        const metrics = document.getElementById('report-metrics');
        const topItems = document.getElementById('top-items-list');
        if (!metrics || !topItems) return;

        metrics.innerHTML = `
            <div class="glass-panel rounded-xl p-5 relative overflow-hidden group">
                <div class="absolute top-0 right-0 p-3 opacity-5 group-hover:opacity-10 transition-opacity"><span class="material-symbols-outlined text-[56px] text-[#006c49]">account_balance_wallet</span></div>
                <div class="flex items-center gap-2 mb-3"><div class="w-7 h-7 rounded-full bg-[#006c49]/10 flex items-center justify-center"><span class="material-symbols-outlined text-[#006c49] text-sm">trending_up</span></div><span class="text-[11px] font-bold tracking-wider text-[#475569] uppercase">Total Pendapatan</span></div>
                <div class="text-3xl font-semibold text-[#0f172a] mb-1">Rp 4.850.000</div>
                <div class="text-sm text-[#006c49] flex items-center gap-1"><span class="material-symbols-outlined text-sm">arrow_upward</span>12.5% dari kemarin</div>
            </div>
            <div class="glass-panel rounded-xl p-5 relative overflow-hidden group">
                <div class="absolute top-0 right-0 p-3 opacity-5 group-hover:opacity-10 transition-opacity"><span class="material-symbols-outlined text-[56px] text-orange-500">receipt_long</span></div>
                <div class="flex items-center gap-2 mb-3"><div class="w-7 h-7 rounded-full bg-orange-100 flex items-center justify-center"><span class="material-symbols-outlined text-orange-600 text-sm">shopping_bag</span></div><span class="text-[11px] font-bold tracking-wider text-[#475569] uppercase">Total Pesanan</span></div>
                <div class="text-3xl font-semibold text-[#0f172a] mb-1">342</div>
                <div class="text-sm text-[#006c49] flex items-center gap-1"><span class="material-symbols-outlined text-sm">arrow_upward</span>5.2% dari kemarin</div>
            </div>
            <div class="glass-panel rounded-xl p-5 relative overflow-hidden group">
                <div class="absolute top-0 right-0 p-3 opacity-5 group-hover:opacity-10 transition-opacity"><span class="material-symbols-outlined text-[56px] text-blue-500">analytics</span></div>
                <div class="flex items-center gap-2 mb-3"><div class="w-7 h-7 rounded-full bg-blue-100 flex items-center justify-center"><span class="material-symbols-outlined text-blue-600 text-sm">calculate</span></div><span class="text-[11px] font-bold tracking-wider text-[#475569] uppercase">Rata-rata Pesanan</span></div>
                <div class="text-3xl font-semibold text-[#0f172a] mb-1">Rp 14.180</div>
                <div class="text-sm text-[#475569] flex items-center gap-1"><span class="material-symbols-outlined text-sm">horizontal_rule</span>Stabil</div>
            </div>`;

        const topData = [
            { name: 'Sate Kambing Premium', orders: 142, pct: 100, color: 'bg-[#006c49]' },
            { name: 'Ayam Geprek Sambal Matah', orders: 98, pct: 70, color: 'bg-[#006c49]/70' },
            { name: 'Nasi Goreng Spesial', orders: 75, pct: 55, color: 'bg-orange-400' },
            { name: 'Es Kopi Gula Aren', orders: 64, pct: 45, color: 'bg-orange-300' },
            { name: 'Es Teh Manis Lemon', orders: 41, pct: 30, color: 'bg-blue-400' },
        ];
        topItems.innerHTML = '';
        topData.forEach(d => {
            topItems.innerHTML += `
                <div>
                    <div class="flex justify-between items-center mb-1">
                        <span class="text-sm font-medium text-[#0f172a]">${d.name}</span>
                        <span class="text-sm text-[#475569]">${d.orders} pesanan</span>
                    </div>
                    <div class="w-full bg-[#f1f5f9] rounded-full h-1.5 overflow-hidden">
                        <div class="${d.color} h-1.5 rounded-full transition-all duration-500" style="width:${d.pct}%"></div>
                    </div>
                </div>`;
        });
    }

    // ============================
    // 10. MENU MANAGEMENT
    // ============================
    function renderMenuManagement() {
        const container = document.getElementById('menu-mgmt-table');
        if (!container) return;
        let html = `
            <div class="hidden md:grid grid-cols-7 gap-3 px-5 py-3 border-b border-[#e2e8f0] bg-white">
                <div class="col-span-2 text-[11px] font-bold tracking-wider text-[#475569] uppercase">Menu</div>
                <div class="col-span-1 text-[11px] font-bold tracking-wider text-[#475569] uppercase">Kategori</div>
                <div class="col-span-1 text-[11px] font-bold tracking-wider text-[#475569] uppercase text-right">Harga</div>
                <div class="col-span-1 text-[11px] font-bold tracking-wider text-[#475569] uppercase text-center">Status</div>
                <div class="col-span-1 text-[11px] font-bold tracking-wider text-[#475569] uppercase text-center">Terjual</div>
                <div class="col-span-1 text-[11px] font-bold tracking-wider text-[#475569] uppercase text-right">Aksi</div>
            </div>
            <div class="flex flex-col bg-white">`;
        products.forEach((p, i) => {
            const sold = [142, 98, 120, 75, 65, 88, 55, 45, 30, 40][i] || 0;
            html += `
                <div class="grid grid-cols-2 md:grid-cols-7 gap-2 md:gap-3 px-5 py-3 items-center border-b border-[#f1f5f9] hover:bg-[#f8fafc] transition-colors">
                    <div class="col-span-2 flex items-center gap-3">
                        <img class="w-10 h-10 rounded-lg object-cover bg-[#f1f5f9]" src="${p.img}" alt="${p.name}"/>
                        <span class="font-medium text-sm text-[#0f172a]">${p.name}</span>
                    </div>
                    <div class="text-sm text-[#475569]">${p.category}</div>
                    <div class="font-semibold text-sm text-[#006c49] md:text-right">${fmt(p.price)}</div>
                    <div class="flex md:justify-center"><span class="inline-flex items-center px-2 py-0.5 rounded-full bg-[#006c49]/10 text-[#006c49] text-[11px] font-bold tracking-wider">Tersedia</span></div>
                    <div class="text-sm text-[#475569] md:text-center">${sold}</div>
                    <div class="flex gap-1.5 md:justify-end">
                        <button data-action="edit" data-id="${p.id}" class="text-[#475569] hover:text-[#006c49] transition-colors p-1.5 rounded-lg hover:bg-[#006c49]/10"><span class="material-symbols-outlined text-lg pointer-events-none">edit</span></button>
                        <button data-action="delete" data-id="${p.id}" class="text-[#475569] hover:text-[#ba1a1a] transition-colors p-1.5 rounded-lg hover:bg-[#ba1a1a]/10"><span class="material-symbols-outlined text-lg pointer-events-none">delete</span></button>
                    </div>
                </div>`;
        });
        html += '</div>';
        container.innerHTML = html;
    }

    // Menu Management Actions (Event Delegation)
    const menuTable = document.getElementById('menu-mgmt-table');
    if (menuTable) {
        menuTable.addEventListener('click', (e) => {
            const btn = e.target.closest('button[data-action]');
            if (!btn) return;
            const action = btn.getAttribute('data-action');
            const id = parseInt(btn.getAttribute('data-id'));
            
            if (action === 'delete') {
                if(confirm('Apakah Anda yakin ingin menghapus menu ini?')) {
                    const idx = products.findIndex(p => p.id === id);
                    if (idx > -1) {
                        products.splice(idx, 1);
                        renderMenuManagement();
                        if (typeof renderCatalog === 'function') renderCatalog(currentCategory);
                    }
                }
            } else if (action === 'edit') {
                const product = products.find(p => p.id === id);
                if (product) {
                    document.getElementById('menu-form-title').textContent = 'Edit Menu';
                    document.getElementById('menu-form-index').value = product.id;
                    document.getElementById('menu-form-name').value = product.name;
                    document.getElementById('menu-form-category').value = product.category;
                    document.getElementById('menu-form-price').value = product.price;
                    openModal(document.getElementById('menu-form-modal'));
                }
            }
        });
    }

    // Menu Modal Logic
    const btnAddMenu = document.getElementById('btn-add-menu');
    const btnCloseMenuForm = document.getElementById('btn-close-menu-form');
    const btnSaveMenuForm = document.getElementById('btn-save-menu-form');
    const menuFormModal = document.getElementById('menu-form-modal');

    if (btnAddMenu && menuFormModal) {
        btnAddMenu.addEventListener('click', () => {
            document.getElementById('menu-form-title').textContent = 'Tambah Menu Baru';
            document.getElementById('menu-form-index').value = '';
            document.getElementById('menu-form-name').value = '';
            document.getElementById('menu-form-category').value = 'Makanan';
            document.getElementById('menu-form-price').value = '';
            openModal(menuFormModal);
        });
    }

    if (btnCloseMenuForm) {
        btnCloseMenuForm.addEventListener('click', () => closeModal(menuFormModal));
    }

    if (btnSaveMenuForm) {
        btnSaveMenuForm.addEventListener('click', () => {
            const id = document.getElementById('menu-form-index').value;
            const name = document.getElementById('menu-form-name').value.trim();
            const category = document.getElementById('menu-form-category').value;
            const price = parseInt(document.getElementById('menu-form-price').value);

            if (!name || isNaN(price) || price < 0) {
                alert('Silakan lengkapi nama dan pastikan harga valid!');
                return;
            }

            if (id) {
                // Edit existing
                const product = products.find(p => p.id === parseInt(id));
                if (product) {
                    product.name = name;
                    product.category = category;
                    product.price = price;
                }
            } else {
                // Add new
                const newId = products.length > 0 ? Math.max(...products.map(p => p.id)) + 1 : 1;
                products.unshift({
                    id: newId,
                    name: name,
                    category: category,
                    price: price,
                    img: 'assets/img/logo.png' // Default placeholder image
                });
            }

            renderMenuManagement();
            if (typeof renderCatalog === 'function') renderCatalog(currentCategory);
            closeModal(menuFormModal);
        });
    }

    // ============================
    // 11. CRM / PELANGGAN
    // ============================
    function renderCRM(filterText = '') {
        const metrics = document.getElementById('crm-metrics');
        const table = document.getElementById('crm-table');
        if (!metrics || !table) return;

        const tierColors = { Platinum: 'bg-purple-100 text-purple-700', Gold: 'bg-yellow-100 text-yellow-700', Silver: 'bg-gray-100 text-gray-600', Bronze: 'bg-orange-100 text-orange-700' };

        const filteredCustomers = customers.filter(c => 
            c.name.toLowerCase().includes(filterText.toLowerCase()) || 
            c.phone.includes(filterText)
        );

        metrics.innerHTML = `
            <div class="glass-panel p-5 rounded-xl"><span class="text-[11px] font-bold tracking-wider text-[#475569] uppercase mb-2 block">Total Member</span><div class="text-3xl font-semibold text-[#0f172a]">${customers.length}</div></div>
            <div class="glass-panel p-5 rounded-xl"><span class="text-[11px] font-bold tracking-wider text-[#475569] uppercase mb-2 block">Aktif Hari Ini</span><div class="text-3xl font-semibold text-[#0f172a]">${customers.filter(c => c.lastVisit === 'Hari ini').length}</div></div>
            <div class="glass-panel p-5 rounded-xl"><span class="text-[11px] font-bold tracking-wider text-[#475569] uppercase mb-2 block">Total Poin Aktif</span><div class="text-3xl font-semibold text-[#0f172a]">${customers.reduce((s,c) => s + c.points, 0).toLocaleString('id-ID')}</div></div>`;

        let html = `
            <div class="hidden md:grid grid-cols-7 gap-3 px-5 py-3 border-b border-[#e2e8f0] bg-white">
                <div class="col-span-2 text-[11px] font-bold tracking-wider text-[#475569] uppercase">Nama</div>
                <div class="col-span-1 text-[11px] font-bold tracking-wider text-[#475569] uppercase">No. HP</div>
                <div class="col-span-1 text-[11px] font-bold tracking-wider text-[#475569] uppercase text-center">Tier</div>
                <div class="col-span-1 text-[11px] font-bold tracking-wider text-[#475569] uppercase text-right">Poin</div>
                <div class="col-span-1 text-[11px] font-bold tracking-wider text-[#475569] uppercase text-center">Kunjungan</div>
                <div class="col-span-1 text-[11px] font-bold tracking-wider text-[#475569] uppercase text-right">Terakhir</div>
            </div>
            <div class="flex flex-col bg-white">`;
            
        if(filteredCustomers.length === 0) {
            html += `<div class="p-8 text-center text-[#94a3b8]">Pelanggan tidak ditemukan.</div>`;
        } else {
            filteredCustomers.forEach(c => {
                const tc = tierColors[c.tier] || 'bg-gray-100 text-gray-600';
                html += `
                    <div class="grid grid-cols-2 md:grid-cols-7 gap-2 md:gap-3 px-5 py-3 items-center border-b border-[#f1f5f9] hover:bg-[#f8fafc] transition-colors">
                        <div class="col-span-2 flex items-center gap-3">
                            <div class="w-9 h-9 rounded-full bg-[#006c49]/10 flex items-center justify-center text-[#006c49] font-bold text-sm shrink-0">${c.name.charAt(0).toUpperCase()}</div>
                            <span class="font-medium text-sm text-[#0f172a] truncate">${c.name}</span>
                        </div>
                        <div class="text-sm text-[#475569]">${c.phone}</div>
                        <div class="flex md:justify-center"><span class="inline-flex items-center px-2 py-0.5 rounded-full ${tc} text-[11px] font-bold tracking-wider">${c.tier}</span></div>
                        <div class="font-semibold text-sm text-[#006c49] md:text-right">${c.points.toLocaleString('id-ID')}</div>
                        <div class="text-sm text-[#475569] md:text-center">${c.visits}x</div>
                        <div class="text-sm text-[#475569] md:text-right">${c.lastVisit}</div>
                    </div>`;
            });
        }
        html += '</div>';
        table.innerHTML = html;
    }

    // CRM Search
    const crmSearch = document.getElementById('crm-search');
    if (crmSearch) {
        crmSearch.addEventListener('input', (e) => renderCRM(e.target.value));
    }

    // CRM Modal Logic
    const btnAddMember = document.getElementById('btn-add-member');
    const btnCloseMember = document.getElementById('btn-close-member');
    const btnSaveMember = document.getElementById('btn-save-member');
    const memberModal = document.getElementById('member-modal');

    if (btnAddMember && memberModal) {
        btnAddMember.addEventListener('click', () => {
            document.getElementById('new-member-name').value = '';
            document.getElementById('new-member-phone').value = '';
            openModal(memberModal);
        });
    }

    if (btnCloseMember) {
        btnCloseMember.addEventListener('click', () => closeModal(memberModal));
    }

    if (btnSaveMember) {
        btnSaveMember.addEventListener('click', () => {
            const name = document.getElementById('new-member-name').value.trim();
            const phone = document.getElementById('new-member-phone').value.trim();
            if (!name || !phone) {
                alert('Silakan lengkapi nama dan nomor handphone!');
                return;
            }
            // Add to customers array
            customers.unshift({
                name: name,
                phone: phone,
                tier: 'Bronze', // Default new member tier
                points: 0,
                visits: 1,
                lastVisit: 'Hari ini'
            });
            renderCRM(crmSearch ? crmSearch.value : '');
            closeModal(memberModal);
        });
    }

    // ============================
    // 12. ORDER TYPE TOGGLE
    // ============================
    const orderTypeBtns = document.querySelectorAll('.order-type-btn');
    orderTypeBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            orderTypeBtns.forEach(b => {
                b.classList.remove('bg-white', 'text-[#0f172a]', 'shadow-sm', 'border', 'border-black/5');
                b.classList.add('text-[#475569]');
            });
            btn.classList.add('bg-white', 'text-[#0f172a]', 'shadow-sm', 'border', 'border-black/5');
            btn.classList.remove('text-[#475569]');
        });
    });

    // ============================
    // INIT - Render everything
    // ============================
    renderProducts();
    renderCart();
    renderTables();
    renderTransactions();
    renderReports();
    renderMenuManagement();
    renderCRM();
});
