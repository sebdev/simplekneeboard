# SimpleKB — Gestionnaire de Kneeboards pour DCS World

Application web 100 % HTML / CSS / JavaScript pur (sans compilation ni serveur requis) permettant de créer, organiser et exporter vos planchettes de vol (*kneeboards*) pour **DCS World** directement au format PNG haute résolution (**1024 × 1536 px**).

- **Application en ligne (GitHub Pages)** : https://sebdev.github.io/simplekneeboard/
- **Dépôt GitHub** : https://github.com/sebdev/simplekneeboard
- **Tutoriel OvGME (Maps)** : [OVGME.md](OVGME.md)
- **Feuille de route** : [ROADMAP.md](ROADMAP.md)
- **Licence** : [MIT](LICENSE)

---

## Fonctionnalités principales

### 1. Liaison directe avec vos dossiers DCS World
- **Bouton `Dossier DCS`** *(nécessite Chrome ou Edge via l'API File System Access)* : sélectionnez votre dossier utilisateur DCS local (ex. `Saved Games\DCS` ou `Saved Games\DCS.openbeta`). SimpleKB se place automatiquement dans le sous-dossier `Kneeboard` (ou le crée s'il n'existe pas).
- **Synchronisation automatique (Appareils & Global)** :
  - Cochez la case **KB** dans le tableau de droite (ou cliquez sur **Enregistrer** / `Ctrl+S`) pour générer le PNG et l'écrire directement dans `Saved Games\...\Kneeboard`.
  - Décochez **KB** pour retirer le fichier PNG correspondant du dossier `Saved Games`.
- **Export `Maps .zip` *(OvGME — Maps)*** : pour les planchettes spécifiques à une map (`map:Syria`, `map:Caucasus`, etc.), cochez leur case **ZIP** et cliquez sur **`Maps .zip`** pour générer `SimpleKB-Maps.zip` compatible **OvGME** — voir le guide dédié **[OVGME.md](OVGME.md)**.
- **Dossiers cibles (`Target Folder`)** :
  - Laissez vide pour une planchette **Global** (visible dans tous les appareils).
  - Choisissez parmi **71 appareils DCS** (modules *Full Fidelity*, *Flaming Cliffs* / *FC 2024*, *Warbirds*, entraîneurs et hélicoptères : `FA-18C_hornet`, `F-16C_50`, `F-14A-135-GR` / `F-14B`, `F-15ESE`, `F-4E-45MC`, `A-10C_2`, `AJS37`, `M-2000C`, `Mirage-F1CE/EE/BE`, `MiG-21bis`, `MiG-29 Fulcrum`, `Su-25T`, `Su-27`, `AH-64D_BLK_II`, `CH-47Fbl1`, `OH58D`, `C-130J-30`, etc.), une **map** (`map:Afghanistan`, `map:Caucasus`, `map:Falklands`, `map:GermanyCW`, `map:Iraq`, `map:Kola`, `map:MarianaIslands`, `map:MarianaIslandsWWII`, `map:Nevada`, `map:Normandy`, `map:PersianGulf`, `map:Sinai`, `map:Syria`, `map:TheChannel`), ou saisissez un dossier personnalisé en bas de liste.

---

### 2. Planchettes Texte / Visuel (1 ou 2 colonnes)

#### Trois modes d'édition interchangeables
- **Visuel** *(par défaut)* : édition directe en grand format sur la feuille de planchette.
- **Mixte** : affichage côte à côte du texte brut à gauche et de la feuille éditable à droite, synchronisés en temps réel.
- **Texte** : éditeur en syntaxe brute plein écran (idéal pour les copier-coller rapides).

#### Mise en page et styles de feuille
- **Colonnes** : **2 colonnes** (par défaut) ou **1 colonne** pleine largeur.
- **Style de feuille** :
  - **Papier gris** *(par défaut, fond `#c0c0c0` doux en cockpit)*
  - **Papier clair** *(blanc)*
  - **Tactique sombre** *(bleu nuit `#0f172a` avec titres cyan)*

#### Barre de mise en forme et syntaxe
Tous les boutons fonctionnent aussi bien en mode **Visuel** qu'en mode **Mixte** ou **Texte** :
- **`↶` / `↷`** : annuler (`Ctrl+Z`) et rétablir (`Ctrl+Y` ou `Ctrl+Maj+Z`).
- **`# Titre`** (ou `# Titre` en début de ligne) : titre de section en gras majuscule souligné. En mode Visuel, `Entrée` sur un titre crée automatiquement une ligne normale en dessous.
- **`G`** (ou `**texte**`) : texte en gras.
- **`Rouge` / `Bleu` / `Vert`** (ou `[r:texte]`, `[b:texte]`, `[v:texte]`) : coloration ponctuelle d'un passage.
- **Alignement gauche / centré / droite** (ou `[c] ` / `[d] ` en début de ligne) : applicable sur les titres, lignes de texte, blocs `Texte | Image` et images seules.
- **Barre de symboles spéciaux** : insertion en un clic de `→`, `←`, `↑`, `↓`, `↔`, `—`, `•`, `✓`, `✕`, `°`, `±`, `×`, `▲`, `▼`, `★`.

#### Images intégrées dans les colonnes texte
Vous pouvez ajouter des images via **`+ Image`**, **`Ctrl+V`** (lorsque le curseur est dans une colonne) ou par **glisser-déposer** directement sur la colonne :
- **Sur une ligne vide** → image pleine largeur (`[img:img-1]`).
- **Sur une ligne contenant du texte** → le séparateur `|` est ajouté automatiquement (`Texte | [img:img-1:30%]`, ou `[img:img-1:30%] | Texte` si le curseur est au début de la ligne).
  - Toutes les vignettes d'une même colonne s'alignent verticalement sur le même bord.
  - Un discret cadre contrasté entoure la photo pour la détacher du fond.
  - Utilisez `\\` (en mode Texte) ou **`Maj+Entrée`** (en mode Visuel) pour écrire plusieurs lignes de texte à côté de la photo ; **`Entrée`** en mode Visuel sort du bloc et crée une nouvelle ligne en dessous.
- **Contrôles au survol de chaque image sur la feuille** :
  - **`−` / `+`** : redimensionner (`5%` à `100%` pour les images seules ou en phrase ; `15%` à `75%` par pas de `5%` pour les blocs `Texte | Image`).
  - **Alignement** (image seule : gauche / centré / droite) ou **`◀` / `▶`** (bloc `Texte | Image` : passer la photo à gauche ou à droite du texte).
  - **`✕`** : retirer l'image (en conservant le texte du bloc le cas échéant).

---

### 3. Planchettes Image (cartes, briefings, schémas)
- **Coller image (`Ctrl+V` ou bouton `Coller image`)** : crée ou remplit une planchette Image à partir du presse-papier (sans écraser une planchette texte existante).
- **Importer image(s)** : sélectionnez une ou plusieurs images (`PNG`, `JPG`, `WebP`, etc.) d'un coup — SimpleKB crée automatiquement une planchette dédiée par image en utilisant le nom du fichier comme nom de planchette.
- **Export sans déformation (`1024 × 1536 px`)** : l'image source est ajustée proportionnellement à la taille maximale possible sans déformation, centrée sur le **Fond** choisi : **Noir** *(par défaut)*, **Papier gris**, **Papier clair** ou **Tactique sombre**.

---

### 4. Gestion, sauvegarde et interface
- **Tableau de gestion (à droite)** : filtre de recherche par nom ou dossier cible, compteur de fiches actives, édition directe du nom / Target Folder / case **KB**, et **Corbeille** pour restaurer à tout moment les planchettes supprimées (avec bouton **Annuler** immédiat sur la notification).
- **Sauvegarde automatique** :
  - Toutes vos planchettes et leurs images intégrées sont enregistrées localement dans le navigateur (`localStorage`).
  - Lorsqu'un dossier DCS est lié, un fichier portable `simplekb-data.json` est également maintenu à jour dans le dossier `Kneeboard`, avec proposition de restauration automatique à la reconnexion du dossier.
- **Export / Import manuel (`.json`)** : boutons **`Sauvegarder .json`** et **`Charger .json`** en bas à droite pour sauvegarder ou transférer l'ensemble de vos planchettes (textes et images).
- **Export PNG individuel** : bouton **`Exporter en PNG`** dans la barre du haut pour télécharger directement l'image `1024 × 1536 px`.
- **Fiches d'exemple** : bouton **`Exemples`** en bas à droite pour réinjecter les fiches de démonstration (*Viacom Commands*, *Hornet Quick Start*, *Viper BVR*).
- **Interface multilingue & thème** :
  - Switch manuel **`FR` / `EN`** (avec détection automatique de la langue du navigateur au premier lancement).
  - Bascule **Mode sombre / Mode clair** pour l'interface.
  - Guide intégré accessible à tout moment via le bouton **`Aide`** ou la touche **`F1`**.

---

## Raccourcis clavier

| Raccourci | Action |
| :--- | :--- |
| `Ctrl+S` | Enregistrer et écrire le PNG dans le dossier DCS (si **KB** est coché) |
| `Ctrl+Z` | Annuler la dernière modification |
| `Ctrl+Y` ou `Ctrl+Maj+Z` | Rétablir la modification annulée |
| `Ctrl+V` | Coller une image (dans la colonne active ou en tant que planchette Image) |
| `Entrée` / `Maj+Entrée` | *(Mode Visuel)* Sortir d'un titre ou bloc `Texte \| Image` / ajouter une sous-ligne |
| `F1` / `Échap` | Ouvrir / fermer le guide d'utilisation |

---

## Lancer en local

Aucune étape de compilation n'est nécessaire : il suffit de servir le dossier via n'importe quel serveur HTTP statique (par exemple pour que l'API File System Access fonctionne sur `localhost`).

Avec Node.js :

```bash
npx http-server -p 8080
```

Puis ouvrez **http://localhost:8080** dans Chrome ou Edge.
