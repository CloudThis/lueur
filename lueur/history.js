// =====================================================================
//  Lueur - historique des modifications (onglet « 🕘 Historique » d'une table)
//  « Surveiller cette table » crée 3 triggers (après INSERT / UPDATE / DELETE)
//  qui écrivent chaque changement dans la table `_lueur_historique` de la
//  base : quand, qui (compte MySQL), quelle ligne, les valeurs avant / après.
//  On voit ensuite la liste, on filtre par ligne, et on peut remettre les
//  anciennes valeurs (ou une ligne supprimée) en un clic.
//  Marche aussi pour les modifications faites ailleurs (phpMyAdmin, un site…).
// =====================================================================
(function () {
  const add = (list, after, tab) => list.splice(list.findIndex(t => t[0] === after) + 1, 0, tab);
  add(TABS.table, 'structure', ['history', '🕘 Historique']);

  const LOG = '_lueur_historique';
  const ACT = { INSERT: ['＋', 'ajout', 'teal'], UPDATE: ['✏', 'modification', 'amber'], DELETE: ['🗑', 'suppression', 'red'] };
  const trgName = (table, k) => ('_lueur_h_' + table).slice(0, 60) + '_' + k;
  const sqlStr = s => "'" + String(s).replace(/\\/g, '\\\\').replace(/'/g, "''") + "'";
  const skip = type => /blob|binary|geometry|point|polygon|linestring/i.test(type);   // pas de binaire dans l'historique
  const fmt = d => new Date(String(d).replace(' ', 'T')).toLocaleString('fr-FR', { dateStyle: 'short', timeStyle: 'medium' });
  const val = v => v === null || v === undefined ? '<span class="null">NULL</span>' : h(String(v).length > 120 ? String(v).slice(0, 119) + '…' : String(v));

  const CREATE_LOG = 'CREATE TABLE IF NOT EXISTS ' + q(LOG) + ' (\n' +
    '  id BIGINT AUTO_INCREMENT PRIMARY KEY,\n  table_name VARCHAR(64) NOT NULL,\n  action ENUM(\'INSERT\',\'UPDATE\',\'DELETE\') NOT NULL,\n' +
    '  row_key VARCHAR(255) NOT NULL,\n  old_data LONGTEXT NULL,\n  new_data LONGTEXT NULL,\n  user VARCHAR(100) NOT NULL,\n' +
    '  at DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),\n  KEY idx_ligne (table_name, row_key),\n  KEY idx_date (at)\n' +
    ') ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COMMENT=\'Historique des modifications (Lueur)\'';

  // les 3 triggers pour une table
  function triggersSql(table, cols, pk) {
    const kept = cols.filter(c => !skip(c.type));
    const obj = p => 'JSON_OBJECT(' + kept.map(c => sqlStr(c.name) + ', ' + p + '.' + q(c.name)).join(', ') + ')';
    const key = p => 'CONCAT_WS(\'|\', ' + pk.map(c => p + '.' + q(c)).join(', ') + ')';
    const ins = (action, k, o, n) => 'INSERT INTO ' + q(LOG) + ' (table_name, action, row_key, old_data, new_data, user) VALUES (' +
      sqlStr(table) + ', \'' + action + '\', ' + k + ', ' + o + ', ' + n + ', USER())';
    return [
      'CREATE TRIGGER ' + q(trgName(table, 'i')) + ' AFTER INSERT ON ' + q(table) + ' FOR EACH ROW\n' + ins('INSERT', key('NEW'), 'NULL', obj('NEW')),
      // modification : seulement si une valeur a vraiment changé
      'CREATE TRIGGER ' + q(trgName(table, 'u')) + ' AFTER UPDATE ON ' + q(table) + ' FOR EACH ROW\nBEGIN\n  IF NOT (' + obj('OLD') + ' <=> ' + obj('NEW') + ') THEN\n    ' +
        ins('UPDATE', key('NEW'), obj('OLD'), obj('NEW')) + ';\n  END IF;\nEND',
      'CREATE TRIGGER ' + q(trgName(table, 'd')) + ' AFTER DELETE ON ' + q(table) + ' FOR EACH ROW\n' + ins('DELETE', key('OLD'), obj('OLD'), 'NULL')
    ];
  }
  const dropSql = table => ['i', 'u', 'd'].map(k => 'DROP TRIGGER IF EXISTS ' + q(trgName(table, k)));

  // état de la surveillance : rien / à jour / colonnes changées depuis
  async function status(db, table, cols) {
    const r = await rows('SELECT TRIGGER_NAME, ACTION_STATEMENT FROM information_schema.TRIGGERS WHERE TRIGGER_SCHEMA = ? AND EVENT_OBJECT_TABLE = ? AND TRIGGER_NAME LIKE ?', [db, table, '\\_lueur\\_h\\_%'], db);
    if (!r.length) return 'off';
    const body = r.map(x => x[1]).join('\n');
    const missing = cols.filter(c => !skip(c.type) && !body.includes("'" + c.name.replace(/'/g, "''") + "'"));
    return r.length < 3 || missing.length ? 'old' : 'on';
  }

  VIEWS['table:history'] = async view => {
    const db = state.db, table = state.table;
    if (tableType() === 'VIEW') { view.innerHTML = '<div class="alert info">Une vue ne peut pas être surveillée : surveille plutôt les tables qu\'elle lit.</div>'; return; }
    if (table === LOG) { view.innerHTML = '<div class="alert info">C\'est la table où Lueur range l\'historique des autres tables : ouvre l\'onglet 🕘 Historique d\'une de ces tables.</div>'; return; }
    const cols = await tableColumns(db, table);
    const pk = cols.filter(c => c.key === 'PRI').map(c => c.name);
    const st = await status(db, table, cols);
    if (state.db !== db || state.table !== table || state.tab !== 'history') return;
    const f = view._hf && view._hf.t === table ? view._hf : (view._hf = { t: table, key: '', action: '' });
    if (state.historyKey) { f.key = state.historyKey; f.action = ''; }   // ouvert depuis le formulaire d'une ligne
    state.historyKey = '';

    let head = '<div class="card"><div class="card-head"><h3>🕘 Historique de « ' + h(table) + ' »</h3><div class="actions">';
    if (st === 'off') head += '<button class="btn primary small" id="hi-on"' + (pk.length ? '' : ' disabled') + '>🕘 Surveiller cette table</button>';
    else head += (st === 'old' ? '<button class="btn primary small" id="hi-on">🔄 Mettre à jour la surveillance</button>' : '') +
      '<button class="btn small" id="hi-clear">Vider l\'historique</button><button class="btn small danger" id="hi-off">Arrêter la surveillance</button>';
    head += '</div></div>';
    if (st === 'off') head += '<p class="muted">Quand la table est surveillée, chaque ajout, modification et suppression est noté avec la date, le compte MySQL et les valeurs avant / après. ' +
      'Ça marche aussi pour les changements faits ailleurs (phpMyAdmin, ton site…). Lueur crée pour ça la table <code>' + LOG + '</code> et 3 triggers.</p>' +
      (pk.length ? '' : '<div class="alert danger">Cette table n\'a pas de clé primaire : impossible de savoir quelle ligne a changé. Ajoute une clé primaire (onglet Structure) pour pouvoir la surveiller.</div>');
    else if (st === 'old') head += '<div class="alert info">La structure de la table a changé depuis le début de la surveillance : les nouvelles colonnes ne sont pas encore notées. Clique sur « Mettre à jour la surveillance ».</div>';
    else head += '<p class="muted small">✔ Table surveillée. Les colonnes binaires (BLOB…) ne sont pas notées.</p>';
    head += '</div>';

    let logExists = false;
    try { logExists = (await rows('SELECT COUNT(*) FROM information_schema.TABLES WHERE TABLE_SCHEMA = ? AND TABLE_NAME = ?', [db, LOG]))[0][0] > 0; } catch (e) {}
    view.innerHTML = head + (logExists || st !== 'off' ? '<div class="card"><div class="card-head"><h3>Changements</h3><div class="actions">' +
      '<input id="hi-key" placeholder="' + h(pk.join(' | ') || 'clé') + ' de la ligne" value="' + h(f.key) + '" style="width:170px">' +
      '<select id="hi-act"><option value="">tout</option>' + Object.entries(ACT).map(([k, a]) => '<option value="' + k + '"' + (f.action === k ? ' selected' : '') + '>' + a[0] + ' ' + a[1] + 's</option>').join('') + '</select></div></div>' +
      '<div id="hi-list"><p class="muted">⏳</p></div></div>' : '');

    const again = () => render();
    const on = $('#hi-on', view);
    if (on) on.onclick = async () => {
      const sql = [CREATE_LOG, ...dropSql(table), ...triggersSql(table, cols, pk)];
      if (!(await confirmBox({ title: 'Surveiller « ' + table + ' » ?', okText: '🕘 Surveiller', sql: sql.join(';\n\n') + ';',
        text: 'Lueur crée la table <code>' + LOG + '</code> (si besoin) et 3 triggers sur « ' + h(table) + ' ».' }))) return;
      try { for (const s of sql) await run(s, [], db); toast('« ' + table + ' » est surveillée : chaque changement sera noté', 'success'); again(); }
      catch (e) { toast(e.message, 'error'); }
    };
    const off = $('#hi-off', view);
    if (off) off.onclick = () => confirmAndRun({ title: 'Arrêter la surveillance de « ' + table + ' » ?', okText: 'Arrêter', done: 'Surveillance arrêtée',
      text: 'Les 3 triggers sont supprimés. L\'historique déjà noté est gardé (bouton « Vider l\'historique » pour l\'effacer).' }, dropSql(table).join(';\n') + ';', db, again);
    const clr = $('#hi-clear', view);
    if (clr) clr.onclick = () => confirmAndRun({ title: 'Vider l\'historique de « ' + table + ' » ?', okText: 'Vider', danger: true, done: 'Historique vidé',
      text: 'Tous les changements notés pour cette table sont effacés (la table elle-même n\'est pas touchée).' }, 'DELETE FROM ' + q(LOG) + ' WHERE table_name = ' + sqlStr(table), db, again);

    const list = $('#hi-list', view);
    if (!list) return;
    async function load() {
      let where = 'table_name = ?', params = [table];
      if (f.key) { where += ' AND row_key = ?'; params.push(f.key); }
      if (f.action) { where += ' AND action = ?'; params.push(f.action); }
      try {
        const r = await rows('SELECT id, action, row_key, old_data, new_data, user, at FROM ' + q(LOG) + ' WHERE ' + where + ' ORDER BY id DESC LIMIT 200', params, db);
        const items = r.map(x => ({ id: x[0], action: x[1], key: x[2], old: x[3] ? JSON.parse(x[3]) : null, neu: x[4] ? JSON.parse(x[4]) : null, user: x[5], at: x[6] }));
        list.innerHTML = items.length ? '<div class="hi-list">' + items.map((it, i) => {
          const a = ACT[it.action];
          let detail;
          if (it.action === 'UPDATE') {
            const changed = Object.keys(it.neu || {}).filter(k => JSON.stringify(it.old[k]) !== JSON.stringify(it.neu[k]));
            detail = changed.map(k => '<div class="hi-diff"><b>' + h(k) + '</b> <span class="hi-old">' + val(it.old[k]) + '</span> → <span class="hi-new">' + val(it.neu[k]) + '</span></div>').join('');
          } else {
            const o = it.neu || it.old || {};
            detail = '<div class="hi-row">' + Object.keys(o).map(k => '<span><b>' + h(k) + '</b> ' + val(o[k]) + '</span>').join('') + '</div>';
          }
          return '<div class="hi-item hi-' + a[2] + '"><div class="hi-head"><span class="hi-act">' + a[0] + ' ' + a[1] + '</span>' +
            '<button class="link-btn small" data-key="' + h(it.key) + '" title="Voir seulement cette ligne">ligne ' + h(it.key) + '</button>' +
            '<span class="muted small">' + h(fmt(it.at)) + ' · ' + h(it.user) + '</span>' +
            (it.action !== 'INSERT' ? '<button class="btn small" data-restore="' + i + '">↩ ' + (it.action === 'DELETE' ? 'Remettre la ligne' : 'Remettre avant') + '</button>' : '') + '</div>' + detail + '</div>';
        }).join('') + '</div>' + (items.length === 200 ? '<p class="muted small">Les 200 derniers changements sont affichés : filtre par ligne pour remonter plus loin.</p>' : '')
          : '<p class="muted">Aucun changement noté' + (f.key || f.action ? ' avec ces filtres' : ' pour l\'instant') + '.</p>';
        $$('[data-key]', list).forEach(b => b.onclick = () => { f.key = b.dataset.key; $('#hi-key', view).value = f.key; load(); });
        $$('[data-restore]', list).forEach(b => b.onclick = () => restore(items[b.dataset.restore]));
      } catch (e) { list.innerHTML = '<div class="alert danger">' + h(e.message) + '</div>'; }
    }

    // remettre les valeurs d'avant (modification) ou la ligne supprimée
    async function restore(it) {
      const names = new Set(cols.map(c => c.name));
      const old = Object.fromEntries(Object.entries(it.old || {}).filter(([k]) => names.has(k)));
      let sql, params;
      if (it.action === 'DELETE') {
        const k = Object.keys(old);
        sql = 'INSERT INTO ' + q(table) + ' (' + k.map(q).join(', ') + ') VALUES (' + k.map(() => '?').join(', ') + ')'; params = k.map(x => old[x]);
      } else {
        const changed = Object.keys(it.neu || {}).filter(k => names.has(k) && JSON.stringify(it.old[k]) !== JSON.stringify(it.neu[k]));
        if (!changed.length) return toast('Rien à remettre', 'error');
        sql = 'UPDATE ' + q(table) + ' SET ' + changed.map(k => q(k) + ' = ?').join(', ') + ' WHERE ' + pk.map(k => q(k) + ' <=> ?').join(' AND ');
        params = [...changed.map(k => old[k]), ...pk.map(k => (it.neu || {})[k])];
      }
      if (!(await confirmBox({ title: it.action === 'DELETE' ? 'Remettre la ligne supprimée ?' : 'Remettre les valeurs d\'avant ?', sql: preview(sql, params) + ';', okText: '↩ Remettre' }))) return;
      try {
        const d = await run(sql, params, db);
        if (!d.results[0].affectedRows) return toast('Ligne introuvable : elle a peut-être changé de clé ou été supprimée depuis', 'error');
        toast('C\'est remis ✔', 'success'); load();
      } catch (e) { toast(e.message, 'error'); }
    }

    let t;
    $('#hi-key', view).oninput = e => { clearTimeout(t); t = setTimeout(() => { f.key = e.target.value.trim(); load(); }, 350); };
    $('#hi-act', view).onchange = e => { f.action = e.target.value; load(); };
    load();
  };

  // depuis le formulaire d'une ligne : ouvrir son historique
  window.RowHistory = { open: (db, table, key) => { state.historyKey = key; go(db, table, 'history'); } };
})();
