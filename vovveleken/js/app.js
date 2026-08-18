/* ============================================================
   VovveLeken – applikationslogik
   Varukorg, favoriter, sök, filtrering, kassa, formulär
   ============================================================ */

(function () {
  "use strict";

  const $ = (sel, root = document) => root.querySelector(sel);
  const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));

  const CART_KEY = "vovveleken_cart";
  const FAV_KEY = "vovveleken_favs";
  const NEWS_KEY = "vovveleken_newsletter";
  const DISCOUNT_CODE = "VOVVE10";
  const FREE_SHIPPING_LIMIT = 499;

  const productById = id => PRODUCTS.find(p => p.id === id);
  const formatPrice = n => `${Math.round(n)} kr`;

  function readStore(key, fallback) {
    try {
      const raw = localStorage.getItem(key);
      return raw ? JSON.parse(raw) : fallback;
    } catch (e) {
      return fallback;
    }
  }
  function writeStore(key, value) {
    try { localStorage.setItem(key, JSON.stringify(value)); } catch (e) { /* privat läge */ }
  }

  /* ---------------- Varukorg ---------------- */

  const getCart = () => readStore(CART_KEY, {});
  const setCart = cart => { writeStore(CART_KEY, cart); updateCartBadge(); renderCartDrawer(); document.dispatchEvent(new CustomEvent("cart:changed")); };

  function addToCart(id, qty = 1) {
    const p = productById(id);
    if (!p || p.stock === "out") return;
    const cart = getCart();
    cart[id] = (cart[id] || 0) + qty;
    setCart(cart);
    showToast(`${p.name} har lagts i varukorgen`);
    openCartDrawer();
  }

  function setCartQty(id, qty) {
    const cart = getCart();
    if (qty <= 0) delete cart[id];
    else cart[id] = qty;
    setCart(cart);
  }

  const cartCount = () => Object.values(getCart()).reduce((a, b) => a + b, 0);

  function cartSubtotal() {
    return Object.entries(getCart()).reduce((sum, [id, qty]) => {
      const p = productById(id);
      return p ? sum + p.price * qty : sum;
    }, 0);
  }

  function updateCartBadge() {
    const n = cartCount();
    $$("[data-cart-count]").forEach(el => { el.textContent = n > 0 ? n : ""; });
  }

  /* ---------------- Favoriter ---------------- */

  const getFavs = () => readStore(FAV_KEY, []);
  const isFav = id => getFavs().includes(id);

  function toggleFav(id) {
    let favs = getFavs();
    const p = productById(id);
    if (favs.includes(id)) {
      favs = favs.filter(f => f !== id);
      showToast(`${p ? p.name : "Produkten"} togs bort från favoriter`);
    } else {
      favs.push(id);
      showToast(`${p ? p.name : "Produkten"} sparades som favorit ♥`);
    }
    writeStore(FAV_KEY, favs);
    updateFavBadge();
    $$(`.fav-btn[data-id="${id}"]`).forEach(btn => btn.classList.toggle("active", favs.includes(id)));
    document.dispatchEvent(new CustomEvent("favs:changed"));
  }

  function updateFavBadge() {
    const n = getFavs().length;
    $$("[data-fav-count]").forEach(el => { el.textContent = n > 0 ? n : ""; });
  }

  /* ---------------- Toast ---------------- */

  let toastTimer = null;
  function showToast(msg) {
    let toast = $(".toast");
    if (!toast) {
      toast = document.createElement("div");
      toast.className = "toast";
      toast.setAttribute("role", "status");
      document.body.appendChild(toast);
    }
    toast.textContent = msg;
    toast.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toast.classList.remove("show"), 2600);
  }

  /* ---------------- Ikoner ---------------- */

  const ICONS = {
    heart: '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 21s-7.5-4.9-10-9.5C.5 8 2.5 4.5 6 4.5c2.2 0 3.7 1.2 4.5 2.6l1.5 2.4 1.5-2.4c.8-1.4 2.3-2.6 4.5-2.6 3.5 0 5.5 3.5 4 7-2.5 4.6-10 9.5-10 9.5z"/></svg>',
    cart: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="9" cy="20" r="1.6"/><circle cx="17" cy="20" r="1.6"/><path d="M2.5 3.5h2l2.6 12h10.4l2.3-8.5H6"/></svg>',
    search: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" aria-hidden="true"><circle cx="10.5" cy="10.5" r="6.5"/><path d="M20.5 20.5l-5-5"/></svg>'
  };

  /* ---------------- Produktkort ---------------- */

  function starsHtml(rating) {
    const pct = Math.max(0, Math.min(100, (rating / 5) * 100));
    return `<span class="stars" aria-hidden="true"><span class="stars-fill" style="width:${pct}%"></span></span>`;
  }

  const BADGE_LABELS = { bastsaljare: "Bästsäljare", nyhet: "Nyhet", favorit: "Kundfavorit" };

  function productCard(p) {
    const stock = STOCK_LABELS[p.stock];
    const soldOut = p.stock === "out";
    const badges = (p.badges || []).map(b => `<span class="pbadge pbadge-${b}">${BADGE_LABELS[b] || b}</span>`).join("");
    const ratingText = String(p.rating).replace(".", ",");
    return `
    <article class="product-card" data-id="${p.id}">
      <div class="badge-row">${badges}</div>
      <button class="fav-btn ${isFav(p.id) ? "active" : ""}" data-id="${p.id}" type="button"
        aria-label="${isFav(p.id) ? "Ta bort" : "Spara"} ${p.name} som favorit">${ICONS.heart}</button>
      <button class="product-media" type="button" data-open-product="${p.id}" aria-label="Visa mer om ${p.name}">
        ${productArt(p, { decorative: true })}
      </button>
      <div class="product-body">
        <h3 class="product-name"><button type="button" data-open-product="${p.id}">${p.name}</button></h3>
        <span class="rating">${starsHtml(p.rating)} ${ratingText} <span aria-hidden="true">·</span> ${p.reviews} omdömen</span>
        <p class="product-desc">${p.desc}</p>
        <div class="product-meta">
          <span class="chip">${p.material}</span>
          <span class="chip">${p.sizes.map(s => SIZE_LABELS[s].replace(" hund", "")).join(" · ")}</span>
        </div>
        <span class="stock ${stock.cls}">${stock.text}</span>
        <div class="product-foot">
          <span class="price">${formatPrice(p.price)}</span>
          <button class="btn btn-primary btn-small" type="button" data-add-to-cart="${p.id}" ${soldOut ? "disabled" : ""}>
            ${soldOut ? "Slut i lager" : "Lägg i varukorgen"}
          </button>
        </div>
      </div>
    </article>`;
  }

  function renderProductGrid(el, products, emptyMsg) {
    if (!el) return;
    if (!products.length) {
      el.innerHTML = `
        <div class="empty-state" style="grid-column:1/-1">
          <svg viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
            <circle cx="100" cy="100" r="88" fill="#f3ead7"/>
            <circle cx="78" cy="90" r="8" fill="#3b3228"/><circle cx="122" cy="90" r="8" fill="#3b3228"/>
            <path d="M75 130c14-10 36-10 50 0" stroke="#3b3228" stroke-width="6" fill="none" stroke-linecap="round"/>
          </svg>
          <h3>Inga träffar</h3>
          <p>${emptyMsg || "Vi hittade tyvärr inga produkter som matchar. Prova att rensa något filter."}</p>
        </div>`;
      return;
    }
    el.innerHTML = products.map(productCard).join("");
  }

  /* ---------------- Produktmodal (snabbvy) ---------------- */

  function openProductModal(id) {
    const p = productById(id);
    if (!p) return;
    let modal = $("#productModal");
    if (!modal) {
      modal = document.createElement("dialog");
      modal.id = "productModal";
      modal.className = "product-modal";
      document.body.appendChild(modal);
      modal.addEventListener("click", e => { if (e.target === modal) modal.close(); });
    }
    const stock = STOCK_LABELS[p.stock];
    const soldOut = p.stock === "out";
    const ratingText = String(p.rating).replace(".", ",");
    modal.innerHTML = `
      <div class="product-modal-inner">
        <button class="product-modal-close" type="button" aria-label="Stäng" data-close-modal>✕</button>
        <div class="product-modal-media">${productArt(p)}</div>
        <div>
          <h2 style="margin-bottom:0.2em">${p.name}</h2>
          <span class="rating">${starsHtml(p.rating)} ${ratingText} av 5 · ${p.reviews} omdömen</span>
          <p class="mt-1">${p.longDesc}</p>
          <ul class="spec-list">
            <li><strong>Pris</strong> ${formatPrice(p.price)}</li>
            <li><strong>Storlek</strong> ${p.sizeText}</li>
            <li><strong>Material</strong> ${p.material}</li>
            <li><strong>Lagerstatus</strong> <span class="stock ${stock.cls}">${stock.text}</span></li>
          </ul>
          <button class="btn btn-primary btn-block" type="button" data-add-to-cart="${p.id}" ${soldOut ? "disabled" : ""}>
            ${soldOut ? "Tillfälligt slut" : "Lägg i varukorgen"}
          </button>
        </div>
      </div>`;
    modal.showModal();
  }

  /* ---------------- Varukorgslåda ---------------- */

  function drawerEls() {
    return { drawer: $("#cartDrawer"), backdrop: $("#drawerBackdrop") };
  }

  function openCartDrawer() {
    const { drawer, backdrop } = drawerEls();
    if (!drawer) return;
    renderCartDrawer();
    drawer.hidden = false;
    backdrop.hidden = false;
    requestAnimationFrame(() => drawer.classList.add("open"));
    document.body.style.overflow = "hidden";
  }

  function closeCartDrawer() {
    const { drawer, backdrop } = drawerEls();
    if (!drawer) return;
    drawer.classList.remove("open");
    backdrop.hidden = true;
    document.body.style.overflow = "";
    setTimeout(() => { drawer.hidden = true; }, 250);
  }

  function renderCartDrawer() {
    const drawer = $("#cartDrawer");
    if (!drawer) return;
    const cart = getCart();
    const entries = Object.entries(cart).filter(([id]) => productById(id));
    const subtotal = cartSubtotal();
    const left = FREE_SHIPPING_LIMIT - subtotal;
    const pct = Math.min(100, (subtotal / FREE_SHIPPING_LIMIT) * 100);

    let itemsHtml;
    if (!entries.length) {
      itemsHtml = `
        <div class="cart-empty">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><circle cx="9" cy="20" r="1.6"/><circle cx="17" cy="20" r="1.6"/><path d="M2.5 3.5h2l2.6 12h10.4l2.3-8.5H6"/></svg>
          <p><strong>Varukorgen är tom.</strong><br>Din hund väntar – dags att fylla på med lek!</p>
          <a class="btn btn-primary" href="produkter.html">Handla hundleksaker</a>
        </div>`;
    } else {
      itemsHtml = entries.map(([id, qty]) => {
        const p = productById(id);
        return `
        <div class="cart-item">
          <div class="cart-item-media">${productArt(p, { decorative: true })}</div>
          <div class="cart-item-info">
            <strong>${p.name}</strong>
            <span class="cart-item-price">${formatPrice(p.price)}/st</span>
            <div class="qty-control" aria-label="Antal av ${p.name}">
              <button type="button" data-qty-minus="${id}" aria-label="Minska antal">−</button>
              <span>${qty}</span>
              <button type="button" data-qty-plus="${id}" aria-label="Öka antal">+</button>
            </div>
          </div>
          <div style="text-align:right">
            <div class="cart-item-line-price">${formatPrice(p.price * qty)}</div>
            <button class="cart-item-remove" type="button" data-remove-item="${id}">Ta bort</button>
          </div>
        </div>`;
      }).join("");
    }

    drawer.innerHTML = `
      <div class="cart-drawer-head">
        <h2>Varukorg (${cartCount()})</h2>
        <button class="icon-btn" type="button" data-close-drawer aria-label="Stäng varukorgen">✕</button>
      </div>
      <div class="cart-items">${itemsHtml}</div>
      ${entries.length ? `
      <div class="cart-drawer-foot">
        <div class="cart-total-row"><span>Delsumma</span><span>${formatPrice(subtotal)}</span></div>
        <div class="free-shipping-bar"><i style="width:${pct}%"></i></div>
        <p class="cart-shipping-note">${left > 0
          ? `Handla för ${formatPrice(left)} till så bjuder vi på frakten!`
          : "🎉 Du har fri frakt på din beställning!"}</p>
        <a class="btn btn-primary btn-block" href="kassa.html">Gå till kassan</a>
      </div>` : ""}
    `;
  }

  /* ---------------- Header: meny, sök ---------------- */

  function initHeader() {
    const toggle = $(".menu-toggle");
    const nav = $(".main-nav");
    const backdrop = $("#navBackdrop");
    if (toggle && nav) {
      toggle.addEventListener("click", () => {
        const open = nav.classList.toggle("open");
        toggle.setAttribute("aria-expanded", String(open));
        if (backdrop) backdrop.hidden = !open;
      });
      if (backdrop) backdrop.addEventListener("click", () => {
        nav.classList.remove("open");
        toggle.setAttribute("aria-expanded", "false");
        backdrop.hidden = true;
      });
    }
    updateCartBadge();
    updateFavBadge();
  }

  /* ---------------- Nyhetsbrev ---------------- */

  function initNewsletterForms() {
    $$("form[data-newsletter]").forEach(form => {
      form.addEventListener("submit", e => {
        e.preventDefault();
        const input = $("input[type=email]", form);
        if (!input || !input.value) return;
        writeStore(NEWS_KEY, { email: input.value, date: new Date().toISOString() });
        form.innerHTML = `<div class="newsletter-success">Tack! 🐾 Din rabattkod är <strong>${DISCOUNT_CODE}</strong> – den ger 10&nbsp;% på din första beställning och anges i kassan.</div>`;
      });
    });
  }

  /* ---------------- Startsidan ---------------- */

  function initHome() {
    renderProductGrid($("#bestsellerGrid"), PRODUCTS.filter(p => p.badges.includes("bastsaljare")));
    renderProductGrid($("#newsGrid"), PRODUCTS.filter(p => p.badges.includes("nyhet")));
    renderProductGrid($("#favoritesGrid"), PRODUCTS.filter(p => p.badges.includes("favorit")));
    const catGrid = $("#categoryGrid");
    if (catGrid) {
      catGrid.innerHTML = Object.entries(CATEGORIES).map(([slug, c]) => `
        <a class="category-card" href="produkter.html?kategori=${slug}">
          ${categoryIcon(slug)}
          <strong>${c.name}</strong>
          <span>${c.blurb}</span>
        </a>`).join("");
    }
  }

  /* ---------------- Produktsidan: sök & filter ---------------- */

  function initShop() {
    const grid = $("#productGrid");
    if (!grid) return;

    const params = new URLSearchParams(location.search);
    const state = {
      q: (params.get("q") || "").trim(),
      category: params.get("kategori") || "",
      sizes: new Set(),
      materials: new Set(),
      maxPrice: 300,
      sort: "popular"
    };

    /* Bygg filterpanelen */
    const filterBox = $("#filterBox");
    filterBox.innerHTML = `
      <h2>Filtrera</h2>
      <div class="filter-group">
        <h3>Kategori</h3>
        ${Object.entries(CATEGORIES).map(([slug, c]) => `
          <label class="filter-option">
            <input type="radio" name="f-category" value="${slug}" ${state.category === slug ? "checked" : ""}>
            ${c.name}
            <span class="count">${PRODUCTS.filter(p => p.category === slug).length}</span>
          </label>`).join("")}
        <label class="filter-option">
          <input type="radio" name="f-category" value="" ${state.category === "" ? "checked" : ""}>
          Alla kategorier
          <span class="count">${PRODUCTS.length}</span>
        </label>
      </div>
      <div class="filter-group">
        <h3>Hundstorlek</h3>
        ${Object.entries(SIZE_LABELS).map(([slug, label]) => `
          <label class="filter-option"><input type="checkbox" name="f-size" value="${slug}"> ${label}</label>`).join("")}
      </div>
      <div class="filter-group">
        <h3>Pris</h3>
        <label class="filter-option" for="priceSlider">Max <span class="price-slider-value" id="priceSliderValue">300 kr</span></label>
        <input class="price-slider" id="priceSlider" type="range" min="50" max="300" step="10" value="300">
      </div>
      <div class="filter-group">
        <h3>Material</h3>
        ${MATERIAL_FILTERS.map(m => `
          <label class="filter-option"><input type="checkbox" name="f-material" value="${m.id}"> ${m.label}</label>`).join("")}
      </div>
      <button class="btn btn-ghost btn-small btn-block" type="button" id="clearFilters">Rensa alla filter</button>
    `;

    const searchInput = $("#shopSearch");
    if (searchInput && state.q) searchInput.value = state.q;

    function apply() {
      let list = PRODUCTS.slice();
      if (state.q) {
        const q = state.q.toLowerCase();
        list = list.filter(p =>
          p.name.toLowerCase().includes(q) ||
          p.desc.toLowerCase().includes(q) ||
          p.material.toLowerCase().includes(q) ||
          CATEGORIES[p.category].name.toLowerCase().includes(q));
      }
      if (state.category) list = list.filter(p => p.category === state.category);
      if (state.sizes.size) list = list.filter(p => p.sizes.some(s => state.sizes.has(s)));
      if (state.materials.size) list = list.filter(p => p.materialTags.some(m => state.materials.has(m)));
      list = list.filter(p => p.price <= state.maxPrice);

      switch (state.sort) {
        case "price-asc": list.sort((a, b) => a.price - b.price); break;
        case "price-desc": list.sort((a, b) => b.price - a.price); break;
        case "rating": list.sort((a, b) => b.rating - a.rating); break;
        default: list.sort((a, b) => b.reviews - a.reviews);
      }

      renderProductGrid(grid, list);
      const rc = $("#resultCount");
      if (rc) rc.textContent = `${list.length} ${list.length === 1 ? "produkt" : "produkter"}`;
      renderActiveChips();
      const heading = $("#shopHeading");
      if (heading) {
        heading.textContent = state.q
          ? `Sökresultat för ”${state.q}”`
          : state.category ? CATEGORIES[state.category].name : "Alla hundleksaker";
      }
    }

    function renderActiveChips() {
      const box = $("#activeFilters");
      if (!box) return;
      const chips = [];
      if (state.q) chips.push({ label: `Sök: ${state.q}`, clear: () => { state.q = ""; if (searchInput) searchInput.value = ""; } });
      if (state.category) chips.push({ label: CATEGORIES[state.category].name, clear: () => {
        state.category = "";
        const radio = $('input[name="f-category"][value=""]', filterBox);
        if (radio) radio.checked = true;
      } });
      state.sizes.forEach(s => chips.push({ label: SIZE_LABELS[s], clear: () => {
        state.sizes.delete(s);
        const cb = $(`input[name="f-size"][value="${s}"]`, filterBox);
        if (cb) cb.checked = false;
      } }));
      state.materials.forEach(m => {
        const mat = MATERIAL_FILTERS.find(x => x.id === m);
        chips.push({ label: mat ? mat.label : m, clear: () => {
          state.materials.delete(m);
          const cb = $(`input[name="f-material"][value="${m}"]`, filterBox);
          if (cb) cb.checked = false;
        } });
      });
      if (state.maxPrice < 300) chips.push({ label: `Max ${state.maxPrice} kr`, clear: () => {
        state.maxPrice = 300;
        $("#priceSlider").value = 300;
        $("#priceSliderValue").textContent = "300 kr";
      } });

      box.innerHTML = chips.length
        ? chips.map((c, i) => `<button class="active-filter-chip" type="button" data-chip="${i}">${c.label} ✕</button>`).join("")
        : "";
      $$("[data-chip]", box).forEach(btn => {
        btn.addEventListener("click", () => { chips[Number(btn.dataset.chip)].clear(); apply(); });
      });
    }

    filterBox.addEventListener("change", e => {
      const t = e.target;
      if (t.name === "f-category") state.category = t.value;
      if (t.name === "f-size") t.checked ? state.sizes.add(t.value) : state.sizes.delete(t.value);
      if (t.name === "f-material") t.checked ? state.materials.add(t.value) : state.materials.delete(t.value);
      apply();
    });
    $("#priceSlider").addEventListener("input", e => {
      state.maxPrice = Number(e.target.value);
      $("#priceSliderValue").textContent = `${state.maxPrice} kr`;
      apply();
    });
    $("#clearFilters").addEventListener("click", () => {
      state.q = ""; state.category = ""; state.sizes.clear(); state.materials.clear(); state.maxPrice = 300;
      if (searchInput) searchInput.value = "";
      $$('input[type=checkbox]', filterBox).forEach(cb => { cb.checked = false; });
      const allRadio = $('input[name="f-category"][value=""]', filterBox);
      if (allRadio) allRadio.checked = true;
      $("#priceSlider").value = 300;
      $("#priceSliderValue").textContent = "300 kr";
      apply();
    });

    const searchForm = $("#shopSearchForm");
    if (searchForm) {
      searchForm.addEventListener("submit", e => {
        e.preventDefault();
        state.q = searchInput.value.trim();
        apply();
      });
      searchInput.addEventListener("input", () => {
        state.q = searchInput.value.trim();
        apply();
      });
    }

    const sortSelect = $("#sortSelect");
    if (sortSelect) sortSelect.addEventListener("change", () => { state.sort = sortSelect.value; apply(); });

    const filtersToggle = $("#filtersToggle");
    if (filtersToggle) filtersToggle.addEventListener("click", () => {
      filterBox.classList.toggle("open");
    });

    apply();
  }

  /* ---------------- Favoritsidan ---------------- */

  function initFavoritesPage() {
    const grid = $("#favPageGrid");
    if (!grid) return;
    const render = () => {
      const favs = getFavs().map(productById).filter(Boolean);
      renderProductGrid(grid, favs, "Du har inga sparade favoriter ännu. Klicka på hjärtat på en produkt för att spara den här.");
    };
    document.addEventListener("favs:changed", render);
    render();
  }

  /* ---------------- Kassan ---------------- */

  function initCheckout() {
    const summaryBox = $("#checkoutSummary");
    if (!summaryBox) return;

    let discountApplied = readStore("vovveleken_discount", false) === true;

    function shippingCost() {
      const method = $('input[name="shipping"]:checked');
      const subtotal = cartSubtotal();
      if (!method) return 0;
      if (method.value === "hemleverans") return 89;
      return subtotal >= FREE_SHIPPING_LIMIT ? 0 : 49;
    }

    function render() {
      const cart = getCart();
      const entries = Object.entries(cart).filter(([id]) => productById(id));
      const checkoutForm = $("#checkoutFormWrap");

      if (!entries.length) {
        summaryBox.innerHTML = `
          <h2>Din varukorg</h2>
          <div class="cart-empty">
            <p><strong>Varukorgen är tom.</strong><br>Fyll den med något roligt till din hund!</p>
            <a class="btn btn-primary" href="produkter.html">Handla hundleksaker</a>
          </div>`;
        if (checkoutForm) checkoutForm.style.display = "none";
        return;
      }
      if (checkoutForm) checkoutForm.style.display = "";

      const subtotal = cartSubtotal();
      const discount = discountApplied ? Math.round(subtotal * 0.10) : 0;
      const shipping = shippingCost();
      const total = subtotal - discount + shipping;

      summaryBox.innerHTML = `
        <h2>Din varukorg</h2>
        <div class="cart-items" style="padding:0">
          ${entries.map(([id, qty]) => {
            const p = productById(id);
            return `
            <div class="cart-item">
              <div class="cart-item-media">${productArt(p, { decorative: true })}</div>
              <div class="cart-item-info">
                <strong>${p.name}</strong>
                <span class="cart-item-price">${formatPrice(p.price)}/st</span>
                <div class="qty-control">
                  <button type="button" data-qty-minus="${id}" aria-label="Minska antal">−</button>
                  <span>${qty}</span>
                  <button type="button" data-qty-plus="${id}" aria-label="Öka antal">+</button>
                </div>
              </div>
              <div style="text-align:right">
                <div class="cart-item-line-price">${formatPrice(p.price * qty)}</div>
                <button class="cart-item-remove" type="button" data-remove-item="${id}">Ta bort</button>
              </div>
            </div>`;
          }).join("")}
        </div>
        <div class="discount-form">
          <input type="text" id="discountInput" placeholder="Rabattkod" aria-label="Rabattkod" ${discountApplied ? "disabled value=\"" + DISCOUNT_CODE + "\"" : ""}>
          <button class="btn btn-secondary btn-small" type="button" id="applyDiscount" ${discountApplied ? "disabled" : ""}>
            ${discountApplied ? "Tillagd ✓" : "Lägg till"}
          </button>
        </div>
        <div class="summary-rows">
          <div class="summary-row"><span>Delsumma</span><span>${formatPrice(subtotal)}</span></div>
          ${discount ? `<div class="summary-row"><span class="discount">Rabatt (${DISCOUNT_CODE})</span><span class="discount">−${formatPrice(discount)}</span></div>` : ""}
          <div class="summary-row"><span>Frakt</span><span>${shipping === 0 ? "Fri frakt 🎉" : formatPrice(shipping)}</span></div>
          <div class="summary-row total"><span>Att betala</span><span>${formatPrice(total)}</span></div>
        </div>
        <p style="font-size:0.82rem;color:var(--muted);margin:0">Alla priser inkl. moms. Fri frakt vid köp över ${FREE_SHIPPING_LIMIT} kr (gäller ombud).</p>
      `;

      const applyBtn = $("#applyDiscount");
      if (applyBtn) applyBtn.addEventListener("click", () => {
        const input = $("#discountInput");
        if (input.value.trim().toUpperCase() === DISCOUNT_CODE) {
          discountApplied = true;
          writeStore("vovveleken_discount", true);
          showToast("Rabattkoden är tillagd – 10 % avdraget!");
        } else {
          showToast("Hoppsan! Den rabattkoden känner vi inte igen.");
          input.value = "";
        }
        render();
      });
    }

    document.addEventListener("cart:changed", render);
    $$('input[name="shipping"], input[name="payment"]').forEach(r => r.addEventListener("change", render));

    const form = $("#checkoutForm");
    if (form) form.addEventListener("submit", e => {
      e.preventDefault();
      if (!form.reportValidity()) return;
      if (cartCount() === 0) { showToast("Varukorgen är tom."); return; }
      const orderNo = "VL-" + String(Date.now()).slice(-6);
      const firstName = ($("#coFirstName") || {}).value || "";
      setCart({});
      writeStore("vovveleken_discount", false);
      $("#checkoutLayout").innerHTML = `
        <div class="order-confirmation" style="grid-column:1/-1">
          <svg viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
            <circle cx="100" cy="100" r="88" fill="#e4efd9"/>
            <circle cx="100" cy="100" r="62" fill="#6fa05e"/>
            <path d="M72 102l18 18 38-40" stroke="#fff" stroke-width="12" fill="none" stroke-linecap="round" stroke-linejoin="round"/>
          </svg>
          <h1>Tack för din beställning${firstName ? ", " + firstName : ""}!</h1>
          <span class="order-number">Ordernummer ${orderNo}</span>
          <p>En orderbekräftelse är på väg till din e-post. Vi packar paketet med omsorg (och en och annan svansviftning) och skickar det inom 24 timmar på vardagar.</p>
          <a class="btn btn-primary mt-1" href="produkter.html">Fortsätt handla</a>
        </div>`;
      window.scrollTo({ top: 0, behavior: "smooth" });
    });

    render();
  }

  /* ---------------- Kontaktformulär ---------------- */

  function initContactForm() {
    const form = $("#contactForm");
    if (!form) return;
    form.addEventListener("submit", e => {
      e.preventDefault();
      if (!form.reportValidity()) return;
      const wrap = form.parentElement;
      const success = document.createElement("div");
      success.className = "form-success";
      success.innerHTML = "Tack för ditt meddelande! 🐾 Vi svarar normalt inom 24 timmar på vardagar.";
      wrap.insertBefore(success, form);
      form.reset();
      success.scrollIntoView({ behavior: "smooth", block: "center" });
    });
  }

  /* ---------------- Global klickhantering ---------------- */

  document.addEventListener("click", e => {
    const add = e.target.closest("[data-add-to-cart]");
    if (add) { addToCart(add.dataset.addToCart); return; }

    const fav = e.target.closest(".fav-btn");
    if (fav) { toggleFav(fav.dataset.id); return; }

    const open = e.target.closest("[data-open-product]");
    if (open) { openProductModal(open.dataset.openProduct); return; }

    const closeModal = e.target.closest("[data-close-modal]");
    if (closeModal) { const m = $("#productModal"); if (m) m.close(); return; }

    const cartToggle = e.target.closest("[data-open-cart]");
    if (cartToggle) { openCartDrawer(); return; }

    const closeDrawer = e.target.closest("[data-close-drawer]");
    if (closeDrawer) { closeCartDrawer(); return; }

    const minus = e.target.closest("[data-qty-minus]");
    if (minus) { const id = minus.dataset.qtyMinus; setCartQty(id, (getCart()[id] || 1) - 1); return; }

    const plus = e.target.closest("[data-qty-plus]");
    if (plus) { const id = plus.dataset.qtyPlus; setCartQty(id, (getCart()[id] || 0) + 1); return; }

    const remove = e.target.closest("[data-remove-item]");
    if (remove) { setCartQty(remove.dataset.removeItem, 0); return; }
  });

  const backdropEl = $("#drawerBackdrop");
  if (backdropEl) backdropEl.addEventListener("click", closeCartDrawer);

  /* ---------------- Init ---------------- */

  document.addEventListener("DOMContentLoaded", () => {
    initHeader();
    initNewsletterForms();
    const page = document.body.dataset.page;
    if (page === "home") initHome();
    if (page === "shop") initShop();
    if (page === "favorites") initFavoritesPage();
    if (page === "checkout") initCheckout();
    if (page === "contact") initContactForm();
    renderCartDrawer();
  });
})();
