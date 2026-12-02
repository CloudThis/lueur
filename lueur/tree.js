// =====================================================================
//  Lueur - arborescence de la base ouverte (panneau à gauche)
//  Dès qu'on est dans une base (ou une de ses tables) :
//  - les tables (nombre de lignes, ▸ pour voir les colonnes : 🔑 clé
//    primaire, 🔗 clé étrangère), puis les vues
//  - les triggers, procédures / fonctions et événements (lien vers l'onglet)
//  - un champ pour filtrer, ⟳ pour relire, « « » pour replier le panneau
//  La table ouverte est en surbrillance. Un clic ouvre la table (Parcourir).
// =====================================================================
(function () {
  const KEY = 'bs.tree';
  let data = null, loading = null, filter = '', stale = true;
  const open = {};   // tables dépliées, par base : { base: Set }
  const hidden = () => localStorage.getItem(KEY) === 'off';

  // une seule requête pour toute la base (relue si on change de base ou si la structure change)
  async function load(db) {
    // window.api.query plutôt que run() : pas de ligne dans le journal SQL à chaque clic
    const res = await window.api.query(
      'SELECT TABLE_NAME, TABLE_TYPE, TABLE_ROWS FROM information_schema.TABLES WHERE TABLE_SCHEMA = ? ORDER BY TABLE_NAME;' +
      'SELECT TABLE_NAME, COLUMN_NAME, COLUMN_TYPE, COLUMN_KEY FROM information_schema.COLUMNS WHERE TABLE_SCHEMA = ? ORDER BY TABLE_NAME, ORDINAL_POSITION;' +
      'SELECT TABLE_NAME, COLUMN_NAME, REFERENCED_TABLE_NAME FROM information_schema.KEY_COLUMN_USAGE WHERE TABLE_SCHEMA = ? AND REFERENCED_TABLE_NAME IS NOT NULL;' +
      "SELECT 'trigger', COUNT(*) FROM information_schema.TRIGGERS WHERE TRIGGER_SCHEMA = ? UNION ALL " +
      "SELECT 'routine', COUNT(*) FROM information_schema.ROUTINES WHERE ROUTINE_SCHEMA = ? UNION ALL " +
      "SELECT 'event', COUNT(*) FROM information_schema.EVENTS WHERE EVENT_SCHEMA = ?", [db, db, db, db, db, db], db);
    if (!res.ok) throw new Error(res.error);
    const [t, c, k, o] = res.data.results.map(r => r.rows);
    const fk = {};
    k.forEach(([tb, col, ref]) => fk[tb + '.' + col] = ref);
    const cols = {};
    c.forEach(([tb, name, type, key]) => (cols[tb] = cols[tb] || []).push({ name, type, pk: key === 'PRI', fk: fk[tb + '.' + name] }));
    const counts = Object.fromEntries(o.map(r => [r[0], Number(r[1])]));
    return { db, at: Date.now(), tables: t.map(r => ({ name: r[0], view: r[1] === 'VIEW', rows: r[2] === null ? null : Number(r[2]) })), cols, counts };
  }

  const fmtRows = n => n === null ? '' : n >= 1e6 ? (n / 1e6).toFixed(1).replace('.', ',') + ' M' : n >= 1e4 ? Math.round(n / 1e3) + ' k' : String(n);

  function draw(aside) {
    const db = state.db, d = data;
    const set = open[db] || (open[db] = new Set());
    const f = filter.toLowerCase();
    const shown = d.tables.filter(t => !f || t.name.toLowerCase().includes(f) || (d.cols[t.name] || []).some(c => c.name.toLowerCase().includes(f)));
    const item = t => {
      const isOpen = set.has(t.name) || (f && !t.name.toLowerCase().includes(f));   // filtre sur une colonne : on déplie
      const cols = d.cols[t.name] || [];
      return '<div class="tr-node' + (t.name === state.table ? ' active' : '') + '">' +
        '<div class="tr-row" data-t="' + h(t.name) + '">' +
        '<button class="tr-caret" data-caret="' + h(t.name) + '" title="Colonnes">' + (isOpen ? '▾' : '▸') + '</button>' +
        '<span class="tr-ico">' + (t.view ? '👁' : '▦') + '</span><span class="tr-name" translate="no">' + h(t.name) + '</span>' +
        (t.view ? '' : '<span class="tr-count" title="lignes (environ)">' + fmtRows(t.rows) + '</span>') + '</div>' +
        (isOpen ? '<div class="tr-cols">' + cols.map(c => '<div class="tr-col" title="' + h(c.type) + (c.fk ? ' → ' + h(c.fk) : '') + '"' + (f && c.name.toLowerCase().includes(f) ? ' data-hit' : '') + '>' +
          '<span class="tr-ico small">' + (c.pk ? '🔑' : c.fk ? '🔗' : '·') + '</span><span class="tr-name" translate="no">' + h(c.name) + '</span><span class="tr-type">' + h(String(c.type).replace(/\(.*$/, '')) + '</span></div>').join('') + '</div>' : '') +
        '</div>';
    };
    const tables = shown.filter(t => !t.view), views = shown.filter(t => t.view);
    const obj = (tab, ico, label, n) => '<button class="tr-obj' + (!state.table && state.tab === tab ? ' active' : '') + '" data-tab="' + tab + '"><span class="tr-ico">' + ico + '</span><span class="tr-name">' + label + '</span><span class="tr-count">' + n + '</span></button>';

    aside.innerHTML =
      '<div class="tr-head"><button class="tr-db' + (!state.table ? ' active' : '') + '" data-db title="Ouvrir la base" style="--c:' + dbColor(db) + '"><i class="dot"></i><span translate="no">' + h(db) + '</span></button>' +
      '<button class="icon-btn" data-refresh title="Relire la base">⟳</button><button class="icon-btn" data-hide title="Replier le panneau">«</button></div>' +
      '<input class="tr-filter" placeholder="Filtrer les tables, colonnes…" value="' + h(filter) + '" spellcheck="false">' +
      '<div class="tr-scroll">' +
      '<div class="tr-section">Tables <span class="tr-count">' + tables.length + '</span></div>' +
      (tables.length ? tables.map(item).join('') : '<p class="tr-empty">' + (f ? 'Aucune table ne correspond.' : 'Aucune table pour l\'instant.') + '</p>') +
      (views.length ? '<div class="tr-section">Vues <span class="tr-count">' + views.length + '</span></div>' + views.map(item).join('') : '') +
      '<div class="tr-section">Objets</div>' +
      obj('triggers', '⚡', 'Triggers', d.counts.trigger || 0) + obj('routines', '🧩', 'Procédures', d.counts.routine || 0) + obj('events', '⏰', 'Événements', d.counts.event || 0) +
      '</div>';

    const input = $('.tr-filter', aside);
    input.oninput = () => { filter = input.value; const pos = input.selectionStart; draw(aside); const i2 = $('.tr-filter', aside); i2.focus(); i2.setSelectionRange(pos, pos); };
    const act = $('.tr-node.active', aside);
    if (act && !aside._scrolled) { act.scrollIntoView({ block: 'nearest' }); aside._scrolled = true; }
  }

  async function update() {
    const aside = $('#dbtree');
    if (!aside) return;
    const on = !!(state.server && state.db) && !hidden();
    document.body.classList.toggle('tree-on', on);
    document.body.classList.toggle('tree-hidden', !!(state.server && state.db) && hidden());
    if (!on) return;
    const db = state.db;
    if (!data || data.db !== db || stale || Date.now() - data.at > 60000) {
      if (!data || data.db !== db) { aside.innerHTML = '<p class="tr-empty">⏳</p>'; filter = ''; aside._scrolled = false; }
      stale = false;
      try { const p = loading = load(db); const d = await p; if (loading !== p || state.db !== db) return; data = d; }
      catch (e) { aside.innerHTML = '<div class="alert danger small">' + h(e.message) + '</div>'; return; }
    }
    draw(aside);
  }

  document.addEventListener('DOMContentLoaded', () => {
    // le panneau à gauche du contenu : #tree-row = [ panneau | #main ]
    const main = $('#main');
    const row = document.createElement('div');
    row.id = 'tree-row';
    main.before(row);
    const aside = document.createElement('aside');
    aside.id = 'dbtree';
    const reopen = document.createElement('button');
    reopen.id = 'tree-open'; reopen.className = 'icon-btn'; reopen.title = 'Afficher l\'arborescence de la base'; reopen.textContent = '»';
    row.append(aside, reopen, main);

    aside.addEventListener('click', e => {
      const caret = e.target.closest('[data-caret]');
      if (caret) {
        const set = open[state.db] || (open[state.db] = new Set());
        set.has(caret.dataset.caret) ? set.delete(caret.dataset.caret) : set.add(caret.dataset.caret);
        return draw(aside);
      }
      const t = e.target.closest('[data-t]');
      if (t) return go(state.db, t.dataset.t, t.dataset.t === state.table ? state.tab : 'browse');
      const tab = e.target.closest('[data-tab]');
      if (tab) return go(state.db, null, tab.dataset.tab);
      if (e.target.closest('[data-db]')) return go(state.db, null, 'tables');
      if (e.target.closest('[data-refresh]')) { stale = true; return update(); }
      if (e.target.closest('[data-hide]')) { localStorage.setItem(KEY, 'off'); return update(); }
    });
    aside.addEventListener('dblclick', e => {
      const t = e.target.closest('[data-t]');
      if (t) go(state.db, t.dataset.t, 'structure');
    });
    reopen.onclick = () => { localStorage.removeItem(KEY); update(); };
  });

  // à chaque écran affiché, on met le panneau à jour (la table ouverte en surbrillance)
  const renderOrig = render;
  render = function () { renderOrig.apply(this, arguments); update(); };
  // loadTree() appelle renderTree() quand la structure change (CREATE, DROP…) : on relit la base
  renderTree = function () { stale = true; update(); };

  window.DbTree = { update, refresh: () => { stale = true; return update(); } };
})();
