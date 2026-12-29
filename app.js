(() => {
  "use strict";

  const STORAGE_KEYS = {
    KNEEBOARDS: "simplekb_kneeboards_v1",
    TRASH: "simplekb_trash_v1",
    SELECTED_ID: "simplekb_selected_id_v1",
    LIST_TAB: "simplekb_list_tab_v1",
    THEME: "simplekb_theme_v1",
    LANG: "simplekb_lang_v1",
    INITIALIZED: "simplekb_initialized_v1"
  };

  const I18N = {
    fr: {
      docTitle: "SimpleKB — Gestionnaire de Kneeboards DCS World",
      btnPaste: "Coller image",
      pasteTitle: "Coller une image depuis le presse-papier (Ctrl+V)",
      btnImport: "Importer image(s)",
      importTitle: "Importer une ou plusieurs images d'un coup (PNG, JPG, WebP) : crée automatiquement une planchette dédiée par image sélectionnée",
      btnDcsDir: "Dossier DCS",
      dcsDirTitle: "Lier votre dossier DCS (ex: Saved Games\\DCS) — le dossier Kneeboard est créé/utilisé automatiquement",
      dcsStatusTitle: "Statut du dossier DCS lié",
      dcsStatusUnlinkedTitle: "Aucun dossier DCS fourni : sauvegarde dans le navigateur uniquement (cliquez sur « Dossier DCS » pour activer l'écriture PNG)",
      dcsStatusSavedTitle: "Dossier DCS mémorisé ({label}) : cliquez pour réautoriser l'écriture PNG en 1 clic",
      dcsStatusConnectedTitle: "Dossier DCS lié : {label} — PNG et simplekb-data.json synchronisés",
      noFolderLinked: "DCS non lié (local)",
      savedFolderWaiting: "DCS mémorisé : {label}",
      dcsSyncNoticeText: "Dossier DCS non fourni — synchro PNG inactive",
      dcsSyncNoticeSavedText: "Dossier DCS mémorisé ({label}) — réautorisation requise",
      dcsSyncNoticeTitle: "Sans dossier DCS fourni, vos fiches restent enregistrées dans le navigateur mais aucun PNG n'est écrit dans DCS",
      btnLinkDcsNow: "Lier",
      btnReactivateDcsNow: "Réactiver",
      btnLinkDcsAction: "Lier Dossier DCS",
      btnReactivateDcsAction: "Réactiver Dossier DCS",
      dcsInstallSyncNoticeText: "Maps cochées → incluses dans SimpleKB-Maps.zip (OvGME)",
      dcsInstallSyncNoticeTitle: "Pour les Maps, la case KB (ZIP) sélectionne les fiches incluses dans SimpleKB-Maps.zip (OvGME) sans modifier directement le dossier du jeu",
      btnNew: "Nouveau",
      newTitle: "Créer une nouvelle planchette",
      btnSave: "Enregistrer",
      saveTitle: "Enregistrer localement et écrire le PNG dans DCS si KB est coché",
      btnDelete: "Supprimer",
      deleteTitle: "Déplacer la planchette sélectionnée dans la corbeille (réversible)",
      trashBtnTitle: "Ouvrir la corbeille des planchettes supprimées",
      trashModalTitle: "Corbeille — Planchettes supprimées",
      trashModalSubtitle: "Restaurez une planchette ou supprimez-la définitivement",
      btnEmptyTrash: "Vider",
      emptyTrashTitle: "Supprimer définitivement toutes les planchettes de la corbeille",
      btnRestore: "Restaurer",
      btnRestoreTitle: "Restaurer cette planchette dans la liste (et dans DCS si KB était actif)",
      btnDeleteForeverTitle: "Supprimer définitivement",
      trashEmptyMsg: "La corbeille est vide.",
      trashMetaLine: "{folder} • {mode}",
      btnUndoAction: "Annuler",
      confirmEmptyTrash: "Supprimer définitivement {count} planchette(s) de la corbeille ?",
      toastTrashEmptied: "Corbeille vidée.",
      toastDeletedForever: "« {name} » supprimée définitivement.",
      toastRestoredFromTrash: "« {name} » restaurée.",
      btnExportPng: "Exporter en PNG",
      exportPngTitle: "Télécharger la planchette en image PNG",
      btnHelp: "Aide",
      helpTitle: "Guide d'utilisation de SimpleKB (F1)",
      themeTitle: "Basculer mode sombre / mode clair",
      langToggleTitle: "Switch to English",
      namePlaceholder: "Nom de la planchette...",
      nameTitle: "Nom de la planchette (utilisé aussi pour le fichier PNG exporté)",
      modeText: "Texte",
      modeTextTitle: "Planchette texte / visuelle (1 ou 2 colonnes avec mise en forme et images)",
      modeImage: "Image",
      modeImageTitle: "Planchette image plein format (1024 × 1536 px)",
      viewSplit: "Mixte",
      viewSplitTitle: "Afficher le texte brut à gauche et la feuille éditable à droite",
      viewEdit: "Texte",
      viewEditTitle: "Afficher uniquement l'éditeur en syntaxe brute",
      viewPreview: "Visuel",
      viewPreviewTitle: "Éditer directement sur la feuille grand format",
      columnsTitle: "Disposition du texte sur la planchette",
      labelColumns: "Colonnes :",
      opt2Cols: "2 colonnes",
      opt1Col: "1 colonne",
      sheetTitle: "Style de la planchette générée en PNG",
      labelSheet: "Feuille :",
      themeGray: "Papier gris",
      themeLight: "Papier clair",
      themeDark: "Tactique sombre",
      themeBlack: "Noir",
      undoTitle: "Annuler (Ctrl+Z)",
      redoTitle: "Rétablir (Ctrl+Y / Ctrl+Maj+Z)",
      fmtHeading: "# Titre",
      fmtHeadingTitle: "Mettre ou retirer le titre de section (# Titre)",
      boldBtnLetter: "G",
      boldTitle: "Mettre la sélection en gras (**texte**)",
      fmtRed: "Rouge",
      fmtRedTitle: "Colorer la sélection en rouge ([r:texte])",
      fmtBlue: "Bleu",
      fmtBlueTitle: "Colorer la sélection en bleu ([b:texte])",
      fmtGreen: "Vert",
      fmtGreenTitle: "Colorer la sélection en vert ([v:texte])",
      alignLeftTitle: "Aligner à gauche",
      alignCenterTitle: "Centrer la ligne ou l'image ([c] )",
      alignRightTitle: "Aligner à droite ([d] )",
      btnInlineImage: "+ Image",
      inlineImageTitle: "Insérer une image dans la colonne active (ou Ctrl+V / glisser-déposer)",
      inlineImgSmaller: "Réduire l'image",
      inlineImgLarger: "Agrandir l'image",
      inlineImgRemove: "Retirer l'image",
      splitImgLeftTitle: "Placer l'image à gauche du texte",
      splitImgRightTitle: "Placer l'image à droite du texte",
      visualColPlaceholder: "Cliquez ici pour écrire directement sur la planchette...",
      syntaxTagsHtml: "<code title=\"Titre de section en début de ligne\"># Titre</code><code title=\"Mettre un mot ou passage en gras\">**gras**</code><code title=\"Colorer en rouge\">[r:rouge]</code><code title=\"Colorer en bleu\">[b:bleu]</code><code title=\"Colorer en vert\">[v:vert]</code><code title=\"Centrer la ligne ou l'image\">[c] centré</code><code title=\"Aligner à droite\">[d] droite</code><code title=\"Texte et image côte à côte sur 2 blocs\">texte | [img:id]</code>",
      sheetTargetBadgeTitle: "Dossier DCS cible où sera enregistré le PNG (GLOBAL = tous appareils)",
      colLeft: "Colonne gauche",
      colSingle: "Contenu",
      colRight: "Colonne droite",
      noImageTitle: "Aucune image chargée pour cette planchette",
      noImageHint: "Faites <strong>Ctrl+V</strong> pour coller une capture, glissez-déposez un fichier ici ou importez une image ci-dessous.",
      btnChooseImageHere: "Importer une image",
      chooseImageHereTitle: "Sélectionner une image depuis votre ordinateur pour cette planchette",
      btnReplaceImage: "Remplacer l'image",
      replaceImageTitle: "Remplacer l'image de cette planchette",
      imageBgTitle: "Couleur de fond des marges pour l'export 1024 × 1536",
      imageMetaTitle: "Dimensions source et taille rendue sur la page PNG 1024 × 1536",
      labelBg: "Fond :",
      kbCounterTitle: "Nombre de planchettes activées (KB coché) sur le total",
      searchPlaceholder: "Filtrer par nom ou dossier...",
      searchTitle: "Rechercher par nom de planchette ou dossier appareil (ex: F-16, global)",
      thNameTitle: "Nom de la planchette (cliquez sur une ligne pour l'ouvrir)",
      thFolderTitle: "Dossier cible (Global / Appareil ou Map)",
      thKbTitle: "Cocher pour synchroniser dans DCS (Appareils / Global)",
      thZip: "ZIP",
      thZipTitle: "Cocher pour inclure dans SimpleKB-Maps.zip (OvGME)",
      tabAircraftLabel: "Appareils / Global",
      tabAircraftTitle: "Planchettes Global et Appareils (synchronisées dans Saved Games)",
      tabMapsLabel: "Maps (OvGME)",
      tabMapsTitle: "Planchettes spécifiques aux Maps (export SimpleKB-Maps.zip pour OvGME)",
      badgeTxtTitle: "Planchette Texte / Visuel",
      badgeImgTitle: "Planchette Image",
      kbCheckboxTitle: "Activer / désactiver la génération du PNG dans le dossier DCS",
      kbMapZipCheckboxTitle: "Inclure / exclure dans SimpleKB-Maps.zip (OvGME) — décocher n'efface pas directement les fichiers dans C:\\Program Files (mettez à jour dans OvGME)",
      btnSaveJson: "Sauvegarder .json",
      saveJsonTitle: "Télécharger une sauvegarde complète de toutes vos fiches (.json)",
      btnLoadJson: "Charger .json",
      loadJsonTitle: "Restaurer vos fiches depuis un fichier .json",
      btnSamples: "Exemples",
      samplesTitle: "Réinjecter les fiches d'exemple",
      buildTitle: "Version et numéro de build",
      helpModalTitle: "Guide d'utilisation — SimpleKB",
      helpModalSubtitle: "Gestionnaire de Kneeboards pour DCS World (export PNG 1024 × 1536 px)",
      closeHelpTitle: "Fermer (Échap)",
      untitled: "Sans titre",
      noKneeboard: "Aucune planchette",
      kbCounter: "{active}/{total} actives",
      kbCounterMaps: "{active}/{total} dans .zip",
      emptyTable: "Aucune planchette trouvée.",
      emptyTableMaps: "Aucune planchette Map. Cliquez sur « Nouveau » pour en créer une.",
      folderPlaceholder: "Global (vide)",
      folderPlaceholderMaps: "Choisir une map...",
      folderTitle: "Choisir ou filtrer un appareil DCS (vide = Global)",
      folderTitleMaps: "Choisir ou filtrer une map DCS pour SimpleKB-Maps.zip",
      folderDropdownToggleTitle: "Afficher les dossiers disponibles",
      folderSectionAircraft: "Appareils (Saved Games)",
      folderSectionMaps: "Maps (OvGME .zip)",
      folderGlobalOptionLabel: "Global (racine Kneeboard)",
      folderCustomOptionLabel: "+ Dossier appareil personnalisé…",
      folderCustomOptionWithVal: "+ Appareil personnalisé : « {val} »",
      folderCustomMapOptionLabel: "+ Dossier map personnalisé…",
      folderCustomMapOptionWithVal: "+ Map personnalisée : « {val} »",
      folderMoveToMaps: "⇄ Déplacer vers Maps (OvGME)",
      folderMoveToAircraft: "⇄ Déplacer vers Appareils / Global",
      folderCustomPlaceholder: "Dossier appareil (ex: Su-25T)...",
      folderCustomMapPlaceholder: "Dossier map (ex: Syria)...",
      folderNoMatch: "Aucun dossier prédéfini correspondant",
      enableAria: "Activer {name}",
      missingInlineImg: "[Image introuvable : {id}]",
      imageMeta: "Source : {srcW} × {srcH} px → Rendu : {fitW} × {fitH} px (page {pageW} × {pageH})",
      defaultSelectionWord: "texte",
      newKbName: "Planchette {n}",
      newKbColLeft: "# SECTION 1\nREQ Action\nSELECT Option",
      newKbColRight: "# SECTION 2\nGO Vérification\nSHOW Statut",
      pastedImageName: "Capture collée",
      pastedInlineImgToast: "Image {tag} insérée dans la colonne.",
      errStorageQuota: "Espace localStorage saturé : impossible de sauvegarder toutes les images.",
      errLoadImage: "Impossible de charger l'image.",
      errNoImage: "Cette planchette ne contient aucune image.",
      errPngGen: "Erreur lors de la génération du PNG.",
      errReadFile: "Lecture du fichier impossible.",
      errDcsPerm: "Permission d'écriture refusée sur le dossier DCS.",
      toastRemovedFromDcs: "Planchette retirée de DCS : {path}",
      toastWrittenToDcs: "PNG écrit dans DCS : {path}",
      errWriteDcs: "Erreur écriture DCS ({name}) : {msg}",
      errJsonFormat: "Format de sauvegarde JSON invalide.",
      errJsonEntry: "Entrée #{idx} invalide dans le fichier JSON.",
      confirmRestoreDcs: "Une sauvegarde « {file} » ({count} planchette(s)) a été trouvée dans ce dossier DCS.\n\nVoulez-vous restaurer ces planchettes dans l'éditeur ?",
      toastBackupExported: "Sauvegarde exportée ({count} planchette(s)).",
      confirmLoadJson: "Charger {count} planchette(s) depuis « {file} » ?\n\nCela remplacera la liste actuelle dans l'éditeur.",
      toastJsonRestored: "{count} planchette(s) restaurée(s) depuis le JSON.",
      toastJsonRestoredNoDcs: "{count} planchette(s) restaurée(s) en local (aucun dossier DCS fourni : PNG non écrits dans DCS).",
      errLoadJson: "Impossible de charger le fichier JSON : {msg}",
      errNoDirPicker: "Votre navigateur ne supporte pas showDirectoryPicker. Utilisez Chrome ou Edge (HTTPS / localhost).",
      toastDcsLinkedRestored: "Dossier « {label} » lié — sauvegarde restaurée et {count} PNG synchronisé(s).",
      toastDcsLinkedSynced: "Dossier « {label} » lié — {count} planchette(s) active(s) et {file} synchronisés.",
      toastDcsLinkedOnly: "Dossier « {label} » lié ({file} sauvegardé).",
      toastDcsReconnected: "Dossier « {label} » réactivé — {count} PNG synchronisé(s).",
      errSavedDcsMissing: "Le dossier DCS mémorisé est introuvable ou inaccessible. Veuillez le sélectionner à nouveau.",
      errOpenDir: "Impossible d'ouvrir le dossier : {msg}",
      toastKbEnabledNoDcs: "« {name} » activée en local, mais aucun dossier DCS fourni : aucun PNG écrit dans DCS.",
      toastKbCreated: "Nouvelle planchette créée.",
      toastSavedWithDcs: "« {name} » enregistrée (local + {file}).",
      toastSavedLocalActiveNoDcs: "« {name} » enregistrée dans le navigateur uniquement (aucun dossier DCS fourni — PNG non écrit dans DCS).",
      toastMapIncludedZip: "« {name} » incluse dans SimpleKB-Maps.zip (cliquez sur Exporter .zip pour OvGME).",
      toastMapExcludedZip: "« {name} » exclue de SimpleKB-Maps.zip — désactivez/mettez à jour le mod dans OvGME pour la retirer de DCS.",
      toastMapSavedZip: "« {name} » enregistrée (incluse dans SimpleKB-Maps.zip pour OvGME).",
      btnMapsZipShort: "Maps .zip",
      btnMapsTuto: "Tuto",
      mapsTutoTitle: "Ouvrir le tutoriel OvGME (lien de téléchargement et mise à jour des Maps)",
      ovgmeModalTitle: "Tutoriel OvGME — Kneeboards Maps",
      ovgmeModalSubtitle: "Installer et mettre à jour vos planchettes de terrain dans DCS World",
      ovgmeModalHtml: `
        <div class="ovgme-links-bar">
          <strong>Télécharger OvGME :</strong>
          <a href="https://github.com/Have-Purple/ovgme/releases" target="_blank" rel="noopener noreferrer">GitHub officiel</a>
          <span>•</span>
          <a href="https://github.com/jweisner/ovgme/releases" target="_blank" rel="noopener noreferrer">Miroir</a>
          <span>•</span>
          <a href="https://wiki.hoggitworld.com/view/OVGME" target="_blank" rel="noopener noreferrer">Guide Hoggit Wiki</a>
        </div>
        <section class="help-section">
          <h3>1. Configurer OvGME (une seule fois)</h3>
          <ol>
            <li>Lancez <strong>OvGME en tant qu'Administrateur</strong> (si DCS est dans <code>C:\\Program Files</code>).</li>
            <li>Créez une config dédiée (<em>Config → New</em>) :
              <ul>
                <li><strong>Configuration title</strong> : ex. <code>DCS Install (Maps)</code></li>
                <li><strong>Root folder</strong> : votre dossier d'installation DCS (ex. <code>C:\\Program Files\\Eagle Dynamics\\DCS World</code>)</li>
                <li><strong>Mods folder</strong> : un dossier séparé pour stocker vos mods (ex. <code>C:\\DCS-Mods\\MainFolder</code>)</li>
              </ul>
            </li>
          </ol>
        </section>
        <section class="help-section">
          <h3>2. Installer vos kneeboards Maps</h3>
          <ol>
            <li>Dans SimpleKB, choisissez une map dans <strong>Target Folder</strong> (ex. <code>map:Syria</code>) et cochez sa case <strong>ZIP</strong>.</li>
            <li>Cliquez sur <strong>Maps .zip</strong> pour télécharger <code>SimpleKB-Maps.zip</code> (gardez exactement ce nom, sans <code>(1)</code>).</li>
            <li>Placez <code>SimpleKB-Maps.zip</code> dans votre <em>Mods folder</em> OvGME, cliquez sur <strong>Refresh</strong> puis <strong>Enable</strong>.</li>
          </ol>
        </section>
        <section class="help-section">
          <h3>3. Mettre à jour, modifier ou retirer des kneeboards</h3>
          <ol>
            <li>Dans <strong>OvGME</strong>, cliquez d'abord sur <strong>Disable</strong> sur <code>SimpleKB-Maps</code> (retire les anciens PNG).</li>
            <li>Dans <strong>SimpleKB</strong>, modifiez vos fiches ou décochez celles à retirer, puis recliquez sur <strong>Maps .zip</strong>.</li>
            <li>Remplacez l'ancien <code>SimpleKB-Maps.zip</code> dans votre <em>Mods folder</em>, cliquez sur <strong>Refresh</strong> puis <strong>Enable</strong>.</li>
          </ol>
        </section>
        <div class="ovgme-tip">
          <strong>Rappel :</strong> désactivez toujours <code>SimpleKB-Maps</code> dans OvGME avant une mise à jour ou réparation de DCS World, puis réactivez-le ensuite.
        </div>
      `,
      exportMapsZipTitle: "Télécharger SimpleKB-Maps.zip au format Mod-Archive OvGME (SimpleKB-Maps\\Mods\\terrains\\<Map>\\Kneeboard\\*.png)",
      btnExportMapsZipAction: "Exporter .zip",
      toastNoMapKneeboardsToExport: "Aucune planchette Map active à exporter (choisissez une map dans Target Folder).",
      toastMapsZipExported: "SimpleKB-Maps.zip exporté ({count} planchette(s)) pour OvGME (gardez bien le nom « SimpleKB-Maps.zip »).",
      toastSavedLocal: "« {name} » enregistrée dans le navigateur (aucun dossier DCS lié).",
      toastDeleted: "« {name} » mise dans la corbeille.",
      toastRestoredNoDcs: "« {name} » restaurée en local (aucun dossier DCS fourni : PNG non écrit dans DCS).",
      toastPngExported: "PNG exporté : {file}",
      toastImageLoaded: "Image chargée dans « {name} ».",
      warnInvalidImageFile: "Veuillez sélectionner un fichier image valide (PNG, JPG, WebP...).",
      toastOneImageCreated: "1 planchette image créée.",
      toastManyImagesCreated: "{count} planchettes image créées.",
      infoUseCtrlV: "Utilisez directement Ctrl+V pour coller votre image.",
      warnNoClipboardImg: "Aucune image trouvée dans le presse-papier.",
      infoClipboardBlocked: "Accès presse-papier bloqué : appuyez directement sur Ctrl+V.",
      confirmResetSamples: "Réajouter les fiches d'exemple (Viacom Commands, Hornet Quick Start, Viper BVR) ?",
      toastSamplesAdded: "Fiches d'exemple ajoutées.",
      helpModalHtml: `
        <section class="help-section">
          <h3>1. Lier votre dossier DCS</h3>
          <ul>
            <li><strong>Appareils &amp; Global — <code>Dossier DCS</code></strong> : sélectionnez votre dossier utilisateur local (généralement <code>Saved Games\\DCS</code> ou <code>Saved Games\\DCS.openbeta</code>) — nécessite <strong>Chrome</strong> ou <strong>Edge</strong>. Le sous-dossier <code>Kneeboard</code> est automatiquement utilisé ou créé.</li>
            <li>Cochez la case <strong>KB</strong> (ou cliquez sur <strong>Enregistrer</strong> / <code>Ctrl+S</code>) pour synchroniser les planchettes Global / Appareils dans <code>Saved Games\\...\\Kneeboard</code>.</li>
            <li><strong>Maps — <code>Maps .zip</code> (OvGME)</strong> : les planchettes Map (<code>map:Syria</code>, <code>map:Caucasus</code>…) s'exportent via <code>SimpleKB-Maps.zip</code> (<button type="button" class="help-inline-link-btn" data-open-ovgme="1">ouvrir le tutoriel OvGME séparé</button>).</li>
          </ul>
        </section>
        <section class="help-section">
          <h3>2. Éditer une planchette Texte / Visuel (1 ou 2 colonnes)</h3>
          <ul>
            <li><strong>Modes d'affichage</strong> : éditez directement sur la feuille en mode <strong>Visuel</strong> (par défaut), affichez les deux côte à côte en mode <strong>Mixte</strong>, ou passez en mode <strong>Texte</strong> brut à tout moment.</li>
            <li><strong>Colonnes &amp; Feuille</strong> : choisissez <strong>2 colonnes</strong> ou <strong>1 colonne</strong>, et <em>Papier gris</em>, <em>Papier clair</em> ou <em>Tactique sombre</em>.</li>
            <li><strong>Mise en forme</strong> :
              <ul>
                <li><strong># Titre</strong> (ou <code># Titre</code> en début de ligne) → titre de section en gras souligné.</li>
                <li><strong>G</strong> (ou <code>**texte**</code>) → texte en gras.</li>
                <li><strong>Rouge</strong>, <strong>Bleu</strong>, <strong>Vert</strong> (ou <code>[r:...]</code>, <code>[b:...]</code>, <code>[v:...]</code>) → coloration ponctuelle.</li>
                <li>Boutons d'alignement (ou <code>[c] </code> / <code>[d] </code>) → aligner titres, textes et images (gauche, centré, droite).</li>
                <li><strong>Barre de symboles</strong> : insérez en un clic <code>→ ← ↑ ↓ ↔ — • ✓ ✕ ° ± × ▲ ▼ ★</code>.</li>
              </ul>
            </li>
            <li><strong>Insérer des images dans une colonne</strong> : cliquez sur <strong>+ Image</strong>, collez avec <code>Ctrl+V</code> quand votre curseur est dans une colonne, ou glissez-déposez un fichier image sur la colonne :
              <ul>
                <li><strong>Sur une ligne vide</strong> : image pleine largeur (<code>[img:img-1]</code>).</li>
                <li><strong>Sur une ligne de texte</strong> : le séparateur <code>|</code> est ajouté automatiquement (<code>Texte | [img:img-1:30%]</code>, ou <code>[img:img-1:30%] | Texte</code> si le curseur est en début de ligne). Toutes les vignettes s'alignent verticalement ; <code>Maj+Entrée</code> (ou <code>\\</code>) ajoute une sous-ligne à côté de la photo, et <code>Entrée</code> crée une nouvelle ligne en dessous.</li>
              </ul>
              Survolez n'importe quelle image sur la feuille pour ajuster sa taille (<code>−</code>/<code>+</code>), son alignement, basculer gauche/droite (<code>◀</code>/<code>▶</code>) ou la retirer (<code>✕</code>).
            </li>
          </ul>
        </section>
        <section class="help-section">
          <h3>3. Planchettes Image (cartes, briefings, schémas)</h3>
          <ul>
            <li><strong>Coller image (<code>Ctrl+V</code>)</strong> : colle une capture d'écran depuis le presse-papier (en dehors d'une colonne texte).</li>
            <li><strong>Importer image(s)</strong> : sélectionnez une ou plusieurs images (PNG, JPG, WebP…) d'un coup — SimpleKB crée automatiquement une planchette dédiée par image.</li>
            <li><strong>Mise à l'échelle automatique</strong> : l'image est étirée ou réduite proportionnellement à la taille maximale dans le format <code>1024 × 1536</code> px sans aucune déformation, sur le <strong>Fond</strong> choisi (<em>Noir</em> par défaut, <em>Papier gris</em>, <em>Papier clair</em> ou <em>Tactique sombre</em>).</li>
          </ul>
        </section>
        <section class="help-section">
          <h3>4. Sauvegarde, restauration et raccourcis</h3>
          <ul>
            <li><strong>Sauvegarde automatique</strong> : vos fiches et images intégrées sont enregistrées dans le navigateur (<code>localStorage</code>) ainsi que dans <code>simplekb-data.json</code> à l'intérieur du dossier <code>Kneeboard</code>.</li>
            <li><strong>Sauvegarder .json / Charger .json</strong> (en bas à droite) : exportez ou restaurez toutes vos planchettes (textes et images) dans un fichier portable.</li>
            <li><strong>Exporter en PNG</strong> : télécharge directement le PNG final de la planchette affichée.</li>
          </ul>
          <div class="shortcuts-grid">
            <div class="shortcut-item"><kbd>Ctrl+S</kbd><span>Enregistrer / écrire dans DCS</span></div>
            <div class="shortcut-item"><kbd>Ctrl+Z</kbd><span>Annuler (ou bouton ↶)</span></div>
            <div class="shortcut-item"><kbd>Ctrl+Y</kbd> / <kbd>Ctrl+Maj+Z</kbd><span>Rétablir (ou bouton ↷)</span></div>
            <div class="shortcut-item"><kbd>Ctrl+V</kbd><span>Coller une image</span></div>
            <div class="shortcut-item"><kbd>F1</kbd> / <kbd>Échap</kbd><span>Ouvrir / fermer l'aide</span></div>
          </div>
        </section>`
    },
    en: {
      docTitle: "SimpleKB — DCS World Kneeboard Manager",
      btnPaste: "Paste image",
      pasteTitle: "Paste an image from clipboard (Ctrl+V)",
      btnImport: "Import image(s)",
      importTitle: "Import one or more images at once (PNG, JPG, WebP): automatically creates a dedicated kneeboard per selected image",
      btnDcsDir: "DCS Folder",
      dcsDirTitle: "Link your DCS folder (e.g., Saved Games\\DCS) — the Kneeboard subfolder is created/used automatically",
      dcsStatusTitle: "Linked DCS folder status",
      dcsStatusUnlinkedTitle: "No DCS folder provided: saved in browser only (click « DCS Folder » to enable PNG sync)",
      dcsStatusSavedTitle: "Remembered DCS folder ({label}): click to re-authorize PNG write in 1 click",
      dcsStatusConnectedTitle: "Linked DCS folder: {label} — PNG and simplekb-data.json synced",
      noFolderLinked: "DCS not linked (local)",
      savedFolderWaiting: "DCS remembered: {label}",
      dcsSyncNoticeText: "No DCS folder provided — PNG sync inactive",
      dcsSyncNoticeSavedText: "Remembered DCS folder ({label}) — permission needed",
      dcsSyncNoticeTitle: "Without a linked DCS folder, kneeboards are saved in your browser only and no PNG is written to DCS",
      btnLinkDcsNow: "Link",
      btnReactivateDcsNow: "Reconnect",
      btnLinkDcsAction: "Link DCS Folder",
      btnReactivateDcsAction: "Reconnect DCS Folder",
      dcsInstallSyncNoticeText: "Checked Maps → included in SimpleKB-Maps.zip (OvGME)",
      dcsInstallSyncNoticeTitle: "For Maps, the KB (ZIP) checkbox selects pages included in SimpleKB-Maps.zip (OvGME) without editing the game folder directly",
      btnNew: "New",
      newTitle: "Create a new kneeboard",
      btnSave: "Save",
      saveTitle: "Save locally and write PNG to DCS if KB is checked",
      btnDelete: "Delete",
      deleteTitle: "Move selected kneeboard to trash (reversible)",
      trashBtnTitle: "Open deleted kneeboards trash",
      trashModalTitle: "Trash — Deleted kneeboards",
      trashModalSubtitle: "Restore a kneeboard or delete it permanently",
      btnEmptyTrash: "Empty",
      emptyTrashTitle: "Permanently delete all kneeboards in trash",
      btnRestore: "Restore",
      btnRestoreTitle: "Restore this kneeboard to the list (and to DCS if KB was active)",
      btnDeleteForeverTitle: "Delete permanently",
      trashEmptyMsg: "Trash is empty.",
      trashMetaLine: "{folder} • {mode}",
      btnUndoAction: "Undo",
      confirmEmptyTrash: "Permanently delete {count} kneeboard(s) from trash?",
      toastTrashEmptied: "Trash emptied.",
      toastDeletedForever: "« {name} » permanently deleted.",
      toastRestoredFromTrash: "« {name} » restored.",
      btnExportPng: "Export PNG",
      exportPngTitle: "Download kneeboard as a PNG image",
      btnHelp: "Help",
      helpTitle: "SimpleKB User Guide (F1)",
      themeTitle: "Toggle dark / light mode",
      langToggleTitle: "Passer en français",
      namePlaceholder: "Kneeboard name...",
      nameTitle: "Kneeboard name (also used for the exported PNG filename)",
      modeText: "Text",
      modeTextTitle: "Text / visual kneeboard (1 or 2 columns with formatting and images)",
      modeImage: "Image",
      modeImageTitle: "Full-page image kneeboard (1024 × 1536 px)",
      viewSplit: "Split",
      viewSplitTitle: "Show raw text on the left and editable sheet on the right",
      viewEdit: "Text",
      viewEditTitle: "Show raw syntax editor only",
      viewPreview: "Visual",
      viewPreviewTitle: "Edit directly on the full-size sheet",
      columnsTitle: "Text layout on the kneeboard",
      labelColumns: "Columns:",
      opt2Cols: "2 columns",
      opt1Col: "1 column",
      sheetTitle: "Generated PNG sheet style",
      labelSheet: "Sheet:",
      themeGray: "Gray paper",
      themeLight: "Light paper",
      themeDark: "Tactical dark",
      themeBlack: "Black",
      undoTitle: "Undo (Ctrl+Z)",
      redoTitle: "Redo (Ctrl+Y / Ctrl+Shift+Z)",
      fmtHeading: "# Title",
      fmtHeadingTitle: "Toggle section heading (# Title)",
      boldBtnLetter: "B",
      boldTitle: "Bold selection (**text**)",
      fmtRed: "Red",
      fmtRedTitle: "Color selection red ([r:text])",
      fmtBlue: "Blue",
      fmtBlueTitle: "Color selection blue ([b:text])",
      fmtGreen: "Green",
      fmtGreenTitle: "Color selection green ([v:text])",
      alignLeftTitle: "Align left",
      alignCenterTitle: "Center line or image ([c] )",
      alignRightTitle: "Align right ([d] )",
      btnInlineImage: "+ Image",
      inlineImageTitle: "Insert an image into the active column (or Ctrl+V / drag & drop)",
      inlineImgSmaller: "Smaller image",
      inlineImgLarger: "Larger image",
      inlineImgRemove: "Remove image",
      splitImgLeftTitle: "Place image on the left of text",
      splitImgRightTitle: "Place image on the right of text",
      visualColPlaceholder: "Click here to type directly on the kneeboard...",
      syntaxTagsHtml: "<code title=\"Section heading at line start\"># Title</code><code title=\"Make text bold\">**bold**</code><code title=\"Color text red\">[r:red]</code><code title=\"Color text blue\">[b:blue]</code><code title=\"Color text green\">[v:green]</code><code title=\"Center line or image\">[c] center</code><code title=\"Align right\">[d] right</code><code title=\"Text and image side by side in 2 blocks\">text | [img:id]</code>",
      sheetTargetBadgeTitle: "Target DCS folder where the PNG will be saved (GLOBAL = all aircraft)",
      colLeft: "Left column",
      colSingle: "Content",
      colRight: "Right column",
      noImageTitle: "No image loaded for this kneeboard",
      noImageHint: "Press <strong>Ctrl+V</strong> to paste a screenshot, drag &amp; drop a file here, or import an image below.",
      btnChooseImageHere: "Import an image",
      chooseImageHereTitle: "Select an image from your computer for this kneeboard",
      btnReplaceImage: "Replace image",
      replaceImageTitle: "Replace this kneeboard's image",
      imageBgTitle: "Margin background color for 1024 × 1536 export",
      imageMetaTitle: "Source dimensions and rendered fit inside the 1024 × 1536 PNG page",
      labelBg: "Background:",
      kbCounterTitle: "Number of enabled kneeboards (KB checked) out of total",
      searchPlaceholder: "Filter by name or folder...",
      searchTitle: "Search by kneeboard name or target folder (e.g., F-16, global)",
      thNameTitle: "Kneeboard name (click any row to open it)",
      thFolderTitle: "Target folder (Global / Aircraft or Map)",
      thKbTitle: "Check to sync to DCS (Aircraft / Global)",
      thZip: "ZIP",
      thZipTitle: "Check to include in SimpleKB-Maps.zip (OvGME)",
      tabAircraftLabel: "Aircraft / Global",
      tabAircraftTitle: "Global and Aircraft kneeboards (synced to Saved Games)",
      tabMapsLabel: "Maps (OvGME)",
      tabMapsTitle: "Map-specific kneeboards (SimpleKB-Maps.zip export for OvGME)",
      badgeTxtTitle: "Text / Visual kneeboard",
      badgeImgTitle: "Image kneeboard",
      kbCheckboxTitle: "Enable / disable automatic PNG export to the DCS folder",
      kbMapZipCheckboxTitle: "Include / exclude in SimpleKB-Maps.zip (OvGME) — unchecking does not delete files directly in C:\\Program Files (update the mod in OvGME)",
      btnSaveJson: "Save .json",
      saveJsonTitle: "Download a full backup of all your kneeboards (.json)",
      btnLoadJson: "Load .json",
      loadJsonTitle: "Restore your kneeboards from a .json file",
      btnSamples: "Samples",
      samplesTitle: "Re-add sample kneeboards",
      buildTitle: "Version and build number",
      helpModalTitle: "User Guide — SimpleKB",
      helpModalSubtitle: "DCS World Kneeboard Manager (1024 × 1536 px PNG export)",
      closeHelpTitle: "Close (Esc)",
      untitled: "Untitled",
      noKneeboard: "No kneeboard",
      kbCounter: "{active}/{total} active",
      kbCounterMaps: "{active}/{total} in .zip",
      emptyTable: "No kneeboards found.",
      emptyTableMaps: "No Map kneeboards yet. Click « New » to create one.",
      folderPlaceholder: "Global (empty)",
      folderPlaceholderMaps: "Pick a map...",
      folderTitle: "Pick or filter a DCS aircraft folder (empty = Global)",
      folderTitleMaps: "Pick or filter a DCS map folder for SimpleKB-Maps.zip",
      folderDropdownToggleTitle: "Show available folders",
      folderSectionAircraft: "Aircraft (Saved Games)",
      folderSectionMaps: "Maps (OvGME .zip)",
      folderGlobalOptionLabel: "Global (Kneeboard root)",
      folderCustomOptionLabel: "+ Custom aircraft folder…",
      folderCustomOptionWithVal: "+ Custom aircraft: « {val} »",
      folderCustomMapOptionLabel: "+ Custom map folder…",
      folderCustomMapOptionWithVal: "+ Custom map: « {val} »",
      folderMoveToMaps: "⇄ Move to Maps (OvGME)",
      folderMoveToAircraft: "⇄ Move to Aircraft / Global",
      folderCustomPlaceholder: "Aircraft folder (e.g., Su-25T)...",
      folderCustomMapPlaceholder: "Map folder (e.g., Syria)...",
      folderNoMatch: "No matching preset folder",
      enableAria: "Enable {name}",
      missingInlineImg: "[Missing image: {id}]",
      imageMeta: "Source: {srcW} × {srcH} px → Output: {fitW} × {fitH} px ({pageW} × {pageH} page)",
      defaultSelectionWord: "text",
      newKbName: "Kneeboard {n}",
      newKbColLeft: "# SECTION 1\nREQ Action\nSELECT Option",
      newKbColRight: "# SECTION 2\nGO Check\nSHOW Status",
      pastedImageName: "Pasted capture",
      pastedInlineImgToast: "Image {tag} inserted into column.",
      errStorageQuota: "localStorage is full: unable to save all images.",
      errLoadImage: "Unable to load image.",
      errNoImage: "This kneeboard contains no image.",
      errPngGen: "Error generating PNG.",
      errReadFile: "Unable to read file.",
      errDcsPerm: "Write permission denied on DCS folder.",
      toastRemovedFromDcs: "Kneeboard removed from DCS: {path}",
      toastWrittenToDcs: "PNG written to DCS: {path}",
      errWriteDcs: "DCS write error ({name}): {msg}",
      errJsonFormat: "Invalid JSON backup format.",
      errJsonEntry: "Invalid entry #{idx} in JSON file.",
      confirmRestoreDcs: "A backup « {file} » ({count} kneeboard(s)) was found in this DCS folder.\n\nDo you want to restore these kneeboards into the editor?",
      toastBackupExported: "Backup exported ({count} kneeboard(s)).",
      confirmLoadJson: "Load {count} kneeboard(s) from « {file} »?\n\nThis will replace the current list in the editor.",
      toastJsonRestored: "{count} kneeboard(s) restored from JSON.",
      toastJsonRestoredNoDcs: "{count} kneeboard(s) restored locally (no DCS folder provided: PNGs not written to DCS).",
      errLoadJson: "Unable to load JSON file: {msg}",
      errNoDirPicker: "Your browser does not support showDirectoryPicker. Use Chrome or Edge (HTTPS / localhost).",
      toastDcsLinkedRestored: "Folder « {label} » linked — backup restored and {count} PNG(s) synced.",
      toastDcsLinkedSynced: "Folder « {label} » linked — {count} active kneeboard(s) and {file} synced.",
      toastDcsLinkedOnly: "Folder « {label} » linked ({file} saved).",
      toastDcsReconnected: "Folder « {label} » reconnected — {count} PNG(s) synced.",
      errSavedDcsMissing: "Remembered DCS folder is missing or inaccessible. Please pick it again.",
      errOpenDir: "Unable to open folder: {msg}",
      toastKbEnabledNoDcs: "« {name} » enabled locally, but no DCS folder provided: no PNG written to DCS.",
      toastKbCreated: "New kneeboard created.",
      toastSavedWithDcs: "« {name} » saved (local + {file}).",
      toastSavedLocalActiveNoDcs: "« {name} » saved in browser only (no DCS folder provided — PNG not written to DCS).",
      toastMapIncludedZip: "« {name} » included in SimpleKB-Maps.zip (click Export .zip for OvGME).",
      toastMapExcludedZip: "« {name} » excluded from SimpleKB-Maps.zip — disable/update the mod in OvGME to remove it from DCS.",
      toastMapSavedZip: "« {name} » saved (included in SimpleKB-Maps.zip for OvGME).",
      btnMapsZipShort: "Maps .zip",
      btnMapsTuto: "Guide",
      mapsTutoTitle: "Open the OvGME tutorial (download link & how to update Map kneeboards)",
      ovgmeModalTitle: "OvGME Tutorial — Map Kneeboards",
      ovgmeModalSubtitle: "Install and update terrain kneeboards in DCS World",
      ovgmeModalHtml: `
        <div class="ovgme-links-bar">
          <strong>Download OvGME:</strong>
          <a href="https://github.com/Have-Purple/ovgme/releases" target="_blank" rel="noopener noreferrer">Official GitHub</a>
          <span>•</span>
          <a href="https://github.com/jweisner/ovgme/releases" target="_blank" rel="noopener noreferrer">Mirror</a>
          <span>•</span>
          <a href="https://wiki.hoggitworld.com/view/OVGME" target="_blank" rel="noopener noreferrer">Hoggit Wiki Guide</a>
        </div>
        <section class="help-section">
          <h3>1. One-time OvGME setup</h3>
          <ol>
            <li>Run <strong>OvGME as Administrator</strong> (needed when DCS is in <code>C:\\Program Files</code>).</li>
            <li>Create a dedicated config (<em>Config → New</em>):
              <ul>
                <li><strong>Configuration title</strong>: e.g., <code>DCS Install (Maps)</code></li>
                <li><strong>Root folder</strong>: your DCS install folder (e.g., <code>C:\\Program Files\\Eagle Dynamics\\DCS World</code>)</li>
                <li><strong>Mods folder</strong>: a separate folder for your mod zips (e.g., <code>C:\\DCS-Mods\\MainFolder</code>)</li>
              </ul>
            </li>
          </ol>
        </section>
        <section class="help-section">
          <h3>2. Install Map kneeboards</h3>
          <ol>
            <li>In SimpleKB, select a map in <strong>Target Folder</strong> (e.g., <code>map:Syria</code>) and check its <strong>ZIP</strong> box.</li>
            <li>Click <strong>Maps .zip</strong> to download <code>SimpleKB-Maps.zip</code> (keep exact filename without <code>(1)</code>).</li>
            <li>Put <code>SimpleKB-Maps.zip</code> in your OvGME <em>Mods folder</em>, click <strong>Refresh</strong>, then <strong>Enable</strong>.</li>
          </ol>
        </section>
        <section class="help-section">
          <h3>3. Update, edit, or remove kneeboards</h3>
          <ol>
            <li>In <strong>OvGME</strong>, click <strong>Disable</strong> on <code>SimpleKB-Maps</code> first (removes old PNGs cleanly).</li>
            <li>In <strong>SimpleKB</strong>, edit your sheets or uncheck removed ones, then click <strong>Maps .zip</strong> again.</li>
            <li>Replace the old <code>SimpleKB-Maps.zip</code> in your OvGME <em>Mods folder</em>, click <strong>Refresh</strong>, then <strong>Enable</strong>.</li>
          </ol>
        </section>
        <div class="ovgme-tip">
          <strong>Tip:</strong> always disable <code>SimpleKB-Maps</code> in OvGME before updating or repairing DCS World, then re-enable afterward.
        </div>
      `,
      exportMapsZipTitle: "Download SimpleKB-Maps.zip as an OvGME Mod-Archive (SimpleKB-Maps\\Mods\\terrains\\<Map>\\Kneeboard\\*.png)",
      btnExportMapsZipAction: "Export .zip",
      toastNoMapKneeboardsToExport: "No active Map kneeboard to export (pick a map in Target Folder).",
      toastMapsZipExported: "SimpleKB-Maps.zip exported ({count} kneeboard(s)) for OvGME (keep exact filename « SimpleKB-Maps.zip »).",
      toastSavedLocal: "« {name} » saved in browser (no DCS folder linked).",
      toastDeleted: "« {name} » moved to trash.",
      toastRestoredNoDcs: "« {name} » restored locally (no DCS folder provided: PNG not written to DCS).",
      toastPngExported: "PNG exported: {file}",
      toastImageLoaded: "Image loaded into « {name} ».",
      warnInvalidImageFile: "Please select a valid image file (PNG, JPG, WebP...).",
      toastOneImageCreated: "1 image kneeboard created.",
      toastManyImagesCreated: "{count} image kneeboards created.",
      infoUseCtrlV: "Press Ctrl+V directly to paste your image.",
      warnNoClipboardImg: "No image found in clipboard.",
      infoClipboardBlocked: "Clipboard access blocked: press Ctrl+V directly.",
      confirmResetSamples: "Re-add sample kneeboards (Viacom Commands, Hornet Quick Start, Viper BVR)?",
      toastSamplesAdded: "Sample kneeboards added.",
      helpModalHtml: `
        <section class="help-section">
          <h3>1. Link your DCS folder</h3>
          <ul>
            <li><strong>Aircraft &amp; Global — <code>DCS Folder</code></strong>: select your local user folder (typically <code>Saved Games\\DCS</code> or <code>Saved Games\\DCS.openbeta</code>) — requires <strong>Chrome</strong> or <strong>Edge</strong>. The <code>Kneeboard</code> subfolder is automatically used or created.</li>
            <li>Check the <strong>KB</strong> box (or click <strong>Save</strong> / <code>Ctrl+S</code>) to sync Global / Aircraft kneeboards into <code>Saved Games\\...\\Kneeboard</code>.</li>
            <li><strong>Maps — <code>Maps .zip</code> (OvGME)</strong>: Map kneeboards (<code>map:Syria</code>, <code>map:Caucasus</code>…) export via <code>SimpleKB-Maps.zip</code> (<button type="button" class="help-inline-link-btn" data-open-ovgme="1">open dedicated OvGME tutorial</button>).</li>
          </ul>
        </section>
        <section class="help-section">
          <h3>2. Edit a Text / Visual Kneeboard (1 or 2 columns)</h3>
          <ul>
            <li><strong>View modes</strong>: edit directly on the sheet in <strong>Visual</strong> mode (default), see both side-by-side in <strong>Split</strong> mode, or switch to raw <strong>Text</strong> mode anytime.</li>
            <li><strong>Columns &amp; Sheet</strong>: choose <strong>2 columns</strong> or <strong>1 column</strong>, and <em>Gray paper</em>, <em>Light paper</em>, or <em>Tactical dark</em>.</li>
            <li><strong>Formatting</strong>:
              <ul>
                <li><strong># Title</strong> (or <code># Title</code> at line start) → bold underlined section heading.</li>
                <li><strong>B</strong> (or <code>**text**</code>) → bold text.</li>
                <li><strong>Red</strong>, <strong>Blue</strong>, <strong>Green</strong> (or <code>[r:...]</code>, <code>[b:...]</code>, <code>[v:...]</code>) → inline color highlighting.</li>
                <li>Alignment buttons (or <code>[c] </code> / <code>[d] </code>) → align headings, text, and images (left, center, right).</li>
                <li><strong>Symbol bar</strong>: click to insert <code>→ ← ↑ ↓ ↔ — • ✓ ✕ ° ± × ▲ ▼ ★</code>.</li>
              </ul>
            </li>
            <li><strong>Insert images into a column</strong>: click <strong>+ Image</strong>, press <code>Ctrl+V</code> while your cursor is inside a column, or drag &amp; drop an image file onto a column:
              <ul>
                <li><strong>On an empty line</strong>: standalone image (<code>[img:img-1]</code>).</li>
                <li><strong>On a text line</strong>: the <code>|</code> separator is added automatically (<code>Text | [img:img-1:30%]</code>, or <code>[img:img-1:30%] | Text</code> if the cursor is at the start of the line). All thumbnails line up cleanly; <code>Shift+Enter</code> (or <code>\\</code>) adds a sub-line next to the image, and <code>Enter</code> starts a new line below.</li>
              </ul>
              Hover over any image on the sheet to resize it (<code>−</code>/<code>+</code>), align it, flip left/right (<code>◀</code>/<code>▶</code>), or remove it (<code>✕</code>).
            </li>
          </ul>
        </section>
        <section class="help-section">
          <h3>3. Image Kneeboards (charts, briefings, diagrams)</h3>
          <ul>
            <li><strong>Paste image (<code>Ctrl+V</code>)</strong>: pastes a screenshot from the clipboard (when outside a text column).</li>
            <li><strong>Import image(s)</strong>: select one or more images (PNG, JPG, WebP…) at once — SimpleKB automatically creates one dedicated kneeboard per image.</li>
            <li><strong>Automatic scaling</strong>: the image is scaled up or down proportionally to maximum fit within <code>1024 × 1536</code> px with zero distortion, centered on the chosen <strong>Background</strong> (<em>Black</em> by default, <em>Gray paper</em>, <em>Light paper</em>, or <em>Tactical dark</em>).</li>
          </ul>
        </section>
        <section class="help-section">
          <h3>4. Backup, restore, and shortcuts</h3>
          <ul>
            <li><strong>Auto-save</strong>: your kneeboards and embedded images are saved in browser storage (<code>localStorage</code>) as well as in <code>simplekb-data.json</code> inside your linked <code>Kneeboard</code> folder.</li>
            <li><strong>Save .json / Load .json</strong> (bottom right): export or restore all your kneeboards (text and images) in a portable file.</li>
            <li><strong>Export PNG</strong>: directly downloads the final PNG of the active kneeboard.</li>
          </ul>
          <div class="shortcuts-grid">
            <div class="shortcut-item"><kbd>Ctrl+S</kbd><span>Save / write to DCS</span></div>
            <div class="shortcut-item"><kbd>Ctrl+Z</kbd><span>Undo (or ↶ button)</span></div>
            <div class="shortcut-item"><kbd>Ctrl+Y</kbd> / <kbd>Ctrl+Shift+Z</kbd><span>Redo (or ↷ button)</span></div>
            <div class="shortcut-item"><kbd>Ctrl+V</kbd><span>Paste image</span></div>
            <div class="shortcut-item"><kbd>F1</kbd> / <kbd>Esc</kbd><span>Open / close help</span></div>
          </div>
        </section>`
    }
  };

  const CANVAS_WIDTH = 1024;
  const CANVAS_HEIGHT = 1536;
  const DCS_BACKUP_FILENAME = "simplekb-data.json";

  // ==========================================
  // Fiches d'exemple pour démarrer tout de suite
  // ==========================================
  function createSampleKneeboards() {
    const now = Date.now();
    return [
      {
        id: "sample-viacom",
        name: "Viacom Commands",
        targetFolder: "",
        enabled: true,
        mode: "text",
        sheetTheme: "gray",
        imageBg: "black",
        colLeft: `# ATC / TOUR & TERRAIN
[r:REQ] Takeoff — Demander décollage
[r:REQ] Landing — Demander atterrissage
[r:REQ] Taxi to Runway — Roulage piste
[r:REQ] Startup — Mise en route
[r:SELECT] Tune ATC — Régler fréquence ATC
[r:ABORT] Takeoff — Annuler décollage

# AWACS / OVERLORD
[r:REQ] Bogey Dope — Cap / distance menace
[r:REQ] Picture — Situation tactique globale
[r:REQ] Declare — Identifier contact verrouillé
[r:REQ] Vector to Homeplate — Cap retour base
[r:REQ] Vector to Tanker — Cap ravitailleur

# TANKER (TEXACO / SHELL / ARCO)
[r:REQ] Rejoin — Annoncer approche ravitailleur
[r:REQ] Refuel — Prêt à ravitailler (Precontact)
[r:GO] — Autorisation / Prêt (Clear)
[r:ABORT] — Interrompre ravitaillement`,
        colRight: `# FLIGHT / AILIERS
[r:GO] Trail / Spread / Echelon — Formation
[r:ENGAGE] Bandits — Engager chasseurs
[r:ENGAGE] Ground Targets — Attaquer sol
[r:ENGAGE] My Target — Engager ma cible
[r:HOLD] Position — Maintenir orbite
[r:RTB] — Retour base (Rejoin & Land)
[r:GO] Weapons Free / Weapons Hold

# JESTER / RIO (F-14)
[r:SELECT] Radar Mode TWS / RWS
[r:SELECT] Range 50 / 100 / 200
[r:REQ] Target — Verrouiller cible
[r:SHOW] Map / Marker — Afficher repère

# SUPERCARRIER / MARSHALL
[r:REQ] Inbound — Annoncer arrivée (Case I/III)
[r:REQ] Ball / Clara — Visuel miroir appontage
[r:SELECT] Tower / Marshall — Changer canal
[r:SHOW] Kneeboard — Ouvrir/masquer planchette`,
        imageDataUrl: null,
        writtenLocation: null,
        updatedAt: now - 3000
      },
      {
        id: "sample-hornet",
        name: "Hornet Quick Start",
        targetFolder: "FA-18C_hornet",
        enabled: true,
        mode: "text",
        sheetTheme: "gray",
        imageBg: "black",
        colLeft: `# 1. ALIMENTATION & APU
**BATT SW** → ON
**FIRE TEST** → A & B (vérifier voyants)
**APU SW** → ON (attendre voyant vert READY)
**ENG CRANK** → R (dès 20% N2 : **THROTTLE R** → IDLE)

# 2. MOTEUR GAUCHE & INS
**ENG CRANK** → L (dès 20% N2 : **THROTTLE L** → IDLE)
**BLEED AIR** → NORM (cycle si besoin)
[r:SELECT] **INS KNOB** → GND (ou CV sur porte-avions)
[r:SELECT] **STD HDG** sur AMPCD (alignement rapide ~1m30)
**APU SW** → OFF après stabilisation

# 3. AVIONIQUE & COMMANDES
**DDI L / R & AMPCD** → DAY
**HUD SYM** → ON / **HMD** → ON
**FCS RESET** + **T/O TRIM** (vérifier 12° stab)
**FLAPS** → HALF / **OBOGS** → ON`,
        colRight: `# 4. AVANT ROULAGE
**RADAR** → OPR
**INS** → NAV (ou IFA) dès OK
**EJECTION SEAT** → ARM
**CANOPY** → CLOSE
[r:REQ] Taxi — Demander roulage

# 5. FENCE IN (ENTRÉE ZONE)
**MASTER ARM** → ARM
[r:SELECT] **A/A** ou **A/G** Master Mode
[r:SELECT] **RWR / DISPENSER** → ON / BYPASS
**EXT LIGHTS** → OFF (ou NVG)
**TGP / FLIR** → ON / STBY → A/G
[r:SHOW] **SA PAGE** sur AMPCD
[r:SHOW] **EW PAGE** ou **STORES** sur DDI G

# 6. URGENCES / RAPPEL
[r:GO] **HOOK** → DN (Case I/III uniquement)
[r:HOLD] **BINGO** → Régler carburant mini
[r:ABORT] **Jettison** → [r:SELECT] Stores + PUSH`,
        imageDataUrl: null,
        writtenLocation: null,
        updatedAt: now - 2000
      },
      {
        id: "sample-viper",
        name: "Viper BVR & Weapons",
        targetFolder: "F-16C_50",
        enabled: false,
        mode: "text",
        sheetTheme: "dark",
        imageBg: "black",
        colLeft: `# A-A RADAR & BVR (F-16C)
[r:SELECT] **DOGFIGHT / MRM** (HOTAS)
**FCR** → RWS / TWS (TMS Right court = bascule)
**TMS Up** → Verrouiller cible (STT / BUG)
**TMS Down** → Déverrouiller / Reset
[r:REQ] **IFF Scan** → TMS Left (Interrogateur)
[r:ENGAGE] **AIM-120C** → Maintenir Pitbull (T-timer)

# DATALINK / HSD
**MIDS LVT** → ON (console droite)
[r:SHOW] **HSD** sur MFD Droit
[r:SELECT] **FCR** sur MFD Gauche`,
        colRight: `# A-G / TGP LITENING
[r:SELECT] **A-G** Master Mode
**TGP** → A-G / **LASER ARM** → ARM
**TMS Up** → Point Track / Area Track
**TMS Right** → Area Track
**DMS Down** → SOI vers MFD actif
[r:ENGAGE] **GBU-12** → Maintenir Pickle jusqu'au largage

# CONTRE-MESURES & RWR
**RWR POWER** → ON / **CMDS** → SEMI ou AUTO
**CMS Up** → Lancer programme chaff/flare
**CMS Down** → Consentement AUTO
[r:RTB] **TACAN / ILS** → DED T-ILS (1)`,
        imageDataUrl: null,
        writtenLocation: null,
        updatedAt: now - 1000
      }
    ];
  }

  // ==========================================
  // État applicatif
  // ==========================================
  const MAX_TRASH = 25;

  const state = {
    kneeboards: [],
    trash: [],
    selectedId: null,
    listTab: "aircraft",
    lastSelectedByTab: { aircraft: null, maps: null },
    searchQuery: "",
    textViewMode: "visual",
    activeColSide: "left",
    historyByKb: new Map(),
    dcsDirHandle: null,
    savedDcsHandle: null,
    dcsDisplayLabel: "",
    lang: "fr"
  };

  // ==========================================
  // Références DOM
  // ==========================================
  const el = {
    btnPasteImage: document.getElementById("btnPasteImage"),
    btnImport: document.getElementById("btnImport"),
    fileInput: document.getElementById("fileInput"),
    btnChooseDcsDir: document.getElementById("btnChooseDcsDir"),
    dcsStatus: document.getElementById("dcsStatus"),
    dcsFolderName: document.getElementById("dcsFolderName"),
    dcsSyncNotice: document.getElementById("dcsSyncNotice"),
    dcsSyncNoticeText: document.querySelector("#dcsSyncNotice .dcs-sync-notice-text"),
    btnLinkDcsInline: document.getElementById("btnLinkDcsInline"),
    dcsInstallSyncNotice: document.getElementById("dcsInstallSyncNotice"),
    btnMapsHelpInline: document.getElementById("btnMapsHelpInline"),
    btnExportMapsZipInline: document.getElementById("btnExportMapsZipInline"),
    btnNew: document.getElementById("btnNew"),
    btnSave: document.getElementById("btnSave"),
    btnDelete: document.getElementById("btnDelete"),
    btnExportPng: document.getElementById("btnExportPng"),
    btnHelp: document.getElementById("btnHelp"),
    helpModal: document.getElementById("helpModal"),
    helpModalBody: document.getElementById("helpModalBody"),
    btnCloseHelp: document.getElementById("btnCloseHelp"),
    ovgmeModal: document.getElementById("ovgmeModal"),
    ovgmeModalBody: document.getElementById("ovgmeModalBody"),
    btnCloseOvgme: document.getElementById("btnCloseOvgme"),
    btnLangToggle: document.getElementById("btnLangToggle"),
    langLabel: document.getElementById("langLabel"),
    btnThemeToggle: document.getElementById("btnThemeToggle"),
    themeIcon: document.getElementById("themeIcon"),

    editorNameInput: document.getElementById("editorNameInput"),
    btnModeText: document.getElementById("btnModeText"),
    btnModeImage: document.getElementById("btnModeImage"),
    textToolbar: document.getElementById("textToolbar"),
    btnViewSplit: document.getElementById("btnViewSplit"),
    btnViewEdit: document.getElementById("btnViewEdit"),
    btnViewPreview: document.getElementById("btnViewPreview"),
    columnsCountSelect: document.getElementById("columnsCountSelect"),
    sheetThemeSelect: document.getElementById("sheetThemeSelect"),

    textWorkspace: document.getElementById("textWorkspace"),
    columnsEditor: document.getElementById("columnsEditor"),
    colLeftLabel: document.getElementById("colLeftLabel"),
    colLeftInput: document.getElementById("colLeftInput"),
    colRightInput: document.getElementById("colRightInput"),
    btnInsertInlineImage: document.getElementById("btnInsertInlineImage"),
    inlineImageInput: document.getElementById("inlineImageInput"),
    btnUndo: document.getElementById("btnUndo"),
    btnRedo: document.getElementById("btnRedo"),
    btnFmtHeading: document.getElementById("btnFmtHeading"),
    btnFmtBold: document.getElementById("btnFmtBold"),
    btnAlignLeft: document.getElementById("btnAlignLeft"),
    btnAlignCenter: document.getElementById("btnAlignCenter"),
    btnAlignRight: document.getElementById("btnAlignRight"),
    syntaxTags: document.getElementById("syntaxTags"),
    symbolButtons: document.getElementById("symbolButtons"),
    kneeboardSheet: document.getElementById("kneeboardSheet"),
    sheetColumns: document.getElementById("sheetColumns"),
    sheetPreviewTitle: document.getElementById("sheetPreviewTitle"),
    sheetTargetBadge: document.getElementById("sheetTargetBadge"),
    previewColLeft: document.getElementById("previewColLeft"),
    previewColRight: document.getElementById("previewColRight"),

    imageWorkspace: document.getElementById("imageWorkspace"),
    imageDropzone: document.getElementById("imageDropzone"),
    imagePlaceholder: document.getElementById("imagePlaceholder"),
    btnChooseSingleImage: document.getElementById("btnChooseSingleImage"),
    btnReplaceSingleImage: document.getElementById("btnReplaceSingleImage"),
    singleImageInput: document.getElementById("singleImageInput"),
    imagePreviewWrap: document.getElementById("imagePreviewWrap"),
    imageBgSelect: document.getElementById("imageBgSelect"),
    imageSheetFrame: document.getElementById("imageSheetFrame"),
    imagePreview: document.getElementById("imagePreview"),
    imageMeta: document.getElementById("imageMeta"),

    kbCounter: document.getElementById("kbCounter"),
    btnOpenTrash: document.getElementById("btnOpenTrash"),
    trashCount: document.getElementById("trashCount"),
    btnTabAircraft: document.getElementById("btnTabAircraft"),
    tabAircraftCount: document.getElementById("tabAircraftCount"),
    btnTabMaps: document.getElementById("btnTabMaps"),
    tabMapsCount: document.getElementById("tabMapsCount"),
    thKbCol: document.getElementById("thKbCol"),
    trashModal: document.getElementById("trashModal"),
    trashListBody: document.getElementById("trashListBody"),
    btnEmptyTrash: document.getElementById("btnEmptyTrash"),
    btnCloseTrash: document.getElementById("btnCloseTrash"),
    searchInput: document.getElementById("searchInput"),
    kbTableBody: document.getElementById("kbTableBody"),
    folderDropdownMenu: document.getElementById("folderDropdownMenu"),
    btnExportJson: document.getElementById("btnExportJson"),
    btnImportJson: document.getElementById("btnImportJson"),
    btnExportMapsZip: document.getElementById("btnExportMapsZip"),
    jsonFileInput: document.getElementById("jsonFileInput"),
    btnResetSamples: document.getElementById("btnResetSamples"),
    toastContainer: document.getElementById("toastContainer")
  };

  // ==========================================
  // Utilitaires
  // ==========================================
  const SPECIAL_SYMBOLS = [
    { char: "→", fr: "Flèche droite (→)", en: "Right arrow (→)" },
    { char: "←", fr: "Flèche gauche (←)", en: "Left arrow (←)" },
    { char: "↑", fr: "Flèche haut (↑)", en: "Up arrow (↑)" },
    { char: "↓", fr: "Flèche bas (↓)", en: "Down arrow (↓)" },
    { char: "↔", fr: "Double flèche (↔)", en: "Left-right arrow (↔)" },
    { char: "—", fr: "Tiret cadratin (—)", en: "Em dash (—)" },
    { char: "•", fr: "Puce (•)", en: "Bullet point (•)" },
    { char: "✓", fr: "Coche (✓)", en: "Checkmark (✓)" },
    { char: "✕", fr: "Croix (✕)", en: "Cross mark (✕)" },
    { char: "°", fr: "Degré (°)", en: "Degree (°)" },
    { char: "±", fr: "Plus ou moins (±)", en: "Plus-minus (±)" },
    { char: "×", fr: "Multiplication (×)", en: "Multiply (×)" },
    { char: "▲", fr: "Triangle haut (▲)", en: "Up triangle (▲)" },
    { char: "▼", fr: "Triangle bas (▼)", en: "Down triangle (▼)" },
    { char: "★", fr: "Étoile (★)", en: "Star (★)" }
  ];

  function renderSymbolButtons() {
    if (!el.symbolButtons) return;
    const isDisabled = !getSelectedKneeboard();
    el.symbolButtons.innerHTML = "";
    for (const item of SPECIAL_SYMBOLS) {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "sym-btn";
      btn.textContent = item.char;
      btn.title = state.lang === "en" ? item.en : item.fr;
      btn.setAttribute("aria-label", btn.title);
      btn.disabled = isDisabled;
      btn.addEventListener("click", () => insertTextInEditor(item.char));
      el.symbolButtons.appendChild(btn);
    }
  }

  function t(key, vars = {}) {
    const dict = I18N[state.lang] || I18N.fr;
    let str = dict[key] !== undefined ? dict[key] : (I18N.fr[key] ?? key);
    for (const [k, v] of Object.entries(vars)) {
      str = str.replaceAll(`{${k}}`, String(v));
    }
    return str;
  }

  function detectBrowserLanguage() {
    const primary =
      (Array.isArray(navigator.languages) && navigator.languages[0]) ||
      navigator.language ||
      "";
    return primary.toLowerCase().startsWith("fr") ? "fr" : "en";
  }

  function applyLanguage(lang, rerender = true, persist = true) {
    state.lang = lang === "en" ? "en" : "fr";
    if (persist) {
      try {
        localStorage.setItem(STORAGE_KEYS.LANG, state.lang);
      } catch {
        // Ignore
      }
    }

    document.documentElement.lang = state.lang;
    document.title = t("docTitle");
    el.langLabel.textContent = state.lang.toUpperCase();
    el.btnLangToggle.title = t("langToggleTitle");

    document.querySelectorAll("[data-i18n]").forEach((node) => {
      node.textContent = t(node.dataset.i18n);
    });
    document.querySelectorAll("[data-i18n-html]").forEach((node) => {
      node.innerHTML = t(node.dataset.i18nHtml);
    });
    document.querySelectorAll("[data-i18n-title]").forEach((node) => {
      node.title = t(node.dataset.i18nTitle);
    });
    document.querySelectorAll("[data-i18n-placeholder]").forEach((node) => {
      node.placeholder = t(node.dataset.i18nPlaceholder);
    });

    el.btnFmtBold.innerHTML = `<strong>${t("boldBtnLetter")}</strong>`;
    el.syntaxTags.innerHTML = t("syntaxTagsHtml");
    el.helpModalBody.innerHTML = t("helpModalHtml");
    if (el.ovgmeModalBody) {
      el.ovgmeModalBody.innerHTML = t("ovgmeModalHtml");
    }
    el.previewColLeft.dataset.placeholder = t("visualColPlaceholder");
    el.previewColRight.dataset.placeholder = t("visualColPlaceholder");
    renderSymbolButtons();

    if (rerender) {
      updateDcsStatusUi();
      renderTable();
      renderEditor();
      if (!el.trashModal.classList.contains("hidden")) {
        renderTrashModal();
      }
    }
  }

  function initLanguage() {
    const saved = localStorage.getItem(STORAGE_KEYS.LANG);
    const initialLang = saved === "fr" || saved === "en" ? saved : detectBrowserLanguage();
    applyLanguage(initialLang, false, false);
  }

  function createId() {
    return "kb-" + Date.now().toString(36) + "-" + Math.random().toString(36).slice(2, 7);
  }

  function showToast(message, type = "info", action = null) {
    const toast = document.createElement("div");
    toast.className = `toast ${type}`;

    const textSpan = document.createElement("span");
    textSpan.textContent = message;
    toast.appendChild(textSpan);

    let dismissed = false;
    const dismiss = () => {
      if (dismissed) return;
      dismissed = true;
      toast.style.opacity = "0";
      toast.style.transform = "translateY(6px)";
      toast.style.transition = "opacity 0.2s ease, transform 0.2s ease";
      setTimeout(() => toast.remove(), 220);
    };

    if (action && typeof action.onClick === "function") {
      const actionBtn = document.createElement("button");
      actionBtn.type = "button";
      actionBtn.className = "toast-action-btn";
      actionBtn.textContent = action.label || t("btnUndoAction");
      actionBtn.addEventListener("click", () => {
        dismiss();
        action.onClick();
      });
      toast.appendChild(actionBtn);
    }

    el.toastContainer.appendChild(toast);
    setTimeout(dismiss, action ? 6000 : 3200);
  }

  function sanitizeFileName(name) {
    const cleaned = (name || "kneeboard")
      .trim()
      .replace(/[<>:"/\\|?*\x00-\x1f]/g, "_")
      .replace(/\s+/g, " ")
      .replace(/\.+$/, "");
    return (cleaned || "kneeboard") + ".png";
  }

  function sanitizeFolderPath(folder) {
    return (folder || "")
      .trim()
      .replace(/^[\\/]+|[\\/]+$/g, "")
      .replace(/[<>:"|?*\x00-\x1f]/g, "_");
  }

  const MAP_TARGET_PREFIX = "map:";

  function isMapTargetFolder(folder) {
    return typeof folder === "string" && folder.trim().toLowerCase().startsWith(MAP_TARGET_PREFIX);
  }

  function getMapFolderName(folder) {
    if (!isMapTargetFolder(folder)) return "";
    return sanitizeFolderPath(folder.trim().slice(MAP_TARGET_PREFIX.length)).split(/[\\/]+/)[0] || "";
  }

  function normalizeTargetFolderInput(raw, forceMap = false) {
    const trimmed = (raw || "").trim();
    if (!trimmed) return "";
    if (forceMap || isMapTargetFolder(trimmed)) {
      const mapName = isMapTargetFolder(trimmed)
        ? getMapFolderName(trimmed)
        : sanitizeFolderPath(trimmed).split(/[\\/]+/)[0] || "";
      return mapName ? `${MAP_TARGET_PREFIX}${mapName}` : "";
    }
    return sanitizeFolderPath(trimmed);
  }

  function formatTargetBadge(folder) {
    if (isMapTargetFolder(folder)) {
      const mapName = getMapFolderName(folder);
      return mapName ? `MAP · ${mapName.toUpperCase()}` : "MAP";
    }
    return (folder || "GLOBAL").toUpperCase();
  }

  function getSelectedKneeboard() {
    return state.kneeboards.find((kb) => kb.id === state.selectedId) || null;
  }

  // ==========================================
  // Historique Annuler / Rétablir (Ctrl+Z / Ctrl+Y)
  // ==========================================
  const MAX_HISTORY = 80;
  const TYPING_COALESCE_MS = 450;

  function captureSnapshot(kb) {
    const activeEl = document.activeElement;
    let activeField = null;
    let selStart = 0;
    let selEnd = 0;
    if (activeEl === el.colLeftInput) activeField = "colLeft";
    else if (activeEl === el.colRightInput) activeField = "colRight";
    else if (activeEl === el.editorNameInput) activeField = "name";
    if (activeField && typeof activeEl.selectionStart === "number") {
      selStart = activeEl.selectionStart;
      selEnd = activeEl.selectionEnd;
    }

    return {
      name: kb.name || "",
      colLeft: kb.colLeft || "",
      colRight: kb.colRight || "",
      columns: kb.columns === 1 ? 1 : 2,
      sheetTheme: kb.sheetTheme || "gray",
      imageBg: kb.imageBg || "black",
      mode: kb.mode === "image" ? "image" : "text",
      imageDataUrl: kb.imageDataUrl || null,
      inlineImages: kb.inlineImages ? { ...kb.inlineImages } : {},
      activeField,
      selStart,
      selEnd
    };
  }

  function ensureKbHistory(kb) {
    if (!kb) return null;
    let entry = state.historyByKb.get(kb.id);
    if (!entry) {
      entry = {
        undo: [],
        redo: [],
        head: captureSnapshot(kb),
        lastTypeAt: 0,
        lastTypeField: null
      };
      state.historyByKb.set(kb.id, entry);
    }
    return entry;
  }

  function syncHistoryHead(kb) {
    const entry = ensureKbHistory(kb);
    if (entry) {
      entry.head = captureSnapshot(kb);
    }
  }

  function recordDiscreteChange(kb) {
    if (!kb) return;
    const entry = ensureKbHistory(kb);
    entry.undo.push(captureSnapshot(kb));
    if (entry.undo.length > MAX_HISTORY) {
      entry.undo.shift();
    }
    entry.redo = [];
    entry.lastTypeAt = 0;
    entry.lastTypeField = null;
    updateUndoRedoButtons();
  }

  function recordTypingChange(kb, fieldName) {
    if (!kb) return;
    const entry = ensureKbHistory(kb);
    const now = Date.now();
    if (!entry.lastTypeAt || entry.lastTypeField !== fieldName || now - entry.lastTypeAt > TYPING_COALESCE_MS) {
      entry.undo.push(entry.head);
      if (entry.undo.length > MAX_HISTORY) {
        entry.undo.shift();
      }
      entry.redo = [];
    }
    entry.lastTypeAt = now;
    entry.lastTypeField = fieldName;
    entry.head = captureSnapshot(kb);
    updateUndoRedoButtons();
  }

  function applySnapshot(kb, snap) {
    kb.name = snap.name;
    kb.colLeft = snap.colLeft;
    kb.colRight = snap.colRight;
    kb.columns = snap.columns === 1 ? 1 : 2;
    kb.sheetTheme = snap.sheetTheme;
    kb.imageBg = snap.imageBg;
    kb.mode = snap.mode;
    kb.imageDataUrl = snap.imageDataUrl;
    kb.inlineImages = snap.inlineImages ? { ...snap.inlineImages } : {};
    kb.updatedAt = Date.now();

    saveState();
    renderTable();
    renderEditor();

    let targetInput = null;
    if (snap.activeField === "name") {
      targetInput = el.editorNameInput;
    } else if (state.textViewMode !== "visual" && kb.mode === "text") {
      if (snap.activeField === "colLeft") targetInput = el.colLeftInput;
      else if (snap.activeField === "colRight" && kb.columns !== 1) targetInput = el.colRightInput;
    }

    if (targetInput) {
      targetInput.focus();
      const maxLen = targetInput.value.length;
      const start = Math.min(snap.selStart ?? maxLen, maxLen);
      const end = Math.min(snap.selEnd ?? start, maxLen);
      targetInput.setSelectionRange(start, end);
    } else if (state.textViewMode === "visual" && kb.mode === "text") {
      const targetVisual =
        snap.activeField === "colRight" && kb.columns !== 1 ? el.previewColRight : el.previewColLeft;
      targetVisual.focus();
    }
  }

  function updateUndoRedoButtons() {
    const kb = getSelectedKneeboard();
    const entry = kb ? state.historyByKb.get(kb.id) : null;
    el.btnUndo.disabled = !entry || entry.undo.length === 0;
    el.btnRedo.disabled = !entry || entry.redo.length === 0;
  }

  function undoCurrentKneeboard() {
    const kb = getSelectedKneeboard();
    if (!kb) return;
    const entry = ensureKbHistory(kb);
    if (entry.undo.length === 0) return;

    const snap = entry.undo.pop();
    entry.redo.push(captureSnapshot(kb));
    applySnapshot(kb, snap);
    entry.head = captureSnapshot(kb);
    entry.lastTypeAt = 0;
    entry.lastTypeField = null;
    updateUndoRedoButtons();
  }

  function redoCurrentKneeboard() {
    const kb = getSelectedKneeboard();
    if (!kb) return;
    const entry = ensureKbHistory(kb);
    if (entry.redo.length === 0) return;

    const snap = entry.redo.pop();
    entry.undo.push(captureSnapshot(kb));
    applySnapshot(kb, snap);
    entry.head = captureSnapshot(kb);
    entry.lastTypeAt = 0;
    entry.lastTypeField = null;
    updateUndoRedoButtons();
  }

  // ==========================================
  // Persistance localStorage
  // ==========================================
  function loadState() {
    try {
      const initialized = localStorage.getItem(STORAGE_KEYS.INITIALIZED);
      const savedKbs = localStorage.getItem(STORAGE_KEYS.KNEEBOARDS);
      const savedTrash = localStorage.getItem(STORAGE_KEYS.TRASH);
      const savedSelected = localStorage.getItem(STORAGE_KEYS.SELECTED_ID);
      const savedTab = localStorage.getItem(STORAGE_KEYS.LIST_TAB);
      state.listTab = savedTab === "maps" ? "maps" : "aircraft";

      if (!initialized) {
        state.kneeboards = [];
        state.trash = [];
        state.selectedId = null;
        localStorage.setItem(STORAGE_KEYS.INITIALIZED, "1");
        saveState();
      } else {
        state.kneeboards = savedKbs ? JSON.parse(savedKbs) : [];
        state.trash = savedTrash ? JSON.parse(savedTrash) : [];
        if (!Array.isArray(state.trash)) state.trash = [];
        if (savedSelected && state.kneeboards.some((k) => k.id === savedSelected)) {
          state.selectedId = savedSelected;
          const sel = getSelectedKneeboard();
          if (sel) {
            state.listTab = getKbListScope(sel);
            rememberSelectedForTab(sel);
          }
        } else {
          const inTab = state.kneeboards.find((k) => getKbListScope(k) === state.listTab);
          const fallback = inTab || state.kneeboards[0] || null;
          state.selectedId = fallback?.id || null;
          if (fallback) {
            state.listTab = getKbListScope(fallback);
            rememberSelectedForTab(fallback);
          }
        }
      }
    } catch {
      state.kneeboards = [];
      state.trash = [];
      state.selectedId = null;
    }
  }

  function saveState() {
    try {
      localStorage.setItem(STORAGE_KEYS.KNEEBOARDS, JSON.stringify(state.kneeboards));
      if (state.selectedId) {
        localStorage.setItem(STORAGE_KEYS.SELECTED_ID, state.selectedId);
      } else {
        localStorage.removeItem(STORAGE_KEYS.SELECTED_ID);
      }
    } catch {
      showToast(t("errStorageQuota"), "warning");
      return;
    }
    try {
      localStorage.setItem(STORAGE_KEYS.TRASH, JSON.stringify(state.trash.slice(0, MAX_TRASH)));
    } catch {
      // Si localStorage manque de place, on réduit l'historique de corbeille
      while (state.trash.length > 0) {
        state.trash.pop();
        try {
          localStorage.setItem(STORAGE_KEYS.TRASH, JSON.stringify(state.trash));
          break;
        } catch {
          // Continue à purger la plus ancienne entrée
        }
      }
    }
  }

  // ==========================================
  // Thème de l'application (Mode sombre / clair)
  // ==========================================
  function initTheme() {
    const saved = localStorage.getItem(STORAGE_KEYS.THEME) || "dark";
    applyAppTheme(saved);
  }

  function applyAppTheme(theme) {
    document.documentElement.setAttribute("data-theme", theme);
    localStorage.setItem(STORAGE_KEYS.THEME, theme);
    if (theme === "dark") {
      el.themeIcon.innerHTML = `
        <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
          <circle cx="12" cy="12" r="5"></circle>
          <line x1="12" y1="1" x2="12" y2="3"></line><line x1="12" y1="21" x2="12" y2="23"></line>
          <line x1="4.22" y1="4.22" x2="5.64" y2="5.64"></line><line x1="18.36" y1="18.36" x2="19.78" y2="19.78"></line>
          <line x1="1" y1="12" x2="3" y2="12"></line><line x1="21" y1="12" x2="23" y2="12"></line>
          <line x1="4.22" y1="19.78" x2="5.64" y2="18.36"></line><line x1="18.36" y1="5.64" x2="19.78" y2="4.22"></line>
        </svg>`;
    } else {
      el.themeIcon.innerHTML = `
        <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
          <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"></path>
        </svg>`;
    }
  }

  // ==========================================
  // Parseur texte 2 colonnes (Titres gras + Mots-clés & balises couleur)
  // ==========================================
  const INLINE_COLOR_MAP = {
    r: "red",
    rouge: "red",
    red: "red",
    b: "blue",
    bleu: "blue",
    blue: "blue",
    v: "green",
    vert: "green",
    g: "green",
    green: "green"
  };

  const INLINE_TOKEN_RE =
    /(\[img:[a-zA-Z0-9_-]+(?::\d{1,3}%?)?\]|\*\*[^*]+\*\*|\[(?:r|rouge|red|b|bleu|blue|v|vert|g|green):[^\]]+\])/gi;
  const INLINE_IMG_TAG_RE = /^\[img:([a-zA-Z0-9_-]+)(?::(\d{1,3})%?)?\]$/i;
  const INLINE_IMG_GLOBAL_RE = /\[img:([a-zA-Z0-9_-]+)(?::(\d{1,3})%?)?\]/gi;

  function clampScalePct(rawPct) {
    if (rawPct === undefined || rawPct === null || rawPct === "") return 100;
    const parsed = parseInt(rawPct, 10);
    return Math.max(5, Math.min(100, Number.isFinite(parsed) ? parsed : 100));
  }

  function tokenizeInline(text) {
    const segments = [];
    const inlineParts = text.split(INLINE_TOKEN_RE);

    for (const part of inlineParts) {
      if (!part) continue;

      const imgMatch = part.match(INLINE_IMG_TAG_RE);
      if (imgMatch) {
        segments.push({
          type: "image",
          id: imgMatch[1],
          scalePct: clampScalePct(imgMatch[2])
        });
        continue;
      }

      if (part.startsWith("**") && part.length > 4 && part.endsWith("**")) {
        segments.push({ text: part.slice(2, -2), bold: true, color: null });
        continue;
      }

      const tagMatch = part.match(/^\[(r|rouge|red|b|bleu|blue|v|vert|g|green):([^\]]+)\]$/i);
      if (tagMatch) {
        const tagColor = INLINE_COLOR_MAP[tagMatch[1].toLowerCase()] || null;
        segments.push({ text: tagMatch[2], bold: true, color: tagColor });
        continue;
      }

      segments.push({ text: part, bold: false, color: null });
    }
    return segments;
  }

  const ALIGN_PREFIX_RE = /^\[(c|center|d|right|g|left)\]\s*(.*)$/i;

  function extractLineAlignment(trimmedLine) {
    const match = trimmedLine.match(ALIGN_PREFIX_RE);
    if (!match) {
      return { align: "left", content: trimmedLine };
    }
    const token = match[1].toLowerCase();
    const align =
      token === "c" || token === "center"
        ? "center"
        : token === "d" || token === "right"
          ? "right"
          : "left";
    return { align, content: match[2].trimStart() };
  }

  function formatAlignedContent(content, align) {
    const prefix = align === "center" ? "[c] " : align === "right" ? "[d] " : "";
    return prefix + content;
  }

  const SPLIT_ROW_RIGHT_RE = /^(.*?)\s*\|\s*(\[img:([a-zA-Z0-9_-]+)(?::(\d{1,3})%?)?\])$/i;
  const SPLIT_ROW_LEFT_RE = /^(\[img:([a-zA-Z0-9_-]+)(?::(\d{1,3})%?)?\])\s*\|\s*(.+)$/i;
  const SPLIT_ROW_DEFAULT_PCT = 30;
  const SPLIT_ROW_MIN_PCT = 15;
  const SPLIT_ROW_MAX_PCT = 75;

  function clampSplitScalePct(rawPct) {
    if (rawPct === undefined || rawPct === null || rawPct === "") return SPLIT_ROW_DEFAULT_PCT;
    const parsed = parseInt(rawPct, 10);
    return Math.max(
      SPLIT_ROW_MIN_PCT,
      Math.min(SPLIT_ROW_MAX_PCT, Number.isFinite(parsed) ? parsed : SPLIT_ROW_DEFAULT_PCT)
    );
  }

  function matchSplitRowContent(content) {
    const rightMatch = content.match(SPLIT_ROW_RIGHT_RE);
    if (rightMatch && rightMatch[1].trim()) {
      return {
        imageSide: "right",
        textRaw: rightMatch[1].trim(),
        imgId: rightMatch[3],
        scalePct: clampSplitScalePct(rightMatch[4])
      };
    }
    const leftMatch = content.match(SPLIT_ROW_LEFT_RE);
    if (leftMatch && leftMatch[4].trim()) {
      return {
        imageSide: "left",
        textRaw: leftMatch[4].trim(),
        imgId: leftMatch[2],
        scalePct: clampSplitScalePct(leftMatch[3])
      };
    }
    return null;
  }

  function parseColumnLines(rawText) {
    const lines = (rawText || "").split(/\r?\n/);
    return lines.map((line) => {
      const trimmed = line.trim();
      if (!trimmed) {
        return { type: "spacer" };
      }
      const { align, content } = extractLineAlignment(trimmed);
      if (!content) {
        return { type: "spacer" };
      }
      const imgMatch = content.match(INLINE_IMG_TAG_RE);
      if (imgMatch) {
        return {
          type: "image",
          align,
          id: imgMatch[1],
          scalePct: clampScalePct(imgMatch[2])
        };
      }
      const headingMatch = content.match(/^#{1,3}\s+(.+)$/);
      if (headingMatch) {
        return {
          type: "heading",
          align,
          text: headingMatch[1].replace(/\*\*/g, "")
        };
      }
      const splitMatch = matchSplitRowContent(content);
      if (splitMatch) {
        const subLineTexts = splitMatch.textRaw.split(/\\\\|<br\s*\/?>/i);
        return {
          type: "split-row",
          align,
          imageSide: splitMatch.imageSide,
          id: splitMatch.imgId,
          scalePct: splitMatch.scalePct,
          subLines: subLineTexts.map((sub) => tokenizeInline(sub.trim()))
        };
      }
      return {
        type: "line",
        align,
        segments: tokenizeInline(content)
      };
    });
  }

  function commitColumnText(
    kb,
    colSide,
    nextText,
    { renderDom = true, renderTextarea = true, typing = false } = {}
  ) {
    const colName = colSide === "right" ? "colRight" : "colLeft";
    kb[colName] = nextText;
    if (renderTextarea) {
      const inputEl = colSide === "right" ? el.colRightInput : el.colLeftInput;
      if (inputEl.value !== nextText) {
        inputEl.value = nextText;
      }
    }
    if (renderDom) {
      const previewEl = colSide === "right" ? el.previewColRight : el.previewColLeft;
      renderColumnToDom(previewEl, nextText, kb.inlineImages);
    }
    kb.updatedAt = Date.now();
    saveState();
    if (typing) {
      recordTypingChange(kb, colName);
    } else {
      syncHistoryHead(kb);
      updateUndoRedoButtons();
    }
  }

  function updateColumnLineAndRender(kb, colName, lines) {
    commitColumnText(kb, colName === "colRight" ? "right" : "left", lines.join("\n"));
  }

  function getNextScalePct(currentPct, deltaDir, minPct = 5, maxPct = 100) {
    if (minPct >= 15) {
      return deltaDir < 0
        ? Math.max(minPct, currentPct - 5)
        : Math.min(maxPct, currentPct + 5);
    }
    if (deltaDir < 0) {
      const step = currentPct <= 20 ? 5 : 10;
      return Math.max(minPct, currentPct - step);
    }
    const step = currentPct < 20 ? 5 : 10;
    return Math.min(maxPct, currentPct + step);
  }

  function updateInlineImageSize(colName, lineIndex, deltaDir, imgOccurrence = 0) {
    const kb = getSelectedKneeboard();
    if (!kb || kb.mode !== "text") return;
    const raw = colName === "colRight" ? kb.colRight : kb.colLeft;
    const lines = (raw || "").split(/\r?\n/);
    const line = lines[lineIndex];
    if (typeof line !== "string") return;

    const { content } = extractLineAlignment(line.trim());
    const isSplitRow = Boolean(matchSplitRowContent(content));
    const minPct = isSplitRow ? SPLIT_ROW_MIN_PCT : 5;
    const maxPct = isSplitRow ? SPLIT_ROW_MAX_PCT : 100;

    let currentOcc = 0;
    let changed = false;
    const nextLine = line.replace(INLINE_IMG_GLOBAL_RE, (fullMatch, id, rawPct) => {
      if (currentOcc++ !== imgOccurrence) return fullMatch;
      const currentPct = isSplitRow ? clampSplitScalePct(rawPct) : clampScalePct(rawPct);
      const nextPct = getNextScalePct(currentPct, deltaDir, minPct, maxPct);
      if (nextPct === currentPct) return fullMatch;
      changed = true;
      return !isSplitRow && nextPct === 100 ? `[img:${id}]` : `[img:${id}:${nextPct}%]`;
    });

    if (!changed) return;

    recordDiscreteChange(kb);
    lines[lineIndex] = nextLine;
    updateColumnLineAndRender(kb, colName, lines);
  }

  function removeInlineImage(colName, lineIndex, imgOccurrence = 0) {
    const kb = getSelectedKneeboard();
    if (!kb || kb.mode !== "text") return;
    const raw = colName === "colRight" ? kb.colRight : kb.colLeft;
    const lines = (raw || "").split(/\r?\n/);
    const line = lines[lineIndex];
    if (typeof line !== "string") return;

    const { align, content } = extractLineAlignment(line.trim());
    const splitMatch = matchSplitRowContent(content);
    recordDiscreteChange(kb);

    if (splitMatch) {
      const subLines = splitMatch.textRaw
        .split(/\\\\|<br\s*\/?>/i)
        .map((s) => formatAlignedContent(s.trim(), align));
      lines.splice(lineIndex, 1, ...subLines);
    } else if (INLINE_IMG_TAG_RE.test(content)) {
      lines.splice(lineIndex, 1);
    } else {
      let currentOcc = 0;
      const nextLine = line
        .replace(INLINE_IMG_GLOBAL_RE, (fullMatch) => (currentOcc++ === imgOccurrence ? "" : fullMatch))
        .replace(/  +/g, " ")
        .trim();
      lines[lineIndex] = nextLine;
    }

    updateColumnLineAndRender(kb, colName, lines);
  }

  function swapSplitRowSide(colName, lineIndex, nextSide) {
    const kb = getSelectedKneeboard();
    if (!kb || kb.mode !== "text") return;
    const raw = colName === "colRight" ? kb.colRight : kb.colLeft;
    const lines = (raw || "").split(/\r?\n/);
    const line = lines[lineIndex];
    if (typeof line !== "string") return;

    const { align, content } = extractLineAlignment(line.trim());
    const splitMatch = matchSplitRowContent(content);
    if (!splitMatch || splitMatch.imageSide === nextSide) return;

    const imgTag = `[img:${splitMatch.imgId}:${splitMatch.scalePct}%]`;
    const nextContent =
      nextSide === "left" ? `${imgTag} | ${splitMatch.textRaw}` : `${splitMatch.textRaw} | ${imgTag}`;
    recordDiscreteChange(kb);
    lines[lineIndex] = formatAlignedContent(nextContent, align);
    updateColumnLineAndRender(kb, colName, lines);
  }

  function setInlineImageAlignment(colName, lineIndex, nextAlign) {
    const kb = getSelectedKneeboard();
    if (!kb || kb.mode !== "text") return;
    const raw = colName === "colRight" ? kb.colRight : kb.colLeft;
    const lines = (raw || "").split(/\r?\n/);
    const line = lines[lineIndex];
    if (typeof line !== "string") return;

    const { align, content } = extractLineAlignment(line.trim());
    const match = content.match(INLINE_IMG_TAG_RE);
    if (!match || align === nextAlign) return;

    recordDiscreteChange(kb);
    lines[lineIndex] = formatAlignedContent(content, nextAlign);
    updateColumnLineAndRender(kb, colName, lines);
  }

  function createAlignIconSvg(align) {
    const svg = document.createElementNS("http://www.w3.org/2000/svg", "svg");
    svg.setAttribute("width", "10");
    svg.setAttribute("height", "9");
    svg.setAttribute("viewBox", "0 0 14 12");
    svg.setAttribute("aria-hidden", "true");
    const rects =
      align === "center"
        ? [
          [0, 1, 14],
          [2.5, 5, 9],
          [1, 9, 12]
        ]
        : align === "right"
          ? [
            [0, 1, 14],
            [5, 5, 9],
            [2, 9, 12]
          ]
          : [
            [0, 1, 14],
            [0, 5, 9],
            [0, 9, 12]
          ];
    for (const [rx, ry, rw] of rects) {
      const rect = document.createElementNS("http://www.w3.org/2000/svg", "rect");
      rect.setAttribute("x", String(rx));
      rect.setAttribute("y", String(ry));
      rect.setAttribute("width", String(rw));
      rect.setAttribute("height", "2");
      rect.setAttribute("rx", "1");
      rect.setAttribute("fill", "currentColor");
      svg.appendChild(rect);
    }
    return svg;
  }

  function createInlineImageControls({
    colName,
    lineIndex,
    scalePct,
    align,
    imgOccurrence,
    controlMode = "inline",
    imageSide = "right"
  }) {
    const minPct = controlMode === "split" ? SPLIT_ROW_MIN_PCT : 5;
    const maxPct = controlMode === "split" ? SPLIT_ROW_MAX_PCT : 100;
    const controls = document.createElement("div");
    controls.className = "kb-inline-img-controls";
    controls.dataset.kbIgnore = "true";

    const btnMinus = document.createElement("button");
    btnMinus.type = "button";
    btnMinus.className = "kb-img-size-btn";
    btnMinus.textContent = "−";
    btnMinus.title = t("inlineImgSmaller");
    btnMinus.disabled = scalePct <= minPct;
    btnMinus.addEventListener("click", (e) => {
      e.stopPropagation();
      updateInlineImageSize(colName, lineIndex, -1, imgOccurrence);
    });

    const sizeLabel = document.createElement("span");
    sizeLabel.className = "kb-img-size-label";
    sizeLabel.textContent = `${scalePct}%`;

    const btnPlus = document.createElement("button");
    btnPlus.type = "button";
    btnPlus.className = "kb-img-size-btn";
    btnPlus.textContent = "+";
    btnPlus.title = t("inlineImgLarger");
    btnPlus.disabled = scalePct >= maxPct;
    btnPlus.addEventListener("click", (e) => {
      e.stopPropagation();
      updateInlineImageSize(colName, lineIndex, 1, imgOccurrence);
    });

    controls.append(btnMinus, sizeLabel, btnPlus);

    if (controlMode === "block") {
      const sep = document.createElement("span");
      sep.className = "kb-img-ctrl-sep";
      controls.appendChild(sep);

      const alignDefs = [
        { align: "left", titleKey: "alignLeftTitle" },
        { align: "center", titleKey: "alignCenterTitle" },
        { align: "right", titleKey: "alignRightTitle" }
      ];
      for (const def of alignDefs) {
        const alignBtn = document.createElement("button");
        alignBtn.type = "button";
        alignBtn.className = `kb-img-align-btn${align === def.align ? " is-active" : ""}`;
        alignBtn.title = t(def.titleKey);
        alignBtn.appendChild(createAlignIconSvg(def.align));
        alignBtn.addEventListener("click", (e) => {
          e.stopPropagation();
          setInlineImageAlignment(colName, lineIndex, def.align);
        });
        controls.appendChild(alignBtn);
      }
    } else if (controlMode === "split") {
      const sep = document.createElement("span");
      sep.className = "kb-img-ctrl-sep";
      controls.appendChild(sep);

      const sideDefs = [
        { side: "left", label: "◀", titleKey: "splitImgLeftTitle" },
        { side: "right", label: "▶", titleKey: "splitImgRightTitle" }
      ];
      for (const def of sideDefs) {
        const sideBtn = document.createElement("button");
        sideBtn.type = "button";
        sideBtn.className = `kb-img-align-btn${imageSide === def.side ? " is-active" : ""}`;
        sideBtn.textContent = def.label;
        sideBtn.title = t(def.titleKey);
        sideBtn.addEventListener("click", (e) => {
          e.stopPropagation();
          swapSplitRowSide(colName, lineIndex, def.side);
        });
        controls.appendChild(sideBtn);
      }
    }

    const sepRemove = document.createElement("span");
    sepRemove.className = "kb-img-ctrl-sep";
    const btnRemove = document.createElement("button");
    btnRemove.type = "button";
    btnRemove.className = "kb-img-remove-btn";
    btnRemove.textContent = "✕";
    btnRemove.title = t("inlineImgRemove");
    btnRemove.addEventListener("click", (e) => {
      e.stopPropagation();
      removeInlineImage(colName, lineIndex, imgOccurrence);
    });
    controls.append(sepRemove, btnRemove);

    return controls;
  }

  function appendSegmentsToElement(targetEl, segments, colName, lineIndex, align, inlineImages) {
    let imgOccurrence = 0;
    for (const seg of segments) {
      if (seg.type === "image") {
        const occ = imgOccurrence++;
        const src = inlineImages && inlineImages[seg.id];
        if (src) {
          const chipWrap = document.createElement("span");
          chipWrap.className = "kb-inline-chip-wrap";
          chipWrap.contentEditable = "false";
          chipWrap.dataset.imgId = seg.id;
          chipWrap.dataset.scalePct = String(seg.scalePct);
          chipWrap.style.width = `${seg.scalePct}%`;

          const img = document.createElement("img");
          img.className = "kb-inline-chip-img";
          img.src = src;
          img.alt = `Image ${seg.id}`;

          const controls = createInlineImageControls({
            colName,
            lineIndex,
            scalePct: seg.scalePct,
            align,
            imgOccurrence: occ,
            controlMode: "inline"
          });

          chipWrap.append(img, controls);
          targetEl.appendChild(chipWrap);
        } else {
          const missing = document.createElement("span");
          missing.className = "kb-inline-img-missing";
          missing.textContent = t("missingInlineImg", { id: seg.id });
          targetEl.appendChild(missing);
        }
      } else if (seg.color) {
        const span = document.createElement("span");
        span.className = `kw-${seg.color}`;
        span.dataset.manualColor = seg.color;
        span.textContent = seg.text;
        targetEl.appendChild(span);
      } else if (seg.bold) {
        const strong = document.createElement("strong");
        strong.textContent = seg.text;
        targetEl.appendChild(strong);
      } else {
        targetEl.appendChild(document.createTextNode(seg.text));
      }
    }
  }

  function renderColumnToDom(container, rawText, inlineImages = {}) {
    container.innerHTML = "";
    const colName = container === el.previewColRight ? "colRight" : "colLeft";
    const parsed = parseColumnLines(rawText);
    if (parsed.length === 1 && parsed[0].type === "spacer") {
      return;
    }
    for (let idx = 0; idx < parsed.length; idx++) {
      const item = parsed[idx];
      if (item.type === "spacer") {
        const spacer = document.createElement("div");
        spacer.className = "kb-spacer";
        spacer.appendChild(document.createElement("br"));
        container.appendChild(spacer);
      } else if (item.type === "image") {
        const src = inlineImages && inlineImages[item.id];
        if (src) {
          const wrap = document.createElement("div");
          wrap.className = "kb-inline-img-wrap";
          wrap.contentEditable = "false";
          wrap.dataset.imgId = item.id;
          wrap.dataset.scalePct = String(item.scalePct);
          wrap.dataset.align = item.align;

          const img = document.createElement("img");
          img.className = `kb-inline-img align-${item.align}`;
          img.src = src;
          img.alt = `Image ${item.id}`;
          img.style.width = `${item.scalePct}%`;

          const controls = createInlineImageControls({
            colName,
            lineIndex: idx,
            scalePct: item.scalePct,
            align: item.align,
            imgOccurrence: 0,
            controlMode: "block"
          });

          wrap.append(img, controls);
          container.appendChild(wrap);
        } else {
          const missing = document.createElement("div");
          missing.className = "kb-inline-img-missing";
          missing.textContent = t("missingInlineImg", { id: item.id });
          container.appendChild(missing);
        }
      } else if (item.type === "split-row") {
        const row = document.createElement("div");
        row.className = "kb-split-row";
        row.dataset.side = item.imageSide;

        const textCol = document.createElement("div");
        textCol.className = `kb-split-text align-${item.align}`;
        for (const subSegs of item.subLines) {
          const subDiv = document.createElement("div");
          subDiv.className = "kb-split-subline";
          if (subSegs.length === 0) {
            subDiv.appendChild(document.createElement("br"));
          } else {
            appendSegmentsToElement(subDiv, subSegs, colName, idx, item.align, inlineImages);
          }
          textCol.appendChild(subDiv);
        }

        const imgCol = document.createElement("div");
        imgCol.className = "kb-split-img-wrap";
        imgCol.contentEditable = "false";
        imgCol.dataset.imgId = item.id;
        imgCol.dataset.scalePct = String(item.scalePct);
        imgCol.style.width = `${item.scalePct}%`;

        const src = inlineImages && inlineImages[item.id];
        if (src) {
          const img = document.createElement("img");
          img.className = "kb-split-img";
          img.src = src;
          img.alt = `Image ${item.id}`;

          const controls = createInlineImageControls({
            colName,
            lineIndex: idx,
            scalePct: item.scalePct,
            align: item.align,
            imgOccurrence: 0,
            controlMode: "split",
            imageSide: item.imageSide
          });

          imgCol.append(img, controls);
        } else {
          const missing = document.createElement("div");
          missing.className = "kb-inline-img-missing";
          missing.textContent = t("missingInlineImg", { id: item.id });
          imgCol.appendChild(missing);
        }

        if (item.imageSide === "left") {
          row.append(imgCol, textCol);
        } else {
          row.append(textCol, imgCol);
        }
        container.appendChild(row);
      } else if (item.type === "heading") {
        const h = document.createElement("div");
        h.className = `kb-section-title align-${item.align}`;
        h.textContent = item.text;
        container.appendChild(h);
      } else {
        const p = document.createElement("div");
        p.className = `kb-line align-${item.align}`;
        appendSegmentsToElement(p, item.segments, colName, idx, item.align, inlineImages);
        container.appendChild(p);
      }
    }
  }

  function getElementAlign(node) {
    if (!node || node.nodeType !== Node.ELEMENT_NODE) return "left";
    if (node.classList.contains("align-center")) return "center";
    if (node.classList.contains("align-right")) return "right";
    return "left";
  }

  function serializeInlineNodes(node) {
    let out = "";
    for (const child of node.childNodes) {
      if (child.nodeType === Node.TEXT_NODE) {
        out += child.nodeValue.replace(/\u200B/g, "");
        continue;
      }
      if (child.nodeType !== Node.ELEMENT_NODE) continue;
      if (child.dataset?.kbIgnore === "true") continue;
      if (child.classList.contains("kb-inline-chip-wrap")) {
        const id = child.dataset.imgId;
        const pct = clampScalePct(child.dataset.scalePct);
        if (id) {
          out += pct === 100 ? `[img:${id}]` : `[img:${id}:${pct}%]`;
        }
        continue;
      }
      if (child.tagName === "BR") continue;

      const inner = serializeInlineNodes(child);
      if (
        child.dataset?.manualColor ||
        child.classList.contains("kw-red") ||
        child.classList.contains("kw-blue") ||
        child.classList.contains("kw-green")
      ) {
        if (!inner) continue;
        const color =
          child.dataset?.manualColor ||
          (child.classList.contains("kw-red")
            ? "red"
            : child.classList.contains("kw-blue")
              ? "blue"
              : "green");
        const code = color === "red" ? "r" : color === "blue" ? "b" : "v";
        out += `[${code}:${inner}]`;
      } else if (child.tagName === "STRONG" || child.tagName === "B") {
        if (inner) out += `**${inner}**`;
      } else {
        out += inner;
      }
    }
    return out;
  }

  function serializeDomColumnToText(container) {
    const lines = [];
    let bareBuffer = "";

    const flushBare = () => {
      if (bareBuffer) {
        lines.push(bareBuffer);
        bareBuffer = "";
      }
    };

    for (const child of container.childNodes) {
      if (child.nodeType === Node.TEXT_NODE) {
        bareBuffer += child.nodeValue.replace(/\u200B/g, "");
        continue;
      }
      if (child.nodeType !== Node.ELEMENT_NODE) continue;

      if (child.tagName === "BR") {
        flushBare();
        lines.push("");
        continue;
      }

      if (
        child.tagName === "SPAN" ||
        child.tagName === "STRONG" ||
        child.tagName === "B" ||
        child.classList.contains("kb-inline-chip-wrap")
      ) {
        const wrapper = document.createDocumentFragment();
        wrapper.appendChild(child.cloneNode(true));
        bareBuffer += serializeInlineNodes(wrapper);
        continue;
      }

      flushBare();

      if (child.classList.contains("kb-inline-img-wrap")) {
        const id = child.dataset.imgId;
        const pct = clampScalePct(child.dataset.scalePct);
        const align = child.dataset.align || getElementAlign(child);
        if (id) {
          lines.push(formatAlignedContent(pct === 100 ? `[img:${id}]` : `[img:${id}:${pct}%]`, align));
        }
        continue;
      }

      if (child.classList.contains("kb-split-row")) {
        const imgWrap = child.querySelector(".kb-split-img-wrap");
        const textCol = child.querySelector(".kb-split-text");
        const side = child.dataset.side || "right";
        const align = getElementAlign(textCol);

        const subTexts = [];
        if (textCol) {
          for (const sub of textCol.childNodes) {
            if (sub.nodeType === Node.TEXT_NODE) {
              const tVal = sub.nodeValue.replace(/\u200B/g, "");
              if (tVal.trim()) subTexts.push(tVal);
            } else if (sub.nodeType === Node.ELEMENT_NODE) {
              subTexts.push(serializeInlineNodes(sub).trim());
            }
          }
        }
        while (subTexts.length > 1 && !subTexts[subTexts.length - 1]) {
          subTexts.pop();
        }
        const joinedText = subTexts.join(" \\\\ ").trim();
        const imgId = imgWrap?.dataset.imgId;
        const pct = clampSplitScalePct(imgWrap?.dataset.scalePct);

        if (imgId && joinedText) {
          const imgTag = `[img:${imgId}:${pct}%]`;
          const rawSplit = side === "left" ? `${imgTag} | ${joinedText}` : `${joinedText} | ${imgTag}`;
          lines.push(formatAlignedContent(rawSplit, align));
        } else if (imgId) {
          lines.push(formatAlignedContent(`[img:${imgId}:${pct}%]`, align));
        } else if (joinedText) {
          lines.push(...subTexts.map((s) => formatAlignedContent(s, align)));
        }
        continue;
      }

      const align = getElementAlign(child);
      if (child.classList.contains("kb-section-title")) {
        const hText = child.textContent.replace(/\u200B/g, "").trim();
        if (hText) {
          lines.push(formatAlignedContent(`# ${hText}`, align));
        } else if (child.dataset.keepEmptyHeading === "1") {
          lines.push(formatAlignedContent("# ", align));
        } else {
          lines.push("");
        }
        continue;
      }

      const lineVal = serializeInlineNodes(child).replace(/\u200B/g, "");
      lines.push(lineVal.trim() ? formatAlignedContent(lineVal, align) : "");
    }

    flushBare();
    return lines.join("\n");
  }

  // ==========================================
  // Rendu PNG haute qualité (Canvas)
  // ==========================================
  function loadImageElement(src) {
    return new Promise((resolve, reject) => {
      const img = new Image();
      img.onload = () => resolve(img);
      img.onerror = () => reject(new Error(t("errLoadImage")));
      img.src = src;
    });
  }

  function wrapStyledSegments(ctx, segments, maxWidth, fontRegular, fontBold, loadedInlineImages) {
    // Découpe chaque segment en mots ou images intégrées tout en préservant les espaces
    const tokens = [];
    for (const seg of segments) {
      if (seg.type === "image") {
        const img = loadedInlineImages?.get(seg.id);
        if (img) {
          const srcW = img.naturalWidth || maxWidth;
          const srcH = img.naturalHeight || maxWidth;
          const drawW = Math.max(8, Math.round(maxWidth * ((seg.scalePct || 100) / 100)));
          const drawH = Math.max(4, Math.round((srcH * drawW) / srcW));
          tokens.push({ kind: "image", img, width: drawW, height: drawH });
        } else {
          tokens.push({
            kind: "text",
            text: t("missingInlineImg", { id: seg.id }),
            bold: false,
            color: null
          });
        }
        continue;
      }

      const pieces = seg.text.split(/(\s+)/);
      for (const piece of pieces) {
        if (piece.length > 0) {
          tokens.push({ kind: "text", text: piece, bold: seg.bold, color: seg.color || null });
        }
      }
    }

    const lines = [];
    let currentLine = [];
    let currentWidth = 0;

    for (const token of tokens) {
      let w;
      let isWhitespace = false;
      if (token.kind === "image") {
        w = token.width;
      } else {
        ctx.font = token.bold ? fontBold : fontRegular;
        w = ctx.measureText(token.text).width;
        isWhitespace = /^\s+$/.test(token.text);
      }

      if (currentLine.length > 0 && currentWidth + w > maxWidth && !isWhitespace) {
        lines.push(currentLine);
        currentLine = [];
        currentWidth = 0;
        if (isWhitespace) continue;
      }

      currentLine.push({ ...token, width: w });
      currentWidth += w;
    }

    if (currentLine.length > 0) {
      lines.push(currentLine);
    }
    return lines;
  }

  function getTokensVisibleWidth(tokens) {
    let lastVisibleIdx = tokens.length - 1;
    while (
      lastVisibleIdx >= 0 &&
      tokens[lastVisibleIdx].kind === "text" &&
      !tokens[lastVisibleIdx].text.trim()
    ) {
      lastVisibleIdx--;
    }
    let total = 0;
    for (let i = 0; i <= lastVisibleIdx; i++) {
      total += tokens[i].width;
    }
    return total;
  }

  function getAlignedStartX(x, colWidth, contentWidth, align) {
    if (align === "center") {
      return x + Math.max(0, (colWidth - contentWidth) / 2);
    }
    if (align === "right") {
      return x + Math.max(0, colWidth - contentWidth);
    }
    return x;
  }

  function drawCanvasColumn(ctx, rawText, x, y, width, maxY, palette, loadedInlineImages) {
    const parsed = parseColumnLines(rawText);
    const fontRegular = '500 18px "Segoe UI", Inter, Arial, sans-serif';
    const fontBold = '700 18px "Segoe UI", Inter, Arial, sans-serif';
    const fontHeading = '800 19px "Segoe UI", Inter, Arial, sans-serif';
    const lineHeight = 25;

    let cursorY = y;
    let isFirst = true;

    for (const item of parsed) {
      if (cursorY > maxY) break;

      if (item.type === "spacer") {
        cursorY += 12;
        continue;
      }

      if (item.type === "image") {
        const img = loadedInlineImages?.get(item.id);
        if (!img) continue;

        const marginX = 6;
        const availW = Math.max(20, width - marginX * 2);
        const availH = maxY - cursorY;
        if (availH < 24) break;

        const srcW = img.naturalWidth || availW;
        const srcH = img.naturalHeight || availW;
        const targetW = Math.max(20, Math.round(availW * ((item.scalePct || 100) / 100)));
        let drawW = targetW;
        let drawH = Math.round((srcH * targetW) / srcW);

        if (drawH > availH) {
          const scaleH = availH / drawH;
          drawH = Math.floor(availH);
          drawW = Math.max(1, Math.round(drawW * scaleH));
        }

        const offsetX =
          item.align === "center"
            ? Math.round((availW - drawW) / 2)
            : item.align === "right"
              ? Math.max(0, availW - drawW)
              : 0;
        if (!isFirst) cursorY += 4;
        isFirst = false;

        ctx.save();
        ctx.imageSmoothingEnabled = true;
        ctx.imageSmoothingQuality = "high";
        ctx.drawImage(img, x + marginX + offsetX, cursorY, drawW, drawH);
        ctx.restore();

        cursorY += drawH + 10;
        continue;
      }

      if (item.type === "split-row") {
        const gap = 14;
        const pct = item.scalePct || SPLIT_ROW_DEFAULT_PCT;
        const imgBoxW = Math.max(40, Math.round((width - gap) * (pct / 100)));
        const textBoxW = Math.max(60, width - gap - imgBoxW);
        const textX = item.imageSide === "left" ? x + imgBoxW + gap : x;
        const imgX = item.imageSide === "left" ? x : x + textBoxW + gap;

        const wrappedTextRows = [];
        for (const subSegs of item.subLines) {
          const rows = wrapStyledSegments(
            ctx,
            subSegs,
            textBoxW,
            fontRegular,
            fontBold,
            loadedInlineImages
          );
          if (rows.length === 0) {
            wrappedTextRows.push([]);
          } else {
            wrappedTextRows.push(...rows);
          }
        }

        const rowLineH = 24;
        const totalTextH = Math.max(rowLineH, wrappedTextRows.length * rowLineH);

        const blockTop = cursorY - 14;
        const availH = maxY - blockTop;
        if (availH < 24) break;

        const img = loadedInlineImages?.get(item.id);
        let drawW = 0;
        let drawH = 0;
        let imgInnerOffsetX = 0;
        if (img) {
          const srcW = img.naturalWidth || imgBoxW;
          const srcH = img.naturalHeight || imgBoxW;
          drawW = imgBoxW;
          drawH = Math.round((srcH * drawW) / srcW);
          if (drawH > availH) {
            const s = availH / drawH;
            drawH = Math.floor(availH);
            drawW = Math.max(1, Math.round(drawW * s));
            imgInnerOffsetX =
              item.imageSide === "left" ? 0 : Math.max(0, imgBoxW - drawW);
          }
        }

        const contentH = Math.max(totalTextH, drawH);
        const blockHeight = contentH + 10;
        const blockCenterY = blockTop + contentH / 2;
        isFirst = false;

        if (img && drawW > 0 && drawH > 0) {
          const imgY = Math.round(blockCenterY - drawH / 2);
          ctx.save();
          ctx.imageSmoothingEnabled = true;
          ctx.imageSmoothingQuality = "high";
          ctx.drawImage(img, imgX + imgInnerOffsetX, imgY, drawW, drawH);
          ctx.strokeStyle = palette.headingLine;
          ctx.lineWidth = 1;
          ctx.strokeRect(imgX + imgInnerOffsetX + 0.5, imgY + 0.5, drawW - 1, drawH - 1);
          ctx.restore();
        }

        const textStartTop = blockCenterY - totalTextH / 2;
        for (let r = 0; r < wrappedTextRows.length; r++) {
          const rowTokens = wrappedTextRows[r];
          const rowBaselineY = Math.round(textStartTop + r * rowLineH + 17);
          let curX = getAlignedStartX(
            textX,
            textBoxW,
            getTokensVisibleWidth(rowTokens),
            item.align
          );
          for (const tok of rowTokens) {
            ctx.font = tok.bold ? fontBold : fontRegular;
            ctx.fillStyle = tok.color ? (palette[tok.color] || palette.text) : palette.text;
            ctx.fillText(tok.text, curX, rowBaselineY);
            curX += tok.width;
          }
        }

        cursorY = blockTop + blockHeight + 16;
        continue;
      }

      if (item.type === "heading") {
        if (!isFirst) cursorY += 12;
        isFirst = false;

        const headingLines = wrapStyledSegments(
          ctx,
          [{ text: item.text.toUpperCase(), bold: true, color: null }],
          width,
          fontHeading,
          fontHeading
        );

        ctx.font = fontHeading;
        ctx.fillStyle = palette.heading;
        for (const hLine of headingLines) {
          if (cursorY > maxY) break;
          let hx = getAlignedStartX(x, width, getTokensVisibleWidth(hLine), item.align);
          for (const tok of hLine) {
            ctx.fillText(tok.text, hx, cursorY);
            hx += tok.width;
          }
          cursorY += 23;
        }

        cursorY -= 16;
        ctx.strokeStyle = palette.headingLine;
        ctx.lineWidth = 1.5;
        ctx.beginPath();
        ctx.moveTo(x, cursorY);
        ctx.lineTo(x + width, cursorY);
        ctx.stroke();

        cursorY += 22;
        continue;
      }

      isFirst = false;
      const wrappedLines = wrapStyledSegments(
        ctx,
        item.segments,
        width,
        fontRegular,
        fontBold,
        loadedInlineImages
      );
      for (const lineTokens of wrappedLines) {
        let maxImgH = 0;
        for (const tok of lineTokens) {
          if (tok.kind === "image" && tok.height > maxImgH) {
            maxImgH = tok.height;
          }
        }

        if (maxImgH === 0) {
          if (cursorY > maxY) break;
          let cursorX = getAlignedStartX(x, width, getTokensVisibleWidth(lineTokens), item.align);
          for (const tok of lineTokens) {
            ctx.font = tok.bold ? fontBold : fontRegular;
            ctx.fillStyle = tok.color ? (palette[tok.color] || palette.text) : palette.text;
            ctx.fillText(tok.text, cursorX, cursorY);
            cursorX += tok.width;
          }
          cursorY += lineHeight;
        } else {
          const rowTop = cursorY - 16;
          const availRowH = maxY - rowTop + 16;
          if (availRowH < 16) break;

          const cappedImgH = Math.min(maxImgH, availRowH);
          const rowHeight = Math.max(lineHeight, cappedImgH + 6);
          const rowCenterY = rowTop + rowHeight / 2;
          const textBaselineY = Math.round(rowCenterY + 6);

          let cursorX = getAlignedStartX(x, width, getTokensVisibleWidth(lineTokens), item.align);
          for (const tok of lineTokens) {
            if (tok.kind === "image") {
              let drawW = tok.width;
              let drawH = tok.height;
              if (drawH > availRowH) {
                const s = availRowH / drawH;
                drawH = Math.floor(availRowH);
                drawW = Math.max(1, Math.round(drawW * s));
              }
              const imgY = Math.round(rowCenterY - drawH / 2);
              ctx.save();
              ctx.imageSmoothingEnabled = true;
              ctx.imageSmoothingQuality = "high";
              ctx.drawImage(tok.img, cursorX, imgY, drawW, drawH);
              ctx.restore();
              cursorX += tok.width;
            } else {
              ctx.font = tok.bold ? fontBold : fontRegular;
              ctx.fillStyle = tok.color ? (palette[tok.color] || palette.text) : palette.text;
              ctx.fillText(tok.text, cursorX, textBaselineY);
              cursorX += tok.width;
            }
          }
          cursorY += rowHeight;
        }
      }
    }
  }

  const SHEET_PALETTES = {
    light: {
      bg: "#ffffff",
      headerBorder: "#1e293b",
      title: "#0f172a",
      badgeBg: "#e2e8f0",
      badgeText: "#334155",
      divider: "rgba(100, 116, 139, 0.32)",
      heading: "#0f172a",
      headingLine: "rgba(100, 116, 139, 0.4)",
      text: "#111827",
      red: "#dc2626",
      blue: "#1d4ed8",
      green: "#15803d"
    },
    gray: {
      bg: "#c0c0c0",
      headerBorder: "#1e293b",
      title: "#0f172a",
      badgeBg: "#a8a8a8",
      badgeText: "#0f172a",
      divider: "rgba(15, 23, 42, 0.25)",
      heading: "#0f172a",
      headingLine: "rgba(15, 23, 42, 0.32)",
      text: "#111827",
      red: "#dc2626",
      blue: "#1d4ed8",
      green: "#15803d"
    },
    dark: {
      bg: "#0f172a",
      headerBorder: "#38bdf8",
      title: "#f8fafc",
      badgeBg: "#1e293b",
      badgeText: "#7dd3fc",
      divider: "rgba(148, 163, 184, 0.3)",
      heading: "#38bdf8",
      headingLine: "rgba(56, 189, 248, 0.35)",
      text: "#e2e8f0",
      red: "#f87171",
      blue: "#60a5fa",
      green: "#4ade80"
    }
  };

  function getImageFitRect(srcW, srcH) {
    const safeW = srcW || CANVAS_WIDTH;
    const safeH = srcH || CANVAS_HEIGHT;
    const scale = Math.min(CANVAS_WIDTH / safeW, CANVAS_HEIGHT / safeH);
    const width = Math.round(safeW * scale);
    const height = Math.round(safeH * scale);
    const x = Math.round((CANVAS_WIDTH - width) / 2);
    const y = Math.round((CANVAS_HEIGHT - height) / 2);
    return { x, y, width, height };
  }

  function getImageTheme(kb) {
    if (kb.imageBg === "black" || SHEET_PALETTES[kb.imageBg]) {
      return kb.imageBg;
    }
    return "black";
  }

  function getImageBackgroundColor(imgTheme) {
    if (imgTheme === "black") return "#000000";
    return (SHEET_PALETTES[imgTheme] || SHEET_PALETTES.gray).bg;
  }

  async function renderKneeboardToBlob(kb) {
    const canvas = document.createElement("canvas");
    const ctx = canvas.getContext("2d");

    canvas.width = CANVAS_WIDTH;
    canvas.height = CANVAS_HEIGHT;

    if (kb.mode === "image") {
      if (!kb.imageDataUrl) {
        throw new Error(t("errNoImage"));
      }
      const img = await loadImageElement(kb.imageDataUrl);
      ctx.fillStyle = getImageBackgroundColor(getImageTheme(kb));
      ctx.fillRect(0, 0, CANVAS_WIDTH, CANVAS_HEIGHT);

      const rect = getImageFitRect(img.naturalWidth, img.naturalHeight);
      ctx.imageSmoothingEnabled = true;
      ctx.imageSmoothingQuality = "high";
      ctx.drawImage(img, rect.x, rect.y, rect.width, rect.height);
    } else {
      const palette = SHEET_PALETTES[kb.sheetTheme] || SHEET_PALETTES.gray;

      // Fond
      ctx.fillStyle = palette.bg;
      ctx.fillRect(0, 0, CANVAS_WIDTH, CANVAS_HEIGHT);

      const padX = 18;
      const padTop = 48;

      // Badge dossier cible
      const badgeLabel = formatTargetBadge(kb.targetFolder);
      ctx.font = '700 16px "Segoe UI", Inter, Arial, sans-serif';
      const badgeTextWidth = ctx.measureText(badgeLabel).width;
      const badgeW = badgeTextWidth + 24;
      const badgeH = 30;
      const badgeX = CANVAS_WIDTH - padX - badgeW;
      const badgeY = padTop - 22;

      ctx.fillStyle = palette.badgeBg;
      ctx.beginPath();
      ctx.roundRect(badgeX, badgeY, badgeW, badgeH, 6);
      ctx.fill();

      ctx.fillStyle = palette.badgeText;
      ctx.fillText(badgeLabel, badgeX + 12, badgeY + 21);

      // Titre principal
      ctx.font = '800 30px "Segoe UI", Inter, Arial, sans-serif';
      ctx.fillStyle = palette.title;
      const maxTitleWidth = badgeX - padX - 16;
      let title = (kb.name || "KNEEBOARD").toUpperCase();
      while (ctx.measureText(title).width > maxTitleWidth && title.length > 3) {
        title = title.slice(0, -2) + "…";
      }
      ctx.fillText(title, padX, padTop + 4);

      // Ligne sous en-tête
      const headerLineY = padTop + 22;
      ctx.strokeStyle = palette.headerBorder;
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.moveTo(padX, headerLineY);
      ctx.lineTo(CANVAS_WIDTH - padX, headerLineY);
      ctx.stroke();

      // Colonnes
      const colTop = headerLineY + 34;
      const maxY = CANVAS_HEIGHT - 34;
      const colCount = kb.columns === 1 ? 1 : 2;

      // Préchargement des éventuelles images intégrées dans les colonnes texte
      const loadedInlineImages = new Map();
      const inlineMap = kb.inlineImages && typeof kb.inlineImages === "object" ? kb.inlineImages : {};
      const referencedIds = new Set();
      for (const line of [...parseColumnLines(kb.colLeft), ...(colCount === 2 ? parseColumnLines(kb.colRight) : [])]) {
        if ((line.type === "image" || line.type === "split-row") && inlineMap[line.id]) {
          referencedIds.add(line.id);
        } else if (line.type === "line" && Array.isArray(line.segments)) {
          for (const seg of line.segments) {
            if (seg.type === "image" && inlineMap[seg.id]) {
              referencedIds.add(seg.id);
            }
          }
        }
      }
      for (const imgId of referencedIds) {
        try {
          const loadedImg = await loadImageElement(inlineMap[imgId]);
          loadedInlineImages.set(imgId, loadedImg);
        } catch {
          // Ignore les images invalides
        }
      }

      if (colCount === 1) {
        drawCanvasColumn(ctx, kb.colLeft, padX, colTop, CANVAS_WIDTH - padX * 2, maxY, palette, loadedInlineImages);
      } else {
        const colGap = 22;
        const colWidth = (CANVAS_WIDTH - padX * 2 - colGap) / 2;
        const centerX = padX + colWidth + colGap / 2;

        ctx.strokeStyle = palette.divider;
        ctx.lineWidth = 1.5;
        ctx.beginPath();
        ctx.moveTo(centerX, colTop - 14);
        ctx.lineTo(centerX, maxY);
        ctx.stroke();

        drawCanvasColumn(ctx, kb.colLeft, padX, colTop, colWidth, maxY, palette, loadedInlineImages);
        drawCanvasColumn(ctx, kb.colRight, padX + colWidth + colGap, colTop, colWidth, maxY, palette, loadedInlineImages);
      }
    }

    return new Promise((resolve, reject) => {
      canvas.toBlob((blob) => {
        if (blob) resolve(blob);
        else reject(new Error(t("errPngGen")));
      }, "image/png");
    });
  }

  // ==========================================
  // File System Access API (Dossier DCS local + Install DCS Maps + IndexedDB)
  // ==========================================
  const IDB_NAME = "simplekb_handles_v1";
  const IDB_STORE = "dcs_dirs";
  const IDB_KEY = "kneeboard";
  const IDB_KEY_INSTALL = "dcs_install";

  function openHandlesDb() {
    return new Promise((resolve, reject) => {
      if (typeof indexedDB === "undefined") {
        reject(new Error("IndexedDB unavailable"));
        return;
      }
      const req = indexedDB.open(IDB_NAME, 1);
      req.onupgradeneeded = () => {
        const db = req.result;
        if (!db.objectStoreNames.contains(IDB_STORE)) {
          db.createObjectStore(IDB_STORE);
        }
      };
      req.onsuccess = () => resolve(req.result);
      req.onerror = () => reject(req.error);
    });
  }

  async function saveHandleToDb(key, handle, displayLabel) {
    try {
      const db = await openHandlesDb();
      await new Promise((resolve, reject) => {
        const tx = db.transaction(IDB_STORE, "readwrite");
        tx.objectStore(IDB_STORE).put({ handle, displayLabel }, key);
        tx.oncomplete = () => resolve();
        tx.onerror = () => reject(tx.error);
      });
      db.close();
    } catch {
      // Ignore si IndexedDB indisponible
    }
  }

  async function loadHandleFromDb(key) {
    try {
      const db = await openHandlesDb();
      const record = await new Promise((resolve, reject) => {
        const tx = db.transaction(IDB_STORE, "readonly");
        const req = tx.objectStore(IDB_STORE).get(key);
        req.onsuccess = () => resolve(req.result || null);
        req.onerror = () => reject(req.error);
      });
      db.close();
      return record;
    } catch {
      return null;
    }
  }

  async function clearHandleFromDb(key) {
    try {
      const db = await openHandlesDb();
      await new Promise((resolve, reject) => {
        const tx = db.transaction(IDB_STORE, "readwrite");
        tx.objectStore(IDB_STORE).delete(key);
        tx.oncomplete = () => resolve();
        tx.onerror = () => reject(tx.error);
      });
      db.close();
    } catch {
      // Ignore
    }
  }

  function getLinkDcsToastAction() {
    if (state.savedDcsHandle && !state.dcsDirHandle) {
      return {
        label: t("btnReactivateDcsAction"),
        onClick: () => reconnectSavedDcsDirectory(true)
      };
    }
    return {
      label: t("btnLinkDcsAction"),
      onClick: () => chooseDcsDirectory()
    };
  }

  function getKbListScope(kb) {
    return isMapTargetFolder(kb?.targetFolder) ? "maps" : "aircraft";
  }

  function rememberSelectedForTab(kb) {
    if (!kb) return;
    state.lastSelectedByTab[getKbListScope(kb)] = kb.id;
  }

  function getDefaultMapTarget() {
    const sel = getSelectedKneeboard();
    if (sel && isMapTargetFolder(sel.targetFolder)) {
      return sel.targetFolder;
    }
    const existingMap = state.kneeboards.find((k) => isMapTargetFolder(k.targetFolder));
    return existingMap?.targetFolder || "map:Caucasus";
  }

  function setListTab(tab, persist = true) {
    const nextTab = tab === "maps" ? "maps" : "aircraft";
    state.listTab = nextTab;
    if (persist) {
      try {
        localStorage.setItem(STORAGE_KEYS.LIST_TAB, nextTab);
      } catch {
        // Ignore
      }
    }

    const cur = getSelectedKneeboard();
    if (!cur || getKbListScope(cur) !== nextTab) {
      const rememberedId = state.lastSelectedByTab[nextTab];
      const remembered = rememberedId
        ? state.kneeboards.find((k) => k.id === rememberedId && getKbListScope(k) === nextTab)
        : null;
      const fallback = remembered || state.kneeboards.find((k) => getKbListScope(k) === nextTab) || null;
      state.selectedId = fallback ? fallback.id : null;
      rememberSelectedForTab(fallback);
    } else {
      rememberSelectedForTab(cur);
    }

    saveState();
    updateDcsStatusUi();
    renderTable();
    renderEditor();
  }

  function normalizeDcsDisplayLabel(rawLabel, fallbackName = "") {
    const text = (rawLabel || fallbackName || "").trim();
    if (!text) return "";
    if (/^kneeboard$/i.test(text)) return text;
    return text.replace(/[\\/]+kneeboard$/i, "") || text;
  }

  function updateDcsStatusUi() {
    const isMapsTab = state.listTab === "maps";
    el.btnTabAircraft?.classList.toggle("active", !isMapsTab);
    el.btnTabAircraft?.setAttribute("aria-selected", String(!isMapsTab));
    el.btnTabMaps?.classList.toggle("active", isMapsTab);
    el.btnTabMaps?.setAttribute("aria-selected", String(isMapsTab));

    if (state.dcsDirHandle) {
      const label = normalizeDcsDisplayLabel(state.dcsDisplayLabel, state.dcsDirHandle.name);
      el.dcsStatus.classList.add("connected");
      el.dcsStatus.classList.remove("saved");
      el.dcsFolderName.textContent = label;
      el.dcsStatus.title = t("dcsStatusConnectedTitle", { label });
      el.dcsSyncNotice?.classList.add("hidden");
    } else if (state.savedDcsHandle) {
      const label = normalizeDcsDisplayLabel(state.dcsDisplayLabel, state.savedDcsHandle.name);
      el.dcsStatus.classList.remove("connected");
      el.dcsStatus.classList.add("saved");
      el.dcsFolderName.textContent = t("savedFolderWaiting", { label });
      el.dcsStatus.title = t("dcsStatusSavedTitle", { label });
      if (el.dcsSyncNoticeText) {
        el.dcsSyncNoticeText.textContent = t("dcsSyncNoticeSavedText", { label });
      }
      if (el.btnLinkDcsInline) {
        el.btnLinkDcsInline.textContent = t("btnReactivateDcsNow");
        el.btnLinkDcsInline.title = t("dcsStatusSavedTitle", { label });
      }
      el.dcsSyncNotice?.classList.toggle("hidden", isMapsTab);
    } else {
      el.dcsStatus.classList.remove("connected", "saved");
      el.dcsFolderName.textContent = t("noFolderLinked");
      el.dcsStatus.title = t("dcsStatusUnlinkedTitle");
      if (el.dcsSyncNoticeText) {
        el.dcsSyncNoticeText.textContent = t("dcsSyncNoticeText");
      }
      if (el.btnLinkDcsInline) {
        el.btnLinkDcsInline.textContent = t("btnLinkDcsNow");
        el.btnLinkDcsInline.title = t("dcsDirTitle");
      }
      el.dcsSyncNotice?.classList.toggle("hidden", isMapsTab);
    }

    el.dcsInstallSyncNotice?.classList.toggle("hidden", !isMapsTab);
  }

  async function restoreSavedDcsDirectory() {
    clearHandleFromDb(IDB_KEY_INSTALL);
    const record = await loadHandleFromDb(IDB_KEY);
    if (record?.handle) {
      state.savedDcsHandle = record.handle;
      state.dcsDisplayLabel = normalizeDcsDisplayLabel(record.displayLabel, record.handle.name);

      try {
        const perm = await record.handle.queryPermission({ mode: "readwrite" });
        if (perm === "granted") {
          for await (const _ of record.handle.keys()) {
            break;
          }
          state.dcsDirHandle = record.handle;
        }
      } catch {
        state.savedDcsHandle = null;
        state.dcsDirHandle = null;
        state.dcsDisplayLabel = "";
        await clearHandleFromDb(IDB_KEY);
      }
    }
    updateDcsStatusUi();
  }

  async function reconnectSavedDcsDirectory(syncAll = true) {
    if (state.dcsDirHandle) return true;
    if (!state.savedDcsHandle) {
      await chooseDcsDirectory();
      return Boolean(state.dcsDirHandle);
    }

    try {
      const perm = await state.savedDcsHandle.requestPermission({ mode: "readwrite" });
      if (perm !== "granted") {
        showToast(t("errDcsPerm"), "warning");
        return false;
      }

      for await (const _ of state.savedDcsHandle.keys()) {
        break;
      }

      state.dcsDirHandle = state.savedDcsHandle;
      updateDcsStatusUi();

      if (syncAll) {
        const activeSavedKbs = state.kneeboards.filter((k) => k.enabled && !isMapTargetFolder(k.targetFolder));
        let syncedCount = 0;
        for (const kb of activeSavedKbs) {
          const ok = await syncKneeboardToDcs(kb, true);
          if (ok) syncedCount++;
        }
        await writeDcsBackupJson();
        showToast(
          t("toastDcsReconnected", { label: state.dcsDisplayLabel, count: syncedCount }),
          "success"
        );
      }
      return true;
    } catch {
      state.savedDcsHandle = null;
      state.dcsDirHandle = null;
      state.dcsDisplayLabel = "";
      await clearHandleFromDb(IDB_KEY);
      updateDcsStatusUi();
      showToast(t("errSavedDcsMissing"), "warning", getLinkDcsToastAction());
      return false;
    }
  }

  async function ensureDcsPermission() {
    if (!state.dcsDirHandle) return false;
    const opts = { mode: "readwrite" };
    if ((await state.dcsDirHandle.queryPermission(opts)) === "granted") {
      return true;
    }
    return (await state.dcsDirHandle.requestPermission(opts)) === "granted";
  }

  async function resolveSubDirectory(rootHandle, folderPath, create) {
    const clean = sanitizeFolderPath(folderPath);
    if (!clean) return rootHandle;
    const parts = clean.split(/[\\/]+/).filter(Boolean);
    let current = rootHandle;
    for (const part of parts) {
      current = await current.getDirectoryHandle(part, { create });
    }
    return current;
  }

  async function removeWrittenFileIfExists(location) {
    if (!state.dcsDirHandle || !location || !location.fileName || location.root === "install") return;
    try {
      const dir = await resolveSubDirectory(state.dcsDirHandle, location.folder, false);
      await dir.removeEntry(location.fileName);
    } catch {
      // Le fichier ou sous-dossier n'existe peut-être déjà plus
    }
  }

  async function syncKneeboardToDcs(kb, silent = false) {
    const isMapKb = isMapTargetFolder(kb.targetFolder);
    const targetFolder = isMapKb ? "" : sanitizeFolderPath(kb.targetFolder);
    const fileName = sanitizeFileName(kb.name);
    const prevLoc = kb.writtenLocation;

    // Nettoie un éventuel ancien PNG dans Saved Games (si renommé, déplacé vers une Map, ou désactivé)
    if (
      prevLoc &&
      (prevLoc.root || "saved") === "saved" &&
      (isMapKb ||
        !kb.enabled ||
        prevLoc.folder !== targetFolder ||
        prevLoc.fileName !== fileName)
    ) {
      if (state.dcsDirHandle && (await ensureDcsPermission())) {
        await removeWrittenFileIfExists(prevLoc);
        kb.writtenLocation = null;
      }
    }

    // Les planchettes Map ne s'écrivent jamais directement dans le dossier d'installation DCS : flux OvGME uniquement
    if (isMapKb) {
      kb.writtenLocation = null;
      saveState();
      await writeDcsBackupJson();
      if (!silent) {
        showToast(
          t(kb.enabled ? "toastMapIncludedZip" : "toastMapExcludedZip", { name: kb.name }),
          "info",
          {
            label: t("btnExportMapsZipAction"),
            onClick: () => exportMapsZip()
          }
        );
      }
      return true;
    }

    if (!kb.enabled) {
      saveState();
      await writeDcsBackupJson();
      if (!silent && state.dcsDirHandle) {
        const pathLabel = targetFolder ? `${targetFolder}/${fileName}` : fileName;
        showToast(t("toastRemovedFromDcs", { path: pathLabel }), "info");
      }
      return Boolean(state.dcsDirHandle);
    }

    if (!state.dcsDirHandle) {
      if (!silent) {
        showToast(
          t("toastKbEnabledNoDcs", { name: kb.name }),
          "warning",
          getLinkDcsToastAction()
        );
      }
      return false;
    }

    const granted = await ensureDcsPermission();
    if (!granted) {
      showToast(t("errDcsPerm"), "error");
      return false;
    }

    try {
      const nextLoc = { root: "saved", folder: targetFolder, fileName };
      const blob = await renderKneeboardToBlob(kb);
      const targetDir = await resolveSubDirectory(state.dcsDirHandle, targetFolder, true);
      const fileHandle = await targetDir.getFileHandle(fileName, { create: true });
      const writable = await fileHandle.createWritable();
      await writable.write(blob);
      await writable.close();

      kb.writtenLocation = nextLoc;
      saveState();
      await writeDcsBackupJson();

      if (!silent) {
        const dest = targetFolder ? `${targetFolder}/${fileName}` : fileName;
        showToast(t("toastWrittenToDcs", { path: dest }), "success");
      }
      return true;
    } catch (err) {
      showToast(t("errWriteDcs", { name: kb.name, msg: err.message }), "error");
      return false;
    }
  }

  // ==========================================
  // Sauvegarde / Restauration JSON (fichier & dossier DCS)
  // ==========================================
  function buildBackupPayload() {
    return {
      version: 1,
      exportedAt: new Date().toISOString(),
      kneeboards: state.kneeboards.map((kb) => ({
        ...kb,
        writtenLocation: null
      })),
      trash: state.trash.map((kb) => ({
        ...kb,
        writtenLocation: null
      }))
    };
  }

  function normalizeKneeboardRecord(item, fallbackIdx) {
    return {
      id: typeof item.id === "string" && item.id ? item.id : createId(),
      name:
        typeof item.name === "string" && item.name.trim()
          ? item.name
          : t("newKbName", { n: fallbackIdx + 1 }),
      targetFolder: typeof item.targetFolder === "string" ? item.targetFolder : "",
      enabled: Boolean(item.enabled),
      mode: item.mode === "image" ? "image" : "text",
      columns: item.columns === 1 ? 1 : 2,
      sheetTheme: SHEET_PALETTES[item.sheetTheme] ? item.sheetTheme : "gray",
      imageBg:
        item.imageBg === "black" || SHEET_PALETTES[item.imageBg] ? item.imageBg : "black",
      colLeft: typeof item.colLeft === "string" ? item.colLeft : "",
      colRight: typeof item.colRight === "string" ? item.colRight : "",
      imageDataUrl: typeof item.imageDataUrl === "string" ? item.imageDataUrl : null,
      inlineImages:
        item.inlineImages && typeof item.inlineImages === "object" && !Array.isArray(item.inlineImages)
          ? Object.fromEntries(
            Object.entries(item.inlineImages).filter(([, v]) => typeof v === "string")
          )
          : {},
      writtenLocation: null,
      updatedAt: typeof item.updatedAt === "number" ? item.updatedAt : Date.now()
    };
  }

  function validateAndNormalizeBackup(rawData) {
    const items = Array.isArray(rawData) ? rawData : rawData?.kneeboards;
    if (!Array.isArray(items)) {
      throw new Error(t("errJsonFormat"));
    }

    const normalized = items.map((item, idx) => {
      if (!item || typeof item !== "object") {
        throw new Error(t("errJsonEntry", { idx: idx + 1 }));
      }
      return normalizeKneeboardRecord(item, idx);
    });

    const rawTrash = !Array.isArray(rawData) && Array.isArray(rawData?.trash) ? rawData.trash : [];
    const normalizedTrash = rawTrash
      .filter((item) => item && typeof item === "object")
      .map((item, idx) => ({
        ...normalizeKneeboardRecord(item, idx),
        originalIndex: typeof item.originalIndex === "number" ? item.originalIndex : 0,
        deletedAt: typeof item.deletedAt === "number" ? item.deletedAt : Date.now()
      }))
      .slice(0, MAX_TRASH);

    return { kneeboards: normalized, trash: normalizedTrash };
  }

  function applyBackupPayload(payload) {
    state.kneeboards = payload.kneeboards;
    state.trash = Array.isArray(payload.trash) ? payload.trash : [];
    const inTab = state.kneeboards.find((k) => getKbListScope(k) === state.listTab);
    const initial = inTab || state.kneeboards[0] || null;
    state.selectedId = initial?.id || null;
    if (initial) {
      state.listTab = getKbListScope(initial);
      rememberSelectedForTab(initial);
    }
    saveState();
    updateDcsStatusUi();
    renderTable();
    renderEditor();
    if (!el.trashModal.classList.contains("hidden")) {
      renderTrashModal();
    }
  }

  async function writeDcsBackupJson() {
    if (!state.dcsDirHandle) return false;
    try {
      const granted = await ensureDcsPermission();
      if (!granted) return false;
      const fileHandle = await state.dcsDirHandle.getFileHandle(DCS_BACKUP_FILENAME, { create: true });
      const writable = await fileHandle.createWritable();
      await writable.write(JSON.stringify(buildBackupPayload(), null, 2));
      await writable.close();
      return true;
    } catch {
      return false;
    }
  }

  async function tryLoadDcsBackupJson(dirHandle) {
    try {
      const fileHandle = await dirHandle.getFileHandle(DCS_BACKUP_FILENAME, { create: false });
      const file = await fileHandle.getFile();
      const text = await file.text();
      const parsed = validateAndNormalizeBackup(JSON.parse(text));
      if (parsed.kneeboards.length === 0) return false;

      const shouldRestore = window.confirm(
        t("confirmRestoreDcs", { file: DCS_BACKUP_FILENAME, count: parsed.kneeboards.length })
      );
      if (!shouldRestore) return false;

      applyBackupPayload(parsed);
      return true;
    } catch {
      return false;
    }
  }

  function buildZipBlob(entries) {
    const encoder = new TextEncoder();
    const crcTable = new Uint32Array(256);
    for (let i = 0; i < 256; i++) {
      let c = i;
      for (let k = 0; k < 8; k++) {
        c = (c & 1) ? (0xedb88320 ^ (c >>> 1)) : (c >>> 1);
      }
      crcTable[i] = c >>> 0;
    }
    const crc32 = (bytes) => {
      let crc = 0xffffffff;
      for (let i = 0; i < bytes.length; i++) {
        crc = crcTable[(crc ^ bytes[i]) & 0xff] ^ (crc >>> 8);
      }
      return (crc ^ 0xffffffff) >>> 0;
    };

    const now = new Date();
    const dosTime =
      ((now.getHours() & 0x1f) << 11) |
      ((now.getMinutes() & 0x3f) << 5) |
      ((now.getSeconds() >> 1) & 0x1f);
    const dosDate =
      (((Math.max(1980, now.getFullYear()) - 1980) & 0x7f) << 9) |
      (((now.getMonth() + 1) & 0x0f) << 5) |
      (now.getDate() & 0x1f);

    const allEntries = [];
    const seenDirs = new Set();

    for (const entry of entries) {
      const normalizedPath = entry.path.replace(/\\/g, "/").replace(/^\/+/, "");
      const parts = normalizedPath.split("/").filter(Boolean);
      const dirPartsCount = entry.isDir ? parts.length : parts.length - 1;
      for (let i = 1; i <= dirPartsCount; i++) {
        const dirPath = parts.slice(0, i).join("/") + "/";
        if (!seenDirs.has(dirPath)) {
          seenDirs.add(dirPath);
          allEntries.push({ path: dirPath, bytes: new Uint8Array(0), isDir: true });
        }
      }
      if (!entry.isDir) {
        allEntries.push({ path: normalizedPath, bytes: entry.bytes, isDir: false });
      }
    }

    const localParts = [];
    const centralParts = [];
    let offset = 0;

    for (const entry of allEntries) {
      const nameBytes = encoder.encode(entry.path);
      const hasNonAscii = nameBytes.some((b) => b > 127);
      const bitFlag = hasNonAscii ? 0x0800 : 0;
      const data = entry.bytes instanceof Uint8Array ? entry.bytes : new Uint8Array(entry.bytes);
      const crc = entry.isDir ? 0 : crc32(data);
      const extAttr = entry.isDir ? 0x10 : 0x20;

      const localHeader = new Uint8Array(30 + nameBytes.length);
      const lv = new DataView(localHeader.buffer);
      lv.setUint32(0, 0x04034b50, true);
      lv.setUint16(4, 20, true);
      lv.setUint16(6, bitFlag, true);
      lv.setUint16(8, 0, true);
      lv.setUint16(10, dosTime, true);
      lv.setUint16(12, dosDate, true);
      lv.setUint32(14, crc, true);
      lv.setUint32(18, data.length, true);
      lv.setUint32(22, data.length, true);
      lv.setUint16(26, nameBytes.length, true);
      lv.setUint16(28, 0, true);
      localHeader.set(nameBytes, 30);

      localParts.push(localHeader, data);

      const cdHeader = new Uint8Array(46 + nameBytes.length);
      const cv = new DataView(cdHeader.buffer);
      cv.setUint32(0, 0x02014b50, true);
      cv.setUint16(4, 20, true);
      cv.setUint16(6, 20, true);
      cv.setUint16(8, bitFlag, true);
      cv.setUint16(10, 0, true);
      cv.setUint16(12, dosTime, true);
      cv.setUint16(14, dosDate, true);
      cv.setUint32(16, crc, true);
      cv.setUint32(20, data.length, true);
      cv.setUint32(24, data.length, true);
      cv.setUint16(28, nameBytes.length, true);
      cv.setUint16(30, 0, true);
      cv.setUint16(32, 0, true);
      cv.setUint16(34, 0, true);
      cv.setUint16(36, 0, true);
      cv.setUint32(38, extAttr, true);
      cv.setUint32(42, offset, true);
      cdHeader.set(nameBytes, 46);

      centralParts.push(cdHeader);
      offset += localHeader.length + data.length;
    }

    let cdSize = 0;
    for (const part of centralParts) cdSize += part.length;

    const eocd = new Uint8Array(22);
    const ev = new DataView(eocd.buffer);
    ev.setUint32(0, 0x06054b50, true);
    ev.setUint16(4, 0, true);
    ev.setUint16(6, 0, true);
    ev.setUint16(8, allEntries.length, true);
    ev.setUint16(10, allEntries.length, true);
    ev.setUint32(12, cdSize, true);
    ev.setUint32(16, offset, true);
    ev.setUint16(20, 0, true);

    return new Blob([...localParts, ...centralParts, eocd], { type: "application/zip" });
  }

  async function exportMapsZip() {
    const activeMapKbs = state.kneeboards.filter((k) => k.enabled && isMapTargetFolder(k.targetFolder));
    const selected = getSelectedKneeboard();
    const targetList =
      activeMapKbs.length > 0
        ? activeMapKbs
        : selected && isMapTargetFolder(selected.targetFolder)
          ? [selected]
          : [];

    if (targetList.length === 0) {
      showToast(t("toastNoMapKneeboardsToExport"), "warning");
      return;
    }

    const modName = "SimpleKB-Maps";
    const entryByPath = new Map();
    const exportedMapNames = new Set();
    let exportedCount = 0;

    for (const kb of targetList) {
      const mapName = getMapFolderName(kb.targetFolder);
      if (!mapName) continue;
      try {
        const blob = await renderKneeboardToBlob(kb);
        const bytes = new Uint8Array(await blob.arrayBuffer());
        const fileName = sanitizeFileName(kb.name);
        const relPath = `${modName}/Mods/terrains/${mapName}/Kneeboard/${fileName}`;
        entryByPath.set(relPath, bytes);
        exportedMapNames.add(mapName);
        exportedCount++;
      } catch (err) {
        showToast(t("errWriteDcs", { name: kb.name, msg: err.message }), "error");
      }
    }

    if (exportedCount === 0) return;

    const entries = [];
    for (const [path, bytes] of entryByPath.entries()) {
      entries.push({ path, bytes });
    }
    const encoder = new TextEncoder();
    const mapsSummary = Array.from(exportedMapNames).sort().join(", ");
    entries.push({
      path: "README.txt",
      bytes: encoder.encode(`SimpleKB Map Kneeboards (${exportedCount} PNG)\r\nMaps: ${mapsSummary}\r\n`)
    });
    entries.push({
      path: "VERSION.txt",
      bytes: encoder.encode("1.0.0")
    });

    const zipBlob = buildZipBlob(entries);
    const url = URL.createObjectURL(zipBlob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `${modName}.zip`;
    document.body.appendChild(a);
    a.click();
    a.remove();
    URL.revokeObjectURL(url);
    showToast(t("toastMapsZipExported", { count: exportedCount }), "success");
  }

  function exportBackupJson() {
    const payload = buildBackupPayload();
    const blob = new Blob([JSON.stringify(payload, null, 2)], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const dateStamp = new Date().toISOString().slice(0, 10);
    const a = document.createElement("a");
    a.href = url;
    a.download = `simplekb-backup-${dateStamp}.json`;
    document.body.appendChild(a);
    a.click();
    a.remove();
    URL.revokeObjectURL(url);
    showToast(t("toastBackupExported", { count: payload.kneeboards.length }), "success");
  }

  async function importBackupJsonFile(file) {
    try {
      const text = await file.text();
      const parsed = validateAndNormalizeBackup(JSON.parse(text));

      if (
        state.kneeboards.length > 0 &&
        !window.confirm(
          t("confirmLoadJson", { count: parsed.kneeboards.length, file: file.name })
        )
      ) {
        return;
      }

      applyBackupPayload(parsed);
      if (state.dcsDirHandle) {
        await writeDcsBackupJson();
        showToast(t("toastJsonRestored", { count: parsed.kneeboards.length }), "success");
      } else if (parsed.kneeboards.some((k) => k.enabled)) {
        showToast(
          t("toastJsonRestoredNoDcs", { count: parsed.kneeboards.length }),
          "warning",
          getLinkDcsToastAction()
        );
      } else {
        showToast(t("toastJsonRestored", { count: parsed.kneeboards.length }), "success");
      }
    } catch (err) {
      showToast(t("errLoadJson", { msg: err.message }), "error");
    }
  }

  async function chooseDcsDirectory() {
    if (typeof window.showDirectoryPicker !== "function") {
      showToast(t("errNoDirPicker"), "error");
      return;
    }

    try {
      const selectedHandle = await window.showDirectoryPicker({ mode: "readwrite" });
      const isAlreadyKneeboard = selectedHandle.name.toLowerCase() === "kneeboard";
      const kneeboardHandle = isAlreadyKneeboard
        ? selectedHandle
        : await selectedHandle.getDirectoryHandle("Kneeboard", { create: true });

      state.dcsDirHandle = kneeboardHandle;
      state.savedDcsHandle = kneeboardHandle;
      state.dcsDisplayLabel = selectedHandle.name;
      await saveHandleToDb(IDB_KEY, kneeboardHandle, state.dcsDisplayLabel);
      updateDcsStatusUi();

      const restoredFromDcs = await tryLoadDcsBackupJson(kneeboardHandle);

      const activeSavedKbs = state.kneeboards.filter((k) => k.enabled && !isMapTargetFolder(k.targetFolder));
      let syncedCount = 0;
      for (const kb of activeSavedKbs) {
        const ok = await syncKneeboardToDcs(kb, true);
        if (ok) syncedCount++;
      }

      await writeDcsBackupJson();

      const label = state.dcsDisplayLabel;
      if (restoredFromDcs) {
        showToast(t("toastDcsLinkedRestored", { label, count: syncedCount }), "success");
      } else if (syncedCount > 0) {
        showToast(t("toastDcsLinkedSynced", { label, count: syncedCount, file: DCS_BACKUP_FILENAME }), "success");
      } else {
        showToast(t("toastDcsLinkedOnly", { label, file: DCS_BACKUP_FILENAME }), "success");
      }
    } catch (err) {
      if (err.name !== "AbortError") {
        showToast(t("errOpenDir", { msg: err.message }), "error");
      }
    }
  }

  // ==========================================
  // Rendu de l'interface
  // ==========================================
  function renderEditor() {
    updateDcsStatusUi();
    const kb = getSelectedKneeboard();
    const disabled = !kb;

    el.editorNameInput.disabled = disabled;
    el.btnModeText.disabled = disabled;
    el.btnModeImage.disabled = disabled;
    el.btnDelete.disabled = disabled;
    el.btnExportPng.disabled = disabled;
    el.btnSave.disabled = disabled;
    el.colLeftInput.disabled = disabled;
    el.colRightInput.disabled = disabled;
    el.columnsCountSelect.disabled = disabled;
    el.sheetThemeSelect.disabled = disabled;
    el.btnInsertInlineImage.disabled = disabled;
    document
      .querySelectorAll(".fmt-btn[data-wrap-start], .fmt-btn[data-align], #btnFmtHeading")
      .forEach((btn) => {
        btn.disabled = disabled;
      });
    el.symbolButtons.querySelectorAll(".sym-btn").forEach((btn) => {
      btn.disabled = disabled;
    });

    if (!kb) {
      el.editorNameInput.value = "";
      el.colLeftInput.value = "";
      el.colRightInput.value = "";
      el.previewColLeft.innerHTML = "";
      el.previewColRight.innerHTML = "";
      el.previewColLeft.contentEditable = "false";
      el.previewColRight.contentEditable = "false";
      el.previewColLeft.classList.remove("is-visual-editable");
      el.previewColRight.classList.remove("is-visual-editable");
      el.sheetPreviewTitle.textContent = t("noKneeboard");
      el.sheetTargetBadge.textContent = "-";
      el.textToolbar.classList.remove("is-placeholder-hidden");
      el.textToolbar.inert = false;
      el.textWorkspace.classList.remove("hidden");
      el.imageWorkspace.classList.add("hidden");
      updateUndoRedoButtons();
      return;
    }

    ensureKbHistory(kb);
    updateUndoRedoButtons();

    el.editorNameInput.value = kb.name;
    const isImageMode = kb.mode === "image";

    el.btnModeText.classList.toggle("active", !isImageMode);
    el.btnModeImage.classList.toggle("active", isImageMode);
    el.textToolbar.classList.toggle("is-placeholder-hidden", isImageMode);
    el.textToolbar.inert = isImageMode;
    el.textWorkspace.classList.toggle("hidden", isImageMode);
    el.imageWorkspace.classList.toggle("hidden", !isImageMode);

    if (!isImageMode) {
      const colCount = kb.columns === 1 ? 1 : 2;
      const isSingleCol = colCount === 1;
      el.columnsCountSelect.value = String(colCount);
      el.columnsEditor.classList.toggle("single-col", isSingleCol);
      el.sheetColumns.classList.toggle("single-col", isSingleCol);
      el.colLeftLabel.textContent = isSingleCol ? t("colSingle") : t("colLeft");

      el.colLeftInput.value = kb.colLeft || "";
      el.colRightInput.value = kb.colRight || "";
      const sheetTheme = SHEET_PALETTES[kb.sheetTheme] ? kb.sheetTheme : "gray";
      el.sheetThemeSelect.value = sheetTheme;

      el.kneeboardSheet.classList.remove("sheet-light", "sheet-gray", "sheet-dark");
      el.kneeboardSheet.classList.add(`sheet-${sheetTheme}`);

      el.previewColLeft.contentEditable = "true";
      el.previewColRight.contentEditable = isSingleCol ? "false" : "true";
      el.previewColLeft.classList.add("is-visual-editable");
      el.previewColRight.classList.toggle("is-visual-editable", !isSingleCol);

      renderTextPreview(kb);
    } else {
      el.previewColLeft.contentEditable = "false";
      el.previewColRight.contentEditable = "false";
      el.previewColLeft.classList.remove("is-visual-editable");
      el.previewColRight.classList.remove("is-visual-editable");
      renderImagePreview(kb);
    }
  }

  function renderTextPreview(kb) {
    el.sheetPreviewTitle.textContent = kb.name || t("untitled");
    el.sheetTargetBadge.textContent = formatTargetBadge(kb.targetFolder);
    renderColumnToDom(el.previewColLeft, kb.colLeft, kb.inlineImages);
    renderColumnToDom(el.previewColRight, kb.colRight, kb.inlineImages);
  }

  function renderImagePreview(kb) {
    const imgTheme = getImageTheme(kb);
    el.imageBgSelect.value = imgTheme;
    el.imageSheetFrame.classList.remove("sheet-light", "sheet-gray", "sheet-dark", "sheet-black");
    el.imageSheetFrame.classList.add(`sheet-${imgTheme}`);

    if (kb.imageDataUrl) {
      el.imagePlaceholder.classList.add("hidden");
      el.imagePreviewWrap.classList.remove("hidden");
      el.imagePreview.onload = () => {
        const srcW = el.imagePreview.naturalWidth;
        const srcH = el.imagePreview.naturalHeight;
        const fit = getImageFitRect(srcW, srcH);
        el.imageMeta.textContent = t("imageMeta", {
          srcW,
          srcH,
          fitW: fit.width,
          fitH: fit.height,
          pageW: CANVAS_WIDTH,
          pageH: CANVAS_HEIGHT
        });
      };
      el.imagePreview.src = kb.imageDataUrl;
    } else {
      el.imagePlaceholder.classList.remove("hidden");
      el.imagePreviewWrap.classList.add("hidden");
      el.imagePreview.removeAttribute("src");
      el.imageMeta.textContent = "";
    }
  }

  function setTextViewMode(view) {
    const normalized = view === "preview" ? "visual" : view;
    state.textViewMode =
      normalized === "split" || normalized === "edit" ? normalized : "visual";
    el.textWorkspace.classList.remove("view-visual", "view-split", "view-edit");
    el.textWorkspace.classList.add(`view-${state.textViewMode}`);
    el.btnViewPreview.classList.toggle("active", state.textViewMode === "visual");
    el.btnViewSplit.classList.toggle("active", state.textViewMode === "split");
    el.btnViewEdit.classList.toggle("active", state.textViewMode === "edit");

    const kb = getSelectedKneeboard();
    if (kb && kb.mode === "text" && state.textViewMode !== "edit") {
      renderTextPreview(kb);
    }
  }

  function updateTrashBadge() {
    const count = state.trash.length;
    el.trashCount.textContent = String(count);
    el.btnOpenTrash.classList.toggle("has-items", count > 0);
  }

  const DCS_TARGET_FOLDERS = [
    { value: "", isGlobal: true },
    { value: "A-10A", label: "A-10A Warthog (FC)" },
    { value: "A-10C", label: "A-10C Warthog" },
    { value: "A-10C_2", label: "A-10C II Tank Killer" },
    { value: "AH-64D_BLK_II", label: "AH-64D Apache" },
    { value: "AJS37", label: "AJS-37 Viggen" },
    { value: "AV8BNA", label: "AV-8B Harrier II" },
    { value: "Bf-109K-4", label: "Bf 109 K-4 Kurfürst" },
    { value: "C-101CC", label: "C-101CC Aviojet" },
    { value: "C-101EB", label: "C-101EB Aviojet" },
    { value: "C-130J-30", label: "C-130J-30 Hercules" },
    { value: "CH-47Fbl1", label: "CH-47F Chinook" },
    { value: "Christen Eagle II", label: "Christen Eagle II" },
    { value: "F-104G", label: "F-104G Starfighter" },
    { value: "F-14A-135-GR", label: "F-14A Tomcat" },
    { value: "F-14B", label: "F-14B Tomcat" },
    { value: "F-15C", label: "F-15C Eagle (FC)" },
    { value: "F-15ESE", label: "F-15E Strike Eagle" },
    { value: "F-16C_50", label: "F-16C Viper" },
    { value: "F-4E-45MC", label: "F-4E Phantom II" },
    { value: "F-5E-3", label: "F-5E Tiger II" },
    { value: "F-5E-3_FC", label: "F-5E Tiger II (FC 2024)" },
    { value: "F-86F Sabre", label: "F-86F Sabre" },
    { value: "F-86F_FC", label: "F-86F Sabre (FC 2024)" },
    { value: "F4U-1D", label: "F4U-1D Corsair" },
    { value: "FA-18C_hornet", label: "F/A-18C Hornet" },
    { value: "FW-190A8", label: "Fw 190 A-8 Anton" },
    { value: "FW-190D9", label: "Fw 190 D-9 Dora" },
    { value: "I-16", label: "I-16 Ishak" },
    { value: "J-11A", label: "J-11A Flanker (FC)" },
    { value: "JF-17", label: "JF-17 Thunder" },
    { value: "Ka-50", label: "Ka-50 Black Shark II" },
    { value: "Ka-50_3", label: "Ka-50 Black Shark III" },
    { value: "L-39C", label: "L-39C Albatros" },
    { value: "L-39ZA", label: "L-39ZA Albatros" },
    { value: "La-7", label: "La-7" },
    { value: "M-2000C", label: "Mirage 2000C" },
    { value: "MB-339A", label: "MB-339A" },
    { value: "MB-339APAN", label: "MB-339A PAN" },
    { value: "Mi-24P", label: "Mi-24P Hind" },
    { value: "Mi-8MT", label: "Mi-8MTV2 Magnificent Eight" },
    { value: "MiG-15bis", label: "MiG-15bis" },
    { value: "MiG-15bis_FC", label: "MiG-15bis (FC 2024)" },
    { value: "MiG-19P", label: "MiG-19P Farmer" },
    { value: "MiG-21bis", label: "MiG-21bis Fishbed" },
    { value: "MiG-29 Fulcrum", label: "MiG-29A Fulcrum (FF)" },
    { value: "MiG-29A", label: "MiG-29A Fulcrum (FC)" },
    { value: "MiG-29G", label: "MiG-29G Fulcrum (FC)" },
    { value: "MiG-29S", label: "MiG-29S Fulcrum (FC)" },
    { value: "Mirage-F1BE", label: "Mirage F1BE" },
    { value: "Mirage-F1CE", label: "Mirage F1CE" },
    { value: "Mirage-F1EE", label: "Mirage F1EE" },
    { value: "MosquitoFBMkVI", label: "Mosquito FB Mk. VI" },
    { value: "OH58D", label: "OH-58D Kiowa Warrior" },
    { value: "P-47D-30", label: "P-47D-30 Thunderbolt (Early)" },
    { value: "P-47D-30bl1", label: "P-47D-30 Thunderbolt (Late)" },
    { value: "P-47D-40", label: "P-47D-40 Thunderbolt" },
    { value: "P-51D", label: "P-51D-25-NA Mustang" },
    { value: "P-51D-30-NA", label: "P-51D-30-NA Mustang" },
    { value: "SA342L", label: "SA342L Gazelle" },
    { value: "SA342M", label: "SA342M Gazelle" },
    { value: "SA342Minigun", label: "SA342 Minigun Gazelle" },
    { value: "SA342Mistral", label: "SA342 Mistral Gazelle" },
    { value: "SpitfireLFMkIX", label: "Spitfire LF Mk. IX" },
    { value: "SpitfireLFMkIXCW", label: "Spitfire LF Mk. IX CW" },
    { value: "Su-25", label: "Su-25 Frogfoot (FC)" },
    { value: "Su-25T", label: "Su-25T Frogfoot" },
    { value: "Su-27", label: "Su-27 Flanker (FC)" },
    { value: "Su-33", label: "Su-33 Flanker-D (FC)" },
    { value: "TF-51D", label: "TF-51D Mustang" },
    { value: "UH-1H", label: "UH-1H Huey" },
    { value: "Yak-52", label: "Yak-52" },
    { value: "map:Afghanistan", label: "Afghanistan", isMap: true },
    { value: "map:Caucasus", label: "Caucasus", isMap: true },
    { value: "map:GermanyCW", label: "Cold War Germany", isMap: true },
    { value: "map:Iraq", label: "Iraq", isMap: true },
    { value: "map:Kola", label: "Kola", isMap: true },
    { value: "map:MarianaIslands", label: "Mariana Islands", isMap: true },
    { value: "map:MarianaIslandsWWII", label: "Marianas WWII", isMap: true },
    { value: "map:Nevada", label: "Nevada (NTTR)", isMap: true },
    { value: "map:Normandy", label: "Normandy", isMap: true },
    { value: "map:PersianGulf", label: "Persian Gulf", isMap: true },
    { value: "map:Sinai", label: "Sinai", isMap: true },
    { value: "map:Falklands", label: "South Atlantic (Falklands)", isMap: true },
    { value: "map:Syria", label: "Syria", isMap: true },
    { value: "map:TheChannel", label: "The Channel", isMap: true }
  ];

  let activeFolderDropdown = null;

  function getFolderOptionLabel(opt) {
    return opt.isGlobal ? t("folderGlobalOptionLabel") : opt.label;
  }

  function filterFolderOptions(query, scope = state.listTab) {
    const q = (query || "").trim().toLowerCase();
    const scopedOptions = DCS_TARGET_FOLDERS.filter((opt) =>
      scope === "maps" ? Boolean(opt.isMap) : !opt.isMap
    );
    if (!q) return scopedOptions;
    return scopedOptions.filter((opt) => {
      const label = getFolderOptionLabel(opt).toLowerCase();
      return (
        opt.value.toLowerCase().includes(q) ||
        label.includes(q) ||
        (opt.isMap && "map".includes(q))
      );
    });
  }

  function resolveFixedFolderValue(rawText, fallbackValue, scope = state.listTab) {
    const trimmed = (rawText || "").trim();
    if (!trimmed) return scope === "maps" ? fallbackValue || getDefaultMapTarget() : "";
    const lower = trimmed.toLowerCase();
    if (lower === "global") return "";
    if (isMapTargetFolder(trimmed)) {
      return normalizeTargetFolderInput(trimmed, true);
    }
    const scopedOptions = DCS_TARGET_FOLDERS.filter((opt) =>
      scope === "maps" ? Boolean(opt.isMap) : !opt.isMap
    );
    const exact = scopedOptions.find(
      (opt) =>
        opt.value.toLowerCase() === lower ||
        getFolderOptionLabel(opt).toLowerCase() === lower ||
        (opt.isMap && getMapFolderName(opt.value).toLowerCase() === lower)
    );
    if (exact) return exact.value;
    const matches = filterFolderOptions(trimmed, scope);
    if (matches.length === 1) return matches[0].value;
    return fallbackValue || (scope === "maps" ? getDefaultMapTarget() : "");
  }

  function closeFolderDropdown() {
    if (!activeFolderDropdown) return;
    activeFolderDropdown = null;
    el.folderDropdownMenu.classList.add("hidden");
    el.folderDropdownMenu.innerHTML = "";
  }

  function enterCustomFolderInputMode(kb, inputEl, isMapCustom) {
    const curVal = kb.targetFolder || "";
    const isKnown = DCS_TARGET_FOLDERS.some((f) => f.value === curVal);
    inputEl.dataset.customMode = isMapCustom ? "map" : "aircraft";
    inputEl.placeholder = isMapCustom ? t("folderCustomMapPlaceholder") : t("folderCustomPlaceholder");
    if (isMapCustom) {
      inputEl.value = !isKnown && isMapTargetFolder(curVal) ? getMapFolderName(curVal) : "";
    } else {
      inputEl.value = !isKnown && !isMapTargetFolder(curVal) ? curVal : "";
    }
    inputEl.focus();
    inputEl.select();
  }

  function renderFolderDropdownItems() {
    if (!activeFolderDropdown) return;
    const { kb, inputEl, query, highlightIndex, commitValue } = activeFolderDropdown;
    const kbScope = getKbListScope(kb);
    const isMapScope = kbScope === "maps";
    const fixedItems = filterFolderOptions(query, kbScope);
    const trimmedQuery = (query || "").trim();
    const customPreset = trimmedQuery ? normalizeTargetFolderInput(trimmedQuery, isMapScope) : "";
    const exactFixed =
      trimmedQuery &&
      fixedItems.some(
        (opt) =>
          opt.value.toLowerCase() === trimmedQuery.toLowerCase() ||
          getFolderOptionLabel(opt).toLowerCase() === trimmedQuery.toLowerCase() ||
          (opt.isMap && getMapFolderName(opt.value).toLowerCase() === trimmedQuery.toLowerCase())
      );

    const customEntry = {
      isCustom: true,
      customKind: isMapScope ? "map" : "aircraft",
      customValue: !exactFixed && customPreset && (isMapScope || !isMapTargetFolder(trimmedQuery)) ? customPreset : "",
      hasPresetValue: Boolean(!exactFixed && customPreset && (isMapScope || !isMapTargetFolder(trimmedQuery)))
    };
    const moveScopeEntry = {
      isMoveScope: true,
      targetScope: isMapScope ? "aircraft" : "maps"
    };
    const selectable = [
      ...fixedItems.map((opt) => ({ ...opt, isCustom: false })),
      customEntry,
      moveScopeEntry
    ];
    activeFolderDropdown.filteredItems = selectable;

    el.folderDropdownMenu.innerHTML = "";
    if (fixedItems.length === 0) {
      const empty = document.createElement("div");
      empty.className = "folder-dropdown-empty";
      empty.textContent = t("folderNoMatch");
      el.folderDropdownMenu.appendChild(empty);
    }

    const safeIdx = Math.max(0, Math.min(highlightIndex, selectable.length - 1));
    activeFolderDropdown.highlightIndex = safeIdx;

    let renderedCustomDivider = false;

    selectable.forEach((opt, i) => {
      if (opt.isCustom || opt.isMoveScope) {
        if (!renderedCustomDivider) {
          renderedCustomDivider = true;
          const div = document.createElement("div");
          div.className = "folder-dropdown-divider";
          el.folderDropdownMenu.appendChild(div);
        }

        if (opt.isMoveScope) {
          const moveBtn = document.createElement("button");
          moveBtn.type = "button";
          moveBtn.className = "folder-dropdown-item is-move";
          if (i === safeIdx) moveBtn.classList.add("is-highlighted");
          moveBtn.setAttribute("role", "option");
          moveBtn.textContent = opt.targetScope === "maps" ? t("folderMoveToMaps") : t("folderMoveToAircraft");
          moveBtn.addEventListener("mousedown", (e) => {
            e.preventDefault();
            delete inputEl.dataset.customMode;
            inputEl.placeholder = opt.targetScope === "maps" ? t("folderPlaceholderMaps") : t("folderPlaceholder");
            commitValue(opt.targetScope === "maps" ? getDefaultMapTarget() : "");
            closeFolderDropdown();
            inputEl.blur();
          });
          el.folderDropdownMenu.appendChild(moveBtn);
          return;
        }

        const isMapCustom = opt.customKind === "map";
        const customBtn = document.createElement("button");
        customBtn.type = "button";
        customBtn.className = `folder-dropdown-item is-custom${isMapCustom ? " is-map" : ""}`;
        if (i === safeIdx) customBtn.classList.add("is-highlighted");
        customBtn.setAttribute("role", "option");
        if (opt.hasPresetValue) {
          customBtn.textContent = isMapCustom
            ? t("folderCustomMapOptionWithVal", { val: getMapFolderName(opt.customValue) })
            : t("folderCustomOptionWithVal", { val: opt.customValue });
        } else {
          customBtn.textContent = isMapCustom
            ? t("folderCustomMapOptionLabel")
            : t("folderCustomOptionLabel");
        }
        customBtn.addEventListener("mousedown", (e) => {
          e.preventDefault();
          if (opt.hasPresetValue) {
            commitValue(opt.customValue);
            closeFolderDropdown();
            inputEl.blur();
          } else {
            closeFolderDropdown();
            enterCustomFolderInputMode(kb, inputEl, isMapCustom);
          }
        });
        el.folderDropdownMenu.appendChild(customBtn);
        return;
      }

      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = `folder-dropdown-item${opt.isMap ? " is-map" : ""}`;
      if ((kb.targetFolder || "") === opt.value) btn.classList.add("is-selected");
      if (i === safeIdx) btn.classList.add("is-highlighted");
      btn.setAttribute("role", "option");

      const codeSpan = document.createElement("span");
      codeSpan.className = "folder-dropdown-code";
      codeSpan.textContent = opt.isGlobal
        ? "GLOBAL"
        : opt.isMap
          ? `MAP · ${getMapFolderName(opt.value)}`
          : opt.value;

      const labelSpan = document.createElement("span");
      labelSpan.className = "folder-dropdown-label";
      labelSpan.textContent = opt.isGlobal ? t("folderPlaceholder") : opt.label;

      btn.append(codeSpan, labelSpan);
      btn.addEventListener("mousedown", (e) => {
        e.preventDefault();
        delete inputEl.dataset.customMode;
        inputEl.placeholder = isMapScope ? t("folderPlaceholderMaps") : t("folderPlaceholder");
        commitValue(opt.value);
        closeFolderDropdown();
        inputEl.blur();
      });
      el.folderDropdownMenu.appendChild(btn);
    });
  }

  function positionFolderDropdown(anchorEl) {
    const rect = anchorEl.getBoundingClientRect();
    const menuWidth = Math.max(rect.width, 230);
    const spaceBelow = window.innerHeight - rect.bottom - 12;
    const menuHeight = Math.min(260, el.folderDropdownMenu.scrollHeight || 220);

    el.folderDropdownMenu.style.width = `${menuWidth}px`;
    el.folderDropdownMenu.style.left = `${Math.min(rect.left, window.innerWidth - menuWidth - 10)}px`;
    if (spaceBelow < 160 && rect.top > menuHeight + 16) {
      el.folderDropdownMenu.style.top = `${Math.max(8, rect.top - menuHeight - 4)}px`;
    } else {
      el.folderDropdownMenu.style.top = `${rect.bottom + 4}px`;
    }
  }

  function openFolderDropdown(ctx, query = "") {
    const { kb } = ctx;
    const kbScope = getKbListScope(kb);
    const items = filterFolderOptions(query, kbScope);
    let initialIdx = 0;
    if (!query) {
      const curIdx = items.findIndex((opt) => opt.value === (kb.targetFolder || ""));
      if (curIdx >= 0) initialIdx = curIdx;
    }
    activeFolderDropdown = {
      ...ctx,
      query,
      highlightIndex: initialIdx,
      filteredItems: items
    };
    el.folderDropdownMenu.classList.remove("hidden");
    renderFolderDropdownItems();
    positionFolderDropdown(ctx.anchorEl);
    const selectedEl = el.folderDropdownMenu.querySelector(".is-selected, .is-highlighted");
    selectedEl?.scrollIntoView({ block: "nearest" });
  }

  function renderTable() {
    closeFolderDropdown();
    const isMapsTab = state.listTab === "maps";
    const aircraftKbs = state.kneeboards.filter((k) => getKbListScope(k) === "aircraft");
    const mapsKbs = state.kneeboards.filter((k) => getKbListScope(k) === "maps");

    if (el.tabAircraftCount) el.tabAircraftCount.textContent = `(${aircraftKbs.length})`;
    if (el.tabMapsCount) el.tabMapsCount.textContent = `(${mapsKbs.length})`;
    if (el.thKbCol) {
      el.thKbCol.textContent = isMapsTab ? t("thZip") : "KB";
      el.thKbCol.title = isMapsTab ? t("thZipTitle") : t("thKbTitle");
    }

    const scopedKbs = isMapsTab ? mapsKbs : aircraftKbs;
    const query = state.searchQuery.trim().toLowerCase();
    const activeCount = scopedKbs.filter((k) => k.enabled).length;
    el.kbCounter.textContent = t(isMapsTab ? "kbCounterMaps" : "kbCounter", {
      active: activeCount,
      total: scopedKbs.length
    });
    updateTrashBadge();

    const visible = scopedKbs.filter((kb) => {
      if (!query) return true;
      return (
        kb.name.toLowerCase().includes(query) ||
        (kb.targetFolder || "global").toLowerCase().includes(query)
      );
    });

    el.kbTableBody.innerHTML = "";

    if (visible.length === 0) {
      const tr = document.createElement("tr");
      const td = document.createElement("td");
      td.colSpan = 3;
      td.style.textAlign = "center";
      td.style.padding = "24px 12px";
      td.style.color = "var(--text-muted)";
      td.textContent = isMapsTab && !query && scopedKbs.length === 0 ? t("emptyTableMaps") : t("emptyTable");
      tr.appendChild(td);
      el.kbTableBody.appendChild(tr);
      return;
    }

    for (const kb of visible) {
      const tr = document.createElement("tr");
      if (kb.id === state.selectedId) {
        tr.classList.add("selected");
      }

      tr.addEventListener("click", (e) => {
        if (e.target.closest("input")) return;
        state.selectedId = kb.id;
        rememberSelectedForTab(kb);
        saveState();
        renderTable();
        renderEditor();
      });

      // Colonne 1 : Kneeboard Name
      const tdName = document.createElement("td");
      const nameWrap = document.createElement("div");
      nameWrap.className = "kb-name-cell";

      const badge = document.createElement("span");
      badge.className = "kb-type-badge";
      badge.textContent = kb.mode === "image" ? "IMG" : "TXT";
      badge.title = kb.mode === "image" ? t("badgeImgTitle") : t("badgeTxtTitle");

      const nameSpan = document.createElement("span");
      nameSpan.className = "kb-name-text";
      nameSpan.textContent = kb.name || t("untitled");
      nameSpan.title = kb.name || t("untitled");

      nameWrap.append(badge, nameSpan);
      tdName.appendChild(nameWrap);

      // Colonne 2 : Target Folder (liste déroulante fixe avec autocomplétion)
      const tdFolder = document.createElement("td");
      const comboWrap = document.createElement("div");
      comboWrap.className = "folder-combobox";

      const folderInput = document.createElement("input");
      folderInput.type = "text";
      folderInput.className = "target-folder-input";
      folderInput.value = kb.targetFolder || "";
      folderInput.placeholder = isMapsTab ? t("folderPlaceholderMaps") : t("folderPlaceholder");
      folderInput.title = isMapsTab ? t("folderTitleMaps") : t("folderTitle");
      folderInput.autocomplete = "off";

      const toggleBtn = document.createElement("button");
      toggleBtn.type = "button";
      toggleBtn.className = "folder-combo-toggle";
      toggleBtn.tabIndex = -1;
      toggleBtn.textContent = "▾";
      toggleBtn.title = t("folderDropdownToggleTitle");
      toggleBtn.setAttribute("aria-label", t("folderDropdownToggleTitle"));

      const selectRowWithoutRerender = () => {
        if (state.selectedId === kb.id) return;
        state.selectedId = kb.id;
        rememberSelectedForTab(kb);
        saveState();
        el.kbTableBody.querySelector("tr.selected")?.classList.remove("selected");
        tr.classList.add("selected");
        renderEditor();
      };

      const commitFolderValue = async (nextVal) => {
        const prevVal = kb.targetFolder || "";
        folderInput.value = nextVal;
        if (nextVal === prevVal) return;
        kb.targetFolder = nextVal;
        kb.updatedAt = Date.now();
        const nextScope = getKbListScope(kb);
        state.selectedId = kb.id;
        rememberSelectedForTab(kb);
        if (nextScope !== state.listTab) {
          state.listTab = nextScope;
          try {
            localStorage.setItem(STORAGE_KEYS.LIST_TAB, nextScope);
          } catch {
            // Ignore
          }
          renderTable();
        }
        saveState();
        updateDcsStatusUi();
        if (state.selectedId === kb.id && kb.mode === "text") {
          el.sheetTargetBadge.textContent = formatTargetBadge(kb.targetFolder);
        }
        if (kb.enabled) {
          await syncKneeboardToDcs(kb);
        }
      };

      const comboCtx = {
        kb,
        anchorEl: comboWrap,
        inputEl: folderInput,
        commitValue: commitFolderValue
      };

      const commitCustomMode = () => {
        const isMapCustom = folderInput.dataset.customMode === "map";
        const customVal = normalizeTargetFolderInput(folderInput.value, isMapCustom);
        delete folderInput.dataset.customMode;
        folderInput.placeholder = t("folderPlaceholder");
        commitFolderValue(customVal);
      };

      folderInput.addEventListener("focus", () => {
        selectRowWithoutRerender();
        if (folderInput.dataset.customMode) return;
        openFolderDropdown(comboCtx, "");
        folderInput.select();
      });

      folderInput.addEventListener("input", () => {
        if (folderInput.dataset.customMode) return;
        openFolderDropdown(comboCtx, folderInput.value);
      });

      folderInput.addEventListener("keydown", (e) => {
        if (folderInput.dataset.customMode) {
          if (e.key === "Enter") {
            e.preventDefault();
            commitCustomMode();
            folderInput.blur();
          } else if (e.key === "Escape") {
            e.preventDefault();
            delete folderInput.dataset.customMode;
            folderInput.placeholder = t("folderPlaceholder");
            folderInput.value = kb.targetFolder || "";
            folderInput.blur();
          }
          return;
        }
        if (!activeFolderDropdown || activeFolderDropdown.inputEl !== folderInput) {
          if (e.key === "ArrowDown") {
            e.preventDefault();
            openFolderDropdown(comboCtx, "");
          }
          return;
        }
        const items = activeFolderDropdown.filteredItems || [];
        if (e.key === "ArrowDown") {
          e.preventDefault();
          if (items.length > 0) {
            activeFolderDropdown.highlightIndex = (activeFolderDropdown.highlightIndex + 1) % items.length;
            renderFolderDropdownItems();
            el.folderDropdownMenu.querySelector(".is-highlighted")?.scrollIntoView({ block: "nearest" });
          }
        } else if (e.key === "ArrowUp") {
          e.preventDefault();
          if (items.length > 0) {
            activeFolderDropdown.highlightIndex =
              (activeFolderDropdown.highlightIndex - 1 + items.length) % items.length;
            renderFolderDropdownItems();
            el.folderDropdownMenu.querySelector(".is-highlighted")?.scrollIntoView({ block: "nearest" });
          }
        } else if (e.key === "Enter") {
          e.preventDefault();
          const chosen = items[activeFolderDropdown.highlightIndex];
          if (chosen?.isMoveScope) {
            delete folderInput.dataset.customMode;
            folderInput.placeholder =
              chosen.targetScope === "maps" ? t("folderPlaceholderMaps") : t("folderPlaceholder");
            commitFolderValue(chosen.targetScope === "maps" ? getDefaultMapTarget() : "");
            closeFolderDropdown();
            folderInput.blur();
            return;
          }
          if (chosen?.isCustom) {
            if (chosen.hasPresetValue) {
              commitFolderValue(chosen.customValue);
              closeFolderDropdown();
              folderInput.blur();
            } else {
              closeFolderDropdown();
              enterCustomFolderInputMode(kb, folderInput, chosen.customKind === "map");
            }
            return;
          }
          if (chosen) {
            commitFolderValue(chosen.value);
          } else {
            folderInput.value = kb.targetFolder || "";
          }
          closeFolderDropdown();
          folderInput.blur();
        } else if (e.key === "Escape") {
          e.preventDefault();
          folderInput.value = kb.targetFolder || "";
          closeFolderDropdown();
          folderInput.blur();
        }
      });

      folderInput.addEventListener("blur", () => {
        if (folderInput.dataset.customMode) {
          commitCustomMode();
          return;
        }
        if (activeFolderDropdown?.inputEl === folderInput) {
          const kbScope = getKbListScope(kb);
          const fixedOnly = (activeFolderDropdown.filteredItems || []).filter((it) => !it.isCustom && !it.isMoveScope);
          const raw = folderInput.value.trim();
          const resolved =
            raw && fixedOnly.length === 1
              ? fixedOnly[0].value
              : resolveFixedFolderValue(folderInput.value, kb.targetFolder, kbScope);
          commitFolderValue(resolved);
          closeFolderDropdown();
        }
      });

      toggleBtn.addEventListener("mousedown", (e) => {
        e.preventDefault();
        delete folderInput.dataset.customMode;
        folderInput.placeholder = isMapsTab ? t("folderPlaceholderMaps") : t("folderPlaceholder");
        selectRowWithoutRerender();
        if (activeFolderDropdown?.inputEl === folderInput) {
          closeFolderDropdown();
        } else {
          folderInput.focus();
          openFolderDropdown(comboCtx, "");
        }
      });

      comboWrap.append(folderInput, toggleBtn);
      tdFolder.appendChild(comboWrap);

      // Colonne 3 : KB (Saved Games) ou ZIP (Maps OvGME)
      const tdKb = document.createElement("td");
      tdKb.className = "col-kb";
      const isMapZipMode = isMapTargetFolder(kb.targetFolder);
      const checkWrap = document.createElement("div");
      checkWrap.className = "kb-check-wrap";
      const checkbox = document.createElement("input");
      checkbox.type = "checkbox";
      checkbox.className = isMapZipMode ? "kb-checkbox is-zip-mode" : "kb-checkbox";
      checkbox.checked = Boolean(kb.enabled);
      checkbox.title = isMapZipMode ? t("kbMapZipCheckboxTitle") : t("kbCheckboxTitle");
      checkbox.setAttribute("aria-label", t("enableAria", { name: kb.name }));

      checkbox.addEventListener("change", async () => {
        kb.enabled = checkbox.checked;
        kb.updatedAt = Date.now();
        saveState();
        renderTable();
        updateDcsStatusUi();

        if (!isMapTargetFolder(kb.targetFolder) && !state.dcsDirHandle && state.savedDcsHandle) {
          await reconnectSavedDcsDirectory(false);
        }

        await syncKneeboardToDcs(kb);
      });

      checkWrap.appendChild(checkbox);
      tdKb.appendChild(checkWrap);
      tr.append(tdName, tdFolder, tdKb);
      el.kbTableBody.appendChild(tr);
    }
  }

  // ==========================================
  // Actions (Nouveau, Enregistrer, Supprimer, Export, Import, Coller)
  // ==========================================
  function createNewKneeboard() {
    const newKb = {
      id: createId(),
      name: t("newKbName", { n: state.kneeboards.length + 1 }),
      targetFolder: state.listTab === "maps" ? getDefaultMapTarget() : "",
      enabled: false,
      mode: "text",
      columns: 2,
      sheetTheme: "gray",
      imageBg: "black",
      colLeft: t("newKbColLeft"),
      colRight: t("newKbColRight"),
      imageDataUrl: null,
      writtenLocation: null,
      updatedAt: Date.now()
    };

    state.kneeboards.unshift(newKb);
    state.selectedId = newKb.id;
    rememberSelectedForTab(newKb);
    saveState();
    renderTable();
    renderEditor();
    el.editorNameInput.focus();
    el.editorNameInput.select();
    showToast(t("toastKbCreated"), "success");
  }

  async function saveCurrentKneeboard() {
    const kb = getSelectedKneeboard();
    if (!kb) return;

    kb.updatedAt = Date.now();
    saveState();
    renderTable();
    updateDcsStatusUi();

    if (isMapTargetFolder(kb.targetFolder)) {
      if (state.dcsDirHandle) {
        await writeDcsBackupJson();
      }
      if (kb.enabled) {
        showToast(t("toastMapSavedZip", { name: kb.name }), "info", {
          label: t("btnExportMapsZipAction"),
          onClick: () => exportMapsZip()
        });
      } else {
        showToast(t("toastSavedLocal", { name: kb.name }), "info");
      }
      return;
    }

    if (!state.dcsDirHandle && state.savedDcsHandle) {
      await reconnectSavedDcsDirectory(false);
    }

    if (state.dcsDirHandle && (kb.enabled || kb.writtenLocation)) {
      await syncKneeboardToDcs(kb);
    } else if (kb.enabled) {
      showToast(
        t("toastSavedLocalActiveNoDcs", { name: kb.name }),
        "warning",
        getLinkDcsToastAction()
      );
    } else if (state.dcsDirHandle) {
      await writeDcsBackupJson();
      showToast(t("toastSavedWithDcs", { name: kb.name, file: DCS_BACKUP_FILENAME }), "success");
    } else {
      showToast(t("toastSavedLocal", { name: kb.name }), "info");
    }
  }

  async function deleteCurrentKneeboard() {
    const kb = getSelectedKneeboard();
    if (!kb) return;

    if (kb.writtenLocation && (kb.writtenLocation.root || "saved") === "saved") {
      if (!state.dcsDirHandle && state.savedDcsHandle) {
        await reconnectSavedDcsDirectory(false);
      }
      if (state.dcsDirHandle && (await ensureDcsPermission())) {
        await removeWrittenFileIfExists(kb.writtenLocation);
      }
    }

    const idx = state.kneeboards.findIndex((k) => k.id === kb.id);
    const trashEntry = {
      ...kb,
      inlineImages: kb.inlineImages ? { ...kb.inlineImages } : {},
      writtenLocation: null,
      originalIndex: idx,
      deletedAt: Date.now()
    };

    state.trash = [trashEntry, ...state.trash.filter((item) => item.id !== kb.id)].slice(0, MAX_TRASH);
    state.kneeboards.splice(idx, 1);
    const sameTabAfterDelete = state.kneeboards.filter((k) => getKbListScope(k) === state.listTab);
    const nextSel = sameTabAfterDelete[0] || null;
    state.selectedId = nextSel ? nextSel.id : null;
    rememberSelectedForTab(nextSel);

    saveState();
    if (state.dcsDirHandle) {
      await writeDcsBackupJson();
    }
    updateDcsStatusUi();
    renderTable();
    renderEditor();
    if (!el.trashModal.classList.contains("hidden")) {
      renderTrashModal();
    }
    showToast(t("toastDeleted", { name: kb.name }), "info", {
      label: t("btnUndoAction"),
      onClick: () => restoreKneeboardFromTrash(trashEntry.id)
    });
  }

  async function restoreKneeboardFromTrash(trashId) {
    const tIdx = state.trash.findIndex((item) => item.id === trashId);
    if (tIdx === -1) return;

    const [entry] = state.trash.splice(tIdx, 1);
    const { originalIndex, deletedAt, ...restoredFields } = entry;
    const restoredKb = {
      ...restoredFields,
      writtenLocation: null,
      updatedAt: Date.now()
    };

    const insertIdx = Math.max(0, Math.min(originalIndex ?? 0, state.kneeboards.length));
    state.kneeboards.splice(insertIdx, 0, restoredKb);
    state.selectedId = restoredKb.id;
    state.listTab = getKbListScope(restoredKb);
    rememberSelectedForTab(restoredKb);
    try {
      localStorage.setItem(STORAGE_KEYS.LIST_TAB, state.listTab);
    } catch {
      // Ignore
    }

    saveState();
    updateDcsStatusUi();
    renderTable();
    renderEditor();
    if (!el.trashModal.classList.contains("hidden")) {
      renderTrashModal();
    }

    const isMapKb = isMapTargetFolder(restoredKb.targetFolder);
    if (isMapKb) {
      if (state.dcsDirHandle) {
        await writeDcsBackupJson();
      }
      if (restoredKb.enabled) {
        showToast(t("toastMapIncludedZip", { name: restoredKb.name }), "info", {
          label: t("btnExportMapsZipAction"),
          onClick: () => exportMapsZip()
        });
      } else {
        showToast(t("toastRestoredFromTrash", { name: restoredKb.name }), "success");
      }
      return;
    }

    if (restoredKb.enabled && !state.dcsDirHandle && state.savedDcsHandle) {
      await reconnectSavedDcsDirectory(false);
    }

    if (state.dcsDirHandle && restoredKb.enabled) {
      await syncKneeboardToDcs(restoredKb, true);
    }
    if (state.dcsDirHandle) {
      await writeDcsBackupJson();
    }

    if (restoredKb.enabled && !state.dcsDirHandle) {
      showToast(
        t("toastRestoredNoDcs", { name: restoredKb.name }),
        "warning",
        getLinkDcsToastAction()
      );
    } else {
      showToast(t("toastRestoredFromTrash", { name: restoredKb.name }), "success");
    }
  }

  async function deleteForeverFromTrash(trashId) {
    const tIdx = state.trash.findIndex((item) => item.id === trashId);
    if (tIdx === -1) return;
    const [removed] = state.trash.splice(tIdx, 1);
    saveState();
    if (state.dcsDirHandle) {
      await writeDcsBackupJson();
    }
    updateTrashBadge();
    renderTrashModal();
    showToast(t("toastDeletedForever", { name: removed.name }), "info");
  }

  async function emptyTrash() {
    if (state.trash.length === 0) return;
    if (!window.confirm(t("confirmEmptyTrash", { count: state.trash.length }))) {
      return;
    }
    state.trash = [];
    saveState();
    if (state.dcsDirHandle) {
      await writeDcsBackupJson();
    }
    updateTrashBadge();
    renderTrashModal();
    showToast(t("toastTrashEmptied"), "info");
  }

  function renderTrashModal() {
    el.trashListBody.innerHTML = "";
    el.btnEmptyTrash.disabled = state.trash.length === 0;

    if (state.trash.length === 0) {
      const empty = document.createElement("div");
      empty.className = "trash-empty";
      empty.textContent = t("trashEmptyMsg");
      el.trashListBody.appendChild(empty);
      return;
    }

    const list = document.createElement("div");
    list.className = "trash-list";

    for (const item of state.trash) {
      const row = document.createElement("div");
      row.className = "trash-item";

      const info = document.createElement("div");
      info.className = "trash-item-info";

      const nameEl = document.createElement("div");
      nameEl.className = "trash-item-name";
      nameEl.textContent = item.name || t("untitled");

      const metaEl = document.createElement("div");
      metaEl.className = "trash-item-meta";
      const folderLabel = item.targetFolder ? formatTargetBadge(item.targetFolder) : "Global";
      const modeLabel = item.mode === "image" ? t("modeImage") : t("modeText");
      metaEl.textContent = t("trashMetaLine", { folder: folderLabel, mode: modeLabel });

      info.append(nameEl, metaEl);

      const actions = document.createElement("div");
      actions.className = "trash-item-actions";

      const btnRestore = document.createElement("button");
      btnRestore.type = "button";
      btnRestore.className = "btn btn-primary btn-compact";
      btnRestore.textContent = t("btnRestore");
      btnRestore.title = t("btnRestoreTitle");
      btnRestore.addEventListener("click", () => restoreKneeboardFromTrash(item.id));

      const btnPurge = document.createElement("button");
      btnPurge.type = "button";
      btnPurge.className = "btn btn-danger-outline btn-compact";
      btnPurge.textContent = "✕";
      btnPurge.title = t("btnDeleteForeverTitle");
      btnPurge.setAttribute("aria-label", t("btnDeleteForeverTitle"));
      btnPurge.addEventListener("click", () => deleteForeverFromTrash(item.id));

      actions.append(btnRestore, btnPurge);
      row.append(info, actions);
      list.appendChild(row);
    }

    el.trashListBody.appendChild(list);
  }

  function openTrashModal() {
    renderTrashModal();
    el.trashModal.classList.remove("hidden");
    el.btnCloseTrash.focus();
  }

  function closeTrashModal() {
    el.trashModal.classList.add("hidden");
  }

  async function exportCurrentPng() {
    const kb = getSelectedKneeboard();
    if (!kb) return;

    try {
      const blob = await renderKneeboardToBlob(kb);
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = sanitizeFileName(kb.name);
      document.body.appendChild(a);
      a.click();
      a.remove();
      URL.revokeObjectURL(url);
      showToast(t("toastPngExported", { file: sanitizeFileName(kb.name) }), "success");
    } catch (err) {
      showToast(err.message, "error");
    }
  }

  function readBlobAsDataUrl(blob) {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onload = () => resolve(reader.result);
      reader.onerror = () => reject(new Error(t("errReadFile")));
      reader.readAsDataURL(blob);
    });
  }

  async function applyImageToKneeboard(dataUrl, suggestedName) {
    let kb = getSelectedKneeboard();

    // Si aucune planchette ou si la planchette active contient déjà du texte non vide, on crée une nouvelle fiche image pour ne rien écraser
    const hasTextContent =
      kb &&
      kb.mode === "text" &&
      ((kb.colLeft && kb.colLeft.trim()) || (kb.colRight && kb.colRight.trim()));

    if (!kb || (hasTextContent && !kb.imageDataUrl)) {
      const defaultFolder =
        state.listTab === "maps"
          ? isMapTargetFolder(kb?.targetFolder)
            ? kb.targetFolder
            : getDefaultMapTarget()
          : kb?.targetFolder && !isMapTargetFolder(kb.targetFolder)
            ? kb.targetFolder
            : "";
      kb = {
        id: createId(),
        name: suggestedName || `Image ${state.kneeboards.length + 1}`,
        targetFolder: defaultFolder,
        enabled: false,
        mode: "image",
        sheetTheme: "gray",
        imageBg: "black",
        colLeft: "",
        colRight: "",
        imageDataUrl: dataUrl,
        writtenLocation: null,
        updatedAt: Date.now()
      };
      state.kneeboards.unshift(kb);
      state.selectedId = kb.id;
      rememberSelectedForTab(kb);
    } else {
      recordDiscreteChange(kb);
      kb.mode = "image";
      kb.imageDataUrl = dataUrl;
      if (
        suggestedName &&
        (!kb.imageDataUrl ||
          !kb.name.trim() ||
          /^(Planchette|Kneeboard|Image) \d+$/.test(kb.name) ||
          kb.name === t("pastedImageName"))
      ) {
        kb.name = suggestedName;
      }
      kb.updatedAt = Date.now();
    }

    saveState();
    syncHistoryHead(kb);
    renderTable();
    renderEditor();
    showToast(t("toastImageLoaded", { name: kb.name }), "success");
  }

  async function handleImportedFiles(files, alwaysCreateNew = false) {
    const imageFiles = Array.from(files).filter((f) => f.type.startsWith("image/"));
    if (imageFiles.length === 0) {
      showToast(t("warnInvalidImageFile"), "warning");
      return;
    }

    if (!alwaysCreateNew && imageFiles.length === 1) {
      const file = imageFiles[0];
      const baseName = file.name.replace(/\.[^.]+$/, "") || file.name;
      const dataUrl = await readBlobAsDataUrl(file);
      await applyImageToKneeboard(dataUrl, baseName);
      return;
    }

    // Crée une planchette dédiée par image sélectionnée
    const defaultFolder = state.listTab === "maps" ? getDefaultMapTarget() : "";
    for (const file of imageFiles) {
      const baseName = file.name.replace(/\.[^.]+$/, "") || file.name;
      const dataUrl = await readBlobAsDataUrl(file);
      const kb = {
        id: createId(),
        name: baseName,
        targetFolder: defaultFolder,
        enabled: false,
        mode: "image",
        sheetTheme: "gray",
        imageBg: "black",
        colLeft: "",
        colRight: "",
        imageDataUrl: dataUrl,
        inlineImages: {},
        writtenLocation: null,
        updatedAt: Date.now()
      };
      state.kneeboards.unshift(kb);
      state.selectedId = kb.id;
      rememberSelectedForTab(kb);
    }
    saveState();
    renderTable();
    renderEditor();
    const label = imageFiles.length === 1
      ? t("toastOneImageCreated")
      : t("toastManyImagesCreated", { count: imageFiles.length });
    showToast(label, "success");
  }

  async function pasteImageFromClipboardButton() {
    if (!navigator.clipboard || typeof navigator.clipboard.read !== "function") {
      showToast(t("infoUseCtrlV"), "info");
      return;
    }
    try {
      const items = await navigator.clipboard.read();
      for (const item of items) {
        const imgType = item.types.find((t) => t.startsWith("image/"));
        if (imgType) {
          const blob = await item.getType(imgType);
          const dataUrl = await readBlobAsDataUrl(blob);
          await applyImageToKneeboard(dataUrl, t("pastedImageName"));
          return;
        }
      }
      showToast(t("warnNoClipboardImg"), "warning");
    } catch {
      showToast(t("infoClipboardBlocked"), "info");
    }
  }

  // ==========================================
  // Écouteurs d'événements
  // ==========================================
  el.btnChooseDcsDir.addEventListener("click", chooseDcsDirectory);
  el.btnLinkDcsInline.addEventListener("click", () => {
    if (state.savedDcsHandle && !state.dcsDirHandle) {
      reconnectSavedDcsDirectory(true);
    } else {
      chooseDcsDirectory();
    }
  });
  el.dcsStatus.addEventListener("click", () => {
    if (state.savedDcsHandle && !state.dcsDirHandle) {
      reconnectSavedDcsDirectory(true);
    }
  });
  el.btnMapsHelpInline?.addEventListener("click", openOvgmeModal);
  el.btnExportMapsZipInline?.addEventListener("click", exportMapsZip);
  el.btnExportMapsZip?.addEventListener("click", exportMapsZip);
  el.btnNew.addEventListener("click", createNewKneeboard);
  el.btnSave.addEventListener("click", saveCurrentKneeboard);
  el.btnDelete.addEventListener("click", deleteCurrentKneeboard);
  el.btnExportPng.addEventListener("click", exportCurrentPng);
  el.btnPasteImage.addEventListener("click", pasteImageFromClipboardButton);

  el.btnImport.addEventListener("click", () => {
    el.fileInput.value = "";
    el.fileInput.click();
  });

  function triggerSingleImageImport() {
    el.singleImageInput.value = "";
    el.singleImageInput.click();
  }

  el.btnChooseSingleImage.addEventListener("click", triggerSingleImageImport);
  el.btnReplaceSingleImage.addEventListener("click", triggerSingleImageImport);

  el.singleImageInput.addEventListener("change", async (e) => {
    if (e.target.files?.length) {
      await handleImportedFiles(e.target.files, false);
    }
  });

  el.fileInput.addEventListener("change", (e) => {
    if (e.target.files?.length) {
      handleImportedFiles(e.target.files, true);
    }
  });

  el.btnThemeToggle.addEventListener("click", () => {
    const next = document.documentElement.getAttribute("data-theme") === "dark" ? "light" : "dark";
    applyAppTheme(next);
  });

  el.editorNameInput.addEventListener("input", (e) => {
    const kb = getSelectedKneeboard();
    if (!kb) return;
    kb.name = e.target.value;
    kb.updatedAt = Date.now();
    recordTypingChange(kb, "name");
    saveState();
    renderTable();
    if (kb.mode === "text") {
      el.sheetPreviewTitle.textContent = kb.name || t("untitled");
    }
  });

  el.btnModeText.addEventListener("click", () => {
    const kb = getSelectedKneeboard();
    if (!kb || kb.mode === "text") return;
    recordDiscreteChange(kb);
    kb.mode = "text";
    syncHistoryHead(kb);
    saveState();
    renderTable();
    renderEditor();
  });

  el.btnModeImage.addEventListener("click", () => {
    const kb = getSelectedKneeboard();
    if (!kb || kb.mode === "image") return;
    recordDiscreteChange(kb);
    kb.mode = "image";
    syncHistoryHead(kb);
    saveState();
    renderTable();
    renderEditor();
  });

  el.btnViewSplit.addEventListener("click", () => setTextViewMode("split"));
  el.btnViewEdit.addEventListener("click", () => setTextViewMode("edit"));
  el.btnViewPreview.addEventListener("click", () => setTextViewMode("visual"));

  el.columnsCountSelect.addEventListener("change", (e) => {
    const kb = getSelectedKneeboard();
    if (!kb) return;
    recordDiscreteChange(kb);
    kb.columns = e.target.value === "1" ? 1 : 2;
    if (kb.columns === 1 && state.activeColSide === "right") {
      state.activeColSide = "left";
    }
    kb.updatedAt = Date.now();
    syncHistoryHead(kb);
    saveState();
    renderEditor();
  });

  el.sheetThemeSelect.addEventListener("change", (e) => {
    const kb = getSelectedKneeboard();
    if (!kb) return;
    recordDiscreteChange(kb);
    kb.sheetTheme = e.target.value;
    syncHistoryHead(kb);
    saveState();
    renderEditor();
  });

  el.imageBgSelect.addEventListener("change", (e) => {
    const kb = getSelectedKneeboard();
    if (!kb) return;
    recordDiscreteChange(kb);
    kb.imageBg = e.target.value;
    syncHistoryHead(kb);
    saveState();
    renderImagePreview(kb);
  });

  function getActiveColSide(kb) {
    const isSingleCol = kb?.columns === 1;
    return !isSingleCol && state.activeColSide === "right" ? "right" : "left";
  }

  function getActiveVisualCol(kb) {
    return getActiveColSide(kb) === "right" ? el.previewColRight : el.previewColLeft;
  }

  function getActiveTextTextarea(kb) {
    return getActiveColSide(kb) === "right" ? el.colRightInput : el.colLeftInput;
  }

  function isVisualEditorActive(kb) {
    if (!kb || kb.mode !== "text") return false;
    const active = document.activeElement;
    if (active === el.previewColLeft || active === el.previewColRight) return true;
    if (active === el.colLeftInput || active === el.colRightInput) return false;
    return state.textViewMode === "visual";
  }

  function getVisualRangeInCol(colEl) {
    const sel = window.getSelection();
    if (!sel || sel.rangeCount === 0) return null;
    const range = sel.getRangeAt(0);
    if (!colEl.contains(range.commonAncestorContainer)) return null;
    return { sel, range };
  }

  function findTopLevelChild(colEl, node) {
    let cur = node;
    while (cur && cur.parentNode !== colEl) {
      cur = cur.parentNode;
    }
    return cur && cur.parentNode === colEl ? cur : null;
  }

  function getVisualSelectedLineIndices(colEl) {
    const children = Array.from(colEl.childNodes);
    if (children.length === 0) return [0];
    const selInfo = getVisualRangeInCol(colEl);
    if (!selInfo) {
      return [Math.max(0, children.length - 1)];
    }
    const { range } = selInfo;
    const startEl = findTopLevelChild(colEl, range.startContainer);
    const endEl = findTopLevelChild(colEl, range.endContainer);
    const i1 = startEl ? children.indexOf(startEl) : 0;
    const i2 = endEl ? children.indexOf(endEl) : i1;
    const lo = Math.max(0, Math.min(i1, i2));
    const hi = Math.max(lo, Math.max(i1, i2));
    const out = [];
    for (let i = lo; i <= hi; i++) out.push(i);
    return out;
  }

  function placeCaretInVisualLine(colEl, lineIndex, atEnd = true) {
    colEl.focus();
    const sel = window.getSelection();
    if (!sel) return;
    const range = document.createRange();
    const target = colEl.childNodes[lineIndex];
    if (!target) {
      range.selectNodeContents(colEl);
      range.collapse(false);
    } else if (target.nodeType === Node.ELEMENT_NODE && target.classList.contains("kb-split-row")) {
      const textCol = target.querySelector(".kb-split-text");
      const subTarget = textCol?.lastElementChild || textCol || target;
      range.selectNodeContents(subTarget);
      range.collapse(!atEnd);
    } else {
      range.selectNodeContents(target);
      range.collapse(!atEnd);
    }
    sel.removeAllRanges();
    sel.addRange(range);
  }

  function getVisualCaretSplitContext(colEl) {
    const selInfo = getVisualRangeInCol(colEl);
    if (!selInfo || colEl.childNodes.length === 0) {
      return { lineIndex: Math.max(0, colEl.childNodes.length - 1), atStart: false, isEmptyLine: colEl.textContent.trim() === "" };
    }
    const { range } = selInfo;
    const lineNode = findTopLevelChild(colEl, range.startContainer);
    const children = Array.from(colEl.childNodes);
    const lineIndex = lineNode ? Math.max(0, children.indexOf(lineNode)) : Math.max(0, children.length - 1);
    if (!lineNode) {
      return { lineIndex, atStart: false, isEmptyLine: true };
    }
    const lineText = lineNode.textContent.replace(/\u200B/g, "").trim();
    const isEmptyLine =
      lineText.length === 0 &&
      !(lineNode.nodeType === Node.ELEMENT_NODE && lineNode.querySelector("img"));
    const preRange = document.createRange();
    preRange.selectNodeContents(lineNode);
    preRange.setEnd(range.startContainer, range.startOffset);
    const atStart = preRange.toString().replace(/\u200B/g, "").trim().length === 0;
    return { lineIndex, atStart, isEmptyLine };
  }

  function wrapSelectionInEditor(wrapStart, wrapEnd) {
    const kb = getSelectedKneeboard();
    if (!kb || kb.mode !== "text") return;

    if (isVisualEditorActive(kb)) {
      applyVisualInlineFormat(kb, wrapStart);
      return;
    }

    recordDiscreteChange(kb);
    const colSide = getActiveColSide(kb);
    const textarea = getActiveTextTextarea(kb);
    const start = textarea.selectionStart ?? 0;
    const end = textarea.selectionEnd ?? 0;
    const selected = textarea.value.slice(start, end) || t("defaultSelectionWord");
    const before = textarea.value.slice(0, start);
    const after = textarea.value.slice(end);
    const nextText = before + wrapStart + selected + wrapEnd + after;

    commitColumnText(kb, colSide, nextText, { typing: false });
    textarea.focus();
    const selStart = start + wrapStart.length;
    textarea.setSelectionRange(selStart, selStart + selected.length);
  }

  function applyVisualInlineFormat(kb, wrapStart) {
    const colSide = getActiveColSide(kb);
    const colEl = getActiveVisualCol(kb);
    colEl.focus();

    let selInfo = getVisualRangeInCol(colEl);
    if (!selInfo) {
      placeCaretInVisualLine(colEl, Math.max(0, colEl.childNodes.length - 1), true);
      selInfo = getVisualRangeInCol(colEl);
      if (!selInfo) return;
    }

    const { sel, range } = selInfo;
    const formatKind =
      wrapStart === "**"
        ? "bold"
        : wrapStart === "[r:"
          ? "red"
          : wrapStart === "[b:"
            ? "blue"
            : "green";

    const ancestorEl =
      range.commonAncestorContainer.nodeType === Node.ELEMENT_NODE
        ? range.commonAncestorContainer
        : range.commonAncestorContainer.parentElement;

    const existingTag =
      formatKind === "bold"
        ? ancestorEl?.closest("strong, b")
        : ancestorEl?.closest(`[data-manual-color="${formatKind}"], .kw-${formatKind}`);

    if (existingTag && colEl.contains(existingTag)) {
      recordDiscreteChange(kb);
      const unwrappedRange = document.createRange();
      const firstChild = existingTag.firstChild;
      const lastChild = existingTag.lastChild;
      const parent = existingTag.parentNode;
      while (existingTag.firstChild) {
        parent.insertBefore(existingTag.firstChild, existingTag);
      }
      parent.removeChild(existingTag);
      if (firstChild && lastChild) {
        unwrappedRange.setStartBefore(firstChild);
        unwrappedRange.setEndAfter(lastChild);
        sel.removeAllRanges();
        sel.addRange(unwrappedRange);
      }
      commitColumnText(kb, colSide, serializeDomColumnToText(colEl), { renderDom: false });
      return;
    }

    // Assure qu'il y ait un conteneur de ligne valide si la colonne est vide
    if (colEl.childNodes.length === 0) {
      const lineDiv = document.createElement("div");
      lineDiv.className = "kb-line align-left";
      colEl.appendChild(lineDiv);
      range.selectNodeContents(lineDiv);
    }

    recordDiscreteChange(kb);
    const node =
      formatKind === "bold" ? document.createElement("strong") : document.createElement("span");
    if (formatKind !== "bold") {
      node.className = `kw-${formatKind}`;
      node.dataset.manualColor = formatKind;
    }

    if (range.collapsed) {
      node.textContent = t("defaultSelectionWord");
      range.insertNode(node);
    } else {
      const extractedText = range.toString().replace(/\u200B/g, "");
      range.deleteContents();
      node.textContent = extractedText || t("defaultSelectionWord");
      range.insertNode(node);
    }

    const newRange = document.createRange();
    newRange.selectNodeContents(node);
    sel.removeAllRanges();
    sel.addRange(newRange);

    commitColumnText(kb, colSide, serializeDomColumnToText(colEl), { renderDom: false });
  }

  function getSelectedLineBounds(textarea) {
    const val = textarea.value;
    const start = textarea.selectionStart ?? 0;
    const end = textarea.selectionEnd ?? start;
    const effectiveEnd = end > start && val[end - 1] === "\n" ? end - 1 : end;
    const lineStart = start === 0 ? 0 : val.lastIndexOf("\n", start - 1) + 1;
    const nextNl = val.indexOf("\n", effectiveEnd);
    const lineEnd = nextNl === -1 ? val.length : nextNl;
    return { val, lineStart, lineEnd, block: val.slice(lineStart, lineEnd) };
  }

  function applyTextareaReplacement(kb, textarea, start, end, replacement, selStart, selEnd) {
    recordDiscreteChange(kb);
    const val = textarea.value;
    textarea.value = val.slice(0, start) + replacement + val.slice(end);

    if (textarea === el.colRightInput) {
      kb.colRight = textarea.value;
      renderColumnToDom(el.previewColRight, kb.colRight, kb.inlineImages);
    } else {
      kb.colLeft = textarea.value;
      renderColumnToDom(el.previewColLeft, kb.colLeft, kb.inlineImages);
    }
    kb.updatedAt = Date.now();
    saveState();

    textarea.focus();
    textarea.setSelectionRange(selStart, selEnd);
    syncHistoryHead(kb);
    updateUndoRedoButtons();
  }

  function alignSelectedLines(align) {
    const kb = getSelectedKneeboard();
    if (!kb || kb.mode !== "text") return;
    const colSide = getActiveColSide(kb);

    if (isVisualEditorActive(kb)) {
      const colEl = getActiveVisualCol(kb);
      const colName = colSide === "right" ? "colRight" : "colLeft";
      const lines = (kb[colName] || "").split(/\r?\n/);
      const indices = getVisualSelectedLineIndices(colEl);
      let changed = false;

      for (const idx of indices) {
        if (idx >= lines.length) continue;
        const trimmed = (lines[idx] || "").trim();
        if (!trimmed) continue;
        const { content } = extractLineAlignment(trimmed);
        const nextLine = content ? formatAlignedContent(content, align) : "";
        if (nextLine !== lines[idx]) {
          lines[idx] = nextLine;
          changed = true;
        }
      }
      if (!changed) {
        colEl.focus();
        return;
      }
      recordDiscreteChange(kb);
      commitColumnText(kb, colSide, lines.join("\n"));
      placeCaretInVisualLine(colEl, indices[0], true);
      return;
    }

    const textarea = getActiveTextTextarea(kb);
    const { lineStart, lineEnd, block } = getSelectedLineBounds(textarea);
    const rawLines = block.split("\n");
    if (!rawLines.some((l) => l.trim().length > 0)) return;

    const updatedLines = rawLines.map((rawLine) => {
      const trimmed = rawLine.trim();
      if (!trimmed) return rawLine;
      const { content } = extractLineAlignment(trimmed);
      return content ? formatAlignedContent(content, align) : "";
    });

    const nextBlock = updatedLines.join("\n");
    if (nextBlock === block) {
      textarea.focus();
      return;
    }

    applyTextareaReplacement(
      kb,
      textarea,
      lineStart,
      lineEnd,
      nextBlock,
      lineStart,
      lineStart + nextBlock.length
    );
  }

  function toggleHeadingOnSelectedLines() {
    const kb = getSelectedKneeboard();
    if (!kb || kb.mode !== "text") return;
    const colSide = getActiveColSide(kb);

    if (isVisualEditorActive(kb)) {
      const colEl = getActiveVisualCol(kb);
      const colName = colSide === "right" ? "colRight" : "colLeft";
      const lines = (kb[colName] || "").split(/\r?\n/);
      const indices = getVisualSelectedLineIndices(colEl);
      const touched = indices.filter((i) => i < lines.length);
      const nonEmpty = touched.filter((i) => lines[i].trim().length > 0);

      if (nonEmpty.length === 0) {
        const idx = touched[0] ?? 0;
        const { align } = extractLineAlignment((lines[idx] || "").trim());
        recordDiscreteChange(kb);
        lines[idx] = formatAlignedContent("# ", align);
        commitColumnText(kb, colSide, lines.join("\n"));
        const titleEl = document.createElement("div");
        titleEl.className = `kb-section-title align-${align}`;
        titleEl.dataset.keepEmptyHeading = "1";
        titleEl.appendChild(document.createElement("br"));
        if (colEl.childNodes[idx]) {
          colEl.replaceChild(titleEl, colEl.childNodes[idx]);
        } else {
          colEl.appendChild(titleEl);
        }
        placeCaretInVisualLine(colEl, idx, false);
        return;
      }

      const allAreHeadings = nonEmpty.every((i) => {
        const { content } = extractLineAlignment(lines[i].trim());
        return /^#{1,3}\s+/.test(content);
      });

      for (const i of nonEmpty) {
        const { align, content } = extractLineAlignment(lines[i].trim());
        const nextContent = allAreHeadings
          ? content.replace(/^#{1,3}\s+/, "")
          : /^#{1,3}\s+/.test(content)
            ? content
            : `# ${content}`;
        lines[i] = formatAlignedContent(nextContent, align);
      }
      recordDiscreteChange(kb);
      commitColumnText(kb, colSide, lines.join("\n"));
      placeCaretInVisualLine(colEl, touched[0] ?? 0, true);
      return;
    }

    const textarea = getActiveTextTextarea(kb);
    const { lineStart, lineEnd, block } = getSelectedLineBounds(textarea);
    const rawLines = block.split("\n");
    const nonEmptyLines = rawLines.filter((l) => l.trim().length > 0);

    if (nonEmptyLines.length === 0) {
      applyTextareaReplacement(kb, textarea, lineStart, lineEnd, "# ", lineStart + 2, lineStart + 2);
      return;
    }

    const allAreHeadings = nonEmptyLines.every((rawLine) => {
      const { content } = extractLineAlignment(rawLine.trim());
      return /^#{1,3}\s+/.test(content);
    });

    const updatedLines = rawLines.map((rawLine) => {
      const trimmed = rawLine.trim();
      if (!trimmed) return rawLine;
      const { align, content } = extractLineAlignment(trimmed);
      const nextContent = allAreHeadings
        ? content.replace(/^#{1,3}\s+/, "")
        : /^#{1,3}\s+/.test(content)
          ? content
          : `# ${content}`;
      return formatAlignedContent(nextContent, align);
    });

    const nextBlock = updatedLines.join("\n");
    applyTextareaReplacement(
      kb,
      textarea,
      lineStart,
      lineEnd,
      nextBlock,
      lineStart,
      lineStart + nextBlock.length
    );
  }

  function insertTextInEditor(text) {
    const kb = getSelectedKneeboard();
    if (!kb || kb.mode !== "text") return;
    const colSide = getActiveColSide(kb);

    if (isVisualEditorActive(kb)) {
      const colEl = getActiveVisualCol(kb);
      colEl.focus();
      let selInfo = getVisualRangeInCol(colEl);
      if (!selInfo) {
        placeCaretInVisualLine(colEl, Math.max(0, colEl.childNodes.length - 1), true);
        selInfo = getVisualRangeInCol(colEl);
        if (!selInfo) return;
      }
      const { sel, range } = selInfo;
      recordDiscreteChange(kb);
      range.deleteContents();
      const textNode = document.createTextNode(text);
      range.insertNode(textNode);
      const afterRange = document.createRange();
      afterRange.setStartAfter(textNode);
      afterRange.collapse(true);
      sel.removeAllRanges();
      sel.addRange(afterRange);
      commitColumnText(kb, colSide, serializeDomColumnToText(colEl), { renderDom: false });
      return;
    }

    recordDiscreteChange(kb);
    const textarea = getActiveTextTextarea(kb);
    const start = textarea.selectionStart ?? textarea.value.length;
    const end = textarea.selectionEnd ?? textarea.value.length;
    const before = textarea.value.slice(0, start);
    const after = textarea.value.slice(end);
    commitColumnText(kb, colSide, before + text + after);

    textarea.focus();
    const caret = start + text.length;
    textarea.setSelectionRange(caret, caret);
  }

  async function insertInlineImageIntoColumn(blobOrFile, targetOverride) {
    const kb = getSelectedKneeboard();
    if (!kb || kb.mode !== "text") return;

    let colSide = getActiveColSide(kb);
    let forceVisual = false;
    if (targetOverride === el.colRightInput || targetOverride === el.previewColRight) {
      colSide = "right";
      forceVisual = targetOverride === el.previewColRight;
    } else if (targetOverride === el.colLeftInput || targetOverride === el.previewColLeft) {
      colSide = "left";
      forceVisual = targetOverride === el.previewColLeft;
    } else {
      forceVisual = isVisualEditorActive(kb);
    }
    if (kb.columns === 1) colSide = "left";

    const dataUrl = await readBlobAsDataUrl(blobOrFile);
    recordDiscreteChange(kb);
    if (!kb.inlineImages || typeof kb.inlineImages !== "object") {
      kb.inlineImages = {};
    }

    let idx = 1;
    while (kb.inlineImages[`img-${idx}`]) {
      idx++;
    }
    const imgId = `img-${idx}`;
    kb.inlineImages[imgId] = dataUrl;
    const tag = `[img:${imgId}]`;

    if (forceVisual) {
      const colEl = colSide === "right" ? el.previewColRight : el.previewColLeft;
      const colName = colSide === "right" ? "colRight" : "colLeft";
      const lines = (kb[colName] || "").split(/\r?\n/);
      const ctxInfo = getVisualCaretSplitContext(colEl);
      const lineIdx = Math.min(ctxInfo.lineIndex, Math.max(0, lines.length - 1));
      const rawLine = lines[lineIdx] || "";
      const { align, content } = extractLineAlignment(rawLine.trim());

      if (!content) {
        lines[lineIdx] = formatAlignedContent(`[img:${imgId}]`, align);
      } else if (matchSplitRowContent(content)) {
        lines.splice(lineIdx + 1, 0, `[img:${imgId}]`);
      } else if (ctxInfo.atStart) {
        lines[lineIdx] = formatAlignedContent(`[img:${imgId}:${SPLIT_ROW_DEFAULT_PCT}%] | ${content}`, align);
      } else {
        lines[lineIdx] = formatAlignedContent(`${content} | [img:${imgId}:${SPLIT_ROW_DEFAULT_PCT}%]`, align);
      }

      commitColumnText(kb, colSide, lines.join("\n"));
      const targetIdx = !content || !matchSplitRowContent(content) ? lineIdx : lineIdx + 1;
      placeCaretInVisualLine(colEl, targetIdx, true);
      showToast(t("pastedInlineImgToast", { tag }), "success");
      return;
    }

    const textarea = colSide === "right" ? el.colRightInput : el.colLeftInput;
    const start = textarea.selectionStart ?? textarea.value.length;
    const end = textarea.selectionEnd ?? textarea.value.length;
    const before = textarea.value.slice(0, start);
    const after = textarea.value.slice(end);
    const lineStart = before.lastIndexOf("\n") + 1;
    const nextNlAfter = after.indexOf("\n");
    const beforeOnLine = before.slice(lineStart);
    const afterOnLine = nextNlAfter === -1 ? after : after.slice(0, nextNlAfter);
    const hasBefore = beforeOnLine.trim().length > 0;
    const hasAfter = afterOnLine.trim().length > 0;

    let nextValue;
    let caret;
    if (!hasBefore && !hasAfter) {
      const inserted = `[img:${imgId}]`;
      nextValue = before + inserted + after;
      caret = before.length + inserted.length;
    } else if (hasBefore && /\|\s*$/.test(beforeOnLine)) {
      const spaceBefore = /\s$/.test(beforeOnLine) ? "" : " ";
      const spaceAfter = hasAfter && !/^\s/.test(afterOnLine) ? " " : "";
      const inserted = `${spaceBefore}[img:${imgId}:${SPLIT_ROW_DEFAULT_PCT}%]${spaceAfter}`;
      nextValue = before + inserted + after;
      caret = before.length + inserted.length;
    } else if (hasAfter && /^\s*\|/.test(afterOnLine)) {
      const spaceBefore = hasBefore && !/\s$/.test(beforeOnLine) ? " " : "";
      const spaceAfter = /^\s/.test(afterOnLine) ? "" : " ";
      const inserted = `${spaceBefore}[img:${imgId}:${SPLIT_ROW_DEFAULT_PCT}%]${spaceAfter}`;
      nextValue = before + inserted + after;
      caret = before.length + inserted.length;
    } else if (!hasBefore && hasAfter) {
      const inserted = `[img:${imgId}:${SPLIT_ROW_DEFAULT_PCT}%] | `;
      nextValue = before + inserted + after;
      caret = before.length + inserted.length;
    } else {
      const lineEnd = nextNlAfter === -1 ? textarea.value.length : end + nextNlAfter;
      const fullLine = `${beforeOnLine}${afterOnLine}`.trimEnd();
      const splitTag = ` | [img:${imgId}:${SPLIT_ROW_DEFAULT_PCT}%]`;
      nextValue = textarea.value.slice(0, lineStart) + fullLine + splitTag + textarea.value.slice(lineEnd);
      caret = lineStart + fullLine.length + splitTag.length;
    }

    commitColumnText(kb, colSide, nextValue);
    textarea.focus();
    textarea.setSelectionRange(caret, caret);
    showToast(t("pastedInlineImgToast", { tag }), "success");
  }

  // Empêche les boutons d'outils de voler le focus / perdre la sélection dans l'éditeur Visuel ou Texte
  document.getElementById("textFormatDock")?.addEventListener("mousedown", (e) => {
    if (e.target.closest(".fmt-btn, .sym-btn")) {
      e.preventDefault();
    }
  });

  el.btnUndo.addEventListener("click", undoCurrentKneeboard);
  el.btnRedo.addEventListener("click", redoCurrentKneeboard);
  el.btnFmtHeading.addEventListener("click", toggleHeadingOnSelectedLines);

  document.querySelectorAll(".fmt-btn[data-wrap-start]").forEach((btn) => {
    btn.addEventListener("click", () => {
      wrapSelectionInEditor(btn.dataset.wrapStart, btn.dataset.wrapEnd);
    });
  });

  document.querySelectorAll(".fmt-btn[data-align]").forEach((btn) => {
    btn.addEventListener("click", () => {
      alignSelectedLines(btn.dataset.align);
    });
  });

  el.btnInsertInlineImage.addEventListener("click", () => {
    const kb = getSelectedKneeboard();
    if (!kb || kb.mode !== "text") return;
    el.inlineImageInput.value = "";
    el.inlineImageInput.click();
  });

  el.inlineImageInput.addEventListener("change", async (e) => {
    const file = e.target.files?.[0];
    if (file && file.type.startsWith("image/")) {
      await insertInlineImageIntoColumn(file);
    }
  });

  el.colLeftInput.addEventListener("focus", () => {
    state.activeColSide = "left";
  });

  el.colRightInput.addEventListener("focus", () => {
    state.activeColSide = "right";
  });

  el.colLeftInput.addEventListener("input", (e) => {
    const kb = getSelectedKneeboard();
    if (!kb) return;
    commitColumnText(kb, "left", e.target.value, { renderTextarea: false, typing: true });
  });

  el.colRightInput.addEventListener("input", (e) => {
    const kb = getSelectedKneeboard();
    if (!kb) return;
    commitColumnText(kb, "right", e.target.value, { renderTextarea: false, typing: true });
  });

  [
    { el: el.colLeftInput, side: "left" },
    { el: el.colRightInput, side: "right" }
  ].forEach(({ el: textarea, side }) => {
    ["dragenter", "dragover"].forEach((evtName) => {
      textarea.addEventListener(evtName, (e) => {
        if (e.dataTransfer?.types?.includes("Files")) {
          e.preventDefault();
          textarea.classList.add("dragover");
        }
      });
    });

    ["dragleave", "drop"].forEach((evtName) => {
      textarea.addEventListener(evtName, () => {
        textarea.classList.remove("dragover");
      });
    });

    textarea.addEventListener("drop", async (e) => {
      const file = Array.from(e.dataTransfer?.files || []).find((f) => f.type.startsWith("image/"));
      if (file) {
        e.preventDefault();
        state.activeColSide = side;
        await insertInlineImageIntoColumn(file, textarea);
      }
    });
  });

  function bindVisualColumnEvents(colEl, colSide) {
    colEl.addEventListener("focus", () => {
      state.activeColSide = colSide;
    });

    colEl.addEventListener("input", () => {
      const kb = getSelectedKneeboard();
      if (!kb || kb.mode !== "text") return;
      commitColumnText(kb, colSide, serializeDomColumnToText(colEl), {
        renderDom: false,
        typing: true
      });
    });

    colEl.addEventListener("blur", () => {
      const kb = getSelectedKneeboard();
      if (!kb || kb.mode !== "text") return;
      const colName = colSide === "right" ? "colRight" : "colLeft";
      renderColumnToDom(colEl, kb[colName], kb.inlineImages);
    });

    colEl.addEventListener("keydown", (e) => {
      if (e.key !== "Enter") return;
      const kb = getSelectedKneeboard();
      if (!kb || kb.mode !== "text") return;
      const selInfo = getVisualRangeInCol(colEl);
      if (!selInfo) return;
      const { sel, range } = selInfo;
      const lineNode = findTopLevelChild(colEl, range.startContainer);
      if (!lineNode || lineNode.nodeType !== Node.ELEMENT_NODE) return;

      if (lineNode.classList.contains("kb-split-row")) {
        e.preventDefault();
        if (e.shiftKey) {
          const textCol = lineNode.querySelector(".kb-split-text");
          if (!textCol) return;
          const subLine =
            (range.startContainer.nodeType === Node.ELEMENT_NODE
              ? range.startContainer
              : range.startContainer.parentElement
            )?.closest(".kb-split-subline") || textCol.lastElementChild;
          const newSub = document.createElement("div");
          newSub.className = "kb-split-subline";
          newSub.appendChild(document.createElement("br"));
          if (subLine && subLine.parentNode === textCol) {
            textCol.insertBefore(newSub, subLine.nextSibling);
          } else {
            textCol.appendChild(newSub);
          }
          const r = document.createRange();
          r.selectNodeContents(newSub);
          r.collapse(true);
          sel.removeAllRanges();
          sel.addRange(r);
        } else {
          const newLine = document.createElement("div");
          newLine.className = "kb-line align-left";
          newLine.appendChild(document.createElement("br"));
          colEl.insertBefore(newLine, lineNode.nextSibling);
          const r = document.createRange();
          r.selectNodeContents(newLine);
          r.collapse(true);
          sel.removeAllRanges();
          sel.addRange(r);
        }
        commitColumnText(kb, colSide, serializeDomColumnToText(colEl), {
          renderDom: false,
          typing: true
        });
        return;
      }

      if (lineNode.classList.contains("kb-section-title")) {
        e.preventDefault();
        const afterRange = document.createRange();
        afterRange.setStart(range.endContainer, range.endOffset);
        afterRange.setEnd(lineNode, lineNode.childNodes.length);
        const trailingFrag = afterRange.extractContents();
        const newLine = document.createElement("div");
        newLine.className = "kb-line align-left";
        if (trailingFrag.textContent.trim()) {
          newLine.appendChild(trailingFrag);
        } else {
          newLine.appendChild(document.createElement("br"));
        }
        colEl.insertBefore(newLine, lineNode.nextSibling);
        const r = document.createRange();
        r.selectNodeContents(newLine);
        r.collapse(true);
        sel.removeAllRanges();
        sel.addRange(r);
        commitColumnText(kb, colSide, serializeDomColumnToText(colEl), {
          renderDom: false,
          typing: true
        });
      }
    });

    colEl.addEventListener("paste", (e) => {
      const hasImage = Array.from(e.clipboardData?.items || []).some((it) =>
        it.type.startsWith("image/")
      );
      if (hasImage) return;

      const plain = e.clipboardData?.getData("text/plain");
      if (typeof plain !== "string") return;
      e.preventDefault();

      const kb = getSelectedKneeboard();
      if (!kb || kb.mode !== "text") return;
      const selInfo = getVisualRangeInCol(colEl);
      if (!selInfo) return;
      const { sel, range } = selInfo;
      recordDiscreteChange(kb);
      range.deleteContents();

      const linesToPaste = plain.split(/\r?\n/);
      if (linesToPaste.length === 1) {
        const tn = document.createTextNode(linesToPaste[0]);
        range.insertNode(tn);
        const r = document.createRange();
        r.setStartAfter(tn);
        r.collapse(true);
        sel.removeAllRanges();
        sel.addRange(r);
        commitColumnText(kb, colSide, serializeDomColumnToText(colEl), { renderDom: false });
      } else {
        const textVal = linesToPaste.join("\n");
        const tn = document.createTextNode(textVal);
        range.insertNode(tn);
        const nextText = serializeDomColumnToText(colEl);
        commitColumnText(kb, colSide, nextText);
      }
    });

    ["dragenter", "dragover"].forEach((evtName) => {
      colEl.addEventListener(evtName, (e) => {
        if (e.dataTransfer?.types?.includes("Files")) {
          e.preventDefault();
          colEl.classList.add("dragover");
        }
      });
    });

    ["dragleave", "drop"].forEach((evtName) => {
      colEl.addEventListener(evtName, () => {
        colEl.classList.remove("dragover");
      });
    });

    colEl.addEventListener("drop", async (e) => {
      const file = Array.from(e.dataTransfer?.files || []).find((f) => f.type.startsWith("image/"));
      if (file) {
        e.preventDefault();
        state.activeColSide = colSide;
        await insertInlineImageIntoColumn(file, colEl);
      }
    });
  }

  bindVisualColumnEvents(el.previewColLeft, "left");
  bindVisualColumnEvents(el.previewColRight, "right");

  el.searchInput.addEventListener("input", (e) => {
    state.searchQuery = e.target.value;
    renderTable();
  });

  el.btnExportJson.addEventListener("click", exportBackupJson);

  el.btnImportJson.addEventListener("click", () => {
    el.jsonFileInput.value = "";
    el.jsonFileInput.click();
  });

  el.jsonFileInput.addEventListener("change", (e) => {
    const file = e.target.files?.[0];
    if (file) {
      importBackupJsonFile(file);
    }
  });

  el.btnResetSamples.addEventListener("click", () => {
    if (!window.confirm(t("confirmResetSamples"))) {
      return;
    }
    const samples = createSampleKneeboards().map((s) => ({ ...s, id: createId() }));
    state.kneeboards = [...samples, ...state.kneeboards];
    state.listTab = "aircraft";
    state.selectedId = samples[0].id;
    rememberSelectedForTab(samples[0]);
    try {
      localStorage.setItem(STORAGE_KEYS.LIST_TAB, "aircraft");
    } catch {
      // Ignore
    }
    saveState();
    updateDcsStatusUi();
    renderTable();
    renderEditor();
    showToast(t("toastSamplesAdded"), "success");
  });

  el.btnTabAircraft?.addEventListener("click", () => setListTab("aircraft"));
  el.btnTabMaps?.addEventListener("click", () => setListTab("maps"));

  el.btnLangToggle.addEventListener("click", () => {
    applyLanguage(state.lang === "fr" ? "en" : "fr", true);
  });

  // Raccourci global Ctrl+V pour coller une image (dans la colonne active si focus texte, sinon fiche Image)
  document.addEventListener("paste", async (e) => {
    const items = e.clipboardData?.items;
    if (!items) return;
    for (const item of items) {
      if (item.type.startsWith("image/")) {
        e.preventDefault();
        const blob = item.getAsFile();
        if (blob) {
          const kb = getSelectedKneeboard();
          const activeEl = document.activeElement;
          const isEditingColumn =
            kb &&
            kb.mode === "text" &&
            (activeEl === el.colLeftInput ||
              activeEl === el.colRightInput ||
              activeEl === el.previewColLeft ||
              activeEl === el.previewColRight);

          if (isEditingColumn) {
            await insertInlineImageIntoColumn(blob, activeEl);
          } else {
            const dataUrl = await readBlobAsDataUrl(blob);
            await applyImageToKneeboard(dataUrl, t("pastedImageName"));
          }
        }
        return;
      }
    }
  });

  function openHelpModal() {
    el.helpModal.classList.remove("hidden");
    el.btnCloseHelp.focus();
  }

  function closeHelpModal() {
    el.helpModal.classList.add("hidden");
  }

  function openOvgmeModal() {
    closeHelpModal();
    el.ovgmeModal?.classList.remove("hidden");
    el.btnCloseOvgme?.focus();
  }

  function closeOvgmeModal() {
    el.ovgmeModal?.classList.add("hidden");
  }

  el.btnHelp.addEventListener("click", openHelpModal);
  el.btnCloseHelp.addEventListener("click", closeHelpModal);
  el.helpModal.addEventListener("click", (e) => {
    if (e.target === el.helpModal) {
      closeHelpModal();
    }
  });
  el.helpModalBody.addEventListener("click", (e) => {
    if (e.target.closest("[data-open-ovgme]")) {
      openOvgmeModal();
    }
  });

  el.btnCloseOvgme?.addEventListener("click", closeOvgmeModal);
  el.ovgmeModal?.addEventListener("click", (e) => {
    if (e.target === el.ovgmeModal) {
      closeOvgmeModal();
    }
  });

  el.btnOpenTrash.addEventListener("click", openTrashModal);
  el.btnCloseTrash.addEventListener("click", closeTrashModal);
  el.btnEmptyTrash.addEventListener("click", emptyTrash);
  el.trashModal.addEventListener("click", (e) => {
    if (e.target === el.trashModal) {
      closeTrashModal();
    }
  });

  document.addEventListener("pointerdown", (e) => {
    if (
      activeFolderDropdown &&
      !e.target.closest("#folderDropdownMenu") &&
      !e.target.closest(".folder-combobox")
    ) {
      closeFolderDropdown();
    }
  });
  document.querySelector(".table-container")?.addEventListener("scroll", closeFolderDropdown);
  window.addEventListener("resize", closeFolderDropdown);

  // Raccourcis clavier (F1 aide, Échap fermer aide/corbeille, Ctrl+S enregistrer, Ctrl+Z annuler, Ctrl+Y / Ctrl+Maj+Z rétablir)
  document.addEventListener("keydown", (e) => {
    if (e.key === "F1") {
      e.preventDefault();
      if (el.helpModal.classList.contains("hidden")) {
        openHelpModal();
      } else {
        closeHelpModal();
      }
      return;
    }

    if (e.key === "Escape") {
      if (el.ovgmeModal && !el.ovgmeModal.classList.contains("hidden")) {
        e.preventDefault();
        closeOvgmeModal();
        return;
      }
      if (!el.trashModal.classList.contains("hidden")) {
        e.preventDefault();
        closeTrashModal();
        return;
      }
      if (!el.helpModal.classList.contains("hidden")) {
        e.preventDefault();
        closeHelpModal();
        return;
      }
    }

    if (!(e.ctrlKey || e.metaKey) || e.altKey) return;
    const key = e.key.toLowerCase();

    if (key === "s") {
      e.preventDefault();
      saveCurrentKneeboard();
      return;
    }

    const activeEl = document.activeElement;
    const isUtilityInput =
      activeEl === el.searchInput ||
      activeEl?.classList?.contains("target-folder-input");
    if (isUtilityInput) return;

    if (key === "z" && !e.shiftKey) {
      e.preventDefault();
      undoCurrentKneeboard();
    } else if (key === "y" || (key === "z" && e.shiftKey)) {
      e.preventDefault();
      redoCurrentKneeboard();
    }
  });

  // Glisser-déposer sur la zone image
  ["dragenter", "dragover"].forEach((evtName) => {
    el.imageDropzone.addEventListener(evtName, (e) => {
      e.preventDefault();
      el.imageDropzone.classList.add("dragover");
    });
  });

  ["dragleave", "drop"].forEach((evtName) => {
    el.imageDropzone.addEventListener(evtName, (e) => {
      e.preventDefault();
      el.imageDropzone.classList.remove("dragover");
    });
  });

  el.imageDropzone.addEventListener("drop", (e) => {
    if (e.dataTransfer?.files?.length) {
      handleImportedFiles(e.dataTransfer.files);
    }
  });

  // ==========================================
  // Initialisation
  // ==========================================
  initTheme();
  initLanguage();
  loadState();
  setTextViewMode(state.textViewMode);
  updateDcsStatusUi();
  restoreSavedDcsDirectory();
  renderTable();
  renderEditor();
})();
