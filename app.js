(() => {
  "use strict";

  const PRODUCTS = [
    {
      id: "clase-prueba",
      name: "Clase de prueba",
      price: 220,
      sessionsText: "1 sesión",
      duration: "50 minutos",
      validity: "Vigencia propuesta: 7 días",
      tag: "Ideal para comenzar",
      description:
        "Sesión introductoria para conocer el Reformer, ajustar tus resortes y experimentar nuestra dinámica de entrenamiento.",
      requirements: "Calcetines antiderrapantes, ropa cómoda y llegar 10 minutos antes.",
      location: "Santa María la Ribera, Ciudad de México",
      image:
        "https://images.pexels.com/photos/25596678/pexels-photo-25596678/free-photo-of-mujer-deporte-retrato-fitnes.jpeg?auto=compress&cs=tinysrgb&w=1000",
    },
    {
      id: "paquete-inicial",
      name: "Paquete inicial",
      price: 780,
      sessionsText: "4 sesiones",
      duration: "50 minutos por sesión",
      validity: "Vigencia propuesta: 30 días",
      tag: "Ritmo constante",
      description:
        "Pensado para entrenar una vez por semana y construir técnica, control postural y continuidad en tu rutina.",
      requirements: "Calcetines antiderrapantes, ropa cómoda y solicitud previa de horario.",
      location: "Santa María la Ribera, Ciudad de México",
      image:
        "https://images.pexels.com/photos/25599839/pexels-photo-25599839.jpeg?auto=compress&cs=tinysrgb&w=1000",
    },
    {
      id: "paquete-mensual",
      name: "Paquete mensual",
      price: 1500,
      sessionsText: "8 sesiones",
      duration: "50 minutos por sesión",
      validity: "Vigencia propuesta: 45 días",
      tag: "Mayor frecuencia",
      description:
        "Diseñado para quienes entrenan de 2 a 3 veces por semana y buscan progresión sostenida en fuerza y movilidad.",
      requirements: "Calcetines antiderrapantes, ropa cómoda y reserva sujeta a disponibilidad.",
      location: "Santa María la Ribera, Ciudad de México",
      image:
        "https://images.pexels.com/photos/6111606/pexels-photo-6111606.jpeg?auto=compress&cs=tinysrgb&w=1000",
    },
  ];

  // 10 bloques semanales de 50 minutos (6 máquinas: 4 comprometidos, 2 para nuevos clientes)
  const SCHEDULE_BLOCKS = [
    { id: "blk-1", day: "Lunes", time: "07:00 – 07:50", shift: "manana", committed: 4, newSpotsLeft: 2, status: "Disponible" },
    { id: "blk-2", day: "Lunes", time: "19:00 – 19:50", shift: "noche", committed: 4, newSpotsLeft: 0, status: "Completo" },
    { id: "blk-3", day: "Martes", time: "08:00 – 08:50", shift: "manana", committed: 4, newSpotsLeft: 1, status: "Últimos lugares" },
    { id: "blk-4", day: "Martes", time: "18:00 – 18:50", shift: "tarde", committed: 4, newSpotsLeft: 2, status: "Disponible" },
    { id: "blk-5", day: "Miércoles", time: "09:00 – 09:50", shift: "manana", committed: 4, newSpotsLeft: 2, status: "Disponible" },
    { id: "blk-6", day: "Miércoles", time: "20:00 – 20:50", shift: "noche", committed: 4, newSpotsLeft: 1, status: "Últimos lugares" },
    { id: "blk-7", day: "Jueves", time: "17:00 – 17:50", shift: "tarde", committed: 4, newSpotsLeft: 2, status: "Disponible" },
    { id: "blk-8", day: "Viernes", time: "08:00 – 08:50", shift: "manana", committed: 4, newSpotsLeft: 0, status: "Completo" },
    { id: "blk-9", day: "Viernes", time: "18:00 – 18:50", shift: "tarde", committed: 4, newSpotsLeft: 1, status: "Últimos lugares" },
    { id: "blk-10", day: "Sábado", time: "10:00 – 10:50", shift: "manana", committed: 4, newSpotsLeft: 2, status: "Disponible" },
  ];

  const SHIFT_LABELS = {
    manana: "Mañana",
    tarde: "Tarde",
    noche: "Noche",
  };

  const state = {
    cart: [],
    selectedFilter: "todos",
    selectedSlotId: null,
    requests: [],
    checkout: {
      buyerName: "Sofía Mendoza",
      buyerEmail: "sofia.demo@estudionorte.mx",
      paymentMethod: "tarjeta",
    },
  };

  // Helpers
  const $ = (selector) => document.querySelector(selector);
  const $$ = (selector) => Array.from(document.querySelectorAll(selector));
  const formatMXN = (amount) => `$${amount.toLocaleString("es-MX")} MXN`;

  let toastTimer = null;
  function showToast(message) {
    const toast = $("#toast");
    toast.textContent = message;
    toast.hidden = false;
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      toast.hidden = true;
    }, 3000);
  }

  // 1. NAVEGACIÓN MÓVIL
  function initNavigation() {
    const toggle = $("#menu-toggle");
    const nav = $("#main-nav");
    toggle.addEventListener("click", () => {
      const isOpen = nav.classList.toggle("is-open");
      toggle.setAttribute("aria-expanded", String(isOpen));
    });

    $$(".nav-link").forEach((link) => {
      link.addEventListener("click", () => {
        nav.classList.remove("is-open");
        toggle.setAttribute("aria-expanded", "false");
      });
    });
  }

  // 2. CATÁLOGO DE PRODUCTOS
  function renderProducts() {
    const grid = $("#products-grid");
    grid.innerHTML = PRODUCTS.map(
      (product) => `
      <article class="product-card">
        <div class="product-media">
          <img src="${product.image}" alt="${product.name} en Estudio Norte Reformer" loading="lazy" />
          <span class="product-tag">${product.tag}</span>
        </div>
        <div class="product-body">
          <div class="product-top">
            <h3>${product.name}</h3>
            <span class="product-price">${formatMXN(product.price)}</span>
          </div>
          <p class="product-desc">${product.description}</p>
          <ul class="product-specs">
            <li><strong>Sesiones:</strong> ${product.sessionsText}</li>
            <li><strong>Duración:</strong> ${product.duration}</li>
            <li><strong>Vigencia:</strong> ${product.validity.replace("Vigencia propuesta: ", "")}</li>
            <li><strong>Requisitos:</strong> ${product.requirements}</li>
            <li><strong>Ubicación:</strong> ${product.location}</li>
          </ul>
          <div class="product-footer">
            <button type="button" class="btn btn-primary btn-full" data-add-product="${product.id}">
              Comprar
            </button>
          </div>
        </div>
      </article>
    `
    ).join("");

    $$("[data-add-product]").forEach((btn) => {
      btn.addEventListener("click", () => {
        addToCart(btn.dataset.addProduct);
      });
    });
  }

  // 3. CARRITO DE COMPRAS
  function addToCart(productId, openDrawer = true) {
    const product = PRODUCTS.find((p) => p.id === productId);
    if (!product) return;

    const existing = state.cart.find((item) => item.id === productId);
    if (existing) {
      existing.qty += 1;
    } else {
      state.cart.push({ ...product, qty: 1 });
    }

    renderCart();
    showToast(`${product.name} agregado al carrito.`);
    if (openDrawer) openCartDrawer();
  }

  function updateCartQty(productId, delta) {
    const item = state.cart.find((entry) => entry.id === productId);
    if (!item) return;

    item.qty += delta;
    if (item.qty <= 0) {
      state.cart = state.cart.filter((entry) => entry.id !== productId);
    }
    renderCart();
  }

  function removeFromCart(productId) {
    state.cart = state.cart.filter((entry) => entry.id !== productId);
    renderCart();
  }

  function getCartTotals() {
    const count = state.cart.reduce((sum, item) => sum + item.qty, 0);
    const subtotal = state.cart.reduce((sum, item) => sum + item.price * item.qty, 0);
    return { count, subtotal, total: subtotal };
  }

  function renderCart() {
    const { count, subtotal, total } = getCartTotals();
    $("#cart-count").textContent = String(count);
    $("#cart-subtotal").textContent = formatMXN(subtotal);
    $("#cart-total").textContent = formatMXN(total);

    const proceedBtn = $("#proceed-checkout-btn");
    proceedBtn.disabled = state.cart.length === 0;

    const container = $("#cart-items-container");
    if (state.cart.length === 0) {
      container.innerHTML = `
        <div class="cart-empty">
          <p>Tu carrito está vacío.</p>
          <p>Explora nuestros paquetes de Pilates Reformer para comenzar.</p>
        </div>
      `;
      return;
    }

    container.innerHTML = state.cart
      .map(
        (item) => `
      <div class="cart-item">
        <div>
          <div class="cart-item-title">${item.name}</div>
          <div class="cart-item-sub">${item.sessionsText} · ${formatMXN(item.price)} c/u</div>
          <div class="qty-controls">
            <button type="button" class="qty-btn" data-qty-dec="${item.id}" aria-label="Disminuir cantidad de ${item.name}">-</button>
            <span>${item.qty}</span>
            <button type="button" class="qty-btn" data-qty-inc="${item.id}" aria-label="Aumentar cantidad de ${item.name}">+</button>
          </div>
          <div>
            <button type="button" class="remove-btn" data-remove="${item.id}">Eliminar</button>
          </div>
        </div>
        <strong>${formatMXN(item.price * item.qty)}</strong>
      </div>
    `
      )
      .join("");

    $$("[data-qty-dec]").forEach((b) =>
      b.addEventListener("click", () => updateCartQty(b.dataset.qtyDec, -1))
    );
    $$("[data-qty-inc]").forEach((b) =>
      b.addEventListener("click", () => updateCartQty(b.dataset.qtyInc, 1))
    );
    $$("[data-remove]").forEach((b) =>
      b.addEventListener("click", () => removeFromCart(b.dataset.remove))
    );
  }

  function openCartDrawer() {
    $("#cart-backdrop").hidden = false;
    $("#cart-drawer").classList.add("is-open");
    $("#cart-drawer").setAttribute("aria-hidden", "false");
  }

  function closeCartDrawer() {
    $("#cart-backdrop").hidden = true;
    $("#cart-drawer").classList.remove("is-open");
    $("#cart-drawer").setAttribute("aria-hidden", "true");
  }

  function initCartControls() {
    $("#open-cart-btn").addEventListener("click", openCartDrawer);
    $("#close-cart-btn").addEventListener("click", closeCartDrawer);
    $("#cart-backdrop").addEventListener("click", closeCartDrawer);
    $("#proceed-checkout-btn").addEventListener("click", () => {
      closeCartDrawer();
      openCheckoutModal();
    });
  }

  // 4. CHECKOUT SIMULADO
  function openCheckoutModal() {
    if (state.cart.length === 0) return;
    renderCheckoutForm();
    $("#checkout-modal").hidden = false;
  }

  function closeCheckoutModal() {
    $("#checkout-modal").hidden = true;
  }

  function renderCheckoutForm() {
    const { total } = getCartTotals();
    const itemsHtml = state.cart
      .map(
        (item) =>
          `<li>${item.qty} × ${item.name} (${item.sessionsText}) — <strong>${formatMXN(
            item.price * item.qty
          )}</strong></li>`
      )
      .join("");

    $("#checkout-body").innerHTML = `
      <div class="checkout-steps-bar">
        <span class="checkout-step-tag active">1. Resumen</span>
        <span class="checkout-step-tag active">2. Datos ficticios</span>
        <span class="checkout-step-tag active">3. Pago Nube</span>
      </div>

      <div class="checkout-summary-box">
        <strong>Resumen del carrito</strong>
        <ul style="margin: 0.5rem 0; padding-left: 1.15rem;">${itemsHtml}</ul>
        <div>Total a simular: <strong style="color: var(--vino);">${formatMXN(total)}</strong></div>
      </div>

      <form id="checkout-form">
        <div class="form-field">
          <label for="buyer-name">Nombre ficticio del comprador</label>
          <input type="text" id="buyer-name" value="${state.checkout.buyerName}" required />
        </div>
        <div class="form-field">
          <label for="buyer-email">Correo ficticio</label>
          <input type="email" id="buyer-email" value="${state.checkout.buyerEmail}" required />
        </div>

        <fieldset class="question-group" style="margin-bottom: 1rem;">
          <legend>Selecciona método de pago (simulación académica)</legend>
          <label class="payment-option">
            <input type="radio" name="paymentMethod" value="tarjeta" ${
              state.checkout.paymentMethod === "tarjeta" ? "checked" : ""
            } />
            <span>
              <strong>Tarjeta bancaria mediante Pago Nube</strong><br />
              <small style="color: var(--ink-muted);">Simulación visual sin solicitar números reales de tarjeta.</small>
            </span>
          </label>
          <label class="payment-option">
            <input type="radio" name="paymentMethod" value="oxxo" ${
              state.checkout.paymentMethod === "oxxo" ? "checked" : ""
            } />
            <span>
              <strong>Efectivo en OXXO mediante Pago Nube</strong><br />
              <small style="color: var(--ink-muted);">Genera una ficha de demostración académica sin cobro real.</small>
            </span>
          </label>
        </fieldset>

        <div class="checkout-summary-box" id="checkout-final-summary">
          <!-- Resumen final dinámico -->
        </div>

        <button type="submit" class="btn btn-primary btn-full">Finalizar compra</button>
      </form>
    `;

    const updateFinalSummary = () => {
      const method =
        document.querySelector('input[name="paymentMethod"]:checked')?.value || "tarjeta";
      state.checkout.paymentMethod = method;
      const methodLabel =
        method === "tarjeta"
          ? "Tarjeta bancaria mediante Pago Nube"
          : "Efectivo en OXXO mediante Pago Nube";
      $("#checkout-final-summary").innerHTML = `
        <strong>Resumen final:</strong> ${formatMXN(total)} · Método: ${methodLabel}.<br />
        <small style="color: var(--ink-muted);">Importante: comprar un paquete no significa tener una reserva confirmada.</small>
      `;
    };

    updateFinalSummary();
    $$('input[name="paymentMethod"]').forEach((radio) =>
      radio.addEventListener("change", updateFinalSummary)
    );

    $("#checkout-form").addEventListener("submit", (e) => {
      e.preventDefault();
      state.checkout.buyerName = $("#buyer-name").value.trim() || "Cliente Demo";
      state.checkout.buyerEmail = $("#buyer-email").value.trim() || "demo@estudionorte.mx";
      completeSimulatedPurchase();
    });
  }

  function completeSimulatedPurchase() {
    const { total } = getCartTotals();
    const orderNumber = `ENR-2026-${Math.floor(1000 + Math.random() * 9000)}`;
    const methodLabel =
      state.checkout.paymentMethod === "tarjeta"
        ? "Tarjeta bancaria mediante Pago Nube"
        : "Efectivo en OXXO mediante Pago Nube";

    state.cart = [];
    renderCart();

    $("#checkout-body").innerHTML = `
      <div class="success-box">
        <span class="order-number-pill">Pedido ficticio: ${orderNumber}</span>
        <h3>Compra de demostración realizada correctamente. No se efectuó ningún cargo real</h3>
        <p style="color: var(--ink-muted); margin-bottom: 1rem;">
          Comprador: <strong>${state.checkout.buyerName}</strong> (${state.checkout.buyerEmail})<br />
          Método elegido: <strong>${methodLabel}</strong><br />
          Monto simulado: <strong>${formatMXN(total)}</strong>
        </p>
        <div class="academic-notice" style="text-align: left; margin-bottom: 1.25rem;">
          <strong>Importante:</strong> Comprar un paquete no significa tener una reserva confirmada. El siguiente paso es solicitar tu horario preferido sujeto a disponibilidad del estudio.
        </div>
        <div style="display: flex; flex-wrap: wrap; gap: 0.75rem; justify-content: center;">
          <a href="#horarios" class="btn btn-primary" id="go-to-schedules-after-buy">Solicitar horario ahora</a>
          <button type="button" class="btn btn-outline" id="close-success-checkout">Cerrar</button>
        </div>
      </div>
    `;

    $("#go-to-schedules-after-buy").addEventListener("click", closeCheckoutModal);
    $("#close-success-checkout").addEventListener("click", closeCheckoutModal);
  }

  function initCheckoutModal() {
    $("#close-checkout-btn").addEventListener("click", closeCheckoutModal);
    $("#checkout-modal").addEventListener("click", (e) => {
      if (e.target === $("#checkout-modal")) closeCheckoutModal();
    });
  }

  // 5. RECOMENDADOR DE CLASES
  function computeRecommendation(experience, frequency, schedule) {
    let productId = "paquete-inicial";
    let reason = "";

    if (experience === "principiante" && frequency === "1") {
      productId = "clase-prueba";
      reason =
        "Al iniciar en Pilates Reformer con una sesión semanal, la Clase de prueba te permite conocer la máquina, recibir ajustes personalizados y validar cómo se siente el entrenamiento antes de adquirir un paquete mayor.";
    } else if (frequency === "3" || (experience === "frecuente" && frequency !== "1")) {
      productId = "paquete-mensual";
      reason =
        "Con tu nivel de experiencia y ritmo semanal, el Paquete mensual de 8 sesiones optimiza el costo por clase y te da continuidad durante 45 días.";
    } else if (experience === "principiante" && frequency !== "1") {
      productId = "paquete-inicial";
      reason =
        "Aunque eres principiante, entrenar 2 o más veces por semana requiere constancia. El Paquete inicial de 4 sesiones te da una base sólida en 30 días.";
    } else {
      productId = "paquete-inicial";
      reason =
        "Para tu nivel intermedio y frecuencia semanal, el Paquete inicial de 4 sesiones ofrece el equilibrio ideal para sostener tu técnica cada semana.";
    }

    const product = PRODUCTS.find((p) => p.id === productId);
    const matchingSlots = SCHEDULE_BLOCKS.filter(
      (slot) => slot.shift === schedule && slot.status !== "Completo"
    );

    return { product, reason, matchingSlots, schedule };
  }

  function renderRecommendation() {
    const experience =
      document.querySelector('input[name="experience"]:checked')?.value || "principiante";
    const frequency =
      document.querySelector('input[name="frequency"]:checked')?.value || "1";
    const schedule =
      document.querySelector('input[name="schedule"]:checked')?.value || "manana";

    const { product, reason, matchingSlots } = computeRecommendation(
      experience,
      frequency,
      schedule
    );

    const slotsList =
      matchingSlots.length > 0
        ? matchingSlots
            .slice(0, 3)
            .map(
              (s) =>
                `<li><strong>${s.day}</strong> · ${s.time} (${s.status})</li>`
            )
            .join("")
        : `<li>No hay lugares abiertos en turno ${SHIFT_LABELS[schedule].toLowerCase()}, revisa otros bloques disponibles en el calendario.</li>`;

    $("#recommender-result").innerHTML = `
      <span class="rec-badge">Recomendación personalizada</span>
      <div class="rec-header">
        <h3>${product.name}</h3>
        <span class="rec-price">${formatMXN(product.price)}</span>
      </div>
      <div class="rec-meta">${product.sessionsText} · ${product.duration} · ${product.validity}</div>
      <p class="rec-reason">${reason}</p>

      <div class="rec-slots">
        <h4>Horarios sugeridos (${SHIFT_LABELS[schedule]}):</h4>
        <ul>${slotsList}</ul>
      </div>

      <div class="rec-actions">
        <button type="button" class="btn btn-primary" id="rec-buy-btn">Comprar paquete</button>
        <a href="#horarios" class="btn btn-outline" id="rec-schedule-btn">Solicitar horario</a>
      </div>
    `;

    $("#rec-buy-btn").addEventListener("click", () => addToCart(product.id));
    $("#rec-schedule-btn").addEventListener("click", () => {
      state.selectedFilter = schedule;
      syncScheduleFilterButtons();
      renderSchedules();
      if (matchingSlots.length > 0) {
        selectScheduleSlot(matchingSlots[0].id);
      }
    });
  }

  function applyPresetProfile(experience, frequency, schedule) {
    document.querySelector(`input[name="experience"][value="${experience}"]`).checked = true;
    document.querySelector(`input[name="frequency"][value="${frequency}"]`).checked = true;
    document.querySelector(`input[name="schedule"][value="${schedule}"]`).checked = true;
    renderRecommendation();
  }

  function initRecommender() {
    $("#recommender-form").addEventListener("change", renderRecommendation);
    $("#preset-beginner").addEventListener("click", () =>
      applyPresetProfile("principiante", "1", "manana")
    );
    $("#preset-experienced").addEventListener("click", () =>
      applyPresetProfile("frecuente", "3", "noche")
    );
    renderRecommendation();
  }

  // 6. HORARIOS Y SOLICITUDES DE RESERVA
  function getStatusClass(status) {
    if (status === "Disponible") return "status-disponible";
    if (status === "Últimos lugares") return "status-ultimos";
    return "status-completo";
  }

  function syncScheduleFilterButtons() {
    $$(".filter-btn").forEach((btn) => {
      btn.classList.toggle("active", btn.dataset.filter === state.selectedFilter);
    });
  }

  function renderSchedules() {
    const filtered =
      state.selectedFilter === "todos"
        ? SCHEDULE_BLOCKS
        : SCHEDULE_BLOCKS.filter((s) => s.shift === state.selectedFilter);

    $("#schedules-grid").innerHTML = filtered
      .map(
        (slot) => `
      <article class="slot-card ${state.selectedSlotId === slot.id ? "is-selected" : ""}">
        <div class="slot-top">
          <span class="slot-day">${slot.day} · ${SHIFT_LABELS[slot.shift]}</span>
          <span class="status-pill ${getStatusClass(slot.status)}">${slot.status}</span>
        </div>
        <div class="slot-time">${slot.time}</div>
        <div class="slot-meta">
          6 máquinas · ${slot.committed} comprometidos · <strong>${slot.newSpotsLeft}</strong> lugares p/ nuevos clientes
        </div>
        <button type="button" class="btn ${
          slot.status === "Completo" ? "btn-outline" : "btn-primary"
        }" data-select-slot="${slot.id}">
          ${slot.status === "Completo" ? "Ver opciones / Lista de espera" : "Seleccionar horario"}
        </button>
      </article>
    `
      )
      .join("");

    $$("[data-select-slot]").forEach((btn) => {
      btn.addEventListener("click", () => selectScheduleSlot(btn.dataset.selectSlot));
    });
  }

  function selectScheduleSlot(slotId) {
    state.selectedSlotId = slotId;
    renderSchedules();
    renderBookingPanel();
  }

  function renderBookingPanel() {
    const slot = SCHEDULE_BLOCKS.find((s) => s.id === state.selectedSlotId);
    const panelBody = $("#booking-panel-body");

    if (!slot) {
      panelBody.innerHTML = `<div class="empty-selection"><p>Aún no has seleccionado un bloque de horario.</p></div>`;
      return;
    }

    if (slot.status === "Completo") {
      const alternatives = SCHEDULE_BLOCKS.filter((s) => s.status !== "Completo").slice(0, 3);
      panelBody.innerHTML = `
        <div class="waitlist-box">
          <strong>${slot.day} ${slot.time} — Bloque completo</strong>
          <p style="margin: 0.4rem 0 0;">Este horario ya no cuenta con lugares disponibles para solicitud directa. Puedes elegir otro bloque disponible o anotarte en lista de espera:</p>
          <div class="alt-slots-list">
            ${alternatives
              .map(
                (alt) => `
              <button type="button" class="alt-slot-btn" data-alt-slot="${alt.id}">
                Cambiar a ${alt.day} ${alt.time} (${alt.status})
              </button>
            `
              )
              .join("")}
          </div>
        </div>

        <form id="waitlist-form">
          <div class="form-field">
            <label for="wl-name">Nombre para lista de espera</label>
            <input type="text" id="wl-name" placeholder="Tu nombre" required />
          </div>
          <div class="form-field">
            <label for="wl-email">Correo de contacto</label>
            <input type="email" id="wl-email" placeholder="correo@ejemplo.com" required />
          </div>
          <button type="submit" class="btn btn-outline btn-full">Anotarme en lista de espera</button>
        </form>
      `;

      $$("[data-alt-slot]").forEach((btn) =>
        btn.addEventListener("click", () => selectScheduleSlot(btn.dataset.altSlot))
      );

      $("#waitlist-form").addEventListener("submit", (e) => {
        e.preventDefault();
        const name = $("#wl-name").value.trim();
        registerSessionRequest(slot, name, "Lista de espera (Pendiente de confirmación)");
      });
      return;
    }

    panelBody.innerHTML = `
      <div class="selected-slot-box">
        <strong>Horario seleccionado:</strong><br />
        ${slot.day} · ${slot.time} (${slot.status})<br />
        <small style="color: var(--ink-muted);">Lugares nuevos disponibles: ${slot.newSpotsLeft} de 2</small>
      </div>

      <form id="schedule-request-form">
        <div class="form-field">
          <label for="req-name">Nombre completo</label>
          <input type="text" id="req-name" placeholder="Tu nombre" required />
        </div>
        <div class="form-field">
          <label for="req-email">Correo electrónico</label>
          <input type="email" id="req-email" placeholder="correo@ejemplo.com" required />
        </div>
        <div class="form-field">
          <label for="req-package">Paquete asociado</label>
          <select id="req-package">
            <option value="Clase de prueba ($220 MXN)">Clase de prueba ($220 MXN)</option>
            <option value="Paquete inicial ($780 MXN)">Paquete inicial ($780 MXN)</option>
            <option value="Paquete mensual ($1,500 MXN)">Paquete mensual ($1,500 MXN)</option>
          </select>
        </div>
        <button type="submit" class="btn btn-primary btn-full">Enviar solicitud de horario</button>
      </form>
    `;

    $("#schedule-request-form").addEventListener("submit", (e) => {
      e.preventDefault();
      const name = $("#req-name").value.trim();
      const pkg = $("#req-package").value;
      registerSessionRequest(slot, name, `Pendiente de confirmación · ${pkg}`);
    });
  }

  function registerSessionRequest(slot, name, statusText) {
    state.requests.unshift({
      slotText: `${slot.day} ${slot.time}`,
      name,
      statusText,
    });

    $("#booking-panel-body").innerHTML = `
      <div class="form-feedback" style="margin-top: 0;">
        <strong>Solicitud registrada correctamente.</strong><br />
        Horario: ${slot.day} ${slot.time}<br />
        Estado: <strong>Pendiente de confirmación</strong>.<br />
        <small>Recuerda que la compra o solicitud está sujeta a validación de disponibilidad del estudio.</small>
      </div>
    `;

    renderSessionRequests();
    showToast("Solicitud enviada con estado: Pendiente de confirmación.");
  }

  function renderSessionRequests() {
    const wrapper = $("#session-requests-wrapper");
    const list = $("#requests-list");
    if (state.requests.length === 0) {
      wrapper.hidden = true;
      return;
    }

    wrapper.hidden = false;
    list.innerHTML = state.requests
      .map(
        (req) => `
      <li>
        <strong>${req.slotText}</strong> — ${req.name}<br />
        <span style="color: var(--vino); font-weight: 600;">${req.statusText}</span>
      </li>
    `
      )
      .join("");
  }

  function initSchedules() {
    $$(".filter-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.selectedFilter = btn.dataset.filter;
        syncScheduleFilterButtons();
        renderSchedules();
      });
    });
    renderSchedules();
  }

  // 7. FAQ DESPLEGABLE
  function initFaq() {
    $$(".faq-question").forEach((btn) => {
      btn.addEventListener("click", () => {
        const expanded = btn.getAttribute("aria-expanded") === "true";
        const answer = btn.nextElementSibling;
        btn.setAttribute("aria-expanded", String(!expanded));
        btn.querySelector(".faq-icon").textContent = expanded ? "+" : "−";
        answer.hidden = expanded;
      });
    });
  }

  // 8. FORMULARIO DE CONTACTO
  function initContactForm() {
    const form = $("#contact-form");
    const feedback = $("#contact-feedback");
    form.addEventListener("submit", (e) => {
      e.preventDefault();
      const name = $("#contact-name").value.trim();
      feedback.hidden = false;
      feedback.innerHTML = `
        <strong>Mensaje enviado (demostración):</strong> Gracias, ${name}. Tu consulta fue registrada visualmente en esta sesión sin conexión a servidores externos.
      `;
      form.reset();
      showToast("Formulario de contacto enviado correctamente.");
    });
  }

  // INICIALIZACIÓN
  document.addEventListener("DOMContentLoaded", () => {
    initNavigation();
    renderProducts();
    renderCart();
    initCartControls();
    initCheckoutModal();
    initRecommender();
    initSchedules();
    initFaq();
    initContactForm();
  });
})();
