# Giochi Flash

Sito statico con giochi al volo. Ogni gioco ha la sua pagina.

## Pubblicare su GitHub Pages
1. Crea un repository e carica tutti i file di questa cartella.
2. Settings → Pages → Source: "Deploy from a branch", branch `main`, cartella `/ (root)`.
3. Dopo un minuto il sito è su `https://TUONOME.github.io/NOMEREPO/`.

## Risposte via email
Le risposte arrivano a ciceri.luca@proton.me tramite FormSubmit (gratis): barzellette come .txt, freestyle come .mp3.
- **Primo invio**: FormSubmit manda un'email di attivazione. Clicca il link, altrimenti non arriva niente.
- Dopo l'attivazione FormSubmit ti dà un codice al posto dell'email: mettilo in `invio.js` (`var EMAIL = 'il-codice';`) così l'indirizzo non è visibile nel sito.

## Pagina Risultati
`risultati.html` si aggiorna a mano: copia un blocco `<section>` (le istruzioni sono nel file).
Gli mp3 dei freestyle vanno nella cartella `Risposte/`.

## Immagini in home
Metti le foto nella cartella `Immagini/` (jpg, png, gif, webp): la home le fa girare in cima, una ogni 3 secondi.
Su GitHub Pages le trova da sola (repo pubblico). Se non funziona, scrivi i nomi dei file nell'array `IMMAGINI` in `index.html`.

## Base del freestyle
Metti un file `base.mp3` nella cartella principale. Se non c'è, la pagina genera da sola una base boom-bap semplice.

## Aggiungere un gioco
Copia `barzelletta.html`, cambia testo e punti, e aggiungi il link in `index.html`.

Nota: il microfono funziona solo su https (GitHub Pages va bene) o in locale con un piccolo server, non aprendo il file con doppio clic.
