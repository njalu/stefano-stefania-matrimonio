'use strict';

const form = document.querySelector('.rsvp-form');
const submitButton = form.querySelector('button[type="submit"]');
const draft = document.querySelector('#rsvp-draft');
const message = document.querySelector('#rsvp-message');
const emailLink = document.querySelector('#rsvp-email-link');
const emailHint = document.querySelector('#rsvp-email-hint');
const recipient = form.dataset.rsvpEmail.trim();

emailHint.textContent = recipient
  ? 'Se l’app di posta non si apre, copia il testo e invialo a ' + recipient + '.'
  : 'Aggiungi come destinatario chi ti ha inviato l’invito. Se l’app di posta non si apre, copia il testo e rispondi direttamente all’invito.';

form.addEventListener('submit', (event) => {
  event.preventDefault();
  const fields = new FormData(form);
  const field = (name) => fields.get(name).trim();
  const family = field('family');

  if (!family) {
    const input = form.elements.namedItem('family');
    input.setCustomValidity('Inserisci il nome o la famiglia.');
    input.reportValidity();
    return;
  }

  const body = [
    'Ciao Stefano e Stefania!',
    'Ecco la nostra conferma per il matrimonio.',
    'Nome o famiglia: ' + family,
    'Numero di partecipanti: ' + field('participants'),
    'Intolleranze o allergie: ' + (field('diet') || 'Nessuna indicata'),
    'Altre richieste e note: ' + (field('notes') || 'Nessuna nota'),
  ].join('\r\n\r\n');
  const query = new URLSearchParams({
    subject: 'Conferma presenza · Stefano e Stefania',
    body,
  }).toString().replaceAll('+', '%20');

  message.value = body;
  emailLink.href = 'mailto:' + encodeURIComponent(recipient).replace('%40', '@') + '?' + query;
  draft.hidden = false;
  emailLink.focus();
});

form.addEventListener('input', (event) => {
  if (event.target.name === 'family') event.target.setCustomValidity('');
  draft.hidden = true;
});

submitButton.disabled = false;
