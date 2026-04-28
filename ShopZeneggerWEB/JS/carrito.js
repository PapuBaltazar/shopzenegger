// ── carrito.js ───────────────────────────────────────────────
// Módulo compartido. Guarda el carrito en sessionStorage.
// DEBE cargarse antes que cualquier otro JS de la página.
// ─────────────────────────────────────────────────────────────

const Carrito = (() => {

  const KEY = 'sz_carrito';

  function getItems() {
    try {
      const data = sessionStorage.getItem(KEY);
      return data ? JSON.parse(data) : [];
    } catch(e) {
      return [];
    }
  }

  function _guardar(items) {
    try {
      sessionStorage.setItem(KEY, JSON.stringify(items));
    } catch(e) {
      console.error('Carrito: no se pudo guardar en sessionStorage', e);
    }
  }

  function agregar(producto) {
    if (!producto.nombre || !producto.precio) {
      console.error('Carrito.agregar: producto inválido', producto);
      return;
    }
    const items = getItems();
    const existente = items.find(i => i.nombre === producto.nombre);
    if (existente) {
      existente.cantidad++;
    } else {
      items.push({ ...producto, cantidad: 1 });
    }
    _guardar(items);
    _actualizarIcono();
    _toast(`"${producto.nombre}" agregado al carrito`);
    console.log('Carrito actual:', getItems()); // debug en consola
  }

  function eliminar(nombre) {
    _guardar(getItems().filter(i => i.nombre !== nombre));
    _actualizarIcono();
  }

  function setCantidad(nombre, cantidad) {
    const items = getItems();
    const item  = items.find(i => i.nombre === nombre);
    if (!item) return;
    if (cantidad <= 0) { eliminar(nombre); return; }
    item.cantidad = cantidad;
    _guardar(items);
    _actualizarIcono();
  }

  function getTotal() {
    return getItems().reduce((sum, i) => sum + i.precio * i.cantidad, 0);
  }

  function vaciar() {
    sessionStorage.removeItem(KEY);
    _actualizarIcono();
  }

  function _actualizarIcono() {
    const total = getItems().reduce((s, i) => s + i.cantidad, 0);
    const link  = document.querySelector('.nav-icons a[href="carrito.html"]');
    if (!link) return;
    link.style.position = 'relative';
    let badge = link.querySelector('.cart-badge');
    if (!badge) {
      badge = document.createElement('span');
      badge.className = 'cart-badge';
      Object.assign(badge.style, {
        position: 'absolute', top: '-5px', right: '-5px',
        background: 'var(--rojo)', color: '#fff',
        fontSize: '0.6rem', fontWeight: '700',
        width: '16px', height: '16px', borderRadius: '50%',
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        pointerEvents: 'none'
      });
      link.appendChild(badge);
    }
    badge.textContent = total;
    badge.style.display = total > 0 ? 'flex' : 'none';
  }

  function _toast(msg) {
    document.getElementById('sz-toast')?.remove();
    if (!document.getElementById('sz-anim')) {
      const s = document.createElement('style');
      s.id = 'sz-anim';
      s.textContent = `@keyframes szUp{from{opacity:0;transform:translateY(8px)}to{opacity:1;transform:translateY(0)}}`;
      document.head.appendChild(s);
    }
    const t = document.createElement('div');
    t.id = 'sz-toast';
    t.textContent = msg;
    Object.assign(t.style, {
      position: 'fixed', bottom: '24px', right: '24px', zIndex: '999',
      background: 'var(--gris)', border: '1px solid var(--verde)',
      color: 'var(--texto)', padding: '12px 18px', borderRadius: '8px',
      fontSize: '0.88rem', fontWeight: '600',
      animation: 'szUp 0.2s ease'
    });
    document.body.appendChild(t);
    setTimeout(() => t.remove(), 2500);
  }

  document.addEventListener('DOMContentLoaded', _actualizarIcono);

  return { agregar, eliminar, setCantidad, getItems, getTotal, vaciar };

})();

console.log('✅ carrito.js cargado correctamente');