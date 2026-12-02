// =====================================================================
//  Lueur - raccourcis clavier
//  ? (hors d'un champ) : la fenêtre d'aide avec tous les raccourcis
//  Alt+1 … Alt+9 (ou Ctrl+1 … 9) : onglets de la base / de la table ouverte
//  Alt+H : accueil · Alt+S : éditeur SQL · / : chercher dans la page
//  Dans l'éditeur SQL : Ctrl+S = favori, Alt+N = nouvel onglet
//  (les autres raccourcis viennent des autres fichiers : Ctrl+K, Ctrl+Entrée…)
// =====================================================================
(function () {
  const GROUPS = [
    ['Partout', [
      ['Ctrl', 'K'], 'Recherche rapide : bases, tables, actions…',
      ['?'], 'Cette fenêtre d\'aide',
      ['Alt', 'H'], 'Accueil : toutes les bases',
      ['Alt', 'S'], 'Éditeur SQL',
      ['Alt', '1 … 9'], 'Onglets de la base ou de la table ouverte',
      ['/'], 'Chercher dans la page (Parcourir, Rechercher)',
      ['F5'], 'Actualiser l\'écran (sans perdre la connexion)',
      ['Échap'], 'Fermer une fenêtre, un menu'
    ]],
    ['Éditeur SQL', [
      ['Ctrl', 'Entrée'], 'Exécuter (seulement la sélection s\'il y en a une)',
      ['Ctrl', 'Espace'], 'Ouvrir l\'auto-complétion',
      ['Tab'], 'Valider l\'auto-complétion, ou insérer 4 espaces',
      ['Ctrl', 'Maj', 'F'], 'Mettre en forme le SQL',
      ['Ctrl', 'S'], 'Ajouter la requête aux favoris',
      ['Alt', 'N'], 'Nouvel onglet SQL'
    ]],
    ['Données', [
      ['Double-clic'], 'Modifier une case (Entrée pour valider, Échap pour annuler)',
      ['Ctrl', 'Z'], 'Annuler la dernière modification de ligne (barre ↩ Annuler)',
      ['Glisser'], 'Lâcher un fichier .sql ou .csv sur la fenêtre pour l\'importer'
    ]]
  ];
  const keys = k => k.map(x => '<kbd>' + h(x) + '</kbd>').join('<span class="kb-plus">+</span>');

  function help() {
    if ($('.kb-help')) return;
    modal('<h3>⌨ Raccourcis clavier</h3><div class="kb-help">' + GROUPS.map(([title, list]) => '<div class="kb-group"><div class="kb-title">' + h(title) + '</div>' +
      list.reduce((a, x, i) => i % 2 ? a + '<div class="kb-desc">' + h(x) + '</div></div>' : a + '<div class="kb-row"><div class="kb-keys">' + keys(x) + '</div>', '') + '</div>').join('') + '</div>' +
      '<div class="modal-actions"><button class="btn primary" data-x>OK</button></div>', (back, close) => {
      back.firstChild.style.width = '620px';
      $('[data-x]', back).onclick = close;
    });
  }

  const typing = e => e.target && e.target.closest && e.target.closest('input, textarea, select, [contenteditable]');
  document.addEventListener('keydown', e => {
    if (!state.server || $('#palette') && !$('#palette').hidden) return;
    const alt = e.altKey && !e.ctrlKey && !e.metaKey, ctrl = (e.ctrlKey || e.metaKey) && !e.altKey;

    // ? : aide (pas pendant la saisie)
    if (e.key === '?' && !typing(e) && !$('.modal')) { e.preventDefault(); return help(); }
    if ($('.modal')) return;

    // Alt+1…9 / Ctrl+1…9 : onglets
    if ((alt || ctrl) && /^[1-9]$/.test(e.key) && state.db) {
      const tabs = TABS[state.table ? 'table' : 'db'], t = tabs[Number(e.key) - 1];
      if (t) { e.preventDefault(); state.tab = t[0]; render(); }
      return;
    }
    if (alt && e.code === 'KeyH') { e.preventDefault(); return go(null, null, 'home'); }
    if (alt && e.code === 'KeyS') { e.preventDefault(); state.tab = 'sql'; return render(); }

    // dans l'éditeur SQL
    if (state.tab === 'sql') {
      if (ctrl && e.key.toLowerCase() === 's') { e.preventDefault(); const b = $$('#view button').find(x => /Favori/.test(x.textContent)); if (b) b.click(); return; }
      if (alt && e.code === 'KeyN') { e.preventDefault(); const b = $('#view .sqt-add'); if (b) b.click(); return; }
    }
    // / : chercher dans la page
    if (e.key === '/' && !typing(e)) {
      const s = $('#br-search, #se-term, #fv-filter', $('#view'));
      if (s) { e.preventDefault(); s.focus(); s.select(); }
    }
  });

  PALETTE_HOOKS.push((items, match) => {
    if (match('Raccourcis clavier', 'aide touches shortcuts')) items.push({ group: 'Actions', ico: '⌨', label: 'Raccourcis clavier', sub: 'touche ?', run: help });
  });

  window.Shortcuts = { help };
})();
