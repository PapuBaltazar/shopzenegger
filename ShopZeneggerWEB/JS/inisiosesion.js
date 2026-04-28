// ── inisiosesion.js ──────────────────────────────────────────
// Conecta el formulario de login con api/login.php
// ─────────────────────────────────────────────────────────────

const API_LOGIN = '../api/login.php';

document.addEventListener('DOMContentLoaded', () => {

  const inEmail = document.getElementById('email');
  const inPass  = document.getElementById('password');
  const btn     = document.getElementById('btnLogin');
  const msg     = document.getElementById('msgLogin');

  if (!btn) return;

  btn.addEventListener('click', async () => {

    limpiarErrores();
    let valido = true;

    if (!inEmail.value.trim()) {
      marcarError(inEmail, 'Ingresa tu correo'); valido = false;
    } else if (!inEmail.value.includes('@')) {
      marcarError(inEmail, 'Correo inválido'); valido = false;
    }
    if (!inPass.value.trim()) {
      marcarError(inPass, 'Ingresa tu contraseña'); valido = false;
    }
    if (!valido) return;

    btn.disabled    = true;
    btn.textContent = 'Verificando…';

    try {
      const res = await fetch(API_LOGIN, {
        method:  'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          email:    inEmail.value.trim(),
          password: inPass.value.trim()
        })
      });

      const datos = await res.json();

      if (res.ok && datos.ok) {
        // Guardar nombre en sessionStorage para mostrarlo en el navbar
        sessionStorage.setItem('usuario', JSON.stringify({
          id:       datos.id,
          nombre:   datos.nombre,
          apellido: datos.apellido,
          email:    datos.email
        }));
        mostrarMensaje(`✓ Bienvenido, ${datos.nombre}. Redirigiendo…`, 'exito');
        setTimeout(() => { window.location.href = 'principal.html'; }, 1500);

      } else {
        mostrarMensaje(datos.error || 'Credenciales incorrectas', 'error');
        btn.disabled    = false;
        btn.textContent = 'Iniciar Sesión';
      }

    } catch {
      mostrarMensaje('No se pudo conectar. ¿Está XAMPP corriendo?', 'error');
      btn.disabled    = false;
      btn.textContent = 'Iniciar Sesión';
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
    [inEmail, inPass].forEach(i => i.style.borderColor = '');
    msg.style.display = 'none';
  }

});