const WA_NUMBER = '5599999999999';

function openWhats(e) {
  e.preventDefault();
  const url = document.getElementById('waLink').href;
  window.open(url, '_blank');
}

function submitForm(e) {
  e.preventDefault();
  const name = encodeURIComponent(document.getElementById('name').value.trim());
  const service = encodeURIComponent(document.getElementById('service').value);
  const details = encodeURIComponent(document.getElementById('details').value.trim());
  const text = `Ol%C3%A1%2C%20sou%20do%20bairro%20e%20gostaria%20de%20agendar%20um%20servi%C3%A7o.%0A%0ANome%3A%20${name}%0AServi%C3%A7o%3A%20${service}%0ADetalhes%3A%20${details}`;

  const waUrl = `https://wa.me/${WA_NUMBER}?text=${text}`;
  window.open(waUrl,'_blank');
  return false;
}

document.addEventListener('DOMContentLoaded', ()=>{
  const top = document.getElementById('whatsTop');
  const waLink = document.getElementById('waLink');
  const base = `https://wa.me/${WA_NUMBER}`;
  top.href = '#contato';
  waLink.href = base + '?text=Ol%C3%A1%20InfoTech%20-%20gostaria%20de%20mais%20informa%C3%A7%C3%B5es.';
  document.getElementById('waDirect').href = waLink.href;
});

const hamburger = document.getElementById('hamburger');
const nav = document.getElementById('nav');

hamburger.addEventListener('click', () => {
  nav.classList.toggle('show');

  const navLinks = document.querySelectorAll('#nav a');

navLinks.forEach(link => {
  link.addEventListener('click', () => {
    nav.classList.remove('show');
  });
});
});

if ('serviceWorker' in navigator) {
  window.addEventListener('load', () => {
    navigator.serviceWorker.register('/SW.js')
      .then(reg => console.log('Service Worker registrado:', reg.scope))
      .catch(err => console.log('Erro ao registrar Service Worker:', err));
  });
}