// ── accesorios.js ────────────────────────────────────────────

document.addEventListener('DOMContentLoaded', () => {

  if (typeof Carrito === 'undefined') {
    console.error('❌ ERROR: carrito.js no está cargado.');
    return;
  }

  const tarjetas = [...document.querySelectorAll('.producto')];

  // ── Filtros ───────────────────────────────────────────────
  document.querySelectorAll('.filtro').forEach(btn => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.filtro').forEach(b => b.classList.remove('activo'));
      btn.classList.add('activo');
      const filtro = btn.textContent.trim();
      tarjetas.forEach(card => {
        const cat = card.dataset.categoria || '';
        card.style.display = (filtro === 'Todos' || cat === filtro) ? '' : 'none';
      });
    });
  });

  // ── Buscador ──────────────────────────────────────────────
  const buscador = document.querySelector('input[placeholder="Buscar accesorios…"]');
  if (buscador) {
    buscador.addEventListener('input', () => {
      const q = buscador.value.toLowerCase().trim();
      tarjetas.forEach(card => {
        const nombre = card.querySelector('.producto-nombre')?.textContent.toLowerCase() || '';
        card.style.display = nombre.includes(q) ? '' : 'none';
      });
    });
  }

  // ── Botones Agregar ───────────────────────────────────────
  const botones = document.querySelectorAll('.btn-agregar');
  console.log(`accesorios.js: encontrados ${botones.length} botones .btn-agregar`);

  botones.forEach(btn => {
    btn.addEventListener('click', e => {
      e.stopPropagation();

      const producto = {
        nombre: btn.dataset.nombre,
        marca:  btn.dataset.marca,
        emoji:  btn.dataset.emoji  || '🧤',
        imagen: btn.dataset.img    || '',
        precio: Number(btn.dataset.precio)
      };

      console.log('Agregando al carrito:', producto);

      if (!producto.nombre || !producto.precio) {
        console.error('❌ Botón sin data-attributes completos:', btn);
        return;
      }

      Carrito.agregar(producto);
      btn.textContent = '✓ Agregado';
      setTimeout(() => { btn.textContent = '+ Agregar'; }, 1500);
    });
  });

});