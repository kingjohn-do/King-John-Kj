/* ============================================================
   SCRIPT.JS — Logika website King John
   Kamu TIDAK perlu edit file ini untuk mengganti menu/harga/promo.
   Cukup edit config.js. File ini hanya berisi "mesin" website.
   ============================================================ */

const CFG = KING_JOHN_CONFIG;
let state = {
  activeCategory: CFG.categories[0],
  cart: [],           // { cartId, menuId, name, photo, size, unitPrice, qty, fillings, addOns, note }
  appliedVoucher: null
};

const rupiah = (n) => "Rp" + Math.round(n).toLocaleString("id-ID");

/* ---------- INIT ---------- */
document.addEventListener("DOMContentLoaded", () => {
  renderBrand();
  renderPromos();
  renderInfoStrip();
  renderTabs();
  renderMenu();
  renderPayment();
  renderMaps();
  renderHalal();
  renderFooter();
  setupWaFab();
  updateCartUI();
  bindGlobalEvents();
  registerServiceWorker();
});

/* ---------- BRAND ---------- */
function renderBrand(){
  document.getElementById("brandLogo").src = CFG.brand.logo;
  document.getElementById("brandName").textContent = CFG.brand.name;
  document.getElementById("brandTagline").textContent = CFG.brand.tagline;
  document.title = `${CFG.brand.name} — ${CFG.brand.tagline}`;
  document.querySelector('meta[name="theme-color"]').setAttribute("content", CFG.brand.themeColor || "#F5B301");

  const now = new Date();
  const cur = now.getHours() + now.getMinutes()/60;
  const [oh, om] = CFG.contact.openHour.split(":").map(Number);
  const [ch, cm] = CFG.contact.closeHour.split(":").map(Number);
  const open = oh + om/60, close = ch + cm/60;
  const isOpen = cur >= open && cur < close;
  const pill = document.getElementById("statusPill");
  pill.textContent = isOpen ? "● Buka" : "● Tutup";
  pill.style.color = isOpen ? "#7CE68C" : "#FF8A8A";

  const links = document.getElementById("socialLinks");
  const items = [];
  if (CFG.brand.instagram) items.push(`<a href="${CFG.brand.instagram}" target="_blank" rel="noopener">📷 Instagram</a>`);
  if (CFG.brand.tiktok) items.push(`<a href="${CFG.brand.tiktok}" target="_blank" rel="noopener">🎵 TikTok</a>`);
  links.innerHTML = items.join("");
}

/* ---------- PROMO ---------- */
function renderPromos(){
  const track = document.getElementById("promoTrack");
  track.innerHTML = CFG.promos.map(p => `
    <div class="promo-card">
      <img src="${p.image}" alt="${escapeHtml(p.title)}">
      <button class="promo-voucher" onclick="copyVoucher('${p.voucherCode}')">Kode: ${p.voucherCode}</button>
    </div>
  `).join("");
}
function copyVoucher(code){
  navigator.clipboard?.writeText(code).catch(()=>{});
  document.getElementById("cartOverlay").classList.add("open");
  document.getElementById("voucherInput").value = code;
  document.getElementById("voucherMsg").textContent = `Kode "${code}" disalin ke kotak voucher. Tekan "Pakai" untuk menerapkan.`;
  document.getElementById("voucherMsg").className = "voucher-msg ok";
}

/* ---------- INFO STRIP ---------- */
function renderInfoStrip(){
  document.getElementById("deliveryText").textContent = CFG.delivery.active ? CFG.delivery.text : "Ambil langsung di outlet.";
  document.getElementById("outletShort").textContent = CFG.outlet.address;
  document.getElementById("mapsQuickBtn").addEventListener("click", () => window.open(CFG.outlet.mapsShareUrl, "_blank"));
}

/* ---------- TABS ---------- */
function renderTabs(){
  const tabs = document.getElementById("tabs");
  tabs.innerHTML = CFG.categories.map(c =>
    `<button class="tab-btn ${c===state.activeCategory?'active':''}" data-cat="${escapeHtml(c)}">${escapeHtml(c)}</button>`
  ).join("");
  tabs.querySelectorAll(".tab-btn").forEach(btn=>{
    btn.addEventListener("click", () => {
      state.activeCategory = btn.dataset.cat;
      renderTabs();
      renderMenu();
    });
  });
}

/* ---------- MENU GRID ---------- */
function renderMenu(){
  const grid = document.getElementById("menuGrid");
  const items = CFG.menu.filter(m => m.category === state.activeCategory);
  grid.innerHTML = items.map(m => `
    <div class="menu-card" onclick="openMenuModal('${m.id}')">
      <img src="${m.photo}" alt="${escapeHtml(m.name)}">
      <div class="menu-card-body">
        <h3>${escapeHtml(m.name)}</h3>
        <p class="desc">${escapeHtml(m.description)}</p>
        <div class="menu-card-price">Mulai ${rupiah(m.basePrice)}</div>
      </div>
      <button class="menu-card-add" aria-label="Tambah">+</button>
    </div>
  `).join("") || `<p style="grid-column:1/-1;text-align:center;color:#999;padding:30px 0;">Belum ada menu di kategori ini.</p>`;
}

/* ---------- MENU DETAIL MODAL ---------- */
let modalState = null;

function openMenuModal(menuId){
  const item = CFG.menu.find(m => m.id === menuId);
  if (!item) return;
  modalState = {
    item,
    size: item.noSize ? null : CFG.sizes[0].code,
    fillings: item.noSize ? [] : [...CFG.fillingOptions],
    addOns: [],
    note: [],
    qty: 1
  };
  renderMenuModal();
  document.getElementById("menuModalOverlay").classList.add("open");
}

function renderMenuModal(){
  const { item, size, fillings, addOns, note, qty } = modalState;
  const sizeObj = item.noSize ? null : CFG.sizes.find(s => s.code === size);
  const unit = calcUnitPrice();

  document.getElementById("menuModal").innerHTML = `
    <button class="modal-close" onclick="closeMenuModal()">✕</button>
    <img class="modal-img" src="${item.photo}" alt="${escapeHtml(item.name)}">
    <h2>${escapeHtml(item.name)}</h2>
    <p class="desc">${escapeHtml(item.description)}</p>

    ${item.noSize ? "" : `
    <div class="opt-group">
      <h4>Pilih Ukuran</h4>
      <div class="opt-list" id="sizeOpts">
        ${CFG.sizes.map(s => `<div class="opt-chip size ${s.code===size?'selected':''}" onclick="setSize('${s.code}')">${s.label} ${s.priceAdd>0? '(+'+rupiah(s.priceAdd)+')':''}</div>`).join("")}
      </div>
    </div>
    <div class="opt-group">
      <h4>Isian (hilangkan yang tidak mau)</h4>
      <div class="opt-list" id="fillingOpts">
        ${CFG.fillingOptions.map(f => `<div class="opt-chip ${fillings.includes(f)?'selected':''}" onclick="toggleFilling('${escapeAttr(f)}')">${f} ${fillings.includes(f)?'✓':'✕'}</div>`).join("")}
      </div>
    </div>
    `}

    <div class="opt-group">
      <h4>Add On (tambah biaya)</h4>
      <div class="opt-list" id="addOnOpts">
        ${CFG.addOns.map(a => `<div class="opt-chip ${addOns.includes(a.name)?'selected':''}" onclick="toggleAddOn('${escapeAttr(a.name)}')">${a.name} (+${rupiah(a.price)})</div>`).join("")}
      </div>
    </div>

    <div class="opt-group">
      <h4>Catatan Khusus</h4>
      <div class="opt-list" id="noteOpts">
        ${CFG.noteOptions.map(n => `<div class="opt-chip ${note.includes(n)?'selected':''}" onclick="toggleNote('${escapeAttr(n)}')">${n}</div>`).join("")}
      </div>
    </div>

    <div class="qty-row">
      <button class="qty-btn" onclick="changeQty(-1)">−</button>
      <span class="qty-val">${qty}</span>
      <button class="qty-btn" onclick="changeQty(1)">+</button>
    </div>

    <div class="modal-footer">
      <div class="modal-price">${rupiah(unit*qty)}</div>
      <button class="btn btn-primary" onclick="addToCart()">Tambah ke Keranjang</button>
    </div>
  `;
}

function calcUnitPrice(){
  const { item, size, addOns } = modalState;
  let price = item.basePrice;
  if (!item.noSize){
    const s = CFG.sizes.find(s => s.code === size);
    price += s.priceAdd;
  }
  addOns.forEach(name => {
    const a = CFG.addOns.find(a => a.name === name);
    if (a) price += a.price;
  });
  return price;
}

function setSize(code){ modalState.size = code; renderMenuModal(); }
function toggleFilling(name){
  const i = modalState.fillings.indexOf(name);
  if (i>-1) modalState.fillings.splice(i,1); else modalState.fillings.push(name);
  renderMenuModal();
}
function toggleAddOn(name){
  const i = modalState.addOns.indexOf(name);
  if (i>-1) modalState.addOns.splice(i,1); else modalState.addOns.push(name);
  renderMenuModal();
}
function toggleNote(name){
  const i = modalState.note.indexOf(name);
  if (i>-1) modalState.note.splice(i,1); else modalState.note.push(name);
  renderMenuModal();
}
function changeQty(d){
  modalState.qty = Math.max(1, modalState.qty + d);
  renderMenuModal();
}
function closeMenuModal(){
  document.getElementById("menuModalOverlay").classList.remove("open");
  modalState = null;
}

function addToCart(){
  const { item, size, fillings, addOns, note, qty } = modalState;
  const unit = calcUnitPrice();
  state.cart.push({
    cartId: Date.now() + Math.random().toString(16).slice(2),
    menuId: item.id,
    name: item.name,
    photo: item.photo,
    size: item.noSize ? null : CFG.sizes.find(s=>s.code===size).label,
    unitPrice: unit,
    qty,
    fillings: item.noSize ? [] : fillings,
    excludedFillings: item.noSize ? [] : CFG.fillingOptions.filter(f=>!fillings.includes(f)),
    addOns: [...addOns],
    note: [...note]
  });
  closeMenuModal();
  updateCartUI();
  document.getElementById("cartOverlay").classList.add("open");
}

/* ---------- CART ---------- */
function updateCartUI(){
  const count = state.cart.reduce((s,i)=>s+i.qty,0);
  const subtotal = state.cart.reduce((s,i)=>s+i.unitPrice*i.qty,0);
  document.getElementById("cartCount").textContent = count;
  document.getElementById("cartTotalMini").textContent = rupiah(subtotal);

  const itemsEl = document.getElementById("cartItems");
  if (!state.cart.length){
    itemsEl.innerHTML = `<div class="cart-empty">Keranjang masih kosong.<br>Yuk pilih menu favoritmu dulu 👀</div>`;
  } else {
    itemsEl.innerHTML = state.cart.map(ci => `
      <div class="cart-item">
        <img src="${ci.photo}" alt="">
        <div class="cart-item-info">
          <h4>${escapeHtml(ci.name)} ${ci.size? '· '+escapeHtml(ci.size):''} x${ci.qty}</h4>
          <small>
            ${ci.excludedFillings && ci.excludedFillings.length ? 'Tanpa: '+ci.excludedFillings.join(", ")+"<br>" : ""}
            ${ci.addOns.length ? 'Add on: '+ci.addOns.join(", ")+"<br>" : ""}
            ${ci.note.length ? 'Catatan: '+ci.note.join(", ") : ""}
          </small>
          <div class="cart-item-price">${rupiah(ci.unitPrice*ci.qty)}</div>
        </div>
        <button class="cart-item-remove" onclick="removeCartItem('${ci.cartId}')">Hapus</button>
      </div>
    `).join("");
  }

  const discount = getDiscountAmount(subtotal);
  document.getElementById("cartSubtotal").textContent = rupiah(subtotal);
  document.getElementById("discountRow").style.display = discount>0 ? "flex" : "none";
  document.getElementById("cartDiscount").textContent = "-"+rupiah(discount);
  document.getElementById("cartTotal").textContent = rupiah(Math.max(0, subtotal-discount));
}

function removeCartItem(cartId){
  state.cart = state.cart.filter(i => i.cartId !== cartId);
  updateCartUI();
}

function getDiscountAmount(subtotal){
  if (!state.appliedVoucher) return 0;
  const promo = CFG.promos.find(p => p.voucherCode === state.appliedVoucher);
  if (!promo) return 0;
  return subtotal * (promo.discountPercent || 0) / 100;
}

/* ---------- EVENTS ---------- */
function bindGlobalEvents(){
  document.getElementById("fabCart").addEventListener("click", () => {
    document.getElementById("cartOverlay").classList.add("open");
  });
  document.getElementById("closeCartBtn").addEventListener("click", () => {
    document.getElementById("cartOverlay").classList.remove("open");
  });
  document.getElementById("cartOverlay").addEventListener("click", (e) => {
    if (e.target.id === "cartOverlay") e.currentTarget.classList.remove("open");
  });
  document.getElementById("menuModalOverlay").addEventListener("click", (e) => {
    if (e.target.id === "menuModalOverlay") closeMenuModal();
  });
  document.getElementById("invoiceOverlay").addEventListener("click", (e) => {
    if (e.target.id === "invoiceOverlay") e.currentTarget.classList.remove("open");
  });

  document.getElementById("applyVoucherBtn").addEventListener("click", () => {
    const code = document.getElementById("voucherInput").value.trim().toUpperCase();
    const msg = document.getElementById("voucherMsg");
    const promo = CFG.promos.find(p => p.voucherCode.toUpperCase() === code);
    if (!code){ msg.textContent=""; state.appliedVoucher=null; updateCartUI(); return; }
    if (promo && promo.discountPercent > 0){
      state.appliedVoucher = promo.voucherCode;
      msg.textContent = `Voucher diterapkan! Diskon ${promo.discountPercent}%.`;
      msg.className = "voucher-msg ok";
    } else if (promo){
      state.appliedVoucher = promo.voucherCode;
      msg.textContent = `Voucher "${promo.voucherCode}" dicatat — ${promo.description}`;
      msg.className = "voucher-msg ok";
    } else {
      state.appliedVoucher = null;
      msg.textContent = "Kode voucher tidak ditemukan.";
      msg.className = "voucher-msg err";
    }
    updateCartUI();
  });

  document.getElementById("checkoutForm").addEventListener("submit", handleCheckout);
}

/* ---------- CHECKOUT + WHATSAPP + INVOICE ---------- */
function handleCheckout(e){
  e.preventDefault();
  if (!state.cart.length){
    alert("Keranjang masih kosong. Silakan pilih menu terlebih dahulu.");
    return;
  }
  const name = document.getElementById("custName").value.trim();
  const phone = document.getElementById("custPhone").value.trim();
  const address = document.getElementById("custAddress").value.trim();
  const orderType = document.querySelector('input[name="orderType"]:checked').value;

  const subtotal = state.cart.reduce((s,i)=>s+i.unitPrice*i.qty,0);
  const discount = getDiscountAmount(subtotal);
  const total = Math.max(0, subtotal - discount);
  const invoiceNo = "KJ" + Date.now().toString().slice(-8);
  const now = new Date();

  const order = { invoiceNo, date: now, name, phone, address, orderType, items:[...state.cart], subtotal, discount, total, voucher: state.appliedVoucher };

  showInvoice(order);
  sendToWhatsApp(order);

  // reset
  state.cart = [];
  state.appliedVoucher = null;
  document.getElementById("voucherInput").value = "";
  document.getElementById("voucherMsg").textContent = "";
  document.getElementById("checkoutForm").reset();
  updateCartUI();
  document.getElementById("cartOverlay").classList.remove("open");
}

function buildOrderText(order){
  let lines = [];
  lines.push(`*PESANAN BARU — ${CFG.brand.name}*`);
  lines.push(`No. Invoice: ${order.invoiceNo}`);
  lines.push(`Tanggal: ${order.date.toLocaleString("id-ID")}`);
  lines.push("");
  lines.push(`Nama: ${order.name}`);
  lines.push(`No. HP: ${order.phone}`);
  lines.push(`Tipe: ${order.orderType}`);
  if (order.orderType === "Delivery") lines.push(`Alamat: ${order.address || "-"}`);
  lines.push("");
  lines.push("*Detail Pesanan:*");
  order.items.forEach((it,idx) => {
    lines.push(`${idx+1}. ${it.name}${it.size? ' ('+it.size+')':''} x${it.qty} — ${rupiah(it.unitPrice*it.qty)}`);
    if (it.excludedFillings && it.excludedFillings.length) lines.push(`   Tanpa: ${it.excludedFillings.join(", ")}`);
    if (it.addOns.length) lines.push(`   Add on: ${it.addOns.join(", ")}`);
    if (it.note.length) lines.push(`   Catatan: ${it.note.join(", ")}`);
  });
  lines.push("");
  lines.push(`Subtotal: ${rupiah(order.subtotal)}`);
  if (order.discount>0) lines.push(`Diskon (${order.voucher}): -${rupiah(order.discount)}`);
  lines.push(`*Total: ${rupiah(order.total)}*`);
  lines.push("");
  lines.push(`Metode Bayar: pilih Cash / QRIS (info di web)`);
  if (order.orderType === "Delivery") lines.push(CFG.delivery.text);
  lines.push("");
  lines.push("Mohon konfirmasi ketersediaan & estimasi waktu ya, terima kasih! 🙏");
  return lines.join("\n");
}

function sendToWhatsApp(order){
  const text = encodeURIComponent(buildOrderText(order));
  const url = `https://wa.me/${CFG.contact.whatsappNumber}?text=${text}`;
  window.open(url, "_blank");
}

function showInvoice(order){
  const rows = order.items.map(it => `
    <tr>
      <td>${escapeHtml(it.name)}${it.size? ' ('+it.size+')':''}<br>
        <small style="color:#999">
          ${it.excludedFillings && it.excludedFillings.length ? 'Tanpa: '+it.excludedFillings.join(", ")+'<br>' : ''}
          ${it.addOns.length ? 'Add on: '+it.addOns.join(", ")+'<br>' : ''}
          ${it.note.length ? 'Catatan: '+it.note.join(", ") : ''}
        </small>
      </td>
      <td style="text-align:center">x${it.qty}</td>
      <td style="text-align:right">${rupiah(it.unitPrice*it.qty)}</td>
    </tr>
  `).join("");

  document.getElementById("invoiceModal").innerHTML = `
    <button class="modal-close" onclick="document.getElementById('invoiceOverlay').classList.remove('open')">✕</button>
    <h2>Invoice Pesanan</h2>
    <div class="inv-header">
      <p><strong>${CFG.brand.name}</strong> — ${CFG.brand.tagline}</p>
      <p>No. Invoice: ${order.invoiceNo}</p>
      <p>${order.date.toLocaleString("id-ID")}</p>
      <p>${escapeHtml(order.name)} · ${escapeHtml(order.phone)} · ${order.orderType}</p>
    </div>
    <table class="inv-table"><tbody>${rows}</tbody></table>
    <div class="cart-row"><span>Subtotal</span><span>${rupiah(order.subtotal)}</span></div>
    ${order.discount>0 ? `<div class="cart-row"><span>Diskon</span><span>-${rupiah(order.discount)}</span></div>` : ""}
    <div class="inv-total"><span>Total</span><span>${rupiah(order.total)}</span></div>
    <div class="inv-actions">
      <button class="btn btn-outline" onclick="window.print()">Cetak / Simpan PDF</button>
      <button class="btn btn-primary" onclick="document.getElementById('invoiceOverlay').classList.remove('open')">Selesai</button>
    </div>
  `;
  document.getElementById("invoiceOverlay").classList.add("open");
}

/* ---------- PAYMENT ---------- */
function renderPayment(){
  document.getElementById("paymentMethods").innerHTML = CFG.payment.methods.map(m => `<li>${escapeHtml(m)}</li>`).join("");
  document.getElementById("qrisImg").src = CFG.payment.qrisImage;
}

/* ---------- MAPS ---------- */
function renderMaps(){
  document.getElementById("outletAddress").textContent = CFG.outlet.address;
  document.getElementById("mapEmbed").src = CFG.outlet.mapsEmbedUrl;
  document.getElementById("mapsOpenBtn").href = CFG.outlet.mapsShareUrl;
}

/* ---------- HALAL ---------- */
function renderHalal(){
  const block = document.getElementById("halalBlock");
  if (!CFG.halal.show){ block.style.display = "none"; return; }
  document.getElementById("halalLogo").src = CFG.halal.logo;
  document.getElementById("halalNumber").textContent = "No. Sertifikat: " + CFG.halal.number;
}

/* ---------- FOOTER ---------- */
function renderFooter(){
  document.getElementById("footerBrand").textContent = `${CFG.brand.name} · ${CFG.outlet.address}`;
  document.getElementById("footerPhone").textContent = `WhatsApp: ${CFG.contact.displayPhone}`;
}

/* ---------- WA FAB ---------- */
function setupWaFab(){
  const text = encodeURIComponent(`Halo ${CFG.brand.name}, saya mau tanya-tanya soal menu 🙌`);
  document.getElementById("fabWa").href = `https://wa.me/${CFG.contact.whatsappNumber}?text=${text}`;
}

/* ---------- PWA ---------- */
function registerServiceWorker(){
  if ("serviceWorker" in navigator){
    window.addEventListener("load", () => {
      navigator.serviceWorker.register("sw.js").catch(()=>{});
    });
  }
}

/* ---------- HELPERS ---------- */
function escapeHtml(str=""){
  return str.replace(/[&<>"']/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
}
function escapeAttr(str=""){ return str.replace(/'/g, "\\'"); }
