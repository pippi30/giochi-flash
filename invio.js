// Invio risposte via email con FormSubmit (https://formsubmit.co)
var EMAIL = 'ciceri.matteo@proton.me';

// Team: per aggiungerne o cambiarne uno modifica questa lista
var TEAM = ['Sbirra+Panettone', 'Sbirra+Pandoro', 'Chill+Panettone', 'Chill+Pandoro'];

// Aggiunge il menu "Il tuo team" subito sotto il campo nome (e ricorda la scelta)
document.addEventListener('DOMContentLoaded', function () {
  var nome = document.getElementById('nome');
  if (!nome) return;
  var p = document.createElement('p');
  p.innerHTML = '<label>Il tuo team<br><select id="team"><option value="">— scegli il team —</option></select></label>';
  var sel = p.querySelector('select');
  TEAM.forEach(function (t) {
    var o = document.createElement('option');
    o.value = o.textContent = t;
    sel.appendChild(o);
  });
  try { sel.value = localStorage.getItem('team') || ''; } catch (e) {}
  sel.onchange = function () { try { localStorage.setItem('team', sel.value); } catch (e) {} };
  nome.closest('p').after(p);
});

// Da chiamare prima di inviare: false (con avviso) se il team non è scelto
function teamScelto() {
  var sel = document.getElementById('team');
  if (sel && sel.value) return sel.value;
  alert('Scegli il tuo team!');
  if (sel) sel.focus();
  return false;
}

// Manda un file come allegato email, in sottofondo (la pagina resta dov'è).
// FormSubmit può metterci anche 20 secondi: per i file piccoli la richiesta
// continua anche se si chiude la pagina (keepalive), per gli mp3 bisogna aspettare.
function inviaPerEmail(file, oggetto, nome) {
  var team = (document.getElementById('team') || {}).value || '';
  var dati = new FormData();
  dati.append('_subject', team ? oggetto + ' (' + team + ')' : oggetto);
  dati.append('_captcha', 'false');
  dati.append('_template', 'table');
  dati.append('nome', nome);
  dati.append('team', team);
  dati.append('allegato', file, file.name);

  return fetch('https://formsubmit.co/' + EMAIL, {
    method: 'POST',
    body: dati,
    mode: 'no-cors',
    keepalive: file.size < 60000
  });
}
