// Team e colori: per aggiungerne o cambiarne uno modifica solo questa lista
var TEAM = [
  { nome: 'Sbirra+Panettone', colore: '#e53935' }, // rosso
  { nome: 'Sbirra+Pandoro',   colore: '#fb8c00' }, // arancione
  { nome: 'Chill+Panettone',  colore: '#1e88e5' }, // blu
  { nome: 'Chill+Pandoro',    colore: '#ec407a' }  // rosa
];

function coloreTeam(nome) {
  for (var i = 0; i < TEAM.length; i++) if (TEAM[i].nome === nome) return TEAM[i].colore;
  return '#999';
}

// Pallino colorato del team
function pallino(nome) {
  var s = document.createElement('span');
  s.className = 'pallino';
  s.style.background = coloreTeam(nome);
  return s;
}
