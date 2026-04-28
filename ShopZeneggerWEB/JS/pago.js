// ── pago.js ──────────────────────────────────────────────────
// Maneja la confirmación de pago:
//   1. Lee el carrito en memoria (Carrito.getItems())
//   2. Llama a api/registrar_compra.php vía fetch (POST)
//   3. Muestra resultado y limpia el carrito si fue exitoso
// ─────────────────────────────────────────────────────────────

// URL de la API — relativa para que funcione desde htdocs/shopzenegger/
const API_URL = '../api/registrar_compra.php';

// ── Categoría por emoji ───────────────────────────────────────
// Usamos el emoji guardado en el carrito para saber a qué tabla va
function categoriaDesdeEmoji(emoji) {
  const consumibles = ['🥤','⚡','💪','🔬','🌿','💊'];
  const accesorios  = ['🧤','⛓️','🍶','🩺','🪢'];
  if (consumibles.includes(emoji)) return 'Consumible';
  if (accesorios.includes(emoji))  return 'Accesorio';
  return 'Ropa'; // todo lo demás es ropa
}

// ── Talla desde nombre del producto ──────────────────────────
// ropa.js guarda el nombre como "Playera Dry-Fit (M)"
function extraerTalla(nombre) {
  const match = nombre.match(/\(([A-Z0-9]+)\)$/);
  return match ? match[1] : null;
}

// ── Nombre base del producto (sin la talla entre paréntesis) ─
function nombreBase(nombre) {
  return nombre.replace(/\s*\([A-Z0-9]+\)$/, '').trim();
}

// ── Mostrar resumen del carrito en la página ─────────────────
function mostrarResumen() {
  const items     = Carrito.getItems();
  const total     = Carrito.getTotal();
  const subtotalEl = document.getElementById('resumenSubtotal');
  const totalEl    = document.getElementById('resumenTotal');
  if (subtotalEl) subtotalEl.textContent = `$${total.toLocaleString('es-MX')}`;
  if (totalEl)    totalEl.textContent    = `$${total.toLocaleString('es-MX')}`;
}

// ── Confirmar pago ────────────────────────────────────────────
document.addEventListener('DOMContentLoaded', () => {

  mostrarResumen();

  const btn     = document.getElementById('btnConfirmar');
  const inputNombre = document.getElementById('inputNombreCliente');
  const msgEl   = document.getElementById('msgEstado');

  if (!btn) return;

  btn.addEventListener('click', async () => {

    // Validar nombre
    const nombre = inputNombre?.value.trim() || '';
    if (!nombre) {
      inputNombre.style.borderColor = 'var(--rojo)';
      inputNombre.focus();
      return;
    }
    inputNombre.style.borderColor = '';

    // Validar carrito no vacío
    const items = Carrito.getItems();
    if (items.length === 0) {
      mostrarMensaje('Tu carrito está vacío.', 'error');
      return;
    }

    // Construir payload para la API
    const payload = {
      nombre,
      items: items.map(item => ({
        producto:  nombreBase(item.nombre),
        categoria: categoriaDesdeEmoji(item.emoji),
        cantidad:  item.cantidad,
        precio:    item.precio,
        talla:     extraerTalla(item.nombre) // null si no es ropa
      }))
    };

    // Estado de carga
    btn.disabled     = true;
    btn.textContent  = 'Procesando…';
    ocultarMensaje();

    try {
      const respuesta = await fetch(API_URL, {
        method:  'POST',
        headers: { 'Content-Type': 'application/json' },
        body:    JSON.stringify(payload)
      });

      const datos = await respuesta.json();

      if (respuesta.ok && datos.ok) {
        // ✅ Éxito
        mostrarMensaje(`✓ Compra registrada. ¡Gracias, ${datos.cliente}!`, 'exito');
        btn.textContent = '✓ Pago confirmado';
        Carrito.vaciar(); // limpiar sessionStorage

        // Redirigir a la página principal después de 2 segundos
        setTimeout(() => {
          window.location.href = 'principal.html';
        }, 2000);

      } else {
        // ❌ Error del servidor (stock insuficiente, etc.)
        mostrarMensaje(`Error: ${datos.error}`, 'error');
        btn.disabled    = false;
        btn.textContent = 'Confirmar pago';
      }

    } catch (err) {
      // ❌ Error de red (PHP no corre, URL incorrecta, etc.)
      mostrarMensaje('No se pudo conectar con el servidor. ¿Está XAMPP corriendo?', 'error');
      btn.disabled    = false;
      btn.textContent = 'Confirmar pago';
    }
  });

  // ── Helpers de mensaje ──────────────────────────────────────
  function mostrarMensaje(texto, tipo) {
    if (!msgEl) return;
    msgEl.textContent    = texto;
    msgEl.style.color    = tipo === 'exito' ? 'var(--verde)' : 'var(--rojo)';
    msgEl.style.display  = 'block';
  }
  function ocultarMensaje() {
    if (msgEl) msgEl.style.display = 'none';
  }

});