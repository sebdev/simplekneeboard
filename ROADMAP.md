# Feuille de route — SimpleKB

Ce fichier sert à suivre les idées, évolutions et corrections du projet.
Tu peux l'éditer directement à la main (cases `- [ ]` à faire / `- [x]` terminées), et je le tiendrai à jour au fil des développements avant chaque envoi sur GitHub.

---

## À faire — Prioritaire

- [ ] Connecter à Jira et Confluence
- [ ] *(Ajoute ici tes prochaines priorités…)*
- [ ] pour le dossier personnalisé : s'assurer que ce n'est pas un dossier qui est déjà un dossier de kneeboard (pour un appareil ou une map)
- [ ] Cas où l'utilisateur n'accepte pas de partager ses dossiers. Dans ce cas, il ne peut pas créer de dossier personnalisé et il ne peut pas utiliser l'application. Que faire ?
- [ ] possibilité de copier un kneeboard (utile pour les déclinaisons d'un même appareil : par ex pour le mig19p et le mig19pm)

---

## Idées / Évolutions futures (Backlog)

- [ ] import d'un fichier pdf : création d'une planchette par page avec choix des pages optionnel  et pour défaut toutes les pages
- [ ] Créer un favicon personnalisé lié à DCS World
- [ ] refonte complète du site : inspiré du site du DCS
- [ ] ajout d un lien ko-fi
- [ ] Export `.zip` pour `Appareils / Global` (`SimpleKB-Kneeboards.zip` avec `Kneeboard/<Appareil>/*.png`) afin d'utiliser 100 % du site sans partage de dossier ni API File System Access (Firefox/Safari)
- [ ] Détecteur de débordement de page (`1024 × 1536 px`) avec indicateur visuel quand le texte dépasse la hauteur du PNG généré
- [ ] Option **Fusionner (ajouter aux fiches existantes)** vs **Remplacer tout** lors de l'import `Charger .json`
- [ ] Compression automatique des images importées/collées (max `1024 × 1536 px`) et stockage des médias dans `IndexedDB` pour éviter la limite `localStorage`
- [ ] Gestion de l'ordre des pages dans DCS (boutons monter/descendre ou préfixe `01_`, `02_`) et regroupement / filtre rapide par appareil dans la liste
- [ ] Allègement de la barre d'outils supérieure (menu groupé pour les exports, actions de fiche mieux réparties)
- [ ] Raccourci « Mode nuit cockpit » rapide sur les feuilles (bascule / assombrissement pour vol de nuit et NVG)
---

## Bugs ou points à surveiller

- [ ] *(Aucun bug connu signalé pour le moment)*

---

## Archivé — Terminé

### Édition Visuelle, Mise en page & Documentation
- [x] Maintien fixe de la position du sélecteur `Texte | Image` lors du passage entre les deux modes
- [x] Aligner les rappels de tag en mode texte à gauche
- [x] Mode **Visuel** éditable directement sur la feuille avec bascule **Visuel / Mixte / Texte** (`925c13d`)
- [x] Barre d'outils unifiée sur une ligne (mise en forme + symboles spéciaux) et en-tête compact sur une ligne (`925c13d`)
- [x] Suppression des champs de mots-clés globaux redondants au profit des boutons directs **Rouge / Bleu / Vert** (`925c13d`)
- [x] Création du guide complet des fonctionnalités dans [README.md](README.md) et mise à jour de l'aide intégrée `F1` (`925c13d`)
- [x] Disposition 2 blocs **`Texte | Image`** alignés verticalement, retour à la ligne `\\` / `Maj+Entrée`, bascule gauche/droite `◀`/`▶` et ajout automatique du séparateur `|` (`2d8a299`, `925c13d`)
- [x] Bouton cliquable **`# Titre`**, bouton **`✕`** pour retirer une image, barre de symboles spéciaux (`→ ← ↑ ↓...`), alignement gauche/centré/droite et marges réduites (`a3fffcf`, `2d8a299`, `925c13d`)

### Images, Formats & Appareils DCS
- [x] Support des kneeboards spécifiques aux **maps DCS** dans un onglet dédié **`Maps (OvGME)`** (séparé de **`Appareils / Global`**) avec export **`Maps .zip`** (`SimpleKB-Maps.zip` conforme à `GME_ZipIsValidMod` d'**OvGME** : `SimpleKB-Maps/Mods/terrains/<Map>/Kneeboard/*.png` + `README.txt`/`VERSION.txt`, 14 maps prédéfinies + map personnalisée, tutoriel dédié séparé dans l'app et [OVGME.md](OVGME.md))
- [x] Passage du rendu global au format `1024 × 1536 px` (`2:3`) pour tous les kneeboards (export PNG et aperçus visuel/image)
- [x] Liste déroulante `Target Folder` à valeurs fixes avec autocomplétion (`GLOBAL` + 71 appareils DCS : Full Fidelity, FC/FC 2024, Warbirds, entraîneurs, hélicoptères, cargo) et option **Dossier personnalisé…** en bas de liste
- [x] Boutons **Importer une image** / **Remplacer l'image** directement dans la zone centrale du mode Image
- [x] Ajout du **F-104G Starfighter** (`F-104G`) dans la liste des dossiers DCS suggérés (`02503e5`)
- [x] Nommage automatique des planchettes importées à partir du nom de fichier image (`fda10f4`)
- [x] Insertion d'images dans les colonnes texte (`+ Image`, `Ctrl+V`, glisser-déposer) avec redimensionnement (`a96c888`, `a3fffcf`)
- [x] Import multiple d'images (`Importer image(s)`) créant une planchette dédiée par image (`a96c888`)
- [x] Export des planchettes Image au format exact `1024 × 1365 px` mis à l'échelle proportionnellement sans déformation (`71e6d5b`)

### Persistance, Interface & Distribution
- [x] Affichage uniquement du nom du dossier DCS sélectionné (sans le suffixe `/Kneeboard`) dans l'indicateur et les notifications
- [x] Mémorisation locale du dossier DCS (`IndexedDB` `FileSystemDirectoryHandle`) avec reconnexion automatique ou réactivation en 1 clic après redémarrage
- [x] Clarification explicite lorsque le dossier DCS n'est pas fourni (statut `DCS non lié`, bandeau d'alerte au-dessus de la liste + bouton **Lier**, et notifications d'avertissement avec action directe à l'enregistrement/activation/restauration)
- [x] Tooltips détaillés (FR / EN) sur l'ensemble des boutons, sélecteurs, en-têtes du tableau, badges, cases à cocher, corbeille et rappels de syntaxe
- [x] Suppression réversible des planchettes : corbeille persistante (`localStorage` + `.json`), bouton **Annuler** sur notification et re-synchronisation auto du PNG vers DCS à la restauration
- [x] Historique **Annuler / Rétablir** (`Ctrl+Z` / `Ctrl+Y` / `Ctrl+Maj+Z` et boutons `↶` / `↷`) (`032e8f7`)
- [x] Traduction complète **FR / EN** avec détection automatique de la langue du navigateur et badge de build (`ba1a636`)
- [x] Licence **MIT** (`ba1a636`)
- [x] Modale d'aide intégrée (`F1`) et gestion automatique du sous-dossier `Kneeboard` dans le dossier DCS (`ba94171`)
- [x] Sélecteur **1 ou 2 colonnes**, thème **Papier gris** (`#c0c0c0`) par défaut pour texte et **Noir** par défaut pour image (`5167e46`, `13af67f`, `7ced1d1`, `a316aca`)
- [x] Sauvegarde automatique dans `localStorage` et `simplekb-data.json` + export/import `.json` portable (`aa40386`)
- [x] Base SimpleKB : gestionnaire de kneeboards DCS pur HTML/CSS/JS avec File System Access API et export PNG (`5b052da`)
