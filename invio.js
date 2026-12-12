// Invio risposte via email con FormSubmit (https://formsubmit.co)
var EMAIL = 'ciceri.matteo@proton.me';

// Scelta del team (lista e colori in team.js): pulsanti colorati sotto il campo nome.
// La scelta finisce nel campo nascosto #team e il telefono se la ricorda.
document.addEventListener('DOMContentLoaded', function () {
  var nome = document.getElementById('nome');
  if (!nome) return;
  var box = document.createElement('div');
  box.innerHTML = '<p style="margin-bottom:4px">Il tuo team</p><input type="hidden" id="team"><div class="scelta-team" id="sceltaTeam"></div>';
  var campo = box.querySelector('#team'), lista = box.querySelector('#sceltaTeam');

  function seleziona(t) {
    campo.value = t;
    lista.querySelectorAll('button').forEach(function (b) {
      var on = b.dataset.team === t;
      b.classList.toggle('scelto', on);
      b.style.background = on ? coloreTeam(b.dataset.team) : '#fff';
      b.style.color = on ? '#fff' : '#000';
    });
    try { localStorage.setItem('team', t); } catch (e) {}
  }

  TEAM.forEach(function (t) {
    var b = document.createElement('button');
    b.type = 'button';
    b.dataset.team = t.nome;
    b.style.borderColor = t.colore;
    b.appendChild(pallino(t.nome));
    b.appendChild(document.createTextNode(' ' + t.nome));
    b.onclick = function () { seleziona(t.nome); };
    lista.appendChild(b);
  });

  nome.closest('p').after(box);
  var salvato = '';
  try { salvato = localStorage.getItem('team') || ''; } catch (e) {}
  if (TEAM.some(function (t) { return t.nome === salvato; })) seleziona(salvato);
});

// Da chiamare prima di inviare: false (con avviso) se il team non è scelto
function teamScelto() {
  var campo = document.getElementById('team');
  if (campo && campo.value) return campo.value;
  alert('Scegli il tuo team!');
  var l = document.getElementById('sceltaTeam');
  if (l) l.scrollIntoView({ block: 'center' });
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
