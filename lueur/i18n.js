// =====================================================================
//  Lueur - version anglaise (bouton « EN / FR » en haut à droite et sur
//  l'écran de connexion)
//  L'interface est écrite en français. En anglais, ce fichier traduit le
//  texte affiché au fur et à mesure qu'il apparaît (boutons, titres,
//  messages, fenêtres…) grâce au dictionnaire plus bas.
//  Jamais traduit : les données (tableaux de résultats), les noms de bases
//  et de tables, le SQL (éditeur, aperçus, code) et tout ce qui porte
//  l'attribut translate="no".
//  Ajouter une traduction : une ligne « français ⇒ anglais » dans DICT.
// =====================================================================
(function () {
  const KEY = 'bs.lang';
  const saved = localStorage.getItem(KEY);
  const lang = saved === 'en' || saved === 'fr' ? saved : (/^fr\b/i.test(navigator.language || '') ? 'fr' : 'en');
  document.documentElement.lang = lang;

  function setLang(l) { localStorage.setItem(KEY, l); location.reload(); }
  window.I18N = { lang, set: setLang };

  // ---------- bouton EN / FR ----------
  function addButtons() {
    const make = cls => {
      const b = document.createElement('button');
      b.type = 'button'; b.className = cls; b.setAttribute('translate', 'no');
      b.textContent = lang === 'en' ? 'FR' : 'EN';
      b.title = lang === 'en' ? 'Passer en français' : 'Switch to English';
      b.onclick = () => setLang(lang === 'en' ? 'fr' : 'en');
      return b;
    };
    const right = document.querySelector('.tb-right');
    if (right) right.insertBefore(make('icon-btn round lang-btn'), right.querySelector('[data-action="open-appearance"]'));
    const login = document.querySelector('[data-action="open-appearance"].btn');   // écran de connexion
    if (login) login.after(make('btn ghost small lang-btn'));
  }
  document.addEventListener('DOMContentLoaded', addButtons);
  if (lang !== 'en') return;

  // ---------- dictionnaire : « français ⇒ anglais » ----------
  const DICT = `
-- rien à changer ⇒ -- nothing to change
-- ton code ici ⇒ -- your code here
— laisse décoché si la table contient déjà des lignes ⇒ — leave unchecked if the table already has rows
— ne pas remplir (valeur par défaut) — ⇒ — leave empty (default value) —
, clé primaire ⇒ , primary key
, ou bloquer l'action avec ⇒ , or block the action with
, ouvre d'abord la base voulue puis importe depuis son onglet « Importer ». ⇒ , open the database first, then import from its "Import" tab.
, puis Entrée ⇒ , then Enter
, sans que personne ne soit connecté : une fois à une date précise, ou régulièrement. ⇒ , with nobody connected: once at a given date, or regularly.
: les clés étrangères ne marchent qu'avec InnoDB. ⇒ : foreign keys only work with InnoDB.
: passe en ⇒ : switch to
· à partir du ⇒ · starting
· dans quelle table de « ⇒ · into which table of «
· dernière exécution : ⇒ · last run:
· double-clic : ouvrir la structure ⇒ · double-click: open the structure
· généré le ⇒ · generated on
· id inséré : ⇒ · inserted id:
· jusqu'au ⇒ · until
· toutes les requêtes du fichier seront exécutées ⇒ · every query in the file will be run
· tu as la version ⇒ · you have version
» : MySQL l'interdit. Pour changer la ligne en cours, utilise ⇒ »: MySQL forbids it. To change the current row, use
» : seuls les fichiers .sql et .csv peuvent être importés ⇒ »: only .sql and .csv files can be imported
» : une feuille Excel par table, un objet JSON par table, une section Markdown par table. ⇒ »: one Excel sheet, one JSON object and one Markdown section per table.
» a maintenant la structure de « ⇒ » now has the structure of «
» appliqué ⇒ » applied
» avec une autre base ⇒ » with another database
» créé ⇒ » created
» créée ⇒ » created
» disparaît. La colonne et ses valeurs sont gardées. ⇒ » goes away. The column and its values are kept.
» enregistré ⇒ » saved
» est restaurée ( ⇒ » is restored (
» est surveillée : chaque changement sera noté ⇒ » is watched: every change will be recorded
» est une table d'un côté et une vue de l'autre : à corriger à la main ⇒ » is a table on one side and a view on the other: fix it by hand
» identique à « ⇒ » identical to «
» lancé : ⇒ » ran:
» modifié ⇒ » changed
» modifié (avant : ⇒ » changed (before:
» modifiée ⇒ » changed
» n'a pas de table : crée-la d'abord ⇒ » has no table: create it first
(après) : la ligne est déjà enregistrée. Idéal pour remplir un historique ou mettre à jour une autre table. ⇒ (after): the row is already saved. Ideal to fill a history or update another table.
(aucune base ouverte : le fichier doit contenir ses ⇒ (no database open: the file must contain its own
(avant) : tu peux encore changer les valeurs avec ⇒ (before): you can still change the values with
(déclencheur) est du code SQL que MySQL lance ⇒ is SQL code that MySQL runs
(défaut) ⇒ (default)
(envoyées en ⇒ (sent in
(hors du dossier web : personne ne peut les télécharger depuis le navigateur). ⇒ (outside the web folder: nobody can download them from a browser).
(le code entre BEGIN et END, une instruction par ligne terminée par ;) ⇒ (the code between BEGIN and END, one statement per line ending with ;)
(le mot de passe est masqué) ⇒ (the password is hidden)
(même type que la colonne référencée) ⇒ (same type as the referenced column)
(mêmes paramètres = même résultat) ⇒ (same parameters = same result)
(refuse les modifications qui sortiraient de la vue) ⇒ (refuses changes that would leave the view)
(requête ⇒ (query
(sans le mot de passe) ⇒ (without the password)
(si besoin) et 3 triggers sur « ⇒ (if needed) and 3 triggers on «
(un export de phpMyAdmin, de Lueur, un script de ton prof…). Toutes les requêtes du fichier seront exécutées. ⇒ (an export from phpMyAdmin or Lueur, a script from your teacher…). Every query in the file will be run.
(une commande appartient à un client). ⇒ (an order belongs to a customer).
(variables locales) doit être écrit au tout début, avant les autres instructions. ⇒ (local variables) must come first, before the other statements.
(vide = aucun mot de passe) ⇒ (empty = no password)
(vide par défaut sur XAMPP) ⇒ (empty by default on XAMPP)
) : à ne pas modifier sauf si tu sais ce que tu fais ⇒ ): don't change unless you know what you're doing
) : ils doivent être identiques, sinon MySQL refusera. ⇒ ): they must be identical, otherwise MySQL will refuse.
) et remplir des paramètres ⇒ ) and fill parameters
) mais ne stocke rien : les données sont relues à chaque fois. ⇒ ) but stores nothing: the data is read again every time.
) ou supprime ( ⇒ ) or deletes (
) une ligne de la table. ⇒ ) a row of the table.
↩ Annuler ⇒ ↩ Undo
↩ Remettre ⇒ ↩ Put back
↩ Restaurer ⇒ ↩ Restore
↩ Revenir à la version ⇒ ↩ Go back to version
↩ Revenir à ⇒ ↩ Go back to
↩ Valeur par défaut si vide ⇒ ↩ Default value if empty
↩ Remettre la ligne ⇒ ↩ Put the row back
↩ Remettre avant ⇒ ↩ Restore previous
↺ Tout réinitialiser ⇒ ↺ Reset everything
＋ Ajouter un paramètre ⇒ ＋ Add a parameter
＋ Ajouter un serveur ⇒ ＋ Add a server
＋ Ajouter une clé étrangère ⇒ ＋ Add a foreign key
＋ Ajouter une colonne ⇒ ＋ Add a column
＋ Filtre ⇒ ＋ Filter
＋ Insérer ⇒ ＋ Insert
+ l'endroit d'où il se connecte ( ⇒ + the place it connects from (
＋ Nouveau compte ⇒ ＋ New account
＋ Nouvel événement ⇒ ＋ New event
＋ Nouvelle base ⇒ ＋ New database
＋ Nouvelle colonne… ⇒ ＋ New column…
＋ Nouvelle table ⇒ ＋ New table
＋ Tri ⇒ ＋ Sort
＋ Nouvel onglet ⇒ ＋ New tab
= ce PC, ⇒ = this PC,
= clé étrangère · la flèche va vers la table référencée. ⇒ = foreign key · the arrow points to the referenced table.
= clé primaire · ⇒ = primary key ·
= la nouvelle valeur (INSERT, UPDATE) · ⇒ = the new value (INSERT, UPDATE) ·
= les deux. ⇒ = both.
= n'importe où. ⇒ = anywhere.
= valeur donnée à la procédure · ⇒ = value given to the procedure ·
= valeur rendue par la procédure · ⇒ = value returned by the procedure ·
actif tout de suite ⇒ active right away
Convertir les dates 25/12/2026 et les nombres 3,50 ⇒ Convert dates like 25/12/2026 and numbers like 3,50
le garder après sa dernière exécution (sinon MySQL le supprime) ⇒ keep it after its last run (otherwise MySQL deletes it)
📅 Une seule fois ⇒ 📅 Just once
🔁 Régulièrement ⇒ 🔁 Regularly
décroissant (Z → A, 9 → 1) ⇒ descending (Z → A, 9 → 1)
croissant (A → Z, 1 → 9) ⇒ ascending (A → Z, 1 → 9)
⌕ Aller à… ⇒ ⌕ Go to…
⌨️ Couleurs de l'éditeur SQL ⇒ ⌨️ SQL editor colors
⌨️ Ouvrir dans l'éditeur SQL ⇒ ⌨️ Open in the SQL editor
⌨ Raccourcis clavier ⇒ ⌨ Keyboard shortcuts
⏰ Événements de « ⇒ ⏰ Events of «
⏰ Événements ⇒ ⏰ Events
⏰ Nouvel événement ⇒ ⏰ New event
⏱ Requêtes en cours ⇒ ⏱ Running queries
⏳ Comparaison… ⇒ ⏳ Comparing…
⏳ Exécution… ⇒ ⏳ Running…
⏳ Import en cours : ⇒ ⏳ Importing:
⏳ Lecture des données… ⇒ ⏳ Reading the data…
⏳ Lecture du fichier… ⇒ ⏳ Reading the file…
⏳ Préparation… ⇒ ⏳ Preparing…
⏳ Recherche dans ⇒ ⏳ Searching in
⏳ Sauvegarde… ⇒ ⏳ Backing up…
⏳ Téléchargement… ⇒ ⏳ Downloading…
⏳ Test… ⇒ ⏳ Testing…
⏸ Le ⇒ ⏸ The
⏸ Pause ⇒ ⏸ Pause
⏹ Arrêter ⇒ ⏹ Stop
⏻ Se déconnecter de tous ⇒ ⏻ Disconnect from all
⏻ Se déconnecter de ⇒ ⏻ Disconnect from
▦ Tables ⇒ ▦ Tables
▶ Activer ⇒ ▶ Enable
▶ Exécuter dans « ⇒ ▶ Run in «
▶ Exécuter ⇒ ▶ Run
▶ Lancer ⇒ ▶ Run
▶ Tester (20 premières lignes) ⇒ ▶ Test (first 20 rows)
⚖ Comparer « ⇒ ⚖ Compare «
⚖ Comparer ⇒ ⚖ Compare
⚙ Bases système ( ⇒ ⚙ System databases (
⚙ Opérations ⇒ ⚙ Operations
⚙ Réglages du serveur ⇒ ⚙ Server settings
⚠ Attention, cette requête efface des données ⇒ ⚠ Careful, this query deletes data
⚠ Aucune clé étrangère ne relie ⇒ ⚠ No foreign key links
⚠ Avec XAMPP, phpMyAdmin se connecte en ⇒ ⚠ With XAMPP, phpMyAdmin connects as
⚠ C'est ton propre compte : si tu retires tes droits, Lueur ne pourra plus gérer le serveur. ⇒ ⚠ This is your own account: if you remove your rights, Lueur won't be able to manage the server anymore.
⚠ C'est un compte administrateur « root ». Vérifie qu'il te reste un autre compte root pour te connecter ! ⇒ ⚠ This is a "root" admin account. Make sure you still have another root account to log in with!
⚠ C'est une base système, la supprimer peut casser ton serveur MySQL ! ⇒ ⚠ This is a system database, deleting it can break your MySQL server!
⚠ phpMyAdmin utilise ce compte : certaines de ses fonctions ne marcheront plus. ⇒ ⚠ phpMyAdmin uses this account: some of its features will stop working.
⚡ Créer le trigger ⇒ ⚡ Create the trigger
⚡ Requêtes par seconde ⇒ ⚡ Queries per second
⚡ Triggers ⇒ ⚡ Triggers
⛔ Refuser avec un message ⇒ ⛔ Refuse with a message
✅ Même structure ⇒ ✅ Same structure
✏ Lecture + écriture ⇒ ✏ Read + write
✏ Ligne ⇒ ✏ Row
✔ Exécuté en ⇒ ✔ Ran in
✔ Import terminé : ⇒ ✔ Import finished:
✔ Installé ⇒ ✔ Installed
✔ Requête ⇒ ✔ Query
✔ Table surveillée. Les colonnes binaires (BLOB…) ne sont pas notées. ⇒ ✔ Table watched. Binary columns (BLOB…) are not recorded.
✨ Écrire le SELECT ⇒ ✨ Write the SELECT
✨ Effets ⇒ ✨ Effects
✨ Mettre en forme ⇒ ✨ Format
✨ Réorganiser ⇒ ✨ Rearrange
⟳ Actualiser ⇒ ⟳ Refresh
⧉ Dupliquer ⇒ ⧉ Duplicate
⬆ Importer (.json) ⇒ ⬆ Import (.json)
⬆ Installer la mise à jour ⇒ ⬆ Install the update
⬆ Mise à jour disponible ⇒ ⬆ Update available
⬆ Mise à jour ⇒ ⬆ Update
⬆ Réessayer ⇒ ⬆ Try again
⬇ Exporter (.json) ⇒ ⬇ Export (.json)
⬇ Exporter en .sql ⇒ ⬇ Export as .sql
⬇ Exporter le résultat ⇒ ⬇ Export the result
⬇ Exporter… ⇒ ⬇ Export…
⬇ Exporter ⇒ ⬇ Export
⬇ Télécharger (.html) ⇒ ⬇ Download (.html)
⬇ Télécharger .sql ⇒ ⬇ Download .sql
⭐ Ajouter aux favoris ⇒ ⭐ Add to favorites
⭐ Enregistrer ⇒ ⭐ Save
⭐ Favoris ⇒ ⭐ Favorites
⭐ Favori ⇒ ⭐ Favorite
🌈 Thèmes prêts ⇒ 🌈 Ready-made themes
🎉 Quoi de neuf dans Lueur ⇒ 🎉 What's new in Lueur
🎛 Requête visuelle ⇒ 🎛 Visual query
🎨 Apparence ⇒ 🎨 Appearance
🎨 Couleurs générales ⇒ 🎨 General colors
👀 Lecture seule ⇒ 👀 Read only
👀 Parcourir ⇒ 👀 Browse
👀 Voir les données ⇒ 👀 View data
👁 Créer la vue ⇒ 👁 Create the view
👁 Vues ⇒ 👁 Views
👑 Tous les droits ⇒ 👑 All privileges
👤 Créer le compte ⇒ 👤 Create the account
👤 Utilisateurs ⇒ 👤 Users
💡 C'est quoi un trigger ? ⇒ 💡 What is a trigger?
💡 C'est quoi une vue ? ⇒ 💡 What is a view?
💡 Double-clique sur une case pour la modifier (Entrée pour valider, Échap pour annuler, tape ⇒ 💡 Double-click a cell to edit it (Enter to confirm, Esc to cancel, type
💡 Pour un PDF : clique sur « Imprimer / PDF » puis choisis l'imprimante « Enregistrer au format PDF ». ⇒ 💡 For a PDF: click "Print / PDF", then pick the "Save as PDF" printer.
💡 Procédure ou fonction ? ⇒ 💡 Procedure or function?
💾 Enregistrer les modifications ⇒ 💾 Save changes
💾 Enregistrer ⇒ 💾 Save
💾 Mes thèmes ⇒ 💾 My themes
💾 Sauvegarde automatique de « ⇒ 💾 Automatic backup of «
💾 Sauvegarder maintenant ⇒ 💾 Back up now
💾 Sauvegardes ⇒ 💾 Backups
📁 Choisir un fichier .csv ⇒ 📁 Choose a .csv file
📁 Choisir un fichier et l'importer ⇒ 📁 Choose a file and import it
📁 Choisir une image… ⇒ 📁 Choose an image…
📂 Dossier des sauvegardes ⇒ 📂 Backup folder
📂 Ouvrir le dossier ⇒ 📂 Open the folder
📈 Courbe ⇒ 📈 Line
📊 Barres ⇒ 📊 Bars
📊 État ⇒ 📊 Status
📊 Graphique ⇒ 📊 Chart
📊 Importer « ⇒ 📊 Import «
📊 Les données dans un autre format ⇒ 📊 The data in another format
📊 Statistiques du jour ⇒ 📊 Daily statistics
📊 Un fichier ⇒ 📊 A
📋 Copier en JSON ⇒ 📋 Copy as JSON
📋 Copier en Markdown ⇒ 📋 Copy as Markdown
📋 Couleurs des tableaux ⇒ 📋 Table colors
📐 Formes & espacements ⇒ 📐 Shapes & spacing
📖 Créer le dictionnaire ⇒ 📖 Create the dictionary
📖 Dictionnaire de données de « ⇒ 📖 Data dictionary of «
📖 Dictionnaire de données ⇒ 📖 Data dictionary
📖 Dictionnaire ⇒ 📖 Dictionary
📗 Excel ⇒ 📗 Excel
📜 Garder un historique ⇒ 📜 Keep a history
📝 Markdown ⇒ 📝 Markdown
📤 Remplir un OUT ⇒ 📤 Fill an OUT
📥 Import CSV ⇒ 📥 CSV import
📥 Importer un fichier CSV dans « ⇒ 📥 Import a CSV file into «
📥 Importer ⇒ 📥 Import
📦 Archiver ⇒ 📦 Archive
📦 Lire une valeur ⇒ 📦 Read a value
📦 Variable ⇒ 📦 Variable
🔁 Boucle WHILE ⇒ 🔁 WHILE loop
🔄 Mettre à jour la surveillance ⇒ 🔄 Update the watch
🔄 Vérifier les mises à jour ⇒ 🔄 Check for updates
🔍 Rechercher dans la table… ⇒ 🔍 Search in the table…
🔍 Rechercher dans toute la base « ⇒ 🔍 Search the whole database «
🔍 Rechercher ⇒ 🔍 Search
🔍 Seulement si la valeur change ⇒ 🔍 Only if the value changes
🔑 Droits de « ⇒ 🔑 Privileges of «
🔑 Droits ⇒ 🔑 Privileges
🔒 Mot de passe de « ⇒ 🔒 Password of «
🔒 Mot de passe ⇒ 🔒 Password
🔒 Transaction ⇒ 🔒 Transaction
🔓 Débloquer les comptes ⇒ 🔓 Unlock accounts
🔗 Clé étrangère vers ⇒ 🔗 Foreign key to
🔗 Clés étrangères ⇒ 🔗 Foreign keys
🔗 Nouvelle clé étrangère ⇒ 🔗 New foreign key
🔗 Relier ⇒ 🔗 Link
🔗 Schéma ⇒ 🔗 Diagram
🔗 Tire un trait depuis la table qui reçoit la clé (ex : commande) vers la table référencée (ex : client) · Échap pour arrêter ⇒ 🔗 Drag a line from the table that receives the key (e.g. order) to the referenced table (e.g. customer) · Esc to stop
🔠 Mettre en majuscules ⇒ 🔠 Uppercase
🔢 Compter des lignes ⇒ 🔢 Count rows
🔤 Typographie ⇒ 🔤 Typography
🕒 Date automatique ⇒ 🕒 Automatic date
🕘 Historique de « ⇒ 🕘 History of «
🕘 Historique ⇒ 🕘 History
🕘 Surveiller cette table ⇒ 🕘 Watch this table
🕘 Surveiller ⇒ 🕘 Watch
🖥️ Serveur ⇒ 🖥️ Server
🖨 Imprimer / PDF ⇒ 🖨 Print / PDF
🖼️ Fond d'écran ⇒ 🖼️ Wallpaper
🗄️ Bases ⇒ 🗄️ Databases
🗄️ Place prise par les bases ⇒ 🗄️ Space used by databases
🗑 Supprimer ⇒ 🗑 Delete
🥧 Camembert ⇒ 🥧 Pie
🧩 Créer la procédure ⇒ 🧩 Create the procedure
🧩 CSS personnalisé ⇒ 🧩 Custom CSS
🧩 Procédures ⇒ 🧩 Procedures
🧩 Procédure ⇒ 🧩 Procedure
🧭 Disposition & nom ⇒ 🧭 Layout & name
🧮 Calcul ⇒ 🧮 Calculation
🧮 Mettre à jour une autre table ⇒ 🧮 Update another table
🧱 Structure ⇒ 🧱 Structure
🧹 Enlever les espaces ⇒ 🧹 Trim spaces
🧹 Vider les vieux logs ⇒ 🧹 Clear old logs
🛠 Développeur ⇒ 🛠 Developer
🛠 Rendre B identique à A ⇒ 🛠 Make B identical to A
⌨️ SQL ⇒ ⌨️ SQL
＋ Nouvelle table ⇒ ＋ New table
🗄️ Bases ⇒ 🗄️ Databases
1re ligne = noms des colonnes ⇒ 1st row = column names
1. Tables ⇒ 1. Tables
2. Colonnes à afficher ⇒ 2. Columns to show
3. Filtres ⇒ 3. Filters
4. Tri et options ⇒ 4. Sorting and options
A (modèle) ⇒ A (model)
À chaque lancement ⇒ At every launch
À gauche la table, à droite la colonne du fichier ⇒ Table on the left, file column on the right
À insérer (cliquer) ⇒ To insert (click)
à l'instant ⇒ just now
À la fin ⇒ At the end
À partir du (facultatif) ⇒ Starting (optional)
À propos de Lueur : version et nouveautés ⇒ About Lueur: version and what's new
accepté · Sélectionne du texte pour n'exécuter que lui ⇒ accepted · Select text to run only that
Accès aux données ⇒ Data access
Accueil : toutes les bases ⇒ Home: all databases
Accueil ⇒ Home
Action ⇒ Action
Actions ⇒ Actions
Actualiser l'écran (sans perdre la connexion) ⇒ Refresh the screen (without losing the connection)
additionner les étiquettes identiques ⇒ add up identical labels
Administration (toutes les bases seulement) ⇒ Administration (all databases only)
Adresse (IP ou nom) ⇒ Address (IP or name)
Afficher ⇒ Show
AFTER · après ⇒ AFTER · after
Aide pour les modèles : table ⇒ Template helper: table
Ajouté aux favoris ⇒ Added to favorites
Ajoute une copie de cette ligne (avec les modifications) ⇒ Add a copy of this row (with the changes)
ajouter des lignes ⇒ add rows
Ajouter la colonne ⇒ Add the column
Ajouter la requête aux favoris ⇒ Add the query to favorites
Ajouter un serveur ⇒ Add a server
Ajouter une colonne ⇒ Add a column
Ajuster ⇒ Fit
Allumer le planificateur ? ⇒ Turn the scheduler on?
Allumer ⇒ Turn on
Animations ⇒ Animations
Annulé ✔ ⇒ Undone ✔
Annuler la dernière modification de ligne (barre ↩ Annuler) ⇒ Undo the last row change (↩ Undo bar)
Annuler la modification ⇒ Cancel the change
Annuler ⇒ Cancel
Aperçu des 5 premières lignes, telles qu'elles seront importées ⇒ Preview of the first 5 rows, as they will be imported
Aperçu : ⇒ Preview:
Apparence réinitialisée ⇒ Appearance reset
Apparence ⇒ Appearance
après ⇒ after
Arrêter avec une erreur (INSERT) ⇒ Stop with an error (INSERT)
Arrêter la connexion ⇒ Stop the connection
Arrêter la surveillance de « ⇒ Stop watching «
Arrêter la surveillance ⇒ Stop watching
arrêter le serveur ⇒ shut down the server
Arrêter ⇒ Stop
Arrondi des coins ⇒ Corner roundness
Assistant : écrire le SELECT à partir d'une table ⇒ Helper: write the SELECT from a table
Association (table « ⇒ Association (table «
Associe au moins une colonne. ⇒ Map at least one column.
Associer les colonnes ⇒ Map the columns
Astuce : écris des commentaires sur tes colonnes (Structure → Modifier) pour remplir la colonne « Description ». ⇒ Tip: write comments on your columns (Structure → Edit) to fill the "Description" column.
Astuce : lance d'abord MySQL (panneau XAMPP sous Windows, ⇒ Tip: start MySQL first (XAMPP panel on Windows,
sous Linux). ⇒ on Linux).
Astuce : si ton fichier ne contient pas de ⇒ Tip: if your file doesn't contain
Au début ⇒ At the start
au milieu. ⇒ in the middle.
au moins une (OU) ⇒ at least one (OR)
au total · ⇒ in total ·
Aucun changement noté ⇒ No change recorded
Aucun droit pour l'instant ⇒ No privileges yet
Aucun événement dans cette base. Clique sur « ＋ Nouvel événement ». ⇒ No event in this database. Click "＋ New event".
Aucun filtre : toutes les lignes. ⇒ No filter: all rows.
Aucun index. ⇒ No index.
Aucun paramètre. ⇒ No parameter.
Aucun thème enregistré pour l'instant. ⇒ No saved theme yet.
Aucun trigger pour l'instant. Crée le premier avec le formulaire ci-dessous 👇 ⇒ No trigger yet. Create the first one with the form below 👇
Aucun ⇒ None
Aucune base à sauvegarder ⇒ No database to back up
Aucune clé étrangère (FOREIGN KEY) dans cette base : les tables sont dessinées sans liens. ⇒ No foreign key in this database: tables are drawn without links.
Aucune colonne ne peut contenir ce genre de valeur dans les tables choisies. ⇒ No column can hold this kind of value in the chosen tables.
Aucune différence 🎉 ⇒ No difference 🎉
Aucune procédure ni fonction pour l'instant. Crée la première avec le formulaire ci-dessous 👇 ⇒ No procedure or function yet. Create the first one with the form below 👇
Aucune requête en cours : le serveur se repose 😴 ⇒ No running query: the server is resting 😴
Aucune sauvegarde pour l'instant. Clique sur « 💾 Sauvegarder maintenant ». ⇒ No backup yet. Click "💾 Back up now".
Aucune table à exporter. ⇒ No table to export.
Aucune version précédente n'est gardée sur ce PC. ⇒ No previous version is kept on this PC.
Aucune vue pour l'instant. Crée la première avec le formulaire ci-dessous 👇 ⇒ No view yet. Create the first one with the form below 👇
Aucune ⇒ None
Augmente « max_allowed_packet » (ex : 64M) dans ⇒ Increase "max_allowed_packet" (e.g. 64M) in
Automatique ⇒ Automatic
Autres ⇒ Others
aux autres tables : elles sont combinées avec CROSS JOIN (toutes les combinaisons de lignes). Crée la clé étrangère (onglet Structure ou Schéma) ou ajoute un filtre qui les relie. ⇒ to the other tables: they are combined with CROSS JOIN (every combination of rows). Create the foreign key (Structure or Diagram tab) or add a filter that links them.
avec ces filtres ⇒ with these filters
avec les données ⇒ with the data
avec les tables liées (jointures) ⇒ with the linked tables (joins)
avec Lueur ⇒ with Lueur
Avertissement / clé primaire ⇒ Warning / primary key
B (à comparer) ⇒ B (to compare)
Barre | ⇒ Pipe |
Barre du haut ⇒ Top bar
Base supprimée ⇒ Database deleted
Base « ⇒ Database «
Base ⇒ Database
Bases de données ⇒ Databases
Bases ⇒ Databases
Beaucoup de lignes ⇒ Lots of rows
Bordures ⇒ Borders
bouton « Start » du panneau XAMPP ⇒ "Start" button in the XAMPP panel
C'est déjà bien rangé 👌 ⇒ Already tidy 👌
C'est fait ! ⇒ Done!
C'est la table où Lueur range l'historique des autres tables : ouvre l'onglet 🕘 Historique d'une de ces tables. ⇒ This is the table where Lueur keeps the history of other tables: open the 🕘 History tab of one of them.
C'est le compte avec lequel Lueur est connecté : à la prochaine connexion, tape le nouveau mot de passe. ⇒ This is the account Lueur is connected with: type the new password next time you log in.
C'est quoi un événement ? ⇒ What is an event?
C'est remis ✔ ⇒ Restored ✔
c'est toi ⇒ that's you
Ça marche aussi pour les changements faits ailleurs (phpMyAdmin, ton site…). Lueur crée pour ça la table ⇒ It also works for changes made elsewhere (phpMyAdmin, your website…). For this, Lueur creates the table
Calcul ⇒ Calculation
calcule et renvoie ⇒ computes and returns
Camembert : une seule colonne de valeurs (la première cochée). ⇒ Pie: a single value column (the first one checked).
Cardinalités (min,max) : 0,1 zéro ou un · 1,1 exactement un · 0,n zéro ou plusieurs. Les ovales sont les associations, souligné = identifiant. ⇒ Cardinalities (min,max): 0,1 zero or one · 1,1 exactly one · 0,n zero or more. Ovals are associations, underlined = identifier.
Cardinalités (min,max) ⇒ Cardinalities (min,max)
Cartes / panneaux ⇒ Cards / panels
Ce compte existe déjà. ⇒ This account already exists.
Ce fichier n'est pas un thème valide ⇒ This file is not a valid theme
Ce n'est pas annulable avec ↩ Annuler. ⇒ This can't be undone with ↩ Undo.
Ce nom n'est gardé que dans Lueur : la base n'est pas modifiée. ⇒ This name is only kept in Lueur: the database isn't changed.
ce PC seulement (localhost) ⇒ this PC only (localhost)
ce PC ⇒ this PC
Ce que fait la procédure ⇒ What the procedure does
Ce que fait le trigger ⇒ What the trigger does
Cette base est vide. Crée ta première table 👇 ⇒ This database is empty. Create your first table 👇
Cette base n'a pas encore de table : rien à dessiner. ⇒ This database has no table yet: nothing to draw.
Cette base n'a pas encore de table. ⇒ This database has no table yet.
Cette date est déjà passée : choisis une date dans le futur. ⇒ This date is in the past: pick a future date.
Cette fenêtre d'aide ⇒ This help window
Cette table n'a pas de clé étrangère. Une clé étrangère relie une colonne à la clé d'une autre table (ex : ⇒ This table has no foreign key. A foreign key links a column to the key of another table (e.g.
Cette table n'a pas de clé primaire : impossible de savoir quelle ligne a changé. Ajoute une clé primaire (onglet Structure) pour pouvoir la surveiller. ⇒ This table has no primary key: there's no way to know which row changed. Add a primary key (Structure tab) to watch it.
Changements ⇒ Changes
Changer de ligne sans enregistrer ? ⇒ Move to another row without saving?
Changer de ligne ⇒ Change row
Changer l'interclassement ? ⇒ Change the collation?
Changer ⇒ Change
Chaque jour ⇒ Every day
chaque nuit à 3 h ⇒ every night at 3 am
Chaque semaine ⇒ Every week
Chargement… ⇒ Loading…
cherché dans : ⇒ searched in:
Chercher dans la page (Parcourir, Rechercher) ⇒ Search the page (Browse, Search)
Choisis d'abord une table ⇒ Choose a table first
Choisis un fichier ⇒ Choose a file
Choisis une portée : les cases montrent les droits actuels sur cette portée. Enregistrer remplace les droits de cette portée seulement. ⇒ Choose a scope: the boxes show the current privileges on it. Saving replaces the privileges of this scope only.
Clé étrangère créée ⇒ Foreign key created
Clé étrangère supprimée ⇒ Foreign key deleted
clé primaire ⇒ primary key
Clé primaire ⇒ Primary key
clé(s) étrangère(s) ⇒ foreign key(s)
Clés étrangères ⇒ Foreign keys
clé ⇒ key
Clé ⇒ Key
Clique sur « ⭐ Favori » pour garder une requête ici. ⇒ Click "⭐ Favorite" to keep a query here.
Clique sur une requête pour la rouvrir ⇒ Click a query to reopen it
Clique sur ⇒ Click
Coche au moins une colonne de valeurs ⇒ Check at least one value column
Coche une table à gauche pour commencer. ⇒ Check a table on the left to start.
Code SQL de création ⇒ SQL creation code
Colle une adresse d'image (https://…) ⇒ Paste an image address (https://…)
Collée en haut ⇒ Stuck to the top
Colonne ajoutée ⇒ Column added
Colonne modifiée ⇒ Column changed
Colonne référencée ⇒ Referenced column
Colonne supprimée ⇒ Column deleted
colonne(s) · séparateur ⇒ column(s) · separator
Colonnes (cliquer pour insérer) ⇒ Columns (click to insert)
Colonnes de ⇒ Columns of
colonnes modifiées ⇒ columns changed
Colonnes ⇒ Columns
Colonne ⇒ Column
Commentaire (facultatif) ⇒ Comment (optional)
Commentaires ⇒ Comments
Commentaire ⇒ Comment
Comparaison ⇒ Comparison
Comparer « ⇒ Compare «
Comparer ⇒ Compare
compressé · ⇒ compressed ·
Compte créé ⇒ Account created
Compte supprimé ⇒ Account deleted
Compte utilisé par phpMyAdmin ⇒ Account used by phpMyAdmin
compter aussi les lignes ⇒ also count rows
Comptes du serveur ⇒ Server accounts
Confirmer ⇒ Confirm
Connecté à ⇒ Connected to
Connecte-toi d'abord, puis lâche le fichier à nouveau ⇒ Log in first, then drop the file again
Connecte-toi d'abord ⇒ Log in first
Connexion à ton serveur MySQL / MariaDB ⇒ Connect to your MySQL / MariaDB server
Connexion arrêtée ⇒ Connection stopped
Connexion directe (pas de mot de passe) ⇒ Direct connection (no password)
Connexion… ⇒ Connecting…
Connexions maximum ⇒ Max connections
connexions, requêtes en cours ⇒ connections, running queries
Connexions ⇒ Connections
Conseil : fais d'abord une sauvegarde (onglet 💾 Sauvegardes). ⇒ Tip: make a backup first (💾 Backups tab).
Conseil : fais d'abord une sauvegarde de « ⇒ Tip: back up first «
constructeur de requêtes ⇒ query builder
Continuer ⇒ Continue
Copié dans le presse-papiers ⇒ Copied to the clipboard
Copié ! ⇒ Copied!
Copier la table ? ⇒ Copy the table?
Copier la table ⇒ Copy the table
Copier ⇒ Copy
Corail ⇒ Coral
Coucher de soleil ⇒ Sunset
Couleur principale ⇒ Main color
Crée un fichier ⇒ Creates a
créée ⇒ created
créer des clés étrangères ⇒ create foreign keys
créer des index ⇒ create indexes
créer des procédures ⇒ create procedures
créer des tables / bases ⇒ create tables / databases
créer des triggers ⇒ create triggers
créer des vues ⇒ create views
Créer l'événement ⇒ Create the event
Créer la clé étrangère ⇒ Create the foreign key
Créer la table ⇒ Create the table
Créer un mot de passe solide ⇒ Create a strong password
Créer ⇒ Create
Ctrl+Entrée dans l'éditeur = créer ⇒ Ctrl+Enter in the editor = create
Ctrl+Entrée ⇒ Ctrl+Enter
Danger / erreurs ⇒ Danger / errors
dans A, ⇒ in A,
dans B ⇒ in B
dans la base « ⇒ in the database «
dans la base ⇒ in the database
dans la table de ton choix ⇒ into the table of your choice
dans la table « ⇒ into the table «
dans « ⇒ in «
de la base ⇒ of the database
de la table « ⇒ of the table «
de ligne ⇒ of row
de MySQL est éteint : les événements ne se lancent pas. ⇒ is turned off: events don't run.
Déconnecté de ⇒ Disconnected from
Déconnexion après inactivité (s) ⇒ Disconnect after inactivity (s)
Déconnexion ⇒ Log out
Défaut : laisse vide pour aucun, tape ⇒ Default: leave empty for none, type
défaut : ⇒ default:
défaut ⇒ default
Défaut ⇒ Default
Définition ⇒ Definition
Déjà connecté ⇒ Already connected
Depuis Excel ou LibreOffice : ⇒ From Excel or LibreOffice:
Depuis ⇒ Since
Dernière sauvegarde ⇒ Last backup
dernières ⇒ most recent
Deux paramètres ont le même nom. ⇒ Two parameters have the same name.
Dézoomer ⇒ Zoom out
Dictionnaire de données de « ⇒ Data dictionary of «
Dictionnaire de données — ⇒ Data dictionary —
Dictionnaire de données ⇒ Data dictionary
différente ⇒ different
Document qui décrit toutes les tables (à imprimer ou en PDF) ⇒ Document describing every table (to print or as PDF)
doivent être au tout début du code, avant les autres instructions. ⇒ must be at the very start of the code, before the other statements.
Donne un nom à l'événement. ⇒ Name the event.
Donne un nom à la base ⇒ Name the database
Donne un nom à la colonne ⇒ Name the column
Donne un nom à la table ⇒ Name the table
Donne un nom à la vue ⇒ Name the view
Donne un nom à ton thème ⇒ Name your theme
Donne un nom au compte ⇒ Name the account
Donne un nom au trigger ⇒ Name the trigger
Donne un nom à ⇒ Name
Données ⇒ Data
Dossier des données ⇒ Data folder
Dossier : ⇒ Folder:
Double-clic pour renommer ⇒ Double-click to rename
Droits enregistrés ⇒ Privileges saved
du fichier) ⇒ of the file)
Du SQL que MySQL lance ⇒ SQL that MySQL runs
Échap ⇒ Esc
Écris d'abord une requête ⇒ Write a query first
Écris la requête SELECT de la vue ⇒ Write the view's SELECT query
Écris le SQL à lancer. ⇒ Write the SQL to run.
Écris ton SQL ici… ⇒ Write your SQL here…
Éditeur SQL ⇒ SQL editor
Effacer ⇒ Clear
Elle peut renvoyer des lignes (un ⇒ It can return rows (a
Elle s'utilise comme une table ( ⇒ It is used like a table (
Elle sera supprimée définitivement avec toutes ses données. ⇒ It will be deleted for good with all its data.
Elle ⇒ It
En garder ⇒ Keep
En marche depuis ⇒ Up for
En MERISE, on lui donne souvent un verbe : « passer », « contenir », « appartenir »… ⇒ In MERISE, it often gets a verb: "place", "contain", "belong"…
en pause ⇒ paused
en plus dans B ⇒ extra in B
En-têtes ⇒ Headers
Encodage ⇒ Encoding
Encore une fois ⇒ Once more
Enregistre l'apparence actuelle sous un nom pour la retrouver plus tard. ⇒ Save the current appearance under a name to find it again later.
enregistrée sous un nom. ⇒ saved under a name.
Enregistrer cette requête dans les favoris ⇒ Save this query to favorites
Enregistrer ⇒ Save
entité ⇒ entity
Entrée ⇒ Enter
Épaisseur des bordures ⇒ Border thickness
Épaisseur des titres ⇒ Heading weight
Erreur MySQL : ⇒ MySQL error:
Erreur MySQL ⇒ MySQL error
Erreur pendant l'import ⇒ Error during import
Espacement (compact ↔ aéré) ⇒ Spacing (compact ↔ airy)
Espace ⇒ Space
est dans la liste (a, b, c) ⇒ is in the list (a, b, c)
est déjà dans la liste. Se reconnecter ? ⇒ is already in the list. Reconnect?
est exactement ⇒ is exactly
est gardée sur ce PC : tu peux y revenir. ⇒ is kept on this PC: you can go back to it.
est impossible : la colonne est obligatoire (NOT NULL). ⇒ is impossible: the column is required (NOT NULL).
est installé. Redémarrage… ⇒ is installed. Restarting…
est une requête ⇒ is a query
est vide (NULL) ⇒ is empty (NULL)
et 3 triggers. ⇒ and 3 triggers.
et ses valeurs ⇒ and its values
et toutes ses lignes ⇒ and all its rows
et toutes ses tables ⇒ and all its tables
État du serveur ⇒ Server status
État ⇒ Status
Étiquettes (en bas / parts) ⇒ Labels (bottom / slices)
étrangère ⇒ foreign
Événement activé ⇒ Event enabled
Événement créé ⇒ Event created
Événement en pause ⇒ Event paused
Événement modifié ⇒ Event changed
Événement supprimé ⇒ Event deleted
Événements de « ⇒ Events of «
Événements ⇒ Events
Événement ⇒ Event
exactement un · ⇒ exactly one ·
Excel, LibreOffice ⇒ Excel, LibreOffice
exécutée · ⇒ run ·
Exécuter (seulement la sélection s'il y en a une) ⇒ Run (only the selection if there is one)
Exécuter quand même ⇒ Run anyway
Exemples : supprimer les logs de plus de 30 jours chaque nuit, calculer des statistiques chaque matin, débloquer les comptes après 15 minutes. ⇒ Examples: delete logs older than 30 days every night, compute statistics every morning, unlock accounts after 15 minutes.
Exemples : ⇒ Examples:
Export enregistré : ⇒ Export saved:
Exporter ⇒ Export
expression régulière (REGEXP) ⇒ regular expression (REGEXP)
Fais-le, puis clique sur « Installer ». ⇒ Do it, then click "Install".
Favoris SQL ⇒ SQL favorites
Fermer l'onglet ⇒ Close the tab
Fermer une fenêtre, un menu ⇒ Close a window, a menu
Fermer « ⇒ Close «
Fermer ⇒ Close
Feuille ⇒ Sheet
Fichier → Enregistrer sous → CSV ⇒ File → Save as → CSV
Fichier enregistré : ⇒ File saved:
Filtrer… ⇒ Filter…
Flottante (pilule) ⇒ Floating (pill)
Flou de l'image ⇒ Image blur
Flou derrière les panneaux (verre) ⇒ Blur behind panels (glass)
Fonction ⇒ Function
Fond de l'appli ⇒ App background
Fond de l'éditeur / des champs ⇒ Editor / field background
Forêt ⇒ Forest
Fuseau horaire ⇒ Time zone
ƒ Créer la fonction ⇒ ƒ Create the function
ƒ Fonction ⇒ ƒ Function
garder les lignes sans lien (LEFT) ⇒ keep rows without a link (LEFT)
gérer les comptes ⇒ manage accounts
Glisse une boîte pour la déplacer · glisse le fond pour te déplacer · molette pour zoomer · double-clic pour ouvrir ou renommer ⇒ Drag a box to move it · drag the background to pan · wheel to zoom · double-click to open or rename
Glisser ⇒ Drag
Halo lumineux du fond ⇒ Background glow
Hauteur des lignes de tableau ⇒ Table row height
Historique vidé ⇒ History cleared
Historique ⇒ History
hôte ⇒ host
Il faut au moins une colonne de nombres pour faire un graphique (ex : COUNT(*), SUM(prix)…) ⇒ A chart needs at least one numeric column (e.g. COUNT(*), SUM(price)…)
Il faut au moins une table ⇒ At least one table is needed
Il faut d'abord une table : un trigger se déclenche quand on ajoute, modifie ou supprime une ligne d'une table. ⇒ You need a table first: a trigger fires when a row of a table is added, changed or deleted.
Il faut le droit SUPER (root l'a). ⇒ Needs the SUPER privilege (root has it).
Il n'y a pas d'autre base sur ce serveur à comparer. ⇒ There's no other database on this server to compare with.
Il ne pourra plus se connecter. Les bases et les données ne sont pas touchées. ⇒ It won't be able to log in anymore. Databases and data are untouched.
Il ne se déclenchera plus. Les données de la table ne sont pas touchées. ⇒ It won't fire anymore. The table's data is untouched.
Image enregistrée : ⇒ Image saved:
Image ⇒ Image
Import terminé ⇒ Import finished
Importer un fichier SQL ⇒ Import an SQL file
Importer « ⇒ Import «
Importer ⇒ Import
Impossible d'annuler : ⇒ Can't undo:
Impossible de copier : ⇒ Can't copy:
Impossible de créer l'image ⇒ Can't create the image
Impossible de joindre Apache. Vérifie qu'Apache est bien démarré ( ⇒ Can't reach Apache. Check that Apache is started (
Impossible de joindre ce serveur (MySQL est-il démarré ? l'adresse et le port sont-ils bons ?). ⇒ Can't reach this server (is MySQL started? are the address and port right?).
Impossible de joindre le serveur. Vérifie que MySQL est bien démarré ( ⇒ Can't reach the server. Check that MySQL is started (
Impossible de lire la liste des comptes : ton utilisateur n'a sans doute pas le droit de voir ⇒ Can't read the account list: your user probably isn't allowed to see
Impossible de sauvegarder (image trop lourde ?) ⇒ Can't save (image too large?)
Inclure le code SQL (triggers, procédures, vues) ⇒ Include the SQL code (triggers, procedures, views)
Inclure le schéma MCD ⇒ Include the MCD diagram
Inclure le schéma MLD ⇒ Include the MLD diagram
Inclure les vues ⇒ Include views
Index supprimé ⇒ Index deleted
Index ⇒ Index
Indique d'où le compte se connecte ⇒ Say where the account connects from
Insérer ⇒ Insert
Interclassement modifié ⇒ Collation changed
Interclassement ⇒ Collation
interdit si des lignes sont liées (par défaut) ⇒ forbidden if rows are linked (default)
Jamais ⇒ Never
Jeu de caractères ⇒ Character set
Jointure ⇒ Join
Jour ⇒ Day
Journal SQL ⇒ SQL log
Jusqu'au (facultatif) ⇒ Until (optional)
L'ouvrir dans la base « ⇒ Open it in the database «
La base « ⇒ The database «
la base « ⇒ the database «
La colonne référencée devrait être une clé primaire ou unique. ⇒ The referenced column should be a primary or unique key.
La courbe apparaît après quelques secondes… ⇒ The graph appears after a few seconds…
la fonction ⇒ the function
La mise à jour est installée. Voici ce qui change : ⇒ The update is installed. Here's what changes:
la procédure ⇒ the procedure
La requête d'une vue doit commencer par ⇒ A view's query must start with
La requête de cet onglet sera perdue (elle n'est pas dans tes favoris). ⇒ This tab's query will be lost (it's not in your favorites).
La structure de la table a changé depuis le début de la surveillance : les nouvelles colonnes ne sont pas encore notées. Clique sur « Mettre à jour la surveillance ». ⇒ The table structure changed since watching started: new columns aren't recorded yet. Click "Update the watch".
La table de gauche reçoit une colonne qui pointe vers la clé de la table de droite. Exemple : ⇒ The left table gets a column pointing to the key of the right table. Example:
La table « ⇒ The table «
la table « ⇒ the table «
la table ⇒ the table
La valeur de ⇒ The value of
La valeur ⇒ The value
La version ⇒ Version
la vue ⇒ the view
Lâche ton fichier ici ⇒ Drop your file here
Lâcher un fichier .sql ou .csv sur la fenêtre pour l'importer ⇒ Drop a .sql or .csv file on the window to import it
Laisse une case vide pour envoyer ⇒ Leave a field empty to send
Laisse une case vide pour utiliser la valeur par défaut. ⇒ Leave a field empty to use the default value.
Lancer le code tout de suite, une fois ⇒ Run the code right now, once
lancer des procédures ⇒ run procedures
Lancer « ⇒ Run «
Largeur max du contenu ⇒ Max content width
Le code de procédure / trigger (BEGIN … END) n'est pas remis en forme ⇒ Procedure / trigger code (BEGIN … END) isn't reformatted
Le lien avec « ⇒ The link with «
le réseau ⇒ the network
Le SELECT apparaîtra ici. ⇒ The SELECT will appear here.
le serveur ⇒ the server
Le serveur actuel reste connecté : tu passeras de l'un à l'autre avec le bouton du serveur, en haut à droite. ⇒ The current server stays connected: switch between them with the server button, top right.
Le SQL à lancer ⇒ The SQL to run
Le SQL généré s'affiche en dessous : c'est exactement ce qui sera exécuté. ⇒ The generated SQL shows below: it's exactly what will be run.
Le trigger modifie sa propre table « ⇒ The trigger changes its own table «
Le ⇒ On
Lectures en mémoire ⇒ Reads from memory
Les 200 derniers changements sont affichés : filtre par ligne pour remonter plus loin. ⇒ The last 200 changes are shown: filter by row to go further back.
Les 3 triggers sont supprimés. L'historique déjà noté est gardé (bouton « Vider l'historique » pour l'effacer). ⇒ The 3 triggers are deleted. The history already recorded is kept ("Clear history" button to erase it).
Les 50 premières lignes sont affichées : « Ouvrir la table » pour tout voir. ⇒ The first 50 rows are shown: "Open the table" to see everything.
Les changements de cette ligne (onglet 🕘 Historique) ⇒ This row's changes (🕘 History tab)
Les deux mots de passe sont différents ⇒ The two passwords don't match
Les doublons ont été ⇒ Duplicates were
Les mises à jour automatiques ne marchent que quand Lueur est ouvert depuis Apache (http://localhost/lueur/). ⇒ Automatic updates only work when Lueur is opened through Apache (http://localhost/lueur/).
Les ovales sont les associations (double-clic pour leur donner un verbe, ex. « passer »). Souligné = identifiant. ⇒ Ovals are associations (double-click to give them a verb, e.g. "place"). Underlined = identifier.
Les requêtes d'avant ont été exécutées. Requête en cause : ⇒ The queries before it were run. Faulty query:
Les sauvegardes automatiques se font tant que Lueur est ouvert : si le PC était éteint, elle est faite au lancement suivant. ⇒ Automatic backups happen while Lueur is open: if the PC was off, it's done at the next launch.
Les tables de ⇒ The tables of
Les types sont différents ( ⇒ The types differ (
Les ⇒ The
lettre ou emoji ⇒ letter or emoji
Ligne ajoutée (id ⇒ Row added (id
Ligne ajoutée ⇒ Row added
Ligne dupliquée ⇒ Row duplicated
Ligne enregistrée ⇒ Row saved
Ligne introuvable : elle a peut-être changé de clé ou été supprimée depuis ⇒ Row not found: its key may have changed or it was deleted since
Ligne précédente ⇒ Previous row
Ligne suivante ⇒ Next row
Ligne supprimée de « ⇒ Row deleted from «
Ligne supprimée ⇒ Row deleted
Ligne survolée ⇒ Hovered row
ligne(s) affectée(s) ⇒ row(s) affected
ligne(s) exportée(s) depuis ⇒ row(s) exported from
ligne(s) lue(s) en ⇒ row(s) read in
ligne(s) modifiée(s) ⇒ row(s) changed
ligne(s) ont été importées avant l'erreur. Corrige le fichier ou les associations, puis relance (« Sauter la ligne » évite les doublons). ⇒ row(s) were imported before the error. Fix the file or the mapping, then run again ("Skip the row" avoids duplicates).
ligne(s) touchée(s) ⇒ row(s) affected
ligne(s) trouvée(s) dans ⇒ row(s) found in
ligne(s) ⇒ row(s)
lignes à exporter : le fichier sera gros et peut prendre un moment. Continuer ? ⇒ rows to export: the file will be big and may take a while. Continue?
lignes liées seulement (INNER) ⇒ linked rows only (INNER)
Lignes paires ⇒ Even rows
lire / écrire des fichiers du serveur ⇒ read / write server files
lire les lignes ⇒ read rows
Logo (vide = logo Lueur) ⇒ Logo (empty = Lueur logo)
Lueur crée la table ⇒ Lueur creates the table
Lueur est à jour (version ⇒ Lueur is up to date (version
Maj ⇒ Shift
Majuscules et accents : la recherche suit l'interclassement des colonnes (en général « Dupont » = « dupont »). ⇒ Case and accents: the search follows the columns' collation (usually "Dupont" = "dupont").
manque dans B ( ⇒ missing in B (
manque dans B ⇒ missing in B
Masquer ⇒ Hide
Maximum ⇒ Maximum
Mémoire InnoDB ⇒ InnoDB memory
met aussi à jour les lignes liées ⇒ also updates linked rows
met la colonne à NULL dans les lignes liées ⇒ sets the column to NULL in linked rows
Mettre en forme le SQL ⇒ Format the SQL
Mode SQL ⇒ SQL mode
Modèle conceptuel : entités, associations, cardinalités ⇒ Conceptual model: entities, associations, cardinalities
Modèle conceptuel (MCD) ⇒ Conceptual model (MCD)
Modèle logique : tables, colonnes, clés ⇒ Logical model: tables, columns, keys
Modèle logique (MLD) ⇒ Logical model (MLD)
Modèles prêts (cliquer pour ajouter) ⇒ Ready-made templates (click to add)
Modèles prêts (cliquer pour insérer) ⇒ Ready-made templates (click to insert)
Modifié ⇒ Changed
modifiée ⇒ changed
modifier / supprimer des procédures ⇒ change / delete procedures
modifier des lignes ⇒ change rows
Modifier l'événement « ⇒ Edit the event «
Modifier la ligne (formulaire) ⇒ Edit the row (form)
modifier la structure ⇒ change the structure
Modifier la structure de « ⇒ Change the structure of «
Modifier une case (Entrée pour valider, Échap pour annuler) ⇒ Edit a cell (Enter to confirm, Esc to cancel)
Modifier « ⇒ Edit «
Modifier ⇒ Edit
MODIFIES SQL DATA · modifie des tables ⇒ MODIFIES SQL DATA · changes tables
Moment ⇒ When
montrer aussi les tables identiques ⇒ also show identical tables
montrer les connexions qui attendent ⇒ show waiting connections
Mot de passe changé ⇒ Password changed
Mot de passe court : 8 caractères minimum conseillés (🎲 en crée un solide). ⇒ Short password: at least 8 characters recommended (🎲 creates a strong one).
Mot de passe créé : note-le avant de valider ⇒ Password created: write it down before confirming
Mot de passe demandé ⇒ Password required
Mot de passe ⇒ Password
Moteur par défaut ⇒ Default engine
Moteur ⇒ Engine
Mots-clés (SELECT…) ⇒ Keywords (SELECT…)
MySQL ne sait pas lancer un bloc BEGIN … END directement : copie son contenu dans l'éditeur SQL. ⇒ MySQL can't run a BEGIN … END block directly: copy its content into the SQL editor.
n'est pas permis dans une procédure : utilise un paramètre ⇒ isn't allowed in a procedure: use a parameter
n'est pas vide ⇒ is not empty
n'existe pas (la ligne disparaît) : utilise ⇒ doesn't exist (the row goes away): use
n'existe pas (la ligne est nouvelle) : utilise ⇒ doesn't exist (the row is new): use
n'importe où (%) ⇒ anywhere (%)
ne peut pas être négative ⇒ can't be negative
Ne s'applique qu'aux nouvelles tables. ⇒ Only applies to new tables.
NO SQL · aucun accès aux tables ⇒ NO SQL · no table access
Nom d'utilisateur ⇒ Username
Nom de l'appli ⇒ App name
Nom de l'association ⇒ Association name
Nom de la base ⇒ Database name
Nom de la contrainte ⇒ Constraint name
Nom de la nouvelle colonne ⇒ New column name
Nom de la table ⇒ Table name
Nom de la vue ⇒ View name
Nom du favori ⇒ Favorite name
Nom du thème… ⇒ Theme name…
Nom du trigger ⇒ Trigger name
Nom par défaut ⇒ Default name
nombre de différents ⇒ count of distinct
Nombres ⇒ Numbers
Noms \`entre accents\` ⇒ Names \`in backticks\`
Nom ⇒ Name
Non ⇒ No
Nouveau mot de passe ⇒ New password
Nouveau trigger ⇒ New trigger
Nouveautés de cette version ⇒ What's new in this version
Nouveautés ⇒ What's new
Nouvel onglet SQL ⇒ New SQL tab
Nouvel onglet ⇒ New tab
Nouvelle base de données ⇒ New database
Nouvelle base ⇒ New database
Nouvelle fonction ⇒ New function
Nouvelle ligne dans « ⇒ New row in «
Nouvelle procédure ⇒ New procedure
Nouvelle table dans « ⇒ New table in «
Nouvelle vue ⇒ New view
Obligatoire (NOT NULL) ⇒ Required (NOT NULL)
Océan ⇒ Ocean
Ombres ⇒ Shadows
On ne peut pas importer dans une vue : ouvre une vraie table. ⇒ You can't import into a view: open a real table.
On ne peut pas insérer directement dans une vue. ⇒ You can't insert directly into a view.
On peut faire INSERT / UPDATE à travers cette vue ⇒ INSERT / UPDATE allowed through this view
Onglets de la base ou de la table ouverte ⇒ Tabs of the open database or table
Opacité de l'image ⇒ Image opacity
Opacité des panneaux ⇒ Panel opacity
Ou dans un terminal : ⇒ Or in a terminal:
ou Excel ? Ouvre la table qui doit le recevoir, puis son onglet ⇒ or Excel file? Open the table that should receive it, then its tab
ou un ⇒ or a
ou une valeur. Pour ENUM, mets les valeurs dans « Taille » : ⇒ or a value. For ENUM, put the values in "Size":
Oublier ⇒ Forget
Oui ⇒ Yes
Ouvre ce dossier dans ton gestionnaire de fichiers (le chemin est copié) : ⇒ Open this folder in your file manager (the path is copied):
Ouvre d'abord la base (ou la table) qui doit recevoir « ⇒ First open the database (or table) that should receive «
Ouvrir dans l'éditeur SQL ⇒ Open in the SQL editor
Ouvrir l'auto-complétion ⇒ Open autocomplete
Ouvrir la table « ⇒ Open the table «
Ouvrir la table ⇒ Open the table
Page ⇒ Page
par défaut (CONTAINS SQL) ⇒ default (CONTAINS SQL)
Par sécurité, Lueur sauvegarde d'abord l'état actuel de la base. ⇒ To be safe, Lueur first backs up the current state of the database.
Paramètres ⇒ Parameters
Pars d'une table (pas d'une association) ⇒ Start from a table (not an association)
Partout ⇒ Everywhere
Parcourir ⇒ Browse
Pas de lignes à mettre en graphique ⇒ No rows to chart
Pas de nouveautés notées pour cette version. ⇒ No release notes for this version.
Pas de paramètre à remplir. ⇒ No parameter to fill.
pas de WHERE ⇒ no WHERE
Passer sur ⇒ Switch to
peut donner ses propres droits à d'autres comptes ⇒ can give its own privileges to other accounts
Peut être NULL ⇒ Can be NULL
peut se connecter avec ce nom. ⇒ can log in with this name.
PK = clé primaire (identifiant) · FK = clé étrangère (lien vers une autre table) · Null « oui » = la valeur peut être vide. ⇒ PK = primary key (identifier) · FK = foreign key (link to another table) · Null "yes" = the value can be empty.
Planificateur allumé ⇒ Scheduler turned on
planificateur d'événements ⇒ event scheduler
Plein écran ⇒ Full screen
Plus tard ⇒ Later
Plusieurs requêtes possibles, séparées par ⇒ Several queries allowed, separated by
Point-virgule ; ⇒ Semicolon ;
Pointe vers ⇒ Points to
Police de l'interface ⇒ Interface font
Police du code ⇒ Code font
Polices Google à charger ⇒ Google fonts to load
Port ⇒ Port
Position ⇒ Position
Pour aller encore plus loin : écris ton propre CSS, il s'applique en direct. ⇒ To go even further: write your own CSS, it applies live.
pour l'instant ⇒ yet
Pour ne toucher que certaines lignes, ajoute un ⇒ To touch only some rows, add a
Pour qu'il reste allumé après un redémarrage de MySQL, ajoute la ligne ⇒ To keep it on after MySQL restarts, add the line
pour un programme ⇒ for a program
pour un README, un compte rendu ⇒ for a README, a report
pour vider). Clique sur un titre de colonne pour trier. ⇒ to clear). Click a column title to sort.
Pratique pour cacher une jointure compliquée ou ne montrer que certaines colonnes. ⇒ Handy to hide a complex join or show only some columns.
Pratique pour partager ton thème avec tes potes. ⇒ Handy to share your theme with friends.
Pratique pour vérifier qu'une base de test a la même structure que la vraie, ou qu'un import s'est bien passé. ⇒ Handy to check that a test database has the same structure as the real one, or that an import went well.
premières étiquettes sont dessinées. ⇒ first labels are drawn.
premières lignes sont affichées. ⇒ first rows are shown.
Préréglages ⇒ Presets
procédure(s) / fonction(s) ⇒ procedure(s) / function(s)
Procédures et fonctions de la base ⇒ Procedures and functions of the database
Procédures et fonctions ⇒ Procedures and functions
procédure ⇒ procedure
Procédure ⇒ Procedure
PROCÉDURE ⇒ PROCEDURE
puis redémarre MySQL. ⇒ then restart MySQL.
puis tire un trait d'une table vers une autre pour en créer une. ⇒ then drag a line from one table to another to create one.
Quand la table est surveillée, chaque ajout, modification et suppression est noté avec la date, le compte MySQL et les valeurs avant / après. ⇒ When the table is watched, every insert, update and delete is recorded with the date, the MySQL account and the before / after values.
que tu pourras ré-importer ici, dans phpMyAdmin ou sur un autre serveur. ⇒ that you can import again here, in phpMyAdmin or on another server.
Raccourcis clavier ⇒ Keyboard shortcuts
READS SQL DATA · lit des tables ⇒ READS SQL DATA · reads tables
Recherche rapide : bases, tables, actions… ⇒ Quick search: databases, tables, actions…
Rechercher dans ⇒ Search in
record depuis le démarrage : ⇒ record since startup:
Réglage enregistré ⇒ Setting saved
regroupe plusieurs requêtes sous un nom. On la lance avec ⇒ groups several queries under a name. Run it with
Réindenter le SQL (Ctrl+Maj+F) ; seulement la sélection si du texte est sélectionné ⇒ Re-indent the SQL (Ctrl+Shift+F); only the selection if text is selected
Reliée par une clé étrangère ⇒ Linked by a foreign key
Remettre avant ⇒ Restore previous
Remettre la ligne supprimée ? ⇒ Put the deleted row back?
Remettre la ligne ⇒ Put the row back
Remettre les valeurs d'avant ? ⇒ Restore the previous values?
Remplacer la ligne (REPLACE) ⇒ Replace the row (REPLACE)
remplacés. ⇒ replaced.
Renommée ⇒ Renamed
Renommer en « ⇒ Rename to «
Renommer ⇒ Rename
Replacer toutes les boîtes automatiquement ⇒ Rearrange all boxes automatically
Réponse inattendue de PHP : ⇒ Unexpected answer from PHP:
Requête « lente » au-delà de (s) ⇒ "Slow" query beyond (s)
Requête du serveur (aucune base) ⇒ Server query (no database)
Requête SELECT de la vue ⇒ View SELECT query
Requête SQL sur ⇒ SQL query on
Requête visuelle sur « ⇒ Visual query on «
Requête visuelle ⇒ Visual query
requête(s) exécutée(s) en ⇒ query(ies) run in
Requête ⇒ Query
requêtes en tout ⇒ queries in total
Requêtes lentes ⇒ Slow queries
requêtes vont effacer des données ⇒ queries will delete data
requêtes ( ⇒ queries (
requêtes) ⇒ queries)
requêtes ⇒ queries
Restauration en cours… ⇒ Restoring…
Restaurer « ⇒ Restore «
reste gardée : le bouton « ⬆ Mise à jour » te la reproposera. ⇒ stays kept: the "⬆ Update" button will offer it again.
Rester ici pour en ajouter une autre ⇒ Stay here to add another
Résultat ⇒ Result
résultat ⇒ result
Retirer des favoris ⇒ Remove from favorites
Retirer ⇒ Remove
Retour à la version ⇒ Back to version
Revenir à la version précédente ⇒ Go back to the previous version
Revenir à la version ⇒ Go back to version
Rien à annuler : la ligne a changé entre-temps ⇒ Nothing to undo: the row changed in the meantime
Rien à remettre ⇒ Nothing to restore
rien de coché = toutes (*) ⇒ nothing checked = all (*)
Rien n'a changé pour l'instant. ⇒ Nothing changed yet.
Rien trouvé 🤷 ⇒ Nothing found 🤷
Sa requête en cours est annulée et la connexion est fermée. ⇒ Its running query is cancelled and the connection is closed.
Salut 👋 ⇒ Hi 👋
Sans mot de passe, n'importe qui sur ⇒ Without a password, anyone on
sans mot de passe. Si tu en mets un, il faudra aussi le changer dans ⇒ with no password. If you set one, you'll also need to change it in
Sauter la ligne (INSERT IGNORE) ⇒ Skip the row (INSERT IGNORE)
sautés. ⇒ skipped.
Sauvegarde automatique de « ⇒ Automatic backup of «
Sauvegarde automatique ⇒ Automatic backup
Sauvegarde de sécurité de « ⇒ Safety backup of «
Sauvegarde de « ⇒ Backup of «
Sauvegarde supprimée ⇒ Backup deleted
Sauvegardes de « ⇒ Backups of «
Sauvegardes des bases ⇒ Database backups
Sauvegardes enregistrées ( ⇒ Saved backups (
Sauvegardes ⇒ Backups
Schéma de « ⇒ Diagram of «
Schémas ⇒ Diagrams
Schéma ⇒ Diagram
Se connecte depuis ⇒ Connects from
Se connecter ⇒ Log in
Se déconnecter ⇒ Log out
Se reconnecter ⇒ Reconnect
Se souvenir de ce serveur ⇒ Remember this server
Sens ⇒ Direction
Séparateur ⇒ Separator
sera remplacé par la version ⇒ will be replaced by version
seront remplacées par celles de la sauvegarde du ⇒ will be replaced by those of the backup from
Serveur affiché : ⇒ Server shown:
Serveur connecté ⇒ Connected server
Serveurs connectés : changer, en ajouter un, se déconnecter ⇒ Connected servers: switch, add one, log out
Serveurs connectés ⇒ Connected servers
Serveurs enregistrés ⇒ Saved servers
Serveurs ⇒ Servers
Serveur ⇒ Server
Session expirée : reconnecte-toi ⇒ Session expired: log in again
Seule la structure change : les lignes déjà dans B restent. Lis le script avant de l'exécuter (une colonne modifiée peut couper des valeurs). ⇒ Only the structure changes: rows already in B stay. Read the script before running it (a changed column can truncate values).
Seule la vue disparaît : les tables et leurs données ne sont pas touchées. ⇒ Only the view goes away: tables and their data are untouched.
seulement dans A ⇒ only in A
seulement dans B ⇒ only in B
Seules les ⇒ Only the
Si on change sa clé (ON UPDATE) ⇒ If its key changes (ON UPDATE)
Si on supprime la ligne référencée (ON DELETE) ⇒ If the referenced row is deleted (ON DELETE)
Si une ligne existe déjà (même clé) ⇒ If a row already exists (same key)
Sommaire ⇒ Contents
Son code sera perdu. Les données des tables ne sont pas touchées. ⇒ Its code will be lost. Table data is untouched.
Souligné = clé primaire · #colonne = clé étrangère · la flèche va vers la table référencée. ⇒ Underlined = primary key · #column = foreign key · the arrow points to the referenced table.
Souligné ⇒ Underlined
SQL qui sera exécuté ⇒ SQL that will be run
Structure + données ⇒ Structure + data
Structure seulement ⇒ Structure only
Structure ⇒ Structure
Succès ⇒ Success
Super ! ⇒ Great!
Suppression interdite ⇒ Deletion forbidden
supprime aussi les lignes liées ⇒ also deletes linked rows
supprime la colonne ⇒ deletes the column
supprimer aussi ce qui est en trop dans B (tables, colonnes, index) ⇒ also delete what's extra in B (tables, columns, indexes)
Supprimer cette ligne ? ⇒ Delete this row?
Supprimer cette sauvegarde ? ⇒ Delete this backup?
supprimer des lignes ⇒ delete rows
supprimer des tables / bases ⇒ delete tables / databases
Supprimer l'événement « ⇒ Delete the event «
Supprimer l'index « ⇒ Delete the index «
Supprimer la base efface toutes ses tables et leurs données. Pense à faire un export avant ! ⇒ Deleting the database erases all its tables and data. Remember to export first!
Supprimer la base « ⇒ Delete the database «
Supprimer la base ⇒ Delete the database
Supprimer la clé étrangère « ⇒ Delete the foreign key «
Supprimer la colonne « ⇒ Delete the column «
Supprimer la ligne ⇒ Delete the row
Supprimer la vue « ⇒ Delete the view «
Supprimer le compte « ⇒ Delete the account «
Supprimer le trigger « ⇒ Delete the trigger «
Supprimer « ⇒ Delete «
Supprimer ⇒ Delete
Supprimée ⇒ Deleted
sur le serveur ⇒ on the server
Sur quelles bases ? ⇒ On which databases?
Surfaces (boutons, champs) ⇒ Surfaces (buttons, fields)
Surveillance arrêtée ⇒ Watching stopped
Surveiller « ⇒ Watch «
Survol ⇒ Hover
système ⇒ system
Table copiée ⇒ Table copied
table d'un côté, vue de l'autre ⇒ table on one side, view on the other
Table qui reçoit la clé ⇒ Table receiving the key
Table référencée ⇒ Referenced table
Table vidée ⇒ Table emptied
table(s) n'ont pas le même nombre de lignes) ⇒ table(s) don't have the same number of rows)
Table « ⇒ Table «
Tables où chercher ( ⇒ Tables to search (
Tables qui pointent vers « ⇒ Tables pointing to «
Tables ⇒ Tables
Table ⇒ Table
Tabulation ⇒ Tab
tâches planifiées ⇒ scheduled tasks
Taille / valeurs ⇒ Size / values
Taille des tuiles ⇒ Tile size
Taille du code ⇒ Code size
Taille du texte ⇒ Text size
Taille max d'une requête ⇒ Max query size
Tape le mot de passe de ⇒ Type the password of
Tape quelque chose à chercher ⇒ Type something to search
Téléchargements ⇒ Downloads
Tes bases, tes thèmes et tes réglages ne sont pas touchés. L'ancienne version est gardée dans le dossier ⇒ Your databases, themes and settings are untouched. The old version is kept in the folder
Tes modifications de cette ligne seront perdues. ⇒ Your changes to this row will be lost.
Tes requêtes exécutées apparaîtront ici. ⇒ Your executed queries will show up here.
Texte intégral ⇒ Full text
texte intégral ⇒ full text
Texte ou nombre à chercher ⇒ Text or number to search
Texte secondaire ⇒ Secondary text
Texte sur couleur principale ⇒ Text on main color
Textes '…' ⇒ Strings '…'
Texte ⇒ Text
Thème importé ⇒ Theme imported
Thème « ⇒ Theme «
Tire un trait d'une table vers une autre pour créer une clé étrangère ⇒ Drag a line from one table to another to create a foreign key
Tous les changements notés pour cette table sont effacés (la table elle-même n'est pas touchée). ⇒ Every change recorded for this table is erased (the table itself is untouched).
Tous les droits depuis n'importe où : à éviter, surtout sur un serveur en ligne. ⇒ All privileges from anywhere: avoid it, especially on an online server.
tous les droits ⇒ all privileges
Tout afficher ⇒ Show all
Tout décocher ⇒ Uncheck all
Tout effacer ⇒ Clear all
Tout se met à jour en direct. ⇒ Everything updates live.
Toutes les bases (*.*) ⇒ All databases (*.*)
toutes les bases ⇒ all databases
toutes les colonnes ⇒ all columns
toutes les conditions (ET) ⇒ all conditions (AND)
Toutes les lignes actuelles seront supprimées. ⇒ All current rows will be deleted.
Toutes les lignes de « ⇒ All rows of «
Toutes les lignes seront supprimées (la structure est gardée). ⇒ All rows will be deleted (the structure is kept).
toutes les lignes ⇒ all rows
Toutes les tables de « ⇒ All tables of «
Toutes les valeurs de cette colonne seront perdues. ⇒ All values in this column will be lost.
Toutes ses tables et données seront perdues définitivement. ⇒ All its tables and data will be lost for good.
toutes les ⇒ every
Toutes les ⇒ Every
Toutes ⇒ All
Trafic ⇒ Traffic
trigger déclencheur ⇒ trigger
Trigger supprimé ⇒ Trigger deleted
Trigger « ⇒ Trigger «
Triggers et procédures ⇒ Triggers and procedures
Triggers ⇒ Triggers
Type renvoyé (RETURNS) ⇒ Return type (RETURNS)
Type ⇒ Type
Un compte = un ⇒ An account = a
Un document à imprimer ou à enregistrer en PDF qui décrit toute la base : tables, colonnes, types, clés, schémas MCD / MLD, triggers et procédures. ⇒ A document to print or save as PDF describing the whole database: tables, columns, types, keys, MCD / MLD diagrams, triggers and procedures.
Un document qui décrit toute la base : chaque table avec ses colonnes, types, clés et commentaires. Pratique pour un dossier ou un rendu. ⇒ A document describing the whole database: every table with its columns, types, keys and comments. Handy for a report or a submission.
Un souci avec cette version ? La version ⇒ A problem with this version? Version
une autre adresse… ⇒ another address…
Une base, une table, une action… ou tape du SQL ⇒ A database, a table, an action… or type SQL
Une colonne porte déjà ce nom dans « ⇒ A column already has this name in «
une fois, le ⇒ once, on
Une fonction doit renvoyer une valeur avec ⇒ A function must return a value with
Une nouvelle version de Lueur est disponible ⇒ A new version of Lueur is available
Une seule requête : pas de ⇒ A single query: no
Une seule requête du fichier est plus grosse que la limite du serveur ( ⇒ A single query in the file is bigger than the server's limit (
une seule valeur ⇒ a single value
Une vue ne peut pas avoir de trigger : seulement une vraie table. ⇒ A view can't have a trigger: only a real table can.
Une vue ne peut pas être surveillée : surveille plutôt les tables qu'elle lit. ⇒ A view can't be watched: watch the tables it reads instead.
Unique ⇒ Unique
Utilisateur ou mot de passe incorrect. ⇒ Wrong username or password.
Utilisateurs et droits ⇒ Users and privileges
Utilisateurs ⇒ Users
Utilisateur ⇒ User
Valeurs ⇒ Values
Valider l'auto-complétion, ou insérer 4 espaces ⇒ Accept the autocomplete, or insert 4 spaces
Vérifier les mises à jour ⇒ Check for updates
verrouiller des tables ⇒ lock tables
Version, nouveautés, mises à jour ⇒ Version, what's new, updates
Version ⇒ Version
vide complètement la table « ⇒ completely empties the table «
Vider et importer ⇒ Empty and import
Vider l'historique de « ⇒ Clear the history of «
Vider l'historique ⇒ Clear history
Vider la table (TRUNCATE) ⇒ Empty the table (TRUNCATE)
Vider la table avant l'import ⇒ Empty the table before importing
Vider la table « ⇒ Empty the table «
Vider « ⇒ Empty «
Vider ⇒ Empty
Violet nuit ⇒ Night purple
Virgule , ⇒ Comma ,
Voici tes bases : ⇒ Here are your databases:
voir le code des vues ⇒ see the views' code
Voir le code ⇒ View the code
Voir les GRANT ⇒ View GRANTs
Voir les lignes ⇒ View rows
voir les requêtes en cours ⇒ see running queries
Voir seulement cette ligne ⇒ Show only this row
voir toutes les bases ⇒ see all databases
Vue supprimée ⇒ View deleted
vue(s) non dessinée(s) ⇒ view(s) not drawn
Vue « ⇒ View «
Vues de la base ⇒ Views of the database
Vues ⇒ Views
Vue ⇒ View
Windows (Excel français) ⇒ Windows (French Excel)
zéro ou plusieurs. ⇒ zero or more.
zéro ou un · ⇒ zero or one ·
Zone dangereuse ⇒ Danger zone
Zoomer ⇒ Zoom in
En marche depuis ⇒ Up for
Questions ⇒ Questions
Uptime ⇒ Uptime
Mo ⇒ MB
Ko ⇒ KB
Ko). ⇒ KB).
Go ⇒ GB
jamais ⇒ never
dernières ⇒ latest
actif ⇒ active
automatique ⇒ automatic
manuelle ⇒ manual
identique ⇒ identical
Graphite ⇒ Graphite
Sakura ⇒ Sakura
aucun droit (peut seulement se connecter) ⇒ no privileges (can only log in)
Filtrer les tables, colonnes… ⇒ Filter tables, columns…
Ouvrir la base ⇒ Open the database
Relire la base ⇒ Reload the database
Replier le panneau ⇒ Collapse the panel
Afficher l'arborescence de la base ⇒ Show the database tree
Aucune table ne correspond. ⇒ No table matches.
Aucune table pour l'instant. ⇒ No table yet.
Objets ⇒ Objects
⬇ Installer l'appli ⇒ ⬇ Install the app
Installer Lueur comme appli Edge : icône nette dans la barre des tâches, raccourci sur le Bureau ⇒ Install Lueur as an Edge app: sharp taskbar icon, desktop shortcut
Lueur est installé : épingle la nouvelle appli à la barre des tâches et supprime l'ancien raccourci ⇒ Lueur is installed: pin the new app to the taskbar and remove the old shortcut
Procédures ⇒ Procedures
💾 Sauvegardes des bases ⇒ 💾 Database backups
💾 Sauvegardes de « ⇒ 💾 Backups of «
lignes (environ) ⇒ rows (approx.)
lignes (vide = toutes) ⇒ rows (empty = all)
tout seul ⇒ on its own
. On l'utilise dans une requête : ⇒ . It's used in a query:
.xlsx, en-tête figé + filtres ⇒ .xlsx, frozen header + filters
vide = aucun ⇒ empty = none
Chaque ligne du fichier devient une ligne de la table. Tu peux aussi glisser le fichier sur cette page. ⇒ Each line of the file becomes a row of the table. You can also drop the file on this page.
Supprimer la table ⇒ Delete the table
Vider la table ⇒ Empty the table
Renommer la table ⇒ Rename the table
Copier la table vers ⇒ Copy the table to
sur ⇒ on
dans ⇒ in
avec ⇒ with
Une ⇒ A
Un ⇒ A
tout ⇒ all
et ⇒ and
ou ⇒ or
de ⇒ of
Autres ⇒ Others
Image ⇒ Image
`;

  // ---------- moteur ----------
  const exact = new Map(), parts = new Map();
  DICT.split('\n').forEach(line => {
    const i = line.indexOf(' ⇒ ');
    if (i < 0) return;
    const fr = line.slice(0, i).trim(), en = line.slice(i + 3).trim();
    if (!fr || exact.has(fr)) return;
    exact.set(fr, en);
    // morceaux de phrase (avec une espace) : traduits même au milieu d'un texte ;
    // un mot seul n'est traduit que si c'est tout le texte (pour ne pas toucher aux noms)
    if (/\s/.test(fr) && fr.length >= 5) parts.set(fr, en);
  });
  const esc = s => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  const keys = [...parts.keys()].sort((a, b) => b.length - a.length);
  // pas collé à une autre lettre : « Favori » ne doit pas se retrouver dans « Favorite »
  const PART_RE = keys.length ? new RegExp('(?<![\\p{L}])(?:' + keys.map(esc).join('|') + ')(?![\\p{L}])', 'gu') : null;

  // textes avec des nombres : « 3 lignes », « 5,5 Mo », « il y a 4 min », « Requête 2 »…
  const PATTERNS = [
    [/^Requête (\d+)$/, 'Query $1'],
    [/\b(avant|après) chaque (ajout|modification|suppression)( de ligne| of row)?/g, (m, w, e) => (w === 'avant' ? 'before' : 'after') + ' every row ' + { ajout: 'insert', modification: 'update', suppression: 'delete' }[e]],
    [/^Après (.+)$/, 'After $1'],
    [/^données (.+) · index /, 'data $1 · index '],
    [/^(.+) de la ligne$/, 'row $1'],
    [/(\d) procédures?\b/g, (m, d) => d + (m.endsWith('s') ? ' procedures' : ' procedure')],
    [/(\d) entités?\b/g, (m, d) => d + (m.endsWith('s') ? ' entities' : ' entity')],
    [/(\d) associations?\b/g, (m, d) => d + (m.endsWith('s') ? ' associations' : ' association')],
    [/(\d) o\b/g, '$1 B'],
    [/(\d) bases? perso\b/g, (m, d) => d + (m.includes('bases') ? ' personal databases' : ' personal database')],
    [/(\d) bases?\b/g, (m, d) => d + (m.endsWith('s') ? ' databases' : ' database')],
    [/(\d) lignes?\b/g, (m, d) => d + (m.endsWith('s') ? ' rows' : ' row')],
    [/(\d) requêtes?\b/g, (m, d) => d + (m.endsWith('s') ? ' queries' : ' query')],
    [/(\d) colonnes?\b/g, (m, d) => d + (m.endsWith('s') ? ' columns' : ' column')],
    [/(\d) serveurs\b/g, '$1 servers'],
    [/(\d) paquets\b/g, '$1 batches'],
    [/(\d) (Ko|Mo|Go)\b/g, (m, d, u) => d + ' ' + { Ko: 'KB', Mo: 'MB', Go: 'GB' }[u]],
    [/\bau total\b/g, 'in total'],
    [/\bil y a (\d+) (min|h|j)\b/g, (m, n, u) => n + ' ' + (u === 'j' ? 'd' : u) + ' ago'],
    [/^ligne (\S+)$/, 'row $1'],
    [/\bPage (\d+) \/ (\d+)/g, 'Page $1 / $2'],
    [/(\d) j\b/g, '$1 d'],
    [/\bdernières\b/g, 'most recent']
  ];
  function tr(text) {
    const t = text.trim();
    if (!t || !/[A-Za-zÀ-ÿ]/.test(t)) return text;
    if (exact.has(t)) return text.replace(t, exact.get(t));
    let out = PART_RE ? text.replace(PART_RE, m => parts.get(m)) : text;
    for (const [re, rep] of PATTERNS) out = out.replace(re, rep);
    return out;
  }

  // jamais traduit : données, SQL, noms de bases / tables, saisie
  const SKIP = 'script, style, textarea, pre, code, kbd, [translate="no"], .editor, .sql-preview, .trg-code, #journal-list, .hi-row, .hi-diff, .history-item, .cm-name, svg';
  const ATTRS = ['title', 'placeholder', 'aria-label'];
  const skip = el => !el || (el.closest && el.closest(SKIP));

  // ce qu'on vient d'écrire n'est jamais retraduit (sinon une traduction qui
  // contiendrait encore du « français » pourrait boucler sans fin)
  const written = new WeakMap();
  function fixText(node) {
    const p = node.parentElement;
    if (!p || skip(p) || written.get(node) === node.nodeValue) return;
    const v = node.nodeValue, n = tr(v);
    written.set(node, n);
    if (n !== v) node.nodeValue = n;
  }
  function fixAttrs(el) {
    if (skip(el)) return;
    let mine = written.get(el);
    if (!mine) written.set(el, mine = {});
    for (const a of ATTRS) {
      const v = el.getAttribute(a);
      if (!v || mine[a] === v) continue;
      const n = tr(v);
      mine[a] = n;
      if (n !== v) el.setAttribute(a, n);
    }
  }
  function walk(root) {
    if (root.nodeType === 3) return fixText(root);
    if (root.nodeType !== 1 || skip(root)) return;
    fixAttrs(root);
    const it = document.createTreeWalker(root, NodeFilter.SHOW_TEXT | NodeFilter.SHOW_ELEMENT, {
      acceptNode: n => n.nodeType === 1 && skip(n) ? NodeFilter.FILTER_REJECT : NodeFilter.FILTER_ACCEPT
    });
    let n;
    while ((n = it.nextNode())) n.nodeType === 3 ? fixText(n) : fixAttrs(n);
  }

  const obs = new MutationObserver(list => {
    for (const m of list) {
      if (m.type === 'childList') m.addedNodes.forEach(walk);
      else if (m.type === 'characterData') fixText(m.target);
      else if (m.type === 'attributes') fixAttrs(m.target);
    }
  });
  function start() {
    walk(document.body);
    obs.observe(document.body, { childList: true, subtree: true, characterData: true, attributes: true, attributeFilter: ATTRS });
  }
  if (document.body) start(); else document.addEventListener('DOMContentLoaded', start);

  window.I18N.tr = tr;
  window.I18N.size = exact.size;
})();
