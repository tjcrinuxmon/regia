const boton = document.querySelector('.menu');
const nav = document.getElementById('menu');
function abrir(si) {
  nav.classList.toggle('abierta', si);
  boton.setAttribute('aria-expanded', si);
  boton.textContent = si ? 'Cerrar' : 'Menú';
}
boton.addEventListener('click', () => abrir(!nav.classList.contains('abierta')));
nav.addEventListener('click', (e) => { if (e.target.closest('a')) abrir(false); });

// El formulario todavía no envía mensajes: falta definir el correo de destino.
document.getElementById('formulario').addEventListener('submit', (e) => {
  e.preventDefault();
  document.getElementById('aviso').hidden = false;
});
