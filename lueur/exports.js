// =====================================================================
//  Lueur - exports en JSON, Excel (.xlsx) et Markdown
//  - sous chaque résultat de requête : bouton « ⬇ Exporter… »
//  - onglet « Exporter » d'une table ou d'une base : les données dans ces
//    formats (une feuille Excel par table pour une base entière)
//  Le fichier Excel est fabriqué ici, sans bibliothèque : un .xlsx est un
//  ZIP de quelques fichiers XML.
// =====================================================================
(function () {
  const MAX_ROWS = 100000;   // au-delà, on prévient (fichier énorme)

  // ---------- JSON ----------
  const toObjects = r => r.rows.map(row => Object.fromEntries(r.columns.map((c, i) => [c, row[i]])));
  const toJson = r => JSON.stringify(toObjects(r), null, 2);

  // ---------- Markdown ----------
  const mdCell = v => v === null ? '*NULL*' : String(v).replace(/\|/g, '\\|').replace(/\r?\n/g, '<br>');
  function toMarkdown(r) {
    const num = r.columns.map((c, i) => r.rows.length && r.rows.every(x => x[i] === null || typeof x[i] === 'number' || /^-?\d+(\.\d+)?$/.test(x[i])));
    return '| ' + r.columns.map(mdCell).join(' | ') + ' |\n' +
      '| ' + num.map(n => n ? '---:' : '---').join(' | ') + ' |\n' +
      r.rows.map(row => '| ' + row.map(mdCell).join(' | ') + ' |').join('\n');
  }

  // ---------- ZIP (sans compression) ----------
  const CRC = (() => { const t = new Uint32Array(256); for (let n = 0; n < 256; n++) { let c = n; for (let k = 0; k < 8; k++) c = c & 1 ? 0xEDB88320 ^ (c >>> 1) : c >>> 1; t[n] = c >>> 0; } return t; })();
  const crc32 = b => { let c = 0xFFFFFFFF; for (let i = 0; i < b.length; i++) c = CRC[(c ^ b[i]) & 0xFF] ^ (c >>> 8); return (c ^ 0xFFFFFFFF) >>> 0; };
  function zip(files) {   // files : [{ name, text }]
    const enc = new TextEncoder(), parts = [], central = [];
    let offset = 0;
    const d = new Date(), time = (d.getHours() << 11) | (d.getMinutes() << 5) | (d.getSeconds() >> 1),
      date = ((d.getFullYear() - 1980) << 9) | ((d.getMonth() + 1) << 5) | d.getDate();
    for (const f of files) {
      const name = enc.encode(f.name), data = enc.encode(f.text), crc = crc32(data);
      const head = new DataView(new ArrayBuffer(30));
      head.setUint32(0, 0x04034b50, true); head.setUint16(4, 20, true); head.setUint16(6, 0x0800, true);   // UTF-8
      head.setUint16(8, 0, true); head.setUint16(10, time, true); head.setUint16(12, date, true);
      head.setUint32(14, crc, true); head.setUint32(18, data.length, true); head.setUint32(22, data.length, true);
      head.setUint16(26, name.length, true); head.setUint16(28, 0, true);
      parts.push(new Uint8Array(head.buffer), name, data);
      const cd = new DataView(new ArrayBuffer(46));
      cd.setUint32(0, 0x02014b50, true); cd.setUint16(4, 20, true); cd.setUint16(6, 20, true); cd.setUint16(8, 0x0800, true);
      cd.setUint16(10, 0, true); cd.setUint16(12, time, true); cd.setUint16(14, date, true);
      cd.setUint32(16, crc, true); cd.setUint32(20, data.length, true); cd.setUint32(24, data.length, true);
      cd.setUint16(28, name.length, true); cd.setUint32(42, offset, true);
      central.push(new Uint8Array(cd.buffer), name);
      offset += 30 + name.length + data.length;
    }
    const cdSize = central.reduce((a, p) => a + p.length, 0);
    const end = new DataView(new ArrayBuffer(22));
    end.setUint32(0, 0x06054b50, true); end.setUint16(8, files.length, true); end.setUint16(10, files.length, true);
    end.setUint32(12, cdSize, true); end.setUint32(16, offset, true);
    return new Blob([...parts, ...central, new Uint8Array(end.buffer)], { type: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet' });
  }

  // ---------- Excel (.xlsx) ----------
  const xml = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]))
    .replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F]/g, '');   // caractères interdits en XML
  const colName = i => { let s = ''; i++; while (i) { const m = (i - 1) % 26; s = String.fromCharCode(65 + m) + s; i = Math.floor((i - 1) / 26); } return s; };
  const isNum = v => typeof v === 'number' || (typeof v === 'string' && /^-?\d{1,15}(\.\d+)?$/.test(v) && !/^-?0\d/.test(v));
  function sheetXml(r) {
    const cell = (v, ref, head) => v === null ? '' : !head && isNum(v) ? '<c r="' + ref + '"><v>' + v + '</v></c>'
      : '<c r="' + ref + '" t="inlineStr"' + (head ? ' s="1"' : '') + '><is><t xml:space="preserve">' + xml(String(v).slice(0, 32000)) + '</t></is></c>';
    const widths = r.columns.map((c, i) => Math.min(60, Math.max(8, String(c).length + 2, ...r.rows.slice(0, 200).map(x => String(x[i] ?? '').length + 1))));
    return '<?xml version="1.0" encoding="UTF-8" standalone="yes"?>\n<worksheet xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main">' +
      '<sheetViews><sheetView workbookViewId="0"><pane ySplit="1" topLeftCell="A2" activePane="bottomLeft" state="frozen"/></sheetView></sheetViews>' +
      '<cols>' + widths.map((w, i) => '<col min="' + (i + 1) + '" max="' + (i + 1) + '" width="' + w + '" customWidth="1"/>').join('') + '</cols><sheetData>' +
      '<row r="1">' + r.columns.map((c, i) => cell(c, colName(i) + 1, true)).join('') + '</row>' +
      r.rows.map((row, ri) => '<row r="' + (ri + 2) + '">' + row.map((v, i) => cell(v, colName(i) + (ri + 2))).join('') + '</row>').join('') +
      '</sheetData>' + (r.columns.length ? '<autoFilter ref="A1:' + colName(r.columns.length - 1) + (r.rows.length + 1) + '"/>' : '') + '</worksheet>';
  }
  function toXlsx(sheets) {   // sheets : [{ name, result }]
    const used = new Set();
    const names = sheets.map(s => {   // nom de feuille : 31 caractères, sans []:*?/\ , unique
      let n = String(s.name).replace(/[\[\]:*?\/\\]/g, '_').slice(0, 31) || 'Feuille', base = n, k = 2;
      while (used.has(n.toLowerCase())) n = base.slice(0, 28) + '_' + k++;
      used.add(n.toLowerCase()); return n;
    });
    const files = [
      { name: '[Content_Types].xml', text: '<?xml version="1.0" encoding="UTF-8" standalone="yes"?>\n<Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types">' +
        '<Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/><Default Extension="xml" ContentType="application/xml"/>' +
        '<Override PartName="/xl/workbook.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.sheet.main+xml"/>' +
        '<Override PartName="/xl/styles.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.styles+xml"/>' +
        sheets.map((s, i) => '<Override PartName="/xl/worksheets/sheet' + (i + 1) + '.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.worksheet+xml"/>').join('') + '</Types>' },
      { name: '_rels/.rels', text: '<?xml version="1.0" encoding="UTF-8" standalone="yes"?>\n<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships">' +
        '<Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/officeDocument" Target="xl/workbook.xml"/></Relationships>' },
      { name: 'xl/workbook.xml', text: '<?xml version="1.0" encoding="UTF-8" standalone="yes"?>\n<workbook xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main" xmlns:r="http://schemas.openxmlformats.org/officeDocument/2006/relationships"><sheets>' +
        names.map((n, i) => '<sheet name="' + xml(n) + '" sheetId="' + (i + 1) + '" r:id="rId' + (i + 1) + '"/>').join('') + '</sheets></workbook>' },
      { name: 'xl/_rels/workbook.xml.rels', text: '<?xml version="1.0" encoding="UTF-8" standalone="yes"?>\n<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships">' +
        sheets.map((s, i) => '<Relationship Id="rId' + (i + 1) + '" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/worksheet" Target="worksheets/sheet' + (i + 1) + '.xml"/>').join('') +
        '<Relationship Id="rId' + (sheets.length + 1) + '" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/styles" Target="styles.xml"/></Relationships>' },
      { name: 'xl/styles.xml', text: '<?xml version="1.0" encoding="UTF-8" standalone="yes"?>\n<styleSheet xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main">' +
        '<fonts count="2"><font><sz val="11"/><name val="Calibri"/></font><font><b/><sz val="11"/><name val="Calibri"/></font></fonts>' +
        '<fills count="3"><fill><patternFill patternType="none"/></fill><fill><patternFill patternType="gray125"/></fill><fill><patternFill patternType="solid"><fgColor rgb="FFFAEEDA"/></patternFill></fill></fills>' +
        '<borders count="1"><border/></borders><cellStyleXfs count="1"><xf/></cellStyleXfs>' +
        '<cellXfs count="2"><xf/><xf fontId="1" fillId="2" applyFont="1" applyFill="1"/></cellXfs></styleSheet>' },
      ...sheets.map((s, i) => ({ name: 'xl/worksheets/sheet' + (i + 1) + '.xml', text: sheetXml(s.result) }))
    ];
    return zip(files);
  }

  // ---------- enregistrer ----------
  const FORMATS = [['csv', '📄 CSV', 'Excel, LibreOffice'], ['xlsx', '📗 Excel', '.xlsx, en-tête figé + filtres'], ['json', '🧾 JSON', 'pour un programme'], ['md', '📝 Markdown', 'pour un README, un compte rendu']];
  function save(fmt, base, sheets) {   // sheets : [{ name, result }]
    const one = sheets.length === 1;
    let content, type, ext = fmt;
    if (fmt === 'xlsx') { content = toXlsx(sheets); type = 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet'; }
    else if (fmt === 'json') { content = one ? toJson(sheets[0].result) : JSON.stringify(Object.fromEntries(sheets.map(s => [s.name, toObjects(s.result)])), null, 2); type = 'application/json'; }
    else if (fmt === 'md') { content = one ? toMarkdown(sheets[0].result) + '\n' : sheets.map(s => '## ' + s.name + '\n\n' + toMarkdown(s.result) + '\n').join('\n'); type = 'text/markdown;charset=utf-8'; }
    else { content = sheets.map(s => toCsv(s.result).replace(/^﻿/, '') ).join('\n\n'); content = '﻿' + content; type = 'text/csv;charset=utf-8'; }
    const name = base.replace(/[\\/:*?"<>|]/g, '_') + '.' + ext;
    window.api.download(name, content, type);
    toast('Fichier enregistré : ' + dlPath(name), 'success');
  }

  // fenêtre « Exporter… » pour un résultat de requête
  function open(result, base) {
    modal('<h3>⬇ Exporter le résultat</h3><p class="muted small">' + fmtNum(result.rows.length) + ' ligne(s) · ' + result.columns.length + ' colonne(s)</p>' +
      '<div class="ex-formats">' + FORMATS.map(f => '<button class="ex-format" data-fmt="' + f[0] + '"><b>' + f[1] + '</b><span class="muted small">' + f[2] + '</span></button>').join('') + '</div>' +
      '<div class="modal-actions" style="justify-content:space-between"><div style="display:flex;gap:6px"><button class="btn small" data-copy="md">📋 Copier en Markdown</button><button class="btn small" data-copy="json">📋 Copier en JSON</button></div>' +
      '<button class="btn primary" data-x>Fermer</button></div>', (back, close) => {
      back.firstChild.style.width = '560px';
      $('[data-x]', back).onclick = close;
      $$('[data-fmt]', back).forEach(b => b.onclick = () => { save(b.dataset.fmt, base || 'resultat', [{ name: base || 'Résultat', result }]); close(); });
      $$('[data-copy]', back).forEach(b => b.onclick = async () => {
        try { await navigator.clipboard.writeText(b.dataset.copy === 'md' ? toMarkdown(result) : toJson(result)); toast('Copié dans le presse-papiers', 'success'); }
        catch (e) { toast('Impossible de copier : ' + e.message, 'error'); }
      });
    });
  }

  // bouton sous chaque résultat (appelé par Charts.decorate)
  function decorate(out, results) {
    const blocks = $$('.result-block', out);
    results.forEach((r, i) => {
      if (r.type !== 'rows' || !blocks[i]) return;
      const head = $('.result-head span', blocks[i]);
      if (!head || $('.ex-btn', head)) return;
      const b = document.createElement('button');
      b.className = 'btn small ex-btn'; b.textContent = '⬇ Exporter…';
      b.onclick = () => open(r, (state.table || state.db || 'resultat') + (results.length > 1 ? '_' + (i + 1) : ''));
      head.appendChild(document.createTextNode(' ')); head.appendChild(b);
    });
  }

  // ---------- onglet « Exporter » : les données dans d'autres formats ----------
  const orig = VIEWS['export'];
  VIEWS['export'] = async view => {
    await orig(view);
    const db = state.db, table = state.table;
    const card = document.createElement('div');
    card.className = 'card';
    card.innerHTML = '<div class="card-head"><h3>📊 Les données dans un autre format</h3></div>' +
      '<p class="muted small">' + (table ? 'Toutes les lignes de « ' + h(table) + ' ».' : 'Toutes les tables de « ' + h(db) + ' » : une feuille Excel par table, un objet JSON par table, une section Markdown par table.') + '</p>' +
      '<div class="ex-formats">' + FORMATS.map(f => '<button class="ex-format" data-fmt="' + f[0] + '"><b>' + f[1] + '</b><span class="muted small">' + f[2] + '</span></button>').join('') + '</div><div id="ex-out"></div>';
    view.firstElementChild.after(card);
    $$('[data-fmt]', card).forEach(b => b.onclick = async () => {
      const out = $('#ex-out', card);
      out.innerHTML = '<p class="muted">⏳ Lecture des données…</p>';
      try {
        const names = table ? [table] : (state.tables[db] || (await loadTables(db), state.tables[db]) || []).filter(t => t.type !== 'VIEW').map(t => t.name);
        if (!names.length) { out.innerHTML = '<div class="alert info">Aucune table à exporter.</div>'; return; }
        const counts = (await run(names.map(t => 'SELECT COUNT(*) FROM ' + q(t)).join(';'), [], db)).results.map(r => Number(r.rows[0][0]));
        const total = counts.reduce((a, n) => a + n, 0);
        if (total > MAX_ROWS && !(await confirmBox({ title: 'Beaucoup de lignes', text: fmtNum(total) + ' lignes à exporter : le fichier sera gros et peut prendre un moment. Continuer ?', okText: 'Exporter' }))) { out.innerHTML = ''; return; }
        const sheets = [];
        for (const t of names) { const d = await run('SELECT * FROM ' + q(t), [], db); sheets.push({ name: t, result: d.results[0] }); }
        save(b.dataset.fmt, table ? db + '_' + table : db, sheets);
        out.innerHTML = '<p class="muted small">✔ ' + fmtNum(total) + ' ligne(s) exportée(s) depuis ' + sheets.length + ' table(s).</p>';
      } catch (e) { out.innerHTML = '<div class="alert danger">' + h(e.message) + '</div>'; }
    });
  };

  window.Exports = { open, decorate, toXlsx, toMarkdown, toJson, save };
})();
