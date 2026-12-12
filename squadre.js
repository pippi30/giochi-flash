// Team dei partecipanti, da squadre.json:  { "Nome": "Sbirra+Panettone" }
// Nei risultati il nome diventa "Mario (Sbirra+Panettone)".
// Se nel JSON dei risultati hai già scritto "Mario (Team)", resta com'è.
var SQUADRE = fetch('squadre.json', { cache: 'no-cache' })
  .then(function (r) { return r.ok ? r.json() : {}; })
  .catch(function () { return {}; });

function nomeConTeam(nome, squadre) {
  if (/\(.+\)\s*$/.test(nome) || !squadre[nome]) return nome;
  return nome + ' (' + squadre[nome] + ')';
}

// Scrive "Nome (Team)" dentro un elemento: nome in grassetto, team normale
function scriviNome(el, nome, squadre) {
  var completo = nomeConTeam(nome, squadre);
  var m = completo.match(/^(.*?)\s*(\(.+\))\s*$/);
  el.textContent = '';
  var b = document.createElement('b');
  b.textContent = m ? m[1] : completo;
  el.appendChild(b);
  if (m) {
    var s = document.createElement('span');
    s.className = 'team';
    s.textContent = ' ' + m[2];
    el.appendChild(s);
  }
}
