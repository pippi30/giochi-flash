// Invio risposte via email con FormSubmit (https://formsubmit.co)
var EMAIL = 'ciceri.matteo@proton.me';

// Manda un file come allegato email, in sottofondo (la pagina resta dov'è).
// FormSubmit può metterci anche 20 secondi: per i file piccoli la richiesta
// continua anche se si chiude la pagina (keepalive), per gli mp3 bisogna aspettare.
function inviaPerEmail(file, oggetto, nome) {
  var dati = new FormData();
  dati.append('_subject', oggetto);
  dati.append('_captcha', 'false');
  dati.append('_template', 'table');
  dati.append('nome', nome);
  dati.append('allegato', file, file.name);

  return fetch('https://formsubmit.co/' + EMAIL, {
    method: 'POST',
    body: dati,
    mode: 'no-cors',
    keepalive: file.size < 60000
  });
}
