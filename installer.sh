#!/usr/bin/env bash
# =====================================================================
#  BaseStudio - installation sous Linux
#  1. Trouve le dossier du site : XAMPP (/opt/lampp/htdocs) ou Apache
#     (/var/www/html, /srv/http)
#  2. Copie l'appli dans <site>/basestudio et la donne à l'utilisateur
#     d'Apache (pour que les mises à jour puissent remplacer les fichiers)
#  3. Crée le dossier des sauvegardes, hors du site
#  4. Crée le lanceur BaseStudio (menu des applications + Bureau)
#  Lancement : bash installer.sh   (il demande le mot de passe sudo)
# =====================================================================
set -euo pipefail

here="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
src="$here/basestudio"
violet() { printf '\n  \033[35m%s\033[0m\n' "$1"; }
ok()     { printf '  \033[32m%s\033[0m\n' "$1"; }
warn()   { printf '  \033[33m%s\033[0m\n' "$1"; }
stop()   { printf '\n  \033[31mERREUR : %s\033[0m\n\n' "$1"; exit 1; }

violet "===  Installation de BaseStudio (Linux)  ==="

[ -f "$src/index.html" ] || stop "Le dossier 'basestudio' est introuvable. Dézippe tout le ZIP, puis lance : bash installer.sh"

# il faut les droits administrateur pour écrire dans le dossier du site
if [ "$(id -u)" -ne 0 ]; then
  echo "  Le mot de passe administrateur (sudo) est demandé pour copier BaseStudio."
  exec sudo bash "$0" "$@"
fi
user="${SUDO_USER:-$(logname 2>/dev/null || echo root)}"
home="$(getent passwd "$user" | cut -d: -f6)"

# --- 1. Trouver le site ------------------------------------------------
web="" ; kind=""
if [ -d /opt/lampp/htdocs ]; then web=/opt/lampp/htdocs; kind=xampp
elif [ -d /var/www/html ]; then web=/var/www/html; kind=apache
elif [ -d /srv/http ]; then web=/srv/http; kind=apache
fi
if [ -z "$web" ]; then
  warn "Ni XAMPP (/opt/lampp) ni Apache (/var/www/html) n'ont été trouvés."
  echo "  - XAMPP pour Linux : https://www.apachefriends.org/fr/"
  echo "  - ou Apache + PHP + MariaDB : sudo apt install apache2 php php-mysql mariadb-server"
  read -rp "  Dossier du site web (ou Entrée pour quitter) : " web
  [ -n "$web" ] || exit 1
  [ -d "$web" ] || stop "Le dossier '$web' n'existe pas."
  kind=apache
fi
ok "Site web trouvé : $web"

# --- l'utilisateur sous lequel tourne Apache ---------------------------
wuser=""
if [ "$kind" = xampp ]; then
  wuser="$(awk '/^[[:space:]]*User[[:space:]]/ {print $2; exit}' /opt/lampp/etc/httpd.conf 2>/dev/null || true)"
else
  if [ -f /etc/apache2/envvars ]; then
    wuser="$(set +u; . /etc/apache2/envvars >/dev/null 2>&1; echo "${APACHE_RUN_USER:-}")" || wuser=""
  fi
  for conf in /etc/httpd/conf/httpd.conf /etc/apache2/httpd.conf; do
    [ -z "$wuser" ] && [ -f "$conf" ] && wuser="$(awk '/^[[:space:]]*User[[:space:]]/ {print $2; exit}' "$conf")"
  done
fi
[ -z "$wuser" ] && wuser="$(ps -eo user=,comm= | awk '$2 ~ /^(apache2|httpd)$/ && $1 != "root" {print $1; exit}')"
case "$wuser" in ''|\$*) for u in www-data apache http daemon; do id "$u" >/dev/null 2>&1 && { wuser=$u; break; }; done ;; esac
id "$wuser" >/dev/null 2>&1 || stop "Impossible de trouver l'utilisateur d'Apache."
ok "Apache tourne sous l'utilisateur : $wuser"

# --- PHP : extensions nécessaires ---------------------------------------
php="php"; [ "$kind" = xampp ] && php=/opt/lampp/bin/php
if command -v "$php" >/dev/null 2>&1; then
  mods="$("$php" -m 2>/dev/null | tr 'A-Z' 'a-z')"
  for m in mysqli openssl zlib; do
    grep -qx "$m" <<<"$mods" || warn "PHP n'a pas l'extension « $m » (Debian / Ubuntu : sudo apt install php-mysql, puis redémarre Apache)."
  done
else
  warn "PHP est introuvable : installe-le (sudo apt install php libapache2-mod-php php-mysql)."
fi

# --- 2. Copier l'appli ----------------------------------------------------
dest="$web/basestudio"
[ -d "$dest" ] && echo "  BaseStudio est déjà installé : mise à jour des fichiers (tes bases ne sont pas touchées)."
mkdir -p "$dest"
cp -r "$src/." "$dest/"
chown -R "$wuser" "$dest"
chmod -R u+rwX,go+rX "$dest"
ok "Appli copiée dans $dest (elle appartient à $wuser : les mises à jour pourront remplacer les fichiers)"

# --- 3. Dossier des sauvegardes (hors du site, à côté de lui) -------------
bak="$(dirname "$web")/basestudio-sauvegardes"
mkdir -p "$bak"
chown "$wuser" "$bak"
chmod 700 "$bak"
ok "Sauvegardes : $bak"

# --- 4. Lanceur -------------------------------------------------------------
url="http://localhost/basestudio/index.php"
browser=""
for b in microsoft-edge microsoft-edge-stable google-chrome google-chrome-stable chromium chromium-browser brave-browser vivaldi; do
  command -v "$b" >/dev/null 2>&1 && { browser="$b"; break; }
done
if [ -n "$browser" ]; then exec_line="$browser --app=$url"; else exec_line="xdg-open $url"; fi

if [ "$user" != root ] && [ -n "$home" ]; then
  apps="$home/.local/share/applications"
  desk="$(sudo -u "$user" xdg-user-dir DESKTOP 2>/dev/null || echo "$home/Desktop")"
  launcher="[Desktop Entry]
Type=Application
Name=BaseStudio
Comment=Gestionnaire de bases MySQL / MariaDB
Exec=$exec_line
Icon=$dest/logo.png
Terminal=false
Categories=Development;Database;"
  sudo -u "$user" mkdir -p "$apps"
  printf '%s\n' "$launcher" | sudo -u "$user" tee "$apps/basestudio.desktop" >/dev/null
  sudo -u "$user" chmod +x "$apps/basestudio.desktop"
  if [ -d "$desk" ]; then
    printf '%s\n' "$launcher" | sudo -u "$user" tee "$desk/basestudio.desktop" >/dev/null
    sudo -u "$user" chmod +x "$desk/basestudio.desktop"
    # GNOME : autoriser le lanceur du Bureau (sinon il faut faire clic droit > « Autoriser le lancement »)
    sudo -u "$user" gio set "$desk/basestudio.desktop" metadata::trusted true >/dev/null 2>&1 || true
  fi
  ok "Lanceur BaseStudio créé (menu des applications${desk:+ et Bureau})"
  [ -z "$browser" ] && warn "Pas de Chrome / Chromium / Edge : BaseStudio s'ouvrira dans ton navigateur habituel."
fi

# --- Fin --------------------------------------------------------------------
violet "C'est installé !"
if [ "$kind" = xampp ]; then
  echo "  1. Démarre Apache et MySQL : sudo /opt/lampp/lampp start"
  echo "  2. Lance BaseStudio (menu des applications ou Bureau), ou ouvre $url"
  echo "  3. Clique sur Se connecter (localhost / 3306 / root / mot de passe vide)."
else
  echo "  1. Vérifie qu'Apache et MariaDB tournent : sudo systemctl start apache2 mariadb"
  echo "     (Fedora : httpd au lieu de apache2)"
  echo "  2. Lance BaseStudio (menu des applications ou Bureau), ou ouvre $url"
  echo "  3. Connexion : sous Debian / Ubuntu, « root » ne marche que depuis sudo."
  echo "     Crée ton propre compte une fois :"
  echo "     sudo mysql -e \"CREATE USER 'moi'@'localhost' IDENTIFIED BY 'motdepasse'; GRANT ALL ON *.* TO 'moi'@'localhost' WITH GRANT OPTION;\""
fi
echo
