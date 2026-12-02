// =====================================================================
//  Lueur - bouton « ⬇ Installer l'appli »
//  Une simple fenêtre Edge « --app » (le raccourci de l'installateur) a une
//  icône floue dans la barre des tâches : Edge étire l'icône de 16 px de la
//  page. Installé comme appli Edge, Lueur utilise les grandes icônes du
//  manifest.json et l'icône est nette.
//  Quand Edge dit que Lueur peut être installé (événement beforeinstallprompt),
//  un bouton apparaît (barre du haut et écran de connexion) ; un clic ouvre la
//  fenêtre d'installation d'Edge, qui propose ensuite l'épinglage et le
//  raccourci sur le Bureau. Déjà installé : pas de bouton.
// =====================================================================
(function () {
  let prompt = null;

  function buttons() {
    const make = cls => {
      const b = document.createElement('button');
      b.type = 'button'; b.className = cls + ' install-app-btn'; b.hidden = true;
      b.textContent = '⬇ Installer l\'appli';
      b.title = 'Installer Lueur comme appli Edge : icône nette dans la barre des tâches, raccourci sur le Bureau';
      b.onclick = install;
      return b;
    };
    const right = document.querySelector('.tb-right');
    if (right) right.prepend(make('btn small'));
    const login = document.querySelector('#login-screen .update-btn');
    if (login) login.after(make('btn small'));
  }
  const show = on => document.querySelectorAll('.install-app-btn').forEach(b => b.hidden = !on);

  async function install() {
    if (!prompt) return;
    prompt.prompt();
    const choice = await prompt.userChoice.catch(() => null);
    prompt = null; show(false);
    if (choice && choice.outcome === 'accepted') toast('Lueur est installé : épingle la nouvelle appli à la barre des tâches et supprime l\'ancien raccourci', 'success');
  }

  window.addEventListener('beforeinstallprompt', e => { e.preventDefault(); prompt = e; show(true); });
  window.addEventListener('appinstalled', () => { prompt = null; show(false); });
  document.addEventListener('DOMContentLoaded', buttons);

  window.InstallApp = { install, available: () => !!prompt };
})();
