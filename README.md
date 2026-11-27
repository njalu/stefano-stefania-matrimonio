# Stefano & Stefania · Il matrimonio

Versione statica per GitHub Pages. La home è `index.html` e la pagina della storia è `la-nostra-storia.html`.

## Pubblicare su GitHub Pages

1. Estrai lo ZIP e carica il suo contenuto nella radice del repository, mantenendo la cartella `media/` e il file `.nojekyll`. Verifica che `index.html` si veda direttamente nella schermata principale del repository.
2. In **Settings → Pages → Build and deployment**, scegli **Deploy from a branch**.
3. Seleziona **main** e **/(root)**, poi premi **Save**.
4. Quando GitHub mostra **Visit site**, apri il sito e prova il menu, il link alla storia e il download del calendario.

Per usare GitHub Pages con GitHub Free, il repository deve essere pubblico. Anche il sito e le foto saranno accessibili pubblicamente.

Guida ufficiale: https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site

## Conferme di presenza

Il modulo compone un’email sul dispositivo dell’invitato. Dopo aver preparato il testo, l’invitato apre la propria app di posta e invia la conferma. Può anche copiare il testo e rispondere all’invito ricevuto. GitHub Pages non raccoglie le risposte e l’invio automatico della versione Sites richiede un backend separato.

Per precompilare il destinatario, modifica `data-rsvp-email=""` in `index.html`, per esempio con `data-rsvp-email="rsvp@example.com"`. Lasciandolo vuoto, l’invitato inserisce l’indirizzo di chi gli ha mandato l’invito. Un indirizzo configurato qui sarà visibile nel sorgente pubblico.
