const WA_NUMBER = '5511989266015';

function openWhats(e) {
  e.preventDefault();

  const url = document.getElementById('waLink').href;
  window.open(url, '_blank');
}

function submitForm(e) {
  e.preventDefault();

  const name = encodeURIComponent(
    document.getElementById('name').value.trim()
  );

  const service = encodeURIComponent(
    document.getElementById('service').value
  );

  const details = encodeURIComponent(
    document.getElementById('details').value.trim()
  );

  const text =
    `Olá, sou do bairro e gostaria de agendar um serviço.\n\n` +
    `Nome: ${decodeURIComponent(name)}\n` +
    `Serviço: ${decodeURIComponent(service)}\n` +
    `Detalhes: ${decodeURIComponent(details)}`;

  const waUrl =
    `https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(text)}`;

  window.open(waUrl, '_blank');

  return false;
}

document.addEventListener('DOMContentLoaded', () => {

  const whatsTop = document.getElementById('whatsTop');
  const waLink = document.getElementById('waLink');
  const waDirect = document.getElementById('waDirect');

  const baseWhats =
    `https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(
      'Olá DigitalInfo, gostaria de mais informações.'
    )}`;

  whatsTop.href = '#contato';

  waLink.href = baseWhats;
  waDirect.href = baseWhats;

  const hamburger = document.getElementById('hamburger');
  const nav = document.getElementById('nav');

  hamburger.addEventListener('click', () => {

    nav.classList.toggle('show');

    const expanded =
      hamburger.getAttribute('aria-expanded') === 'true';

    hamburger.setAttribute(
      'aria-expanded',
      !expanded
    );
  });

  document.querySelectorAll('#nav a').forEach(link => {

    link.addEventListener('click', () => {

      nav.classList.remove('show');

      hamburger.setAttribute(
        'aria-expanded',
        'false'
      );
    });

  });

});

if ('serviceWorker' in navigator) {

  window.addEventListener('load', () => {

    navigator.serviceWorker
      .register('./SW.js')
      .then(registration => {

        console.log(
          'Service Worker registrado:',
          registration.scope
        );

      })
      .catch(error => {

        console.error(
          'Erro ao registrar Service Worker:',
          error
        );

      });

  });

}