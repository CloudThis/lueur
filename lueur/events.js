// =====================================================================
//  Lueur - événements planifiés (onglet « ⏰ Événements » d'une base)
//  Un événement (EVENT) est du SQL que MySQL lance tout seul : une fois à
//  une date précise, ou régulièrement (toutes les heures, chaque nuit…).
//  Ex : supprimer les logs de plus de 30 jours chaque nuit.
//  - le planificateur (event_scheduler) : allumé ou éteint, bouton pour l'allumer
//  - la liste : quand, prochaine / dernière exécution, ⏸ / ▶, lancer maintenant,
//    modifier (avec retour à l'ancien si erreur), supprimer
// =====================================================================
(function () {
  const add = (list, after, tab) => list.splice(list.findIndex(t => t[0] === after) + 1, 0, tab);
  add(TABS.db, 'triggers', ['events', '⏰ Événements']);

  const UNITS = [['MINUTE', 'minute(s)'], ['HOUR', 'heure(s)'], ['DAY', 'jour(s)'], ['WEEK', 'semaine(s)'], ['MONTH', 'mois'], ['YEAR', 'an(s)'], ['SECOND', 'seconde(s)']];
  const unitFr = (u, n) => ({ SECOND: 'seconde', MINUTE: 'minute', HOUR: 'heure', DAY: 'jour', WEEK: 'semaine', MONTH: 'mois', YEAR: 'an' }[u] || u.toLowerCase()) + (Number(n) > 1 && !/MONTH/.test(u) ? 's' : '');
  const sqlStr = s => "'" + String(s).replace(/\\/g, '\\\\').replace(/'/g, "''") + "'";
  const fmtDate = d => d ? new Date(String(d).replace(' ', 'T')).toLocaleString('fr-FR', { dateStyle: 'short', timeStyle: 'short' }) : '—';
  const toLocalInput = d => { const x = new Date(d.getTime() - d.getTimezoneOffset() * 60000); return x.toISOString().slice(0, 16); };
  const fromInput = v => v ? v.replace('T', ' ') + ':00' : '';
  const isMaria = () => /mariadb/i.test((state.server && state.server.version) || '');

  function templates(db) {
    return [
      ['🧹 Vider les vieux logs', "DELETE FROM logs\nWHERE cree_le < NOW() - INTERVAL 30 DAY;"],
      ['📦 Archiver', "INSERT INTO commande_archive\nSELECT * FROM commande WHERE date_commande < NOW() - INTERVAL 1 YEAR;\nDELETE FROM commande WHERE date_commande < NOW() - INTERVAL 1 YEAR;"],
      ['📊 Statistiques du jour', "INSERT INTO stats_jour (jour, nb_commandes)\nSELECT CURDATE() - INTERVAL 1 DAY, COUNT(*) FROM commande\nWHERE DATE(date_commande) = CURDATE() - INTERVAL 1 DAY;"],
      ['🔓 Débloquer les comptes', "UPDATE utilisateur SET bloque = 0\nWHERE bloque = 1 AND bloque_le < NOW() - INTERVAL 15 MINUTE;"]
    ];
  }

  // texte « quand » d'un événement
  function when(e) {
    if (e.type === 'ONE TIME') return 'une fois, le ' + fmtDate(e.at);
    return 'toutes les ' + (Number(e.every) > 1 ? e.every + ' ' : '') + unitFr(e.unit, e.every) + (e.starts ? ' · à partir du ' + fmtDate(e.starts) : '') + (e.ends ? ' · jusqu\'au ' + fmtDate(e.ends) : '');
  }

  function createSql(f) {
    const sched = f.type === 'once' ? 'AT ' + sqlStr(fromInput(f.at) || 'CURRENT_TIMESTAMP')
      : 'EVERY ' + Math.max(1, Number(f.every) || 1) + ' ' + f.unit + (f.starts ? '\n  STARTS ' + sqlStr(fromInput(f.starts)) : '') + (f.ends ? '\n  ENDS ' + sqlStr(fromInput(f.ends)) : '');
    const body = f.body.trim();
    const multi = window.SqlImport ? SqlImport.splitSql(body).length > 1 : /;[\s\S]*\S/.test(body.replace(/;\s*$/, ''));
    return 'CREATE EVENT ' + q(f.name || 'mon_evenement') + '\nON SCHEDULE ' + sched +
      '\nON COMPLETION ' + (f.preserve ? '' : 'NOT ') + 'PRESERVE\n' + (f.enabled ? 'ENABLE' : 'DISABLE') +
      (f.comment ? '\nCOMMENT ' + sqlStr(f.comment) : '') + '\nDO ' + (multi || /^BEGIN\b/i.test(body) ? SqlBlock.block(body) : body.replace(/;\s*$/, '') || 'SELECT 1');
  }

  VIEWS['db:events'] = async view => {
    const db = state.db;
    const [ev, sch] = (await run('SELECT EVENT_NAME, EVENT_TYPE, EXECUTE_AT, INTERVAL_VALUE, INTERVAL_FIELD, STARTS, ENDS, STATUS, ON_COMPLETION, EVENT_DEFINITION, LAST_EXECUTED, EVENT_COMMENT ' +
      'FROM information_schema.EVENTS WHERE EVENT_SCHEMA = ? ORDER BY EVENT_NAME; SELECT @@event_scheduler', [db])).results;
    if (state.db !== db || state.tab !== 'events') return;
    const list = ev.rows.map(r => ({ name: r[0], type: r[1], at: r[2], every: r[3], unit: r[4], starts: r[5], ends: r[6], status: r[7], preserve: r[8] === 'PRESERVE', body: r[9], last: r[10], comment: r[11] }));
    const on = /^(ON|1)$/i.test(String(sch.rows[0][0]));

    view.innerHTML =
      (on ? '' : '<div class="alert info">⏸ Le <b>planificateur d\'événements</b> de MySQL est éteint : les événements ne se lancent pas. ' +
        '<button class="btn small primary" id="ev-on" style="margin-left:6px">Allumer</button>\n<span class="small">Pour qu\'il reste allumé après un redémarrage de MySQL, ajoute la ligne <code>event_scheduler=ON</code> sous <code>[mysqld]</code> dans ' +
        (window.isWindows ? '<code>C:\\xampp\\mysql\\bin\\my.ini</code>' : '<code>my.cnf</code>') + '.</span></div>') +
      '<div class="card"><div class="card-head"><h3>⏰ Événements de « ' + h(db) + ' » (' + list.length + ')</h3><button class="btn primary small" id="ev-new">＋ Nouvel événement</button></div>' +
      '<details class="trg-help"><summary>C\'est quoi un événement ?</summary>Du SQL que MySQL lance <b>tout seul</b>, sans que personne ne soit connecté : une fois à une date précise, ou régulièrement. ' +
      'Exemples : supprimer les logs de plus de 30 jours chaque nuit, calculer des statistiques chaque matin, débloquer les comptes après 15 minutes.</details>' +
      (list.length ? '<div class="trg-list">' + list.map((e, i) =>
        '<div class="trg-item' + (e.status === 'ENABLED' ? '' : ' ev-off') + '"><div class="trg-main"><div class="trg-name">' + h(e.name) +
        ' <span class="badge' + (e.status === 'ENABLED' ? '' : ' grey') + '">' + (e.status === 'ENABLED' ? 'actif' : 'en pause') + '</span>' + (e.comment ? ' <span class="muted small">' + h(e.comment) + '</span>' : '') + '</div>' +
        '<span class="muted small">' + h(when(e)) + ' · dernière exécution : ' + (e.last ? h(fmtDate(e.last)) : 'jamais') + '</span>' +
        '<div class="trg-code" title="' + h(e.body) + '">' + h(String(e.body).replace(/\s+/g, ' ')) + '</div></div>' +
        '<div class="trg-actions"><button class="btn small" data-run="' + i + '" title="Lancer le code tout de suite, une fois">▶ Lancer</button>' +
        '<button class="btn small" data-toggle="' + i + '">' + (e.status === 'ENABLED' ? '⏸ Pause' : '▶ Activer') + '</button>' +
        '<button class="btn small" data-edit="' + i + '">Modifier</button><button class="btn small danger" data-drop="' + i + '">🗑</button></div></div>').join('') + '</div>'
        : '<p class="muted">Aucun événement dans cette base. Clique sur « ＋ Nouvel événement ».</p>') + '</div>';

    const again = () => { palObjectsAt = 0; render(); };
    const onBtn = $('#ev-on', view);
    if (onBtn) onBtn.onclick = () => confirmAndRun({ title: 'Allumer le planificateur ?', okText: 'Allumer', done: 'Planificateur allumé', text: 'Il faut le droit SUPER (root l\'a).' }, 'SET GLOBAL event_scheduler = ON', null, again);
    $('#ev-new', view).onclick = () => form(db, null, again);
    $$('[data-edit]', view).forEach(b => b.onclick = () => form(db, list[b.dataset.edit], again));
    $$('[data-toggle]', view).forEach(b => b.onclick = async () => {
      const e = list[b.dataset.toggle];
      try { await run('ALTER EVENT ' + q(e.name) + (e.status === 'ENABLED' ? ' DISABLE' : ' ENABLE'), [], db); toast(e.status === 'ENABLED' ? 'Événement en pause' : 'Événement activé', 'success'); again(); }
      catch (err) { toast(err.message, 'error'); }
    });
    $$('[data-drop]', view).forEach(b => b.onclick = () => {
      const e = list[b.dataset.drop];
      confirmAndRun({ title: 'Supprimer l\'événement « ' + e.name + ' » ?', okText: 'Supprimer', danger: true, done: 'Événement supprimé' }, 'DROP EVENT ' + q(e.name), db, again);
    });
    $$('[data-run]', view).forEach(b => b.onclick = async () => {
      const e = list[b.dataset.run];
      let body = String(e.body).trim();
      if (/^BEGIN\b/i.test(body)) {
        if (!isMaria()) return toast('MySQL ne sait pas lancer un bloc BEGIN … END directement : copie son contenu dans l\'éditeur SQL.', 'error');
        body = body.replace(/^BEGIN\b/i, 'BEGIN NOT ATOMIC');   // bloc anonyme (MariaDB)
      }
      if (!(await confirmBox({ title: 'Lancer « ' + e.name + ' » maintenant ?', sql: body, okText: '▶ Lancer' }))) return;
      try {
        const d = await run(body, [], db);
        const n = d.results.reduce((a, r) => a + (r.affectedRows || 0), 0);
        toast('« ' + e.name + ' » lancé : ' + fmtNum(n) + ' ligne(s) touchée(s)', 'success');
      } catch (err) { toast(err.message, 'error'); }
    });
  };

  // ---------- création / modification ----------
  async function form(db, old, after) {
    const now = new Date(); now.setMinutes(0, 0, 0); now.setHours(now.getHours() + 1);
    const f = old ? {
      name: old.name, type: old.type === 'ONE TIME' ? 'once' : 'every', at: old.at ? toLocalInput(new Date(String(old.at).replace(' ', 'T'))) : toLocalInput(now),
      every: old.every || 1, unit: old.unit || 'DAY', starts: old.starts ? toLocalInput(new Date(String(old.starts).replace(' ', 'T'))) : '', ends: old.ends ? toLocalInput(new Date(String(old.ends).replace(' ', 'T'))) : '',
      preserve: old.preserve, enabled: old.status === 'ENABLED', comment: old.comment || '', body: SqlBlock.innerBody(old.body)
    } : { name: '', type: 'every', at: toLocalInput(now), every: 1, unit: 'DAY', starts: '', ends: '', preserve: true, enabled: true, comment: '', body: '' };

    modal('<h3>' + (old ? 'Modifier l\'événement « ' + h(old.name) + ' »' : '⏰ Nouvel événement') + '</h3>' +
      '<div class="field-row"><label class="field grow"><span>Nom</span><input id="ef-name" value="' + h(f.name) + '" placeholder="vider_logs" spellcheck="false"></label>' +
      '<label class="field grow"><span>Commentaire (facultatif)</span><input id="ef-comment" value="' + h(f.comment) + '" placeholder="chaque nuit à 3 h"></label></div>' +
      '<div class="seg" id="ef-type" style="margin-bottom:10px"><button data-t="every"' + (f.type === 'every' ? ' class="active"' : '') + '>🔁 Régulièrement</button><button data-t="once"' + (f.type === 'once' ? ' class="active"' : '') + '>📅 Une seule fois</button></div>' +
      '<div id="ef-every" class="field-row" style="flex-wrap:wrap"><label class="field"><span>Toutes les</span><input id="ef-n" type="number" min="1" value="' + h(f.every) + '" style="width:80px"></label>' +
      '<label class="field"><span>&nbsp;</span><select id="ef-unit">' + UNITS.map(u => '<option value="' + u[0] + '"' + (u[0] === f.unit ? ' selected' : '') + '>' + u[1] + '</option>').join('') + '</select></label>' +
      '<label class="field"><span>À partir du (facultatif)</span><input id="ef-starts" type="datetime-local" value="' + h(f.starts) + '"></label>' +
      '<label class="field"><span>Jusqu\'au (facultatif)</span><input id="ef-ends" type="datetime-local" value="' + h(f.ends) + '"></label></div>' +
      '<div id="ef-once" class="field-row"><label class="field"><span>Le</span><input id="ef-at" type="datetime-local" value="' + h(f.at) + '"></label></div>' +
      '<div class="field"><span>Le SQL à lancer</span><div class="snippets">' + templates(db).map((t, i) => '<button class="btn small" data-tpl="' + i + '">' + h(t[0]) + '</button>').join('') + '</div><div id="ef-editor"></div></div>' +
      '<label class="check small"><input type="checkbox" id="ef-enabled"' + (f.enabled ? ' checked' : '') + '> actif tout de suite</label> &nbsp; ' +
      '<label class="check small"><input type="checkbox" id="ef-preserve"' + (f.preserve ? ' checked' : '') + '> le garder après sa dernière exécution (sinon MySQL le supprime)</label>' +
      '<div class="sql-preview" id="ef-sql" style="margin-top:10px"></div><div id="ef-err"></div>' +
      '<div class="modal-actions"><button class="btn ghost" data-x>Annuler</button><button class="btn primary" data-ok>' + (old ? 'Enregistrer' : 'Créer l\'événement') + '</button></div>', (back, close) => {
      back.firstChild.style.width = '760px'; back.firstChild.style.maxWidth = '96vw';
      let ready = false;
      const editor = createEditor($('#ef-editor', back), f.body, () => {}, v => { f.body = v; if (ready) upd(); });
      const read = () => {
        f.name = $('#ef-name', back).value.trim(); f.comment = $('#ef-comment', back).value.trim();
        f.every = $('#ef-n', back).value; f.unit = $('#ef-unit', back).value; f.starts = $('#ef-starts', back).value; f.ends = $('#ef-ends', back).value;
        f.at = $('#ef-at', back).value; f.enabled = $('#ef-enabled', back).checked; f.preserve = $('#ef-preserve', back).checked;
      };
      const upd = () => {
        read();
        $('#ef-every', back).style.display = f.type === 'every' ? '' : 'none';
        $('#ef-once', back).style.display = f.type === 'once' ? '' : 'none';
        $('#ef-sql', back).innerHTML = highlight(createSql(f) + ';');
      };
      ready = true; upd();
      back.addEventListener('input', upd); back.addEventListener('change', upd);
      $$('[data-t]', back).forEach(b => b.onclick = () => { f.type = b.dataset.t; $$('[data-t]', back).forEach(x => x.classList.toggle('active', x === b)); upd(); });
      $$('[data-tpl]', back).forEach(b => b.onclick = () => editor.set(templates(db)[b.dataset.tpl][1]));
      $('[data-x]', back).onclick = close;
      $('[data-ok]', back).onclick = async () => {
        read();
        if (!f.name) return $('#ef-err', back).innerHTML = '<div class="alert danger">Donne un nom à l\'événement.</div>';
        if (!f.body.trim()) return $('#ef-err', back).innerHTML = '<div class="alert danger">Écris le SQL à lancer.</div>';
        if (f.type === 'once' && f.at && new Date(f.at) < new Date()) return $('#ef-err', back).innerHTML = '<div class="alert danger">Cette date est déjà passée : choisis une date dans le futur.</div>';
        const sql = createSql(f);
        try {
          if (old) {
            // modifier = supprimer puis recréer ; si ça échoue, on remet l'ancien
            const prev = (await rows('SHOW CREATE EVENT ' + q(old.name), [], db))[0][3];
            await run('DROP EVENT ' + q(old.name), [], db);
            try { await run(sql, [], db); }
            catch (e) { await run(prev, [], db).catch(() => {}); throw e; }
          } else await run(sql, [], db);
          toast(old ? 'Événement modifié' : 'Événement créé', 'success');
          close(); after();
        } catch (e) { $('#ef-err', back).innerHTML = '<div class="alert danger"><strong>Erreur MySQL :</strong>\n' + h(e.message) + '</div>'; }
      };
    });
  }

  PALETTE_HOOKS.push((items, match) => {
    if (state.db && match('Événements ' + state.db, 'evenement event planifié tâche cron')) {
      const db = state.db;
      items.push({ group: 'Actions', ico: '⏰', label: 'Événements de « ' + db + ' »', sub: 'tâches planifiées', run: () => go(db, null, 'events') });
    }
  });
})();
