'use strict';

const rsvpForm = document.querySelector('.rsvp-form');
const submitButton = rsvpForm.querySelector('button[type="submit"]');
const familyInput = rsvpForm.elements.namedItem('family');

familyInput.addEventListener('input', () => familyInput.setCustomValidity(''));

rsvpForm.addEventListener('submit', (event) => {
  event.preventDefault();

  const fields = new FormData(rsvpForm);
  const family = familyInput.value.trim();
  if (!family) {
    familyInput.setCustomValidity('Inserisci il nome o la famiglia.');
    familyInput.reportValidity();
    return;
  }

  const participants = Number(fields.get('participants'));
  const diet = fields.get('diet').trim();
  const notes = fields.get('notes').trim();

  const message = [
    'Ciao Stefano! Ti confermo la nostra partecipazione al matrimonio.',
    `Nome o famiglia: ${family}`,
    `Numero di partecipanti: ${participants}`,
    `Intolleranze o allergie: ${diet || 'Nessuna indicata'}`,
    `Altre richieste e note: ${notes || 'Nessuna nota'}`,
  ].join('\n\n');

  window.location.assign(`https://wa.me/393423936390?text=${encodeURIComponent(message)}`);
});

submitButton.disabled = false;
