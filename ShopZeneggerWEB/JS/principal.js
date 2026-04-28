// ── principal.js ─────────────────────────────────────────────

document.addEventListener('DOMContentLoaded', () => {

  // Clic en tarjetas de home → navegar a la categoría correspondiente
  document.querySelectorAll('.producto').forEach(card => {
    card.addEventListener('click', () => {
      const emoji = card.querySelector('.producto-img')?.textContent?.trim() || '';
      const esRopa       = ['👕','🩳','🧣','🩱'].includes(emoji);
      const esAccesorio  = ['🧤','⛓️','🍶','🩺','🪢'].includes(emoji);
      if (esRopa)      window.location.href = 'ropa.html';
      else if (esAccesorio) window.location.href = 'accesorios.html';
      else             window.location.href = 'consumibles.html';
    });
  });

});