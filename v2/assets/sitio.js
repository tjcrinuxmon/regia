const boton = document.querySelector('.menu');
const nav = document.getElementById('menu');
function abrir(si) {
  nav.classList.toggle('abierta', si);
  boton.setAttribute('aria-expanded', si);
  boton.textContent = si ? 'Cerrar' : 'Menú';
}
boton.addEventListener('click', () => abrir(!nav.classList.contains('abierta')));
nav.addEventListener('click', (e) => { if (e.target.closest('a')) abrir(false); });

// Cada carpeta lleva al formulario con su especialidad ya elegida.
document.querySelectorAll('[data-area]').forEach((a) => a.addEventListener('click', () => {
  document.getElementById('area').value = a.dataset.area;
}));

// El formulario todavía no envía mensajes: falta definir el correo de destino.
document.getElementById('formulario').addEventListener('submit', (e) => {
  e.preventDefault();
  document.getElementById('aviso').textContent = 'Esta es una propuesta: el formulario todavía no envía mensajes.';
});
