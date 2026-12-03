/**
 * MY STYLE – Interaktion: Slider, Filter, Modal, Anfrageliste, WhatsApp.
 *
 * WhatsApp-Nummer absichtlich nicht im HTML. [PLATZHALTER] unten ersetzen
 * (nur Ziffern, Ländervorwahl ohne +). Die Nummer wird erst beim Klick
 * zur wa.me-URL zusammengesetzt.
 */
(function () {
  "use strict";

  var WA_CC = "49";
  var WA_LOCAL = "0000000000"; /* [PLATZHALTER] Mobilnummer ohne führende 0 */

  var STORAGE_KEY = "mystyle-anfrageliste-v1";
  var catalog = window.MY_STYLE_CATALOG || { products: [], categories: [], sizes: ["XS", "S", "M", "L", "XL"] };

  function waNumber() {
    return String(WA_CC) + String(WA_LOCAL);
  }

  function $(sel, root) {
    return (root || document).querySelector(sel);
  }

  function $all(sel, root) {
    return Array.prototype.slice.call((root || document).querySelectorAll(sel));
  }

  function getProduct(id) {
    var i;
    for (i = 0; i < catalog.products.length; i += 1) {
      if (catalog.products[i].id === id) {
        return catalog.products[i];
      }
    }
    return null;
  }

  function loadCart() {
    try {
      var raw = localStorage.getItem(STORAGE_KEY);
      var data = raw ? JSON.parse(raw) : null;
      if (!data || !Array.isArray(data.items)) {
        return { items: [] };
      }
      return data;
    } catch (e) {
      return { items: [] };
    }
  }

  function saveCart(cart) {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(cart));
    updateBadges();
    renderDrawer();
  }

  function cartCount(cart) {
    return cart.items.reduce(function (sum, item) {
      return sum + (parseInt(item.qty, 10) || 0);
    }, 0);
  }

  function updateBadges() {
    var n = cartCount(loadCart());
    $all("[data-cart-count]").forEach(function (el) {
      el.textContent = String(n);
    });
  }

  function addToCart(productId, size, qty) {
    var cart = loadCart();
    var q = Math.max(1, parseInt(qty, 10) || 1);
    var found = null;
    cart.items.forEach(function (item) {
      if (item.productId === productId && item.size === size) {
        found = item;
      }
    });
    if (found) {
      found.qty = (parseInt(found.qty, 10) || 0) + q;
    } else {
      cart.items.push({ productId: productId, size: size, qty: q });
    }
    saveCart(cart);
    openDrawer();
  }

  function removeItem(productId, size) {
    var cart = loadCart();
    cart.items = cart.items.filter(function (item) {
      return !(item.productId === productId && item.size === size);
    });
    saveCart(cart);
  }

  function updateItemQty(productId, size, qty) {
    var cart = loadCart();
    var q = Math.max(1, parseInt(qty, 10) || 1);
    cart.items.forEach(function (item) {
      if (item.productId === productId && item.size === size) {
        item.qty = q;
      }
    });
    saveCart(cart);
  }

  function clearCart() {
    saveCart({ items: [] });
  }

  function asset(path) {
    return path;
  }

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function productCardHtml(p) {
    var img = p.images[0] || "";
    var alt = (p.imageAlts && p.imageAlts[0]) || p.title;
    return (
      '<article class="product-card" data-id="' +
      escapeHtml(p.id) +
      '">' +
      '<img src="' +
      escapeHtml(asset(img)) +
      '" alt="' +
      escapeHtml(alt) +
      '" width="800" height="1000">' +
      '<div class="product-body">' +
      '<p class="art-no">Art.-Nr. ' +
      escapeHtml(p.articleNumber) +
      "</p>" +
      "<h3>" +
      escapeHtml(p.title) +
      "</h3>" +
      "<p>" +
      escapeHtml(p.shortDescription) +
      "</p>" +
      '<p class="muted">Größen XS – XL</p>' +
      '<p class="price-tag">Preis auf Anfrage (B2B)</p>' +
      '<button type="button" class="btn" data-open-product="' +
      escapeHtml(p.id) +
      '">Details &amp; Größen</button>' +
      "</div></article>"
    );
  }

  function renderFeatured() {
    var root = $("[data-featured-grid]");
    if (!root) {
      return;
    }
    var list = catalog.products.filter(function (p) {
      return p.featured;
    });
    root.innerHTML = list.map(productCardHtml).join("");
  }

  var filterState = { category: "alle", query: "" };

  function renderCollection() {
    var root = $("[data-product-grid]");
    if (!root) {
      return;
    }
    var q = filterState.query.toLowerCase();
    var list = catalog.products.filter(function (p) {
      var catOk = filterState.category === "alle" || p.category === filterState.category;
      var text = (p.title + " " + p.articleNumber + " " + p.shortDescription).toLowerCase();
      var qOk = !q || text.indexOf(q) !== -1;
      return catOk && qOk;
    });
    if (!list.length) {
      root.innerHTML = '<p class="empty">Keine Artikel gefunden. Filter oder Suchbegriff anpassen.</p>';
      return;
    }
    root.innerHTML = list.map(productCardHtml).join("");
  }

  function initFilters() {
    var bar = $("[data-filter-bar]");
    if (!bar) {
      return;
    }
    bar.innerHTML = catalog.categories
      .map(function (c, i) {
        return (
          '<button type="button" class="filter-btn" data-filter="' +
          escapeHtml(c.id) +
          '" aria-pressed="' +
          (i === 0 ? "true" : "false") +
          '">' +
          escapeHtml(c.label) +
          "</button>"
        );
      })
      .join("");
    bar.addEventListener("click", function (e) {
      var btn = e.target.closest("[data-filter]");
      if (!btn) {
        return;
      }
      filterState.category = btn.getAttribute("data-filter");
      $all("[data-filter]", bar).forEach(function (b) {
        b.setAttribute("aria-pressed", b === btn ? "true" : "false");
      });
      renderCollection();
    });
    var search = $("[data-product-search]");
    if (search) {
      search.addEventListener("input", function () {
        filterState.query = search.value.trim();
        renderCollection();
      });
    }
  }

  var modalState = { product: null, imageIndex: 0 };

  function fillSelect(select, values, selected) {
    select.innerHTML = values
      .map(function (v) {
        var sel = v === selected ? " selected" : "";
        return '<option value="' + escapeHtml(v) + '"' + sel + ">" + escapeHtml(v) + "</option>";
      })
      .join("");
  }

  function openModal(id) {
    var p = getProduct(id);
    var modal = $("#product-modal");
    if (!p || !modal) {
      return;
    }
    modalState.product = p;
    modalState.imageIndex = 0;
    $("#modal-title").textContent = p.title;
    $("#modal-art").textContent = "Art.-Nr. " + p.articleNumber;
    $("#modal-desc").textContent = p.description;
    $("#modal-fabric").textContent = p.fabric;
    $("#modal-fit").textContent = p.fit;
    fillSelect($("#modal-size"), p.sizes || catalog.sizes, "M");
    $("#modal-qty").value = "1";
    renderModalGallery();
    modal.hidden = false;
    modal.removeAttribute("hidden");
    document.body.style.overflow = "hidden";
    var closeBtn = $("[data-close-modal]", modal);
    if (closeBtn) {
      closeBtn.focus();
    }
  }

  function closeModal() {
    var modal = $("#product-modal");
    if (!modal) {
      return;
    }
    modal.hidden = true;
    document.body.style.overflow = "";
  }

  function renderModalGallery() {
    var p = modalState.product;
    if (!p) {
      return;
    }
    var main = $("#modal-main-image");
    var thumbs = $("#modal-thumbs");
    var i = modalState.imageIndex;
    main.src = p.images[i];
    main.alt = (p.imageAlts && p.imageAlts[i]) || p.title;
    thumbs.innerHTML = p.images
      .map(function (src, idx) {
        var alt = (p.imageAlts && p.imageAlts[idx]) || p.title;
        return (
          '<button type="button" aria-current="' +
          (idx === i ? "true" : "false") +
          '" data-img-index="' +
          idx +
          '"><img src="' +
          escapeHtml(src) +
          '" alt="' +
          escapeHtml(alt) +
          '"></button>'
        );
      })
      .join("");
  }

  function initModal() {
    var modal = $("#product-modal");
    if (!modal) {
      return;
    }
    document.addEventListener("click", function (e) {
      var openBtn = e.target.closest("[data-open-product]");
      if (openBtn) {
        openModal(openBtn.getAttribute("data-open-product"));
      }
    });
    modal.addEventListener("click", function (e) {
      if (e.target === modal || e.target.closest("[data-close-modal]")) {
        closeModal();
      }
      var thumb = e.target.closest("[data-img-index]");
      if (thumb) {
        modalState.imageIndex = parseInt(thumb.getAttribute("data-img-index"), 10);
        renderModalGallery();
      }
    });
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && !modal.hidden) {
        closeModal();
      }
    });
    var addBtn = $("#modal-add");
    if (addBtn) {
      addBtn.addEventListener("click", function () {
        if (!modalState.product) {
          return;
        }
        addToCart(modalState.product.id, $("#modal-size").value, $("#modal-qty").value);
        closeModal();
      });
    }
  }

  function openDrawer() {
    var drawer = $("#inquiry-drawer");
    var backdrop = $("#drawer-backdrop");
    if (!drawer) {
      return;
    }
    drawer.classList.add("is-open");
    drawer.setAttribute("aria-hidden", "false");
    if (backdrop) {
      backdrop.hidden = false;
    }
    renderDrawer();
  }

  function closeDrawer() {
    var drawer = $("#inquiry-drawer");
    var backdrop = $("#drawer-backdrop");
    if (!drawer) {
      return;
    }
    drawer.classList.remove("is-open");
    drawer.setAttribute("aria-hidden", "true");
    if (backdrop) {
      backdrop.hidden = true;
    }
  }

  function renderDrawer() {
    var list = $("#cart-items");
    if (!list) {
      return;
    }
    var cart = loadCart();
    if (!cart.items.length) {
      list.innerHTML = '<p class="empty">Ihre Anfrageliste ist leer. Fügen Sie Artikel aus der Kollektion hinzu.</p>';
      return;
    }
    list.innerHTML = cart.items
      .map(function (item) {
        var p = getProduct(item.productId);
        if (!p) {
          return "";
        }
        return (
          '<div class="cart-item" data-pid="' +
          escapeHtml(item.productId) +
          '" data-size="' +
          escapeHtml(item.size) +
          '">' +
          '<img src="' +
          escapeHtml(p.images[0]) +
          '" alt="">' +
          "<div><strong>" +
          escapeHtml(p.title) +
          "</strong><br><span class=\"muted\">" +
          escapeHtml(p.articleNumber) +
          " · Größe " +
          escapeHtml(item.size) +
          '</span><br><label>Menge <input type="number" min="1" max="999" value="' +
          escapeHtml(String(item.qty)) +
          '" data-qty-input></label></div>' +
          '<button type="button" class="btn-ghost" data-remove-item>Entfernen</button>' +
          "</div>"
        );
      })
      .join("");
  }

  function initDrawer() {
    var drawer = $("#inquiry-drawer");
    if (!drawer) {
      return;
    }
    $all("[data-open-cart]").forEach(function (btn) {
      btn.addEventListener("click", openDrawer);
    });
    $all("[data-close-cart]").forEach(function (btn) {
      btn.addEventListener("click", closeDrawer);
    });
    var backdrop = $("#drawer-backdrop");
    if (backdrop) {
      backdrop.addEventListener("click", closeDrawer);
    }
    $("#cart-items").addEventListener("click", function (e) {
      var row = e.target.closest(".cart-item");
      if (!row) {
        return;
      }
      if (e.target.closest("[data-remove-item]")) {
        removeItem(row.getAttribute("data-pid"), row.getAttribute("data-size"));
      }
    });
    $("#cart-items").addEventListener("change", function (e) {
      var input = e.target.closest("[data-qty-input]");
      var row = e.target.closest(".cart-item");
      if (!input || !row) {
        return;
      }
      updateItemQty(row.getAttribute("data-pid"), row.getAttribute("data-size"), input.value);
    });
    var clearBtn = $("[data-clear-cart]");
    if (clearBtn) {
      clearBtn.addEventListener("click", function () {
        if (loadCart().items.length && window.confirm("Anfrageliste leeren?")) {
          clearCart();
        }
      });
    }
    var form = $("#inquiry-form");
    if (form) {
      form.addEventListener("submit", function (e) {
        e.preventDefault();
        submitInquiry(form);
      });
    }
  }

  function required(form, name) {
    var el = form.elements[name];
    var val = el ? String(el.value).trim() : "";
    if (!val) {
      el.setAttribute("aria-invalid", "true");
      return "";
    }
    el.removeAttribute("aria-invalid");
    return val;
  }

  function buildWhatsAppUrl(text) {
    return "https://wa.me/" + waNumber() + "?text=" + encodeURIComponent(text);
  }

  function openWhatsApp(text) {
    window.open(buildWhatsAppUrl(text), "_blank", "noopener,noreferrer");
  }

  function submitInquiry(form) {
    var cart = loadCart();
    var err = $("#inquiry-error");
    if (!cart.items.length) {
      err.textContent = "Bitte mindestens einen Artikel auf die Anfrageliste setzen.";
      err.hidden = false;
      return;
    }
    var company = required(form, "company");
    var person = required(form, "person");
    var phone = required(form, "phone");
    var delivery = required(form, "delivery");
    if (!company || !person || !phone || !delivery) {
      err.textContent = "Bitte Firmenname, Ansprechpartner, Telefon und Lieferart ausfüllen.";
      err.hidden = false;
      return;
    }
    err.hidden = true;
    var vat = String(form.elements.vat.value || "").trim() || "nicht angegeben";
    var notes = String(form.elements.notes.value || "").trim() || "keine";
    var lines = [
      "Guten Tag MY STYLE,",
      "",
      "B2B-Großhandelsanfrage (keine Online-Zahlung)",
      "",
      "Firma / Boutique: " + company,
      "Ansprechpartner: " + person,
      "Telefon: " + phone,
      "USt-IdNr.: " + vat,
      "Lieferart: " + delivery,
      "Anmerkungen / Wunschtermin: " + notes,
      "",
      "Artikel:"
    ];
    cart.items.forEach(function (item) {
      var p = getProduct(item.productId);
      if (!p) {
        return;
      }
      lines.push(
        "- Art.-Nr. " + p.articleNumber + " | " + p.title + " | Größe " + item.size + " | Menge " + item.qty
      );
    });
    lines.push("");
    lines.push("Bitte rufen Sie uns zur Abstimmung von Preisen, Mindestmengen, Zahlung und Lieferung zurück.");
    openWhatsApp(lines.join("\n"));
  }

  function initContactForm() {
    var form = $("#contact-form");
    if (!form) {
      return;
    }
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      var err = $("#contact-error");
      var company = required(form, "company");
      var person = required(form, "person");
      var phone = required(form, "phone");
      var message = required(form, "message");
      if (!company || !person || !phone || !message) {
        err.textContent = "Bitte Pflichtfelder ausfüllen (Firma, Ansprechpartner, Telefon, Nachricht).";
        err.hidden = false;
        return;
      }
      err.hidden = true;
      var email = String(form.elements.email.value || "").trim() || "nicht angegeben";
      var text = [
        "Guten Tag MY STYLE,",
        "",
        "Kontaktanfrage (B2B)",
        "",
        "Firma / Boutique: " + company,
        "Ansprechpartner: " + person,
        "Telefon: " + phone,
        "E-Mail: " + email,
        "",
        "Nachricht:",
        message,
        "",
        "Bitte um telefonische Rückmeldung. Es ist keine Online-Zahlung erfolgt."
      ].join("\n");
      openWhatsApp(text);
    });
  }

  function initNav() {
    var toggle = $("[data-nav-toggle]");
    var nav = $("#site-nav");
    if (!toggle || !nav) {
      return;
    }
    toggle.addEventListener("click", function () {
      var open = nav.classList.toggle("is-open");
      toggle.setAttribute("aria-expanded", open ? "true" : "false");
    });
  }

  function initSlider() {
    var root = $("[data-slider]");
    if (!root) {
      return;
    }
    var track = $(".slides", root);
    var slides = $all(".slide", root);
    var dots = $(".slider-dots", root);
    var index = 0;
    var startX = 0;
    var deltaX = 0;

    function go(i) {
      index = (i + slides.length) % slides.length;
      track.style.transform = "translateX(" + -index * 100 + "%)";
      $all("button", dots).forEach(function (d, n) {
        d.setAttribute("aria-current", n === index ? "true" : "false");
      });
    }

    dots.innerHTML = slides
      .map(function (_, i) {
        return '<button type="button" aria-label="Folie ' + (i + 1) + '"></button>';
      })
      .join("");

    $("[data-prev]", root).addEventListener("click", function () {
      go(index - 1);
    });
    $("[data-next]", root).addEventListener("click", function () {
      go(index + 1);
    });
    dots.addEventListener("click", function (e) {
      var buttons = $all("button", dots);
      var i = buttons.indexOf(e.target);
      if (i >= 0) {
        go(i);
      }
    });

    track.addEventListener(
      "touchstart",
      function (e) {
        startX = e.changedTouches[0].clientX;
        deltaX = 0;
      },
      { passive: true }
    );
    track.addEventListener(
      "touchmove",
      function (e) {
        deltaX = e.changedTouches[0].clientX - startX;
      },
      { passive: true }
    );
    track.addEventListener(
      "touchend",
      function () {
        if (deltaX > 50) {
          go(index - 1);
        } else if (deltaX < -50) {
          go(index + 1);
        }
      },
      { passive: true }
    );

    go(0);
  }

  function initYear() {
    $all("[data-year]").forEach(function (el) {
      el.textContent = String(new Date().getFullYear());
    });
  }

  document.addEventListener("DOMContentLoaded", function () {
    initYear();
    initNav();
    initSlider();
    renderFeatured();
    initFilters();
    renderCollection();
    initModal();
    initDrawer();
    initContactForm();
    updateBadges();
    renderDrawer();
  });
})();
