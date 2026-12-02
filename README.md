# Lueur

Un gestionnaire de bases MySQL / MariaDB (comme phpMyAdmin) pour **Windows** et **Linux** (avec XAMPP ou Apache + PHP), avec une apparence 100 % personnalisable.

- Bases et tables en tuiles colorées, recherche rapide **Ctrl+K**
- Parcourir, modifier, insérer (listes déroulantes pour les clés étrangères), import **CSV**, export `.sql`
- Éditeur SQL avec couleurs et **auto-complétion**
- **Schéma MCD / MLD** façon MERISE, création des clés étrangères en reliant les tables
- **Triggers**, **procédures / fonctions**, **vues**, **recherche** dans toute une base
- **Utilisateurs et droits**, **dictionnaire de données** (PDF)
- **Requête visuelle** (sans taper de SQL), **graphiques**, onglets et **favoris** SQL, formulaire d'édition d'une ligne
- **Sauvegardes automatiques**, **comparer deux bases**, **état du serveur** en direct
- **Glisser-déposer** d'un `.sql` / `.csv`, **↩ Annuler** une modif, **garde-fou** contre les DELETE sans WHERE, **mise en forme** du SQL
- Exports **JSON / Excel / Markdown**, **plusieurs serveurs** en même temps, **historique des modifications** d'une table, **événements** planifiés, **raccourcis clavier**
- Interface en **français ou en anglais** (bouton EN / FR) — *English interface available*
- Thèmes, polices, couleurs, fond d'écran, CSS personnalisé

## Installer sous Windows

1. Installe [XAMPP](https://www.apachefriends.org/fr/) dans `C:\xampp` (le choix par défaut).
2. Ici, clique sur le bouton vert **Code** puis **Download ZIP**.
3. Clic droit sur le ZIP > **Extraire tout…**, puis double-clique sur **INSTALLER.bat** dans le dossier extrait.
   Si Windows affiche « Windows a protégé votre ordinateur » : **Informations complémentaires** puis **Exécuter quand même**.
4. Un raccourci **Lueur** apparaît sur le Bureau.

**Lancer** : dans le panneau XAMPP, **Start** pour **Apache** et **MySQL**, puis double-clic sur le raccourci **Lueur** et **Se connecter** (`localhost` / `3306` / `root` / mot de passe vide).

**Icône nette dans la barre des tâches (conseillé)** : ouvre Edge sur http://localhost/lueur/, puis menu **…** > **Applications** > **Installer Lueur**, et épingle cette appli à la place du raccourci.

## Installer sous Linux

Il faut l'un des deux :
- [XAMPP pour Linux](https://www.apachefriends.org/fr/) (installé dans `/opt/lampp`) ;
- ou Apache + PHP + MariaDB, par exemple sous Debian / Ubuntu :
  `sudo apt install apache2 php libapache2-mod-php php-mysql mariadb-server`

Puis :

```bash
git clone https://github.com/CloudThis/lueur.git   # ou Code > Download ZIP, puis décompresser
cd lueur
bash installer.sh
```

Le script demande le mot de passe `sudo`, copie l'appli dans `/opt/lampp/htdocs/lueur` (ou `/var/www/html/lueur`), donne les fichiers à l'utilisateur d'Apache (pour que les mises à jour marchent), crée le dossier des sauvegardes et un lanceur **Lueur** (menu des applications et Bureau).

**Lancer** :
- XAMPP : `sudo /opt/lampp/lampp start`, puis le lanceur Lueur ; connexion `localhost` / `3306` / `root` / mot de passe vide.
- Apache + MariaDB : `sudo systemctl start apache2 mariadb`, puis le lanceur. Sous Debian / Ubuntu, `root` ne peut se connecter qu'avec `sudo` : crée une fois ton propre compte :
  `sudo mysql -e "CREATE USER 'moi'@'localhost' IDENTIFIED BY 'motdepasse'; GRANT ALL ON *.* TO 'moi'@'localhost' WITH GRANT OPTION;"`

Sans lanceur, ouvre simplement http://localhost/lueur/index.php dans ton navigateur.

## Mises à jour

Quand une nouvelle version est publiée, un bouton **⬆ Mise à jour** apparaît dans l'appli (en haut à droite et sur l'écran de connexion). Un clic montre les nouveautés, puis **Installer** fait tout : tes bases, tes thèmes et tes réglages ne sont pas touchés. Pour vérifier à la main : **Ctrl+K** puis « Vérifier les mises à jour ». Après une mise à jour, une fenêtre « Quoi de neuf » montre les nouveautés, et si la nouvelle version pose problème, tu peux revenir à la précédente (clic sur le numéro de version > « Revenir à la version … »).

Sous Linux, si l'appli dit qu'Apache n'a pas le droit de remplacer les fichiers, relance `bash installer.sh` (ou la commande `sudo chown …` affichée).

Le détail de toutes les fonctions est dans [`lueur/README.md`](lueur/README.md).
