'use strict';
// Die Einladung steht hinter dem # in der Adresse. Browser schicken diesen Teil nie an den Webserver.
function show() {
  const m = /^#([a-z0-9.-]+\/[A-Za-z0-9_-]{22,60}\/[A-Za-z0-9_-]{43})$/.exec(location.hash);
  document.getElementById('invite').hidden = !m;
  document.getElementById('none').hidden = !!m;
  if (location.hash === '#update') document.getElementById('none').hidden = true;
  if (!m) return;
  // Fest an Ro gerichtet, damit keine andere App die Einladung abfängt.
  document.getElementById('join').href = 'intent://join/' + m[1] + '#Intent;scheme=ro;package=app.ro;end';
  document.getElementById('copy').onclick = async (e) => {
    try {
      await navigator.clipboard.writeText('ro:' + m[1]);
      e.target.textContent = 'Kopiert, jetzt unter Rangliste einfügen';
    } catch {
      e.target.textContent = 'Bitte den Link aus der Nachricht kopieren';
    }
  };
}
addEventListener('hashchange', show);
show();
