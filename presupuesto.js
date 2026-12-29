const form = document.querySelector('#quote');
const service = document.querySelector('#service');
const client = form.elements.client;

document.querySelectorAll('[data-service]').forEach(link => {
  link.addEventListener('click', () => { service.value = link.dataset.service; });
});
document.querySelector('[data-workshop]').addEventListener('click', () => {
  client.value = 'taller';
});

form.addEventListener('submit', event => {
  event.preventDefault();
  const url = new URL(form.action);
  const message = [
    'Hola Javi, solicito presupuesto como ' + client.value + '.',
    service.selectedOptions[0].textContent + '.',
    'Unidades: ' + document.querySelector('#qty').value,
    document.querySelector('#details').value.trim()
  ].filter(Boolean).join('\n');
  url.searchParams.set('text', message);
  window.open(url.href, '_blank', 'noopener,noreferrer');
});

// Carga el motor 3D solo al acercarse al visor.
function loadViewer() {
  const script = document.createElement('script');
  script.src = 'vendor/visor.js?v=studio2';
  script.onerror = () => {
    document.querySelector('#status').textContent = 'No se pudo cargar el visor. Recarga la página para volver a intentarlo.';
  };
  document.head.append(script);
}
if ('IntersectionObserver' in window) {
  const observer = new IntersectionObserver(entries => {
    if (entries.some(entry => entry.isIntersecting)) {
      observer.disconnect();
      loadViewer();
    }
  }, {rootMargin:'900px'});
  observer.observe(document.querySelector('#visor'));
} else {
  loadViewer();
}
