/* =========================================================
   STORE CONFIGURATION: Edit for each client
========================================================= */
const CONFIG = {
  whatsappNumber: "2348140987265",
  storeName: "Mfon Boutique",
  orderGreeting: "Hello Mfon Boutique (sample demo), I would like to place an order:",
  generalGreeting: "Hello Mfon Boutique (sample demo), I have an inquiry about your collection."
};

/* =========================================================
   PRODUCT CATALOG
   - cat: Clothes, Kids, Bags, or Perfumes
   - icon: fallback vector icon (dress, trousers, bag, perfume)
   - img: product photo URL or local path (e.g. "images/dress.jpg")
   - badge: optional label ("New", "Bestseller", "Combo")
========================================================= */
const PRODUCTS = [
  {
    id: "p1",
    name: "Floral Wrap Dress",
    cat: "Clothes",
    price: 18000,
    icon: "dress",
    tone: "#F6E4EA",
    ink: "#7D2443",
    note: "Sizes 8 to 18",
    badge: "New",
    img: "https://images.unsplash.com/photo-1572804013309-59a88b7e92f1?auto=format&fit=crop&w=700&q=80"
  },
  {
    id: "p2",
    name: "Ankara Two-Piece Set",
    cat: "Clothes",
    price: 25000,
    icon: "dress",
    tone: "#F5EAD4",
    ink: "#6E471B",
    note: "Tailored to your size",
    img: "https://images.unsplash.com/photo-1589156280159-27698a70f29e?auto=format&fit=crop&w=700&q=80"
  },
  {
    id: "p3",
    name: "Satin Evening Gown",
    cat: "Clothes",
    price: 32000,
    icon: "dress",
    tone: "#EAE2F2",
    ink: "#43265E",
    note: "Wine, black, emerald",
    img: "https://images.unsplash.com/photo-1566174053879-31528523f8ae?auto=format&fit=crop&w=700&q=80"
  },
  {
    id: "p4",
    name: "Kids Luxury Cargo Trousers",
    cat: "Kids",
    price: 15000,
    icon: "trousers",
    tone: "#E2EBE0",
    ink: "#2F4F2B",
    note: "Ages 3 to 10 • Six shades",
    img: "https://images.unsplash.com/photo-1519238263530-99bdd11df2ea?auto=format&fit=crop&w=700&q=80"
  },
  {
    id: "p5",
    name: "Kids Classic Denim Set",
    cat: "Kids",
    price: 14000,
    icon: "trousers",
    tone: "#DFE7F2",
    ink: "#233C5E",
    note: "Ages 2 to 8",
    img: "https://images.unsplash.com/photo-1518831959646-742c3a14ebf7?auto=format&fit=crop&w=700&q=80"
  },
  {
    id: "p6",
    name: "Structured Leather Handbag",
    cat: "Bags",
    price: 22000,
    icon: "bag",
    tone: "#EFE3D8",
    ink: "#5C381E",
    note: "Black, cognac, nude",
    badge: "Bestseller",
    img: "https://images.unsplash.com/photo-1584917865442-de89df76afd3?auto=format&fit=crop&w=700&q=80"
  },
  {
    id: "p7",
    name: "Mini Crossbody Bag",
    cat: "Bags",
    price: 12000,
    icon: "bag",
    tone: "#F6E4EA",
    ink: "#4A192C",
    note: "Fits phone & cardholder",
    img: "https://images.unsplash.com/photo-1548036328-c9fa89d128fa?auto=format&fit=crop&w=700&q=80"
  },
  {
    id: "p8",
    name: "Executive Work Tote",
    cat: "Bags",
    price: 19500,
    icon: "bag",
    tone: "#DFECEA",
    ink: "#1F4B46",
    note: "Fits up to 14-inch laptop",
    img: "https://images.unsplash.com/photo-1591561954557-26941169b49e?auto=format&fit=crop&w=700&q=80"
  },
  {
    id: "p9",
    name: "Perfume & Body Spray Duo",
    cat: "Perfumes",
    price: 8000,
    icon: "perfume",
    tone: "#EDE2F2",
    ink: "#592866",
    note: "Rose & velvet editions",
    badge: "Combo",
    img: "https://images.unsplash.com/photo-1541643600914-78b084683601?auto=format&fit=crop&w=700&q=80"
  },
  {
    id: "p10",
    name: "Concentrated Oil Perfume",
    cat: "Perfumes",
    price: 6500,
    icon: "perfume",
    tone: "#F5EAD4",
    ink: "#6E471B",
    note: "Long-lasting • 12ml",
    img: "https://images.unsplash.com/photo-1594035910387-fea47794261f?auto=format&fit=crop&w=700&q=80"
  },
  {
    id: "p11",
    name: "Pocket Fragrance Trio",
    cat: "Perfumes",
    price: 5000,
    icon: "perfume",
    tone: "#F6E4EA",
    ink: "#7D2443",
    note: "Three travel atomizers",
    img: "https://images.unsplash.com/photo-1592945403244-b3fbafd7f539?auto=format&fit=crop&w=700&q=80"
  },
  {
    id: "p12",
    name: "Antiperspirant Roll-On Pack",
    cat: "Perfumes",
    price: 3500,
    icon: "perfume",
    tone: "#DFE7F2",
    ink: "#233C5E",
    note: "Twin pack (2 × 50ml)",
    img: "https://images.unsplash.com/photo-1616949755610-8c9bbc08f138?auto=format&fit=crop&w=700&q=80"
  }
];

/* =========================================================
   APPLICATION LOGIC
========================================================= */
const ICONS = {
  dress:    '<path d="M40 12h6l4 9 4-9h6l3 28 12 48H25l12-48z" fill="currentColor"/><path d="M34 48h32" stroke="#fff" stroke-opacity=".45" stroke-width="3"/>',
  trousers: '<path d="M30 12h40l4 76H55l-5-44-5 44H26z" fill="currentColor"/><path d="M30 24h40" stroke="#fff" stroke-opacity=".45" stroke-width="3"/>',
  bag:      '<path d="M36 42V32a14 14 0 0 1 28 0v10" fill="none" stroke="currentColor" stroke-width="5" stroke-linecap="round"/><rect x="20" y="40" width="60" height="48" rx="8" fill="currentColor"/><path d="M20 56h60" stroke="#fff" stroke-opacity=".4" stroke-width="3"/>',
  perfume:  '<rect x="40" y="12" width="20" height="14" rx="3" fill="currentColor"/><rect x="44" y="26" width="12" height="9" fill="currentColor" opacity=".7"/><rect x="26" y="35" width="48" height="54" rx="9" fill="currentColor"/><circle cx="50" cy="64" r="9" fill="none" stroke="#fff" stroke-opacity=".55" stroke-width="3"/>'
};

let activeCategory = "All";
const cart = new Map();

const grid = document.getElementById("grid");
const filters = document.getElementById("filters");
const search = document.getElementById("search");

const formatNaira = (amount) => "₦" + amount.toLocaleString("en-NG");
const buildWhatsAppUrl = (text) => `https://wa.me/${CONFIG.whatsappNumber}?text=${encodeURIComponent(text)}`;

function getFallbackSvg(product) {
  return `<svg viewBox="0 0 100 100" aria-hidden="true" style="color:${product.ink}">${ICONS[product.icon] || ICONS.bag}</svg>`;
}

function renderProductCard(product) {
  const fallbackSvg = getFallbackSvg(product);
  const visual = product.img
    ? `<img src="${product.img}" alt="${product.name}" loading="lazy" onerror="this.outerHTML='${fallbackSvg.replace(/"/g, "&quot;")}'">`
    : fallbackSvg;

  const badge = product.badge ? `<span class="badge">${product.badge}</span>` : "";
  const singleOrderMsg = `${CONFIG.orderGreeting}\n• 1× ${product.name} (${formatNaira(product.price)})`;

  return `
    <article class="product-card">
      <div class="thumb" style="background:${product.tone}">
        ${visual}
        ${badge}
      </div>
      <div class="product-body">
        <span class="product-cat">${product.cat}</span>
        <h3>${product.name}</h3>
        <p class="product-note">${product.note}</p>
        <p class="product-price">${formatNaira(product.price)}</p>
        <div class="card-actions">
          <button type="button" class="btn-bag-add" data-add="${product.id}">+ Add to Bag</button>
          <a class="btn-wa-instant" href="${buildWhatsAppUrl(singleOrderMsg)}" target="_blank" rel="noopener" title="Order immediately on WhatsApp">Order</a>
        </div>
      </div>
    </article>
  `;
}

function renderCatalog() {
  const query = search.value.trim().toLowerCase();
  const filtered = PRODUCTS.filter((p) => {
    const matchesCat = activeCategory === "All" || p.cat === activeCategory;
    const matchesSearch = !query || `${p.name} ${p.cat} ${p.note}`.toLowerCase().includes(query);
    return matchesCat && matchesSearch;
  });

  grid.innerHTML = filtered.length
    ? filtered.map(renderProductCard).join("")
    : `<p class="empty-state">No pieces matched your search. Try another category or clear your filter.</p>`;
}

function initFilters() {
  const categories = ["All", ...new Set(PRODUCTS.map((p) => p.cat))];
  filters.innerHTML = categories
    .map((cat) => `<button type="button" class="chip" data-cat="${cat}" aria-pressed="${cat === activeCategory}">${cat}</button>`)
    .join("");

  filters.addEventListener("click", (e) => {
    const btn = e.target.closest(".chip");
    if (!btn) return;
    activeCategory = btn.dataset.cat;
    filters.querySelectorAll(".chip").forEach((c) => c.setAttribute("aria-pressed", String(c === btn)));
    renderCatalog();
  });
}

/* =========================================================
   SHOPPING BAG & DRAWER CONTROLS
========================================================= */
const bagDrawer = document.getElementById("bagDrawer");
const drawerBackdrop = document.getElementById("drawerBackdrop");
const bagItemsEl = document.getElementById("bagItems");
const bagCountEl = document.getElementById("bagCount");
const bagTotalEl = document.getElementById("bagTotal");
const drawerFooterEl = document.getElementById("drawerFooter");

function toggleDrawer(open) {
  bagDrawer.classList.toggle("is-open", open);
  bagDrawer.setAttribute("aria-hidden", String(!open));
  drawerBackdrop.hidden = !open;
}

function updateBagUI() {
  let totalQty = 0;
  let totalPrice = 0;
  const rows = [];

  cart.forEach((qty, id) => {
    const item = PRODUCTS.find((p) => p.id === id);
    if (!item) return;
    totalQty += qty;
    totalPrice += item.price * qty;

    rows.push(`
      <div class="bag-item">
        <div>
          <div class="bag-item-title">${item.name}</div>
          <div class="bag-item-price">${formatNaira(item.price)} each</div>
        </div>
        <div class="qty-controls">
          <button type="button" data-qty-change="-1" data-id="${id}" aria-label="Decrease quantity">−</button>
          <span>${qty}</span>
          <button type="button" data-qty-change="1" data-id="${id}" aria-label="Increase quantity">+</button>
        </div>
      </div>
    `);
  });

  bagCountEl.textContent = totalQty;
  bagTotalEl.textContent = formatNaira(totalPrice);
  drawerFooterEl.hidden = totalQty === 0;
  bagItemsEl.innerHTML = totalQty
    ? rows.join("")
    : `<p class="empty-state">Your shopping bag is empty. Add items from the collection to bundle your order.</p>`;
}

grid.addEventListener("click", (e) => {
  const addBtn = e.target.closest("[data-add]");
  if (!addBtn) return;
  const id = addBtn.dataset.add;
  cart.set(id, (cart.get(id) || 0) + 1);
  updateBagUI();

  const originalText = addBtn.textContent;
  addBtn.textContent = "Added ✓";
  setTimeout(() => { addBtn.textContent = originalText; }, 900);
});

bagItemsEl.addEventListener("click", (e) => {
  const btn = e.target.closest("[data-qty-change]");
  if (!btn) return;
  const id = btn.dataset.id;
  const delta = Number(btn.dataset.qtyChange);
  const nextQty = (cart.get(id) || 0) + delta;

  if (nextQty <= 0) cart.delete(id);
  else cart.set(id, nextQty);
  updateBagUI();
});

document.getElementById("checkoutWhatsAppBtn").addEventListener("click", () => {
  if (!cart.size) return;
  const lines = [CONFIG.orderGreeting, ""];
  let grandTotal = 0;

  cart.forEach((qty, id) => {
    const item = PRODUCTS.find((p) => p.id === id);
    if (!item) return;
    const lineTotal = item.price * qty;
    grandTotal += lineTotal;
    lines.push(`• ${qty}× ${item.name} — ${formatNaira(lineTotal)}`);
  });

  lines.push("", `Estimated Total: ${formatNaira(grandTotal)}`);
  window.open(buildWhatsAppUrl(lines.join("\n")), "_blank", "noopener");
});

document.getElementById("openBagBtn").addEventListener("click", () => toggleDrawer(true));
document.getElementById("closeBagBtn").addEventListener("click", () => toggleDrawer(false));
drawerBackdrop.addEventListener("click", () => toggleDrawer(false));

["headerOrder", "contactOrder", "contactNumber"].forEach((id) => {
  const el = document.getElementById(id);
  if (el) el.href = buildWhatsAppUrl(CONFIG.generalGreeting);
});

document.getElementById("year").textContent = new Date().getFullYear();
search.addEventListener("input", renderCatalog);

initFilters();
renderCatalog();
updateBagUI();
