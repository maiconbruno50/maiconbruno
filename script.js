// Smooth scroll and small UX touches
(() => {
  const y = document.getElementById('y'); if (y) y.textContent = new Date().getFullYear();
  for (const a of document.querySelectorAll('a[href^="#"]')) {
    a.addEventListener('click', (e) => {
      const id = a.getAttribute('href').slice(1);
      const el = document.getElementById(id);
      if (el) {
        e.preventDefault();
        el.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    });
  }
  // Simple form guard for Formspree placeholder
  const form = document.getElementById('leadForm');
  if (form) {
    form.addEventListener('submit', (e) => {
      const action = form.getAttribute('action') || '';
      if (form.dataset.requiresEndpoint && action.includes('SEU-ENDPOINT')) {
        e.preventDefault();
        alert('Antes de publicar, substitua o "SEU-ENDPOINT" do Formspree no atributo action do formulário.');
        return false;
      }
    });
  }
})();