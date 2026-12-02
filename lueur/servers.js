// =====================================================================
//  Lueur - plusieurs serveurs connectés en même temps
//  Le bouton du serveur (en haut à droite) ouvre un menu :
//  - les serveurs connectés : un clic pour passer de l'un à l'autre
//    (sans retaper le mot de passe)
//  - « ＋ Ajouter un serveur » : se connecter à un autre sans quitter celui-ci
//  - se déconnecter du serveur affiché, ou de tous
//  Chaque serveur garde son mot de passe chiffré dans la session PHP (api.php).
// =====================================================================
(function () {
  const label = s => s.user + '@' + s.host + (String(s.port) !== '3306' ? ':' + s.port : '');

  function closeMenu() { const m = $('#srv-menu'); if (m) m.remove(); }

  function openMenu() {
    if ($('#srv-menu')) return closeMenu();
    const chip = $('#server-chip'), r = chip.getBoundingClientRect();
    const menu = document.createElement('div');
    menu.id = 'srv-menu'; menu.className = 'srv-menu';
    menu.style.top = (r.bottom + 6) + 'px';
    menu.style.right = Math.max(8, window.innerWidth - r.right) + 'px';
    menu.innerHTML = '<div class="srv-title">Serveurs connectés</div>' +
      state.servers.map(s => '<button class="srv-item' + (s.id === window.currentServer ? ' active' : '') + '" data-srv-id="' + h(s.id) + '">' +
        '<span class="srv-dot"></span><span class="srv-name">' + h(label(s)) + '</span><span class="muted small">' + h(String(s.version || '').split('-')[0]) + '</span>' +
        (s.id === window.currentServer ? '<span class="srv-check">✔</span>' : '') + '</button>').join('') +
      '<div class="srv-sep"></div>' +
      '<button class="srv-item" data-srv-act="add">＋ Ajouter un serveur</button>' +
      '<button class="srv-item" data-srv-act="out">⏻ Se déconnecter de ' + h(label(state.server)) + '</button>' +
      (state.servers.length > 1 ? '<button class="srv-item danger" data-srv-act="all">⏻ Se déconnecter de tous</button>' : '');
    document.body.appendChild(menu);
    menu.onclick = e => {
      const it = e.target.closest('[data-srv-id]'), act = e.target.closest('[data-srv-act]');
      closeMenu();
      if (it && it.dataset.srvId !== window.currentServer) {
        const s = state.servers.find(x => x.id === it.dataset.srvId);
        if (s) { enterServer(s); toast('Serveur affiché : ' + label(s), 'success'); }
      }
      if (act && act.dataset.srvAct === 'add') addServer();
      if (act && act.dataset.srvAct === 'out') disconnect();
      if (act && act.dataset.srvAct === 'all') disconnect(true);
    };
  }

  // ---------- ajouter un serveur ----------
  function addServer() {
    const saved = savedServers().filter(s => !state.servers.some(x => x.host === s.host && String(x.port) === String(s.port) && x.user === s.user));
    modal('<h3>＋ Ajouter un serveur</h3><p class="muted small">Le serveur actuel reste connecté : tu passeras de l\'un à l\'autre avec le bouton du serveur, en haut à droite.</p>' +
      (saved.length ? '<div class="srv-saved">' + saved.map((s, i) => '<button class="btn small" data-saved="' + i + '">' + (s.noPassword ? '🖥️ ' : '🔒 ') + h(label(s)) + '</button>').join('') + '</div>' : '') +
      '<div class="field-row"><label class="field grow"><span>Serveur</span><input id="as-host" value="localhost" spellcheck="false"></label>' +
      '<label class="field" style="width:100px"><span>Port</span><input id="as-port" value="3306"></label></div>' +
      '<label class="field"><span>Utilisateur</span><input id="as-user" value="root" spellcheck="false"></label>' +
      '<label class="field"><span>Mot de passe</span><input id="as-pass" type="password" autocomplete="current-password"></label>' +
      '<label class="check small"><input type="checkbox" id="as-remember" checked> Se souvenir de ce serveur <span class="muted">(sans le mot de passe)</span></label>' +
      '<div class="alert danger" id="as-err" hidden style="margin-top:10px"></div>' +
      '<div class="modal-actions"><button class="btn ghost" data-x>Annuler</button><button class="btn primary" data-ok>Se connecter</button></div>', (back, close) => {
      $('[data-x]', back).onclick = close;
      $$('[data-saved]', back).forEach(b => b.onclick = () => {
        const s = saved[b.dataset.saved];
        $('#as-host', back).value = s.host; $('#as-port', back).value = s.port; $('#as-user', back).value = s.user; $('#as-pass', back).value = '';
        if (s.noPassword) go2(); else $('#as-pass', back).focus();
      });
      const go2 = async () => {
        const cfg = { host: $('#as-host', back).value.trim(), port: $('#as-port', back).value.trim() || '3306', user: $('#as-user', back).value.trim(), password: $('#as-pass', back).value };
        if (state.servers.some(x => x.host === cfg.host && String(x.port) === String(cfg.port) && x.user === cfg.user) &&
            !(await confirmBox({ title: 'Déjà connecté', text: label(cfg) + ' est déjà dans la liste. Se reconnecter ?', okText: 'Se reconnecter' }))) return;
        const btn = $('[data-ok]', back);
        btn.disabled = true; btn.textContent = 'Connexion…';
        const res = await window.api.connect(cfg);
        btn.disabled = false; btn.textContent = 'Se connecter';
        if (!res.ok) {
          const err = $('#as-err', back);
          err.textContent = res.code === 'ER_ACCESS_DENIED_ERROR' ? 'Utilisateur ou mot de passe incorrect.' : res.code === 'ECONNREFUSED' ? 'Impossible de joindre ce serveur (MySQL est-il démarré ? l\'adresse et le port sont-ils bons ?).' : res.error;
          err.hidden = false; return;
        }
        if ($('#as-remember', back).checked) rememberServer(cfg);
        close();
        await enterServer({ id: res.data.id, host: cfg.host, port: cfg.port, user: cfg.user, version: res.data.version }, res.data.servers);
        toast('Connecté à ' + label(cfg) + ' (' + state.servers.length + ' serveurs ouverts)', 'success');
      };
      $('[data-ok]', back).onclick = go2;
      $$('input', back).forEach(i => i.onkeydown = e => { if (e.key === 'Enter') go2(); });
    });
  }

  document.addEventListener('DOMContentLoaded', () => {
    const chip = $('#server-chip');
    chip.setAttribute('role', 'button'); chip.tabIndex = 0;
    chip.title = 'Serveurs connectés : changer, en ajouter un, se déconnecter';
    chip.addEventListener('click', e => { e.stopPropagation(); openMenu(); });
    chip.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); openMenu(); } });
    document.addEventListener('click', e => { if (!e.target.closest('#srv-menu')) closeMenu(); });
    document.addEventListener('keydown', e => { if (e.key === 'Escape') closeMenu(); });
    window.addEventListener('resize', closeMenu);
  });

  // Ctrl+K : changer de serveur, en ajouter un
  PALETTE_HOOKS.push((items, match) => {
    state.servers.filter(s => s.id !== window.currentServer).forEach(s => {
      if (match('Serveur ' + label(s), 'changer de serveur')) items.push({ group: 'Serveurs', ico: '🖥️', label: 'Passer sur ' + label(s), sub: s.version, run: () => enterServer(s) });
    });
    if (match('Ajouter un serveur', 'connecter autre serveur')) items.push({ group: 'Serveurs', ico: '＋', label: 'Ajouter un serveur', sub: 'sans quitter celui-ci', run: addServer });
  });

  window.Servers = { openMenu, addServer };
})();
