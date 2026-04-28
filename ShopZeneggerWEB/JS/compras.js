// ── compras.js ───────────────────────────────────────────────
// Renderiza los items del carrito en memoria y permite
// modificar cantidades o eliminar productos.
// ─────────────────────────────────────────────────────────────

document.addEventListener('DOMContentLoaded', () => {

  const lista   = document.getElementById('listaCarrito');
  const totalEl = document.querySelector('.resumen-fila.total span:last-child');

  // ── Renderizar carrito ──────────────────────────────────
  function render() {
    const items = Carrito.getItems();

    if (!lista) return;
    lista.innerHTML = '';

    if (items.length === 0) {
      lista.innerHTML = `
        <div style="text-align:center; padding:60px 0; color:var(--apagado);">
          <div style="font-size:2.5rem; margin-bottom:12px;">🛒</div>
          <p style="font-weight:600; margin-bottom:8px;">Tu carrito está vacío</p>
          <a href="principal.html" class="btn btn-rojo" style="margin-top:12px;">Ver productos</a>
        </div>`;
      if (totalEl) totalEl.textContent = '$0';
      return;
    }

    items.forEach(item => {
      const div = document.createElement('div');
      div.className = 'item-carrito';
      div.innerHTML = `
        <div class="item-carrito-img">${item.emoji}</div>
        <div style="flex:1;">
          <p class="item-carrito-nombre">${item.nombre}</p>
          <p class="item-carrito-sub">${item.marca}</p>
          <div style="display:flex; align-items:center; gap:10px; margin-top:8px;">
            <button class="btn-qty" data-accion="restar" data-nombre="${item.nombre}"
              style="width:28px;height:28px;background:var(--negro);border:1px solid var(--borde);
                     border-radius:4px;color:var(--texto);font-size:1rem;cursor:pointer;">−</button>
            <span style="font-weight:600; min-width:20px; text-align:center;">${item.cantidad}</span>
            <button class="btn-qty" data-accion="sumar" data-nombre="${item.nombre}"
              style="width:28px;height:28px;background:var(--negro);border:1px solid var(--borde);
                     border-radius:4px;color:var(--texto);font-size:1rem;cursor:pointer;">+</button>
            <button class="btn-eliminar" data-nombre="${item.nombre}"
              style="margin-left:8px;font-size:0.78rem;color:var(--apagado);background:none;border:none;cursor:pointer;">
              Eliminar
            </button>
          </div>
        </div>
        <p class="item-carrito-precio">$${(item.precio * item.cantidad).toLocaleString('es-MX')}</p>
      `;
      lista.appendChild(div);
    });

    // Actualizar total en el resumen
    if (totalEl) {
      totalEl.textContent = `$${Carrito.getTotal().toLocaleString('es-MX')}`;
    }

    // También subtotal si existe
    const subtotalEl = document.querySelector('.resumen-fila:first-child span:last-child');
    if (subtotalEl) {
      subtotalEl.textContent = `$${Carrito.getTotal().toLocaleString('es-MX')}`;
    }

    // Eventos de botones de cantidad y eliminar
    lista.querySelectorAll('.btn-qty').forEach(btn => {
      btn.addEventListener('click', () => {
        const nombre = btn.dataset.nombre;
        const item   = Carrito.getItems().find(i => i.nombre === nombre);
        if (!item) return;
        const nueva = btn.dataset.accion === 'sumar'
          ? item.cantidad + 1
          : item.cantidad - 1;
        Carrito.setCantidad(nombre, nueva);
        render();
      });
    });

    lista.querySelectorAll('.btn-eliminar').forEach(btn => {
      btn.addEventListener('click', () => {
        Carrito.eliminar(btn.dataset.nombre);
        render();
      });
    });
  }

  render();

});