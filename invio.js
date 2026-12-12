// Invio risposte via email con FormSubmit (https://formsubmit.co)
var EMAIL = 'ciceri.matteo@proton.me';

// Manda un file come allegato email. Dopo l'invio si torna alla pagina con ?inviato=1
function inviaPerEmail(file, oggetto, nome) {
  var form = document.createElement('form');
  form.method = 'POST';
  form.enctype = 'multipart/form-data';
  form.action = 'https://formsubmit.co/' + EMAIL;
  form.style.display = 'none';

  var campi = {
    _subject: oggetto,
    _captcha: 'false',
    _template: 'table',
    _next: location.href.split('?')[0] + '?inviato=1',
    nome: nome
  };
  for (var k in campi) {
    var i = document.createElement('input');
    i.type = 'hidden'; i.name = k; i.value = campi[k];
    form.appendChild(i);
  }

  var f = document.createElement('input');
  f.type = 'file'; f.name = 'allegato';
  var dt = new DataTransfer();
  dt.items.add(file);
  f.files = dt.files;
  form.appendChild(f);

  document.body.appendChild(form);
  form.submit();
}

// Messaggio di conferma dopo il ritorno da FormSubmit
if (location.search.indexOf('inviato=1') >= 0) {
  document.addEventListener('DOMContentLoaded', function () {
    var p = document.createElement('p');
    p.className = 'ok';
    p.innerHTML = '✅ Inviato! Domenica si vota.';
    document.querySelector('h1').after(p);
  });
}
