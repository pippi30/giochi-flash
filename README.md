# Giochi Flash

Sito statico con giochi al volo. Ogni gioco ha la sua pagina.

## Pubblicare su GitHub Pages
1. Crea un repository e carica tutti i file di questa cartella.
2. Settings → Pages → Source: "Deploy from a branch", branch `main`, cartella `/ (root)`.
3. Dopo un minuto il sito è su `https://TUONOME.github.io/NOMEREPO/`.

## Risposte via email
Le risposte arrivano a ciceri.luca@proton.me tramite FormSubmit (gratis): barzellette e didascalie come .txt, freestyle come .mp3, disegni come .png.
- **Primo invio**: FormSubmit manda un'email di attivazione. Clicca il link, altrimenti non arriva niente.
- Dopo l'attivazione FormSubmit ti dà un codice al posto dell'email: mettilo in `invio.js` (`var EMAIL = 'il-codice';`) così l'indirizzo non è visibile nel sito.

## Giochi
| Gioco | Pagina | Punti | Arriva via email come |
|---|---|---|---|
| Barzelletta | barzelletta.html | 2 | .txt |
| Freestyle | freestyle.html | 5 | .mp3 |
| Disegno | disegno.html | 3 | .png |
| Didascalia | didascalia.html | 2 | .txt |
| Foto o video | foto.html | 3 | .jpg (ridotta) o video (max 9 MB) |

I punti si cambiano nel testo di ogni pagina (e in index.html).

## Ogni settimana: settimana.json
```json
{
  "disegno": "un gatto in vacanza",
  "didascalia": "Didascalia/foto.jpg",
  "foto": "il tuo panorama dalla finestra"
}
```
- `disegno`: il tema del disegno.
- `didascalia`: la foto da commentare (mettila nella cartella `Didascalia/`).
- `foto`: il tema di Foto o video (se lo togli: tema libero).

## Team
Chi gioca sceglie il team sotto il nome (Sbirra+Panettone, Sbirra+Pandoro, Chill+Panettone, Chill+Pandoro).
Il team compare nell'oggetto dell'email: "Barzelletta di Mario (Sbirra+Panettone)".
La lista dei team si cambia in `invio.js` (`var TEAM = [...]`).

Nei risultati il team si aggiunge da solo accanto al nome, leggendo `squadre.json` (da compilare una volta per persona):
```json
{ "Mario": "Sbirra+Panettone", "Luca": "Chill+Pandoro" }
```
In alternativa puoi scrivere direttamente `"Mario (Sbirra+Panettone)"` come nome nei JSON dei risultati.

## Risultati
Quattro file JSON, tutti nel formato `{ "Nome": "..." }`:
- `barzellette.json` → testo della barzelletta
- `audio.json` → `Musiche/freestyle_Nome.mp3` (mp3 nella cartella `Musiche/`)
- `disegni.json` → `Disegni/disegno_Nome.png` (png nella cartella `Disegni/`)
- `didascalie.json` → testo della didascalia
- `foto.json` → `Foto/foto_Nome.jpg` o `Foto/video_Nome.mp4` (file nella cartella `Foto/`)

Se scrivi solo il nome del file, la cartella giusta viene aggiunta da sola.
Ogni nome una volta sola per file; virgola dopo ogni riga tranne l'ultima; a capo come `
`.

Pagine:
- `risultati.html` (pubblica, da proiettare): solo i nomi + QR dei cinque giochi.
- `risultati2.html` (admin, non linkata): toggle per mostrare le risposte, player dei freestyle, pulsanti "Cicla".
- `cicla.html?g=barzellette` / `?g=disegni` / `?g=didascalie` / `?g=foto`: una risposta per volta, autore nascosto finché non premi "Chi è?".

## Immagini in home
Metti le foto nella cartella `Immagini/` (jpg, png, gif, webp): la home le fa girare in cima, una ogni 3 secondi.
Su GitHub Pages le trova da sola (repo pubblico). Se non funziona, scrivi i nomi dei file nell'array `IMMAGINI` in `index.html`.

## Base del freestyle
Metti un file `base.mp3` nella cartella principale. Se non c'è, la pagina genera da sola una base boom-bap semplice.

## Aggiungere un gioco
Copia `barzelletta.html`, cambia testo e punti, e aggiungi il link in `index.html` (e il QR in `risultati.html`).

Nota: il microfono funziona solo su https (GitHub Pages va bene) o in locale con un piccolo server, non aprendo il file con doppio clic.
