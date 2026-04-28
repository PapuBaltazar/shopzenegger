// ── registro.js ──────────────────────────────────────────────
// Conecta el formulario de registro con api/registro.php
// ─────────────────────────────────────────────────────────────

const API_REGISTRO = '../api/registro.php';

document.addEventListener('DOMContentLoaded', () => {

  const inNombre   = document.getElementById('nombre');
  const inApellido = document.getElementById('apellido');
  const inEmail    = document.getElementById('email');
  const inPass     = document.getElementById('password');
  const btn        = document.getElementById('btnRegistro');
  const msg        = document.getElementById('msgRegistro');

  if (!btn) return;

  btn.addEventListener('click', async () => {

    limpiarErrores();
    let valido = true;

    if (!inNombre.value.trim()) {
      marcarError(inNombre, 'Ingresa tu nombre'); valido = false;
    }
    if (!inApellido.value.trim()) {
      marcarError(inApellido, 'Ingresa tu apellido'); valido = false;
    }
    if (!inEmail.value.includes('@')) {
      marcarError(inEmail, 'Ingresa un correo válido'); valido = false;
    }
    if (inPass.value.trim().length < 8) {
      marcarError(inPass, 'Mínimo 8 caracteres'); valido = false;
    }
    if (!valido) return;

    btn.disabled    = true;
    btn.textContent = 'Creando cuenta…';

    try {
      const res = await fetch(API_REGISTRO, {
        method:  'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          nombre:   inNombre.value.trim(),
          apellido: inApellido.value.trim(),
          email:    inEmail.value.trim(),
          password: inPass.value.trim()
        })
      });

      const datos = await res.json();

      if (res.ok && datos.ok) {
        mostrarMensaje('✓ Cuenta creada. Redirigiendo al login…', 'exito');
        setTimeout(() => { window.location.href = 'iniciosesion.html'; }, 1800);
      } else {
        mostrarMensaje(datos.error || 'Error al crear la cuenta', 'error');
        btn.disabled    = false;
        btn.textContent = 'Crear Cuenta';
      }

    } catch {
      mostrarMensaje('No se pudo conectar. ¿Está XAMPP corriendo?', 'error');
      btn.disabled    = false;
      btn.textContent = 'Crear Cuenta';
    }
  });

  function mostrarMensaje(texto, tipo) {
    msg.textContent   = texto;
    msg.style.color   = tipo === 'exito' ? 'var(--verde)' : 'var(--rojo)';
    msg.style.display = 'block';
  }

  function marcarError(input, texto) {
    input.style.borderColor = 'var(--rojo)';
    const err = document.createElement('p');
    err.className   = 'input-error';
    err.textContent = texto;
    err.style.cssText = 'font-size:0.78rem; color:var(--rojo); margin-top:4px;';
    input.insertAdjacentElement('afterend', err);
    input.addEventListener('input', () => {
      input.style.borderColor = '';
      err.remove();
    }, { once: true });
  }

  function limpiarErrores() {
    document.querySelectorAll('.input-error').forEach(e => e.remove());
    [inNombre, inApellido, inEmail, inPass].forEach(i => i.style.borderColor = '');
    msg.style.display = 'none';
  }

});