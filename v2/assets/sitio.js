const boton = document.querySelector('.menu');
const nav = document.getElementById('menu');
function abrir(si) {
  nav.classList.toggle('abierta', si);
  boton.setAttribute('aria-expanded', si);
  boton.textContent = si ? 'Cerrar' : 'Menú';
}
boton.addEventListener('click', () => abrir(!nav.classList.contains('abierta')));
nav.addEventListener('click', (e) => { if (e.target.closest('a')) abrir(false); });

// Pestañas de especialidades: clic o flechas del teclado.
const fichas = [...document.querySelectorAll('[role="tab"]')];
function elegir(ficha) {
  fichas.forEach((f) => {
    const si = f === ficha;
    f.setAttribute('aria-selected', si);
    f.tabIndex = si ? 0 : -1;
    document.getElementById(f.getAttribute('aria-controls')).classList.toggle('activo', si);
  });
}
fichas.forEach((f, i) => {
  f.addEventListener('click', () => elegir(f));
  f.addEventListener('keydown', (e) => {
    const a = { ArrowRight: i + 1, ArrowLeft: i - 1, Home: 0, End: fichas.length - 1 }[e.key];
    if (a === undefined) return;
    e.preventDefault();
    const otra = fichas[(a + fichas.length) % fichas.length];
    elegir(otra);
    otra.focus();
  });
});

// Cada especialidad lleva al formulario con su especialidad ya elegida.
document.querySelectorAll('[data-area]').forEach((a) => a.addEventListener('click', () => {
  document.getElementById('area').value = a.dataset.area;
}));

// El formulario todavía no envía mensajes: falta definir el correo de destino.
document.getElementById('formulario').addEventListener('submit', (e) => {
  e.preventDefault();
  document.getElementById('aviso').textContent = 'Esta es una propuesta: el formulario todavía no envía mensajes.';
});

// Etapas electorales: el mouse, el teclado o un toque muestran la explicación de una etapa a la vez.
const linea = document.querySelector('.linea');
if (linea) {
  const etapas = [...linea.children];
  const mostrar = (cual) => etapas.forEach((li) => {
    li.classList.toggle('activa', li === cual);
    li.querySelector('button').setAttribute('aria-expanded', li === cual);
  });
  linea.classList.add('viva');
  etapas.forEach((li) => {
    li.addEventListener('pointerenter', (e) => { if (e.pointerType === 'mouse') mostrar(li); });
    li.querySelector('button').addEventListener('focus', () => mostrar(li));
    li.querySelector('button').addEventListener('click', () => mostrar(li));
  });
  linea.addEventListener('pointerleave', (e) => { if (e.pointerType === 'mouse') mostrar(null); });
  linea.addEventListener('focusout', (e) => { if (!linea.contains(e.relatedTarget)) mostrar(null); });
  linea.addEventListener('keydown', (e) => { if (e.key === 'Escape') mostrar(null); });
}
