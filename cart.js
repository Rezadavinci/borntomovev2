/**
 * BORN TO MOVE - SHARED CART & CHECKOUT ENGINE
 * Mengelola keranjang belanja, voucher diskon, modal checkout, dan penerbitan invoice antar halaman.
 */

const BTM_CART_STORAGE_KEY = 'btm_cart_items_v1';
const BTM_DISCOUNT_STORAGE_KEY = 'btm_applied_discount_v1';

// Inisialisasi state keranjang dari LocalStorage
let btmCart = [];
try {
  const saved = localStorage.getItem(BTM_CART_STORAGE_KEY);
  if (saved) btmCart = JSON.parse(saved);
} catch (e) {
  btmCart = [];
}

let btmDiscount = 0;
try {
  const savedDisc = localStorage.getItem(BTM_DISCOUNT_STORAGE_KEY);
  if (savedDisc) btmDiscount = parseInt(savedDisc, 10) || 0;
} catch (e) {
  btmDiscount = 0;
}

let btmLastOrder = null;

// Simpan state ke LocalStorage
function saveBtmCart() {
  localStorage.setItem(BTM_CART_STORAGE_KEY, JSON.stringify(btmCart));
  localStorage.setItem(BTM_DISCOUNT_STORAGE_KEY, btmDiscount.toString());
  updateBtmCartUI();
}

// Tambah produk ke keranjang
function btmAddToCart(productId, size, quantity = 1) {
  const product = BTM_PRODUCTS.find(p => p.id === parseInt(productId, 10));
  if (!product) return;

  const chosenSize = size || product.sizes[0];
  const cartItemId = `${product.id}-${chosenSize}`;

  const existingIndex = btmCart.findIndex(item => item.cartItemId === cartItemId);
  if (existingIndex > -1) {
    btmCart[existingIndex].quantity += quantity;
  } else {
    btmCart.push({
      cartItemId: cartItemId,
      productId: product.id,
      name: product.name,
      price: product.price,
      size: chosenSize,
      image: product.mainImage,
      quantity: quantity
    });
  }

  saveBtmCart();
  openCartDrawer();
}

// Ubah kuantiti item
function btmUpdateQuantity(cartItemId, delta) {
  const item = btmCart.find(i => i.cartItemId === cartItemId);
  if (!item) return;

  item.quantity += delta;
  if (item.quantity <= 0) {
    btmCart = btmCart.filter(i => i.cartItemId !== cartItemId);
  }
  saveBtmCart();
}

// Hapus item dari keranjang
function btmRemoveItem(cartItemId) {
  btmCart = btmCart.filter(i => i.cartItemId !== cartItemId);
  saveBtmCart();
}

// Hitung total belanja
function btmCalculateTotals() {
  const subtotal = btmCart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
  const total = Math.max(0, subtotal - btmDiscount);
  const totalItems = btmCart.reduce((sum, item) => sum + item.quantity, 0);
  return { subtotal, discount: btmDiscount, total, totalItems };
}

// Terapkan kupon diskon
function btmApplyVoucher() {
  const input = document.getElementById('voucherInput');
  const alertBox = document.getElementById('voucherAlert');
  if (!input || !alertBox) return;

  const code = input.value.trim().toUpperCase();
  const { subtotal } = btmCalculateTotals();

  if (code === "BORNTOMOVE" || code === "BTM10") {
    btmDiscount = Math.round(subtotal * 0.1);
    alertBox.textContent = `✓ Voucher ${code} aktif! Diskon 10% (${formatRupiah(btmDiscount)}) diterapkan.`;
    alertBox.className = "text-[11px] font-semibold text-emerald-600 block";
  } else {
    alertBox.textContent = `✕ Kode voucher tidak valid. Coba gunakan 'BORNTOMOVE'`;
    alertBox.className = "text-[11px] font-semibold text-red-500 block";
  }
  saveBtmCart();
}

// Update tampilan Cart Drawer & Badge
function updateBtmCartUI() {
  const { subtotal, discount, total, totalItems } = btmCalculateTotals();

  // Badges di header
  const badges = document.querySelectorAll('#cartCountBadge, .cart-counter-badge');
  badges.forEach(b => b.textContent = totalItems);

  const drawerCount = document.getElementById('cartDrawerCount');
  if (drawerCount) drawerCount.textContent = totalItems;

  const container = document.getElementById('cartItemsList');
  const checkoutBtn = document.getElementById('btnProceedCheckout');

  if (container) {
    if (btmCart.length === 0) {
      container.innerHTML = `
        <div class="h-64 flex flex-col items-center justify-center text-center text-slate-400 space-y-3">
          <i data-lucide="shopping-bag" class="w-12 h-12 stroke-1"></i>
          <p class="text-sm font-semibold text-slate-600">Keranjang Belanja Masih Kosong</p>
          <p class="text-xs text-slate-400">Pilih sepatu favorit Anda dan rasakan langkah ringannya!</p>
        </div>
      `;
      if (checkoutBtn) {
        checkoutBtn.disabled = true;
        checkoutBtn.classList.add('opacity-50', 'cursor-not-allowed');
      }
    } else {
      container.innerHTML = btmCart.map(item => `
        <div class="flex items-center gap-3 bg-slate-50 p-3 rounded-2xl border border-slate-200">
          <img src="${item.image}" alt="${item.name}" class="w-16 h-16 object-contain bg-white rounded-xl p-1 border">
          <div class="flex-1 min-w-0">
            <h4 class="text-xs font-bold text-slate-800 truncate">${item.name}</h4>
            <div class="text-[11px] text-slate-500 font-semibold mt-0.5">Ukuran: <span class="text-btm-navy font-bold">Size ${item.size}</span></div>
            <div class="text-xs font-extrabold text-btm-orange mt-1">${formatRupiah(item.price)}</div>
          </div>
          
          <div class="flex items-center gap-1.5 bg-white border border-slate-200 rounded-lg p-1">
            <button onclick="btmUpdateQuantity('${item.cartItemId}', -1)" class="w-6 h-6 flex items-center justify-center text-slate-600 hover:bg-slate-100 rounded font-bold text-xs">-</button>
            <span class="w-5 text-center text-xs font-bold text-slate-800">${item.quantity}</span>
            <button onclick="btmUpdateQuantity('${item.cartItemId}', 1)" class="w-6 h-6 flex items-center justify-center text-slate-600 hover:bg-slate-100 rounded font-bold text-xs">+</button>
          </div>

          <button onclick="btmRemoveItem('${item.cartItemId}')" class="text-slate-400 hover:text-red-500 p-1" title="Hapus">
            <i data-lucide="trash-2" class="w-4 h-4"></i>
          </button>
        </div>
      `).join('');

      if (checkoutBtn) {
        checkoutBtn.disabled = false;
        checkoutBtn.classList.remove('opacity-50', 'cursor-not-allowed');
      }
    }
  }

  // Update elemen angka total
  const subtotalEl = document.getElementById('cartSubtotalText');
  const discountEl = document.getElementById('cartDiscountText');
  const totalEl = document.getElementById('cartTotalText');

  if (subtotalEl) subtotalEl.textContent = formatRupiah(subtotal);
  if (discountEl) discountEl.textContent = `- ${formatRupiah(discount)}`;
  if (totalEl) totalEl.textContent = formatRupiah(total);

  if (window.lucide) lucide.createIcons();
}

// Drawer Controls
function toggleCartDrawer() {
  const drawer = document.getElementById('cartDrawer');
  if (!drawer) return;
  if (drawer.classList.contains('translate-x-full')) {
    openCartDrawer();
  } else {
    closeCartDrawer();
  }
}

function openCartDrawer() {
  const drawer = document.getElementById('cartDrawer');
  const backdrop = document.getElementById('cartDrawerBackdrop');
  if (backdrop) backdrop.classList.remove('hidden');
  if (drawer) setTimeout(() => drawer.classList.remove('translate-x-full'), 10);
}

function closeCartDrawer() {
  const drawer = document.getElementById('cartDrawer');
  const backdrop = document.getElementById('cartDrawerBackdrop');
  if (drawer) drawer.classList.add('translate-x-full');
  if (backdrop) setTimeout(() => backdrop.classList.add('hidden'), 300);
}

// Pastikan Checkout Modal & Invoice Modal tersedia di DOM halaman
function ensureModalsExist() {
  if (!document.getElementById('checkoutModalBackdrop')) {
    const modalContainer = document.createElement('div');
    modalContainer.innerHTML = `
      <!-- SHARED CHECKOUT MODAL -->
      <div id="checkoutModalBackdrop" class="fixed inset-0 bg-slate-950/70 backdrop-blur-sm z-50 hidden flex items-center justify-center p-4 overflow-y-auto">
        <div class="bg-white rounded-3xl w-full max-w-2xl shadow-2xl overflow-hidden my-8">
          <div class="px-6 py-4 bg-btm-navy text-white flex items-center justify-between">
            <div class="flex items-center gap-2">
              <i data-lucide="credit-card" class="w-5 h-5 text-btm-orange"></i>
              <h3 class="font-bold text-lg font-sans">Checkout & Pembayaran Langsung</h3>
            </div>
            <button onclick="closeCheckoutModal()" class="text-slate-400 hover:text-white"><i data-lucide="x" class="w-5 h-5"></i></button>
          </div>
          <form id="checkoutForm" onsubmit="handleCheckoutSubmit(event)" class="p-6 sm:p-8 space-y-6 max-h-[80vh] overflow-y-auto">
            <div>
              <h4 class="text-xs font-extrabold text-btm-orange uppercase tracking-wider mb-3">1. Data Penerima Paket</h4>
              <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div><label class="block text-xs font-semibold text-slate-700 mb-1">Nama Lengkap *</label><input type="text" id="buyerName" required placeholder="Bagus Pratama" class="w-full px-3.5 py-2.5 text-xs border rounded-xl"></div>
                <div><label class="block text-xs font-semibold text-slate-700 mb-1">No. WhatsApp *</label><input type="tel" id="buyerPhone" required placeholder="08123456789" class="w-full px-3.5 py-2.5 text-xs border rounded-xl"></div>
                <div class="sm:col-span-2"><label class="block text-xs font-semibold text-slate-700 mb-1">Alamat Lengkap Pengiriman *</label><textarea id="buyerAddress" required rows="2" placeholder="Nama jalan, nomor rumah, kelurahan, kecamatan" class="w-full px-3.5 py-2.5 text-xs border rounded-xl"></textarea></div>
                <div><label class="block text-xs font-semibold text-slate-700 mb-1">Kota / Kabupaten *</label><input type="text" id="buyerCity" required placeholder="Surakarta" class="w-full px-3.5 py-2.5 text-xs border rounded-xl"></div>
                <div><label class="block text-xs font-semibold text-slate-700 mb-1">Kode Pos *</label><input type="text" id="buyerPostal" required placeholder="57139" class="w-full px-3.5 py-2.5 text-xs border rounded-xl"></div>
              </div>
            </div>
            <div class="border-t pt-5">
              <h4 class="text-xs font-extrabold text-btm-orange uppercase tracking-wider mb-3">2. Kurir Pengiriman</h4>
              <div class="grid grid-cols-3 gap-3">
                <label class="border-2 border-btm-orange bg-orange-50/40 p-3 rounded-xl cursor-pointer"><input type="radio" name="shippingCourier" value="JNE" checked> <span class="font-bold text-xs">JNE Reguler</span><div class="text-[10px] text-emerald-600 font-bold mt-1">Gratis</div></label>
                <label class="border p-3 rounded-xl cursor-pointer"><input type="radio" name="shippingCourier" value="SiCepat"> <span class="font-bold text-xs">SiCepat</span><div class="text-[10px] text-emerald-600 font-bold mt-1">Gratis</div></label>
                <label class="border p-3 rounded-xl cursor-pointer"><input type="radio" name="shippingCourier" value="J&T"> <span class="font-bold text-xs">J&T Express</span><div class="text-[10px] text-emerald-600 font-bold mt-1">Gratis</div></label>
              </div>
            </div>
            <div class="border-t pt-5">
              <h4 class="text-xs font-extrabold text-btm-orange uppercase tracking-wider mb-3">3. Metode Pembayaran</h4>
              <div class="space-y-2">
                <label class="border p-3.5 rounded-xl flex items-center justify-between cursor-pointer"><div class="flex items-center gap-3"><input type="radio" name="paymentMethod" value="Transfer Bank BCA" checked><div><div class="font-bold text-xs">BCA Transfer</div><div class="text-[10px] text-slate-500">Manual / M-Banking</div></div></div><span class="text-xs font-bold text-blue-600">BCA</span></label>
                <label class="border p-3.5 rounded-xl flex items-center justify-between cursor-pointer"><div class="flex items-center gap-3"><input type="radio" name="paymentMethod" value="QRIS All Payment"><div><div class="font-bold text-xs">QRIS All Payment</div><div class="text-[10px] text-slate-500">GoPay, ShopeePay, OVO, Dana</div></div></div><span class="text-xs font-bold">QRIS</span></label>
              </div>
            </div>
            <div class="bg-slate-50 p-4 rounded-2xl border space-y-1.5 text-xs">
              <div class="flex justify-between"><span>Total Item:</span><span id="checkoutSummaryItems">0 Pasang</span></div>
              <div class="flex justify-between"><span>Subtotal:</span><span id="checkoutSummarySubtotal">Rp 0</span></div>
              <div class="flex justify-between text-emerald-600"><span>Diskon:</span><span id="checkoutSummaryDiscount">- Rp 0</span></div>
              <div class="flex justify-between"><span>Ongkir:</span><span class="text-emerald-600 font-bold">GRATIS</span></div>
              <div class="flex justify-between text-base font-extrabold text-btm-navy pt-2 border-t"><span>Total Akhir:</span><span id="checkoutSummaryFinal" class="text-btm-orange">Rp 0</span></div>
            </div>
            <button type="submit" class="w-full py-4 bg-btm-orange hover:bg-btm-orangeHover text-white font-extrabold rounded-2xl transition shadow-xl text-sm">
              Konfirmasi Pesanan & Dapatkan Invoice
            </button>
          </form>
        </div>
      </div>

      <!-- SHARED INVOICE MODAL -->
      <div id="invoiceModalBackdrop" class="fixed inset-0 bg-slate-950/80 backdrop-blur-md z-50 hidden flex items-center justify-center p-4 overflow-y-auto">
        <div class="bg-white rounded-3xl w-full max-w-lg shadow-2xl p-6 sm:p-8 text-center space-y-5 my-8">
          <div class="w-16 h-16 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center mx-auto shadow-inner"><i data-lucide="check" class="w-9 h-9 stroke-[3]"></i></div>
          <div>
            <span class="text-xs font-bold text-emerald-600 bg-emerald-50 px-3 py-1 rounded-full uppercase">Transaksi Sukses</span>
            <h3 class="text-2xl font-display text-btm-navy mt-2">PESANAN RESMI TERCATAT!</h3>
            <p class="text-slate-500 text-xs mt-1">Invoice pesanan Anda telah tersimpan di sistem Born to Move.</p>
          </div>
          <div class="bg-slate-50 border rounded-2xl p-4 text-left text-xs space-y-2">
            <div class="flex justify-between pb-2 border-b"><span class="text-slate-500">No. Invoice:</span><span id="invOrderId" class="font-mono font-bold">-</span></div>
            <div class="flex justify-between"><span class="text-slate-500">Penerima:</span><span id="invBuyerName" class="font-bold">-</span></div>
            <div class="flex justify-between"><span class="text-slate-500">Metode Bayar:</span><span id="invPaymentMethod" class="font-bold">-</span></div>
            <div class="flex justify-between pb-2 border-b"><span class="text-slate-500">Total:</span><span id="invTotalAmount" class="font-extrabold text-btm-orange text-sm">-</span></div>
            <div class="bg-white p-3 rounded-xl border">
              <div class="text-[11px] text-slate-500">Rekening Transfer Resmi:</div>
              <div class="font-bold text-slate-900 text-sm">BCA: 015-888-2024</div>
              <div class="text-xs text-slate-600">a.n. PT BORN TO MOVE INDONESIA</div>
            </div>
          </div>
          <div class="space-y-2 pt-2">
            <button onclick="sendOrderToWhatsApp()" class="w-full py-3.5 bg-emerald-600 hover:bg-emerald-700 text-white font-bold rounded-xl transition flex items-center justify-center gap-2 text-xs shadow-md">
              <i data-lucide="message-circle" class="w-4 h-4"></i>
              <span>Konfirmasi Pesanan ke WhatsApp (0822-2863-4536)</span>
            </button>
            <button onclick="closeInvoiceModal()" class="w-full py-3 bg-slate-100 hover:bg-slate-200 text-slate-800 font-bold rounded-xl transition text-xs">
              Tutup & Kembali
            </button>
          </div>
        </div>
      </div>
    `;
    document.body.appendChild(modalContainer);
    if (window.lucide) lucide.createIcons();
  }
}

// Checkout Modal Controls
function openCheckoutModal() {
  if (btmCart.length === 0) {
    alert("Keranjang Anda masih kosong. Silakan pilih produk terlebih dahulu.");
    return;
  }
  ensureModalsExist();
  closeCartDrawer();

  const { subtotal, discount, total, totalItems } = btmCalculateTotals();
  const summaryItems = document.getElementById('checkoutSummaryItems');
  const summarySubtotal = document.getElementById('checkoutSummarySubtotal');
  const summaryDiscount = document.getElementById('checkoutSummaryDiscount');
  const summaryFinal = document.getElementById('checkoutSummaryFinal');

  if (summaryItems) summaryItems.textContent = `${totalItems} Pasang Produk`;
  if (summarySubtotal) summarySubtotal.textContent = formatRupiah(subtotal);
  if (summaryDiscount) summaryDiscount.textContent = `- ${formatRupiah(discount)}`;
  if (summaryFinal) summaryFinal.textContent = formatRupiah(total);

  const modal = document.getElementById('checkoutModalBackdrop');
  if (modal) modal.classList.remove('hidden');
}

function closeCheckoutModal() {
  const modal = document.getElementById('checkoutModalBackdrop');
  if (modal) modal.classList.add('hidden');
}

// Submit Checkout Form
function handleCheckoutSubmit(event) {
  event.preventDefault();

  const buyerName = document.getElementById('buyerName').value.trim();
  const buyerPhone = document.getElementById('buyerPhone').value.trim();
  const buyerAddress = document.getElementById('buyerAddress').value.trim();
  const buyerCity = document.getElementById('buyerCity').value.trim();
  const buyerPostal = document.getElementById('buyerPostal').value.trim();
  const courierEl = document.querySelector('input[name="shippingCourier"]:checked');
  const paymentEl = document.querySelector('input[name="paymentMethod"]:checked');

  const courier = courierEl ? courierEl.value : 'JNE Reguler';
  const paymentMethod = paymentEl ? paymentEl.value : 'Transfer Bank BCA';

  const { subtotal, discount, total } = btmCalculateTotals();
  const randomOrderId = `#BTM-${new Date().getFullYear()}${String(new Date().getMonth()+1).padStart(2, '0')}${String(new Date().getDate()).padStart(2, '0')}-${Math.floor(1000 + Math.random() * 9000)}`;

  btmLastOrder = {
    orderId: randomOrderId,
    buyerName,
    buyerPhone,
    buyerAddress: `${buyerAddress}, ${buyerCity} ${buyerPostal}`,
    courier,
    paymentMethod,
    items: [...btmCart],
    subtotal,
    discount,
    total
  };

  // Populate Invoice
  const invOrderId = document.getElementById('invOrderId');
  const invBuyerName = document.getElementById('invBuyerName');
  const invPaymentMethod = document.getElementById('invPaymentMethod');
  const invTotalAmount = document.getElementById('invTotalAmount');

  if (invOrderId) invOrderId.textContent = randomOrderId;
  if (invBuyerName) invBuyerName.textContent = buyerName;
  if (invPaymentMethod) invPaymentMethod.textContent = paymentMethod;
  if (invTotalAmount) invTotalAmount.textContent = formatRupiah(total);

  closeCheckoutModal();
  const invoiceModal = document.getElementById('invoiceModalBackdrop');
  if (invoiceModal) invoiceModal.classList.remove('hidden');

  // Kosongkan keranjang setelah order dibuat
  btmCart = [];
  btmDiscount = 0;
  saveBtmCart();
}

function closeInvoiceModal() {
  const invoiceModal = document.getElementById('invoiceModalBackdrop');
  if (invoiceModal) invoiceModal.classList.add('hidden');
}

const BTM_WHATSAPP_NUMBER = "6282228634536";
const BTM_WHATSAPP_URL = "https://wa.me/6282228634536";
const BTM_INSTAGRAM_DM_URL = "https://ig.me/m/caluci.store";
const BTM_INSTAGRAM_PROFILE_URL = "https://www.instagram.com/caluci.store?evlk=MWZ4MjRxaXlyMWV5eA==";
const BTM_INSTAGRAM_URL = BTM_INSTAGRAM_DM_URL;

function sendOrderToWhatsApp() {
  if (!btmLastOrder) {
    window.open(BTM_WHATSAPP_URL, '_blank');
    return;
  }

  const itemsText = btmLastOrder.items.map((i, idx) => 
    `${idx + 1}. ${i.name} (Size: ${i.size}) x${i.quantity} = ${formatRupiah(i.price * i.quantity)}`
  ).join('\n');

  const waMessage = 
`Halo Admin Born to Move, saya ingin konfirmasi pesanan dari website:
No. Invoice: ${btmLastOrder.orderId}

Data Penerima:
Nama: ${btmLastOrder.buyerName}
No. HP: ${btmLastOrder.buyerPhone}
Alamat: ${btmLastOrder.buyerAddress}
Kurir: ${btmLastOrder.courier} (Gratis Ongkir)

Rincian Produk:
${itemsText}

Total Tagihan: ${formatRupiah(btmLastOrder.total)}
Metode Pembayaran: ${btmLastOrder.paymentMethod}

Mohon segera diproses untuk pengiriman. Terima kasih!`;

  try {
    navigator.clipboard.writeText(waMessage);
  } catch (err) {
    // clipboard fallback
  }

  const waUrl = `https://api.whatsapp.com/send?phone=${BTM_WHATSAPP_NUMBER}&text=${encodeURIComponent(waMessage)}`;
  window.open(waUrl, '_blank');
}

// Alias untuk kompatibilitas ke Instagram DM
function sendOrderToInstagram() {
  sendOrderToWhatsApp();
}

// Size Chart Modal
function openSizeChartModal() {
  const modal = document.getElementById('sizeChartModal');
  if (modal) modal.classList.remove('hidden');
}

function closeSizeChartModal() {
  const modal = document.getElementById('sizeChartModal');
  if (modal) modal.classList.add('hidden');
}

// Inisialisasi saat script dimuat
document.addEventListener('DOMContentLoaded', () => {
  updateBtmCartUI();
});
