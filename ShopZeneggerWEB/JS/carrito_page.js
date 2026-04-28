// ── carrito_page.js ──────────────────────────────────────────
// Maneja la página carrito.html:
// lee el sessionStorage via Carrito.getItems() y renderiza
// los productos con controles de cantidad y botón eliminar.
// ─────────────────────────────────────────────────────────────

document.addEventListener('DOMContentLoaded', () => {

  const lista          = document.getElementById('listaCarrito');
  const contador       = document.getElementById('contadorItems');
  const subtotalEl     = document.getElementById('resumenSubtotal');
  const totalEl        = document.getElementById('resumenTotal');
  const btnVaciar      = document.getElementById('btnVaciar');
  const btnProceder    = document.getElementById('btnProceder');
  const panelResumen   = document.getElementById('panelResumen');

  // ── Renderizar ────────────────────────────────────────────
  function render() {
    const items = Carrito.getItems();
    lista.innerHTML = '';

    // ── Carrito vacío ────────────────────────────────────
    if (items.length === 0) {
      lista.innerHTML = `
        <div style="text-align:center; padding:80px 20px; color:var(--apagado);">
          <div style="font-size:3rem; margin-bottom:16px;">🛒</div>
          <p style="font-family:var(--display); font-size:1.4rem;
             letter-spacing:0.04em; color:var(--texto); margin-bottom:8px;">
            Tu carrito está vacío
          </p>
          <p style="font-size:0.88rem; margin-bottom:24px;">
            Agrega productos desde el catálogo para comenzar
          </p>
          <a href="consumibles.html" class="btn btn-rojo">Ver productos</a>
        </div>`;

      contador.textContent       = '0 productos';
      subtotalEl.textContent     = '$0';
      totalEl.textContent        = '$0';
      btnProceder.disabled       = true;
      btnProceder.style.opacity  = '0.4';
      btnVaciar.style.display    = 'none';
      return;
    }

    // ── Hay productos ────────────────────────────────────
    const totalItems = items.reduce((s, i) => s + i.cantidad, 0);
    contador.textContent      = `${totalItems} producto${totalItems !== 1 ? 's' : ''}`;
    btnProceder.disabled      = false;
    btnProceder.style.opacity = '1';
    btnVaciar.style.display   = '';

    items.forEach(item => {
      const div = document.createElement('div');
      div.className = 'item-carrito';
      div.innerHTML = `

        <!-- Imagen / emoji -->
        <div class="item-carrito-img">
          ${item.imagen ? `<img src="${item.imagen}" alt="${item.nombre}">` : item.emoji}
        </div>

        <!-- Info del producto -->
        <div style="flex:1; min-width:0;">
          <p class="item-carrito-nombre">${item.nombre}</p>
          <p class="item-carrito-sub">${item.marca}</p>

          <!-- Controles de cantidad -->
          <div style="display:flex; align-items:center; gap:10px; margin-top:10px;">
            <button class="btn-qty" data-accion="restar" data-nombre="${item.nombre}"
              style="width:30px;height:30px;background:var(--negro);border:1px solid var(--borde);
                     border-radius:4px;color:var(--texto);font-size:1.1rem;cursor:pointer;
                     display:flex;align-items:center;justify-content:center;">−</button>

            <span style="font-weight:700; font-size:0.95rem;
                         min-width:24px; text-align:center;">${item.cantidad}</span>

            <button class="btn-qty" data-accion="sumar" data-nombre="${item.nombre}"
              style="width:30px;height:30px;background:var(--negro);border:1px solid var(--borde);
                     border-radius:4px;color:var(--texto);font-size:1.1rem;cursor:pointer;
                     display:flex;align-items:center;justify-content:center;">+</button>

            <button class="btn-eliminar" data-nombre="${item.nombre}"
              style="margin-left:6px;font-size:0.78rem;color:var(--apagado);
                     background:none;border:none;cursor:pointer;padding:4px 8px;
                     border-radius:4px;transition:color 0.2s;">
              <i class="fa-solid fa-trash-can"></i> Eliminar
            </button>
          </div>
        </div>

        <!-- Precio total del item -->
        <div style="text-align:right; flex-shrink:0;">
          <p class="item-carrito-precio">
            $${(item.precio * item.cantidad).toLocaleString('es-MX')}
          </p>
          <p style="font-size:0.75rem; color:var(--apagado); margin-top:2px;">
            $${item.precio.toLocaleString('es-MX')} c/u
          </p>
        </div>
      `;
      lista.appendChild(div);
    });

    // ── Actualizar resumen ───────────────────────────────
    const total = Carrito.getTotal();
    subtotalEl.textContent = `$${total.toLocaleString('es-MX')}`;
    totalEl.textContent    = `$${total.toLocaleString('es-MX')}`;

    // ── Eventos: cantidad ────────────────────────────────
    lista.querySelectorAll('.btn-qty').forEach(btn => {
      btn.addEventListener('click', () => {
        const nombre = btn.dataset.nombre;
        const item   = Carrito.getItems().find(i => i.nombre === nombre);
        if (!item) return;
        const nueva  = btn.dataset.accion === 'sumar'
          ? item.cantidad + 1
          : item.cantidad - 1;
        Carrito.setCantidad(nombre, nueva);
        render();
      });
    });

    // ── Eventos: eliminar ────────────────────────────────
    lista.querySelectorAll('.btn-eliminar').forEach(btn => {
      btn.addEventListener('click', () => {
        Carrito.eliminar(btn.dataset.nombre);
        render();
      });
    });
  }

  // ── Vaciar carrito completo ───────────────────────────────
  btnVaciar.addEventListener('click', () => {
    if (confirm('¿Seguro que quieres vaciar el carrito?')) {
      Carrito.vaciar();
      render();
    }
  });

  // ── Primera carga ─────────────────────────────────────────
  render();

});