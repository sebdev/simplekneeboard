(() => {
  "use strict";

  const STORAGE_KEYS = {
    KNEEBOARDS: "simplekb_kneeboards_v1",
    SELECTED_ID: "simplekb_selected_id_v1",
    THEME: "simplekb_theme_v1",
    KEYWORDS: "simplekb_keywords_v1",
    KEYWORDS_BLUE: "simplekb_keywords_blue_v1",
    KEYWORDS_GREEN: "simplekb_keywords_green_v1",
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
      noFolderLinked: "Aucun dossier lié",
      btnNew: "Nouveau",
      newTitle: "Créer une nouvelle planchette",
      btnSave: "Enregistrer",
      saveTitle: "Enregistrer localement et écrire le PNG dans DCS si KB est coché",
      btnDelete: "Supprimer",
      deleteTitle: "Supprimer la planchette sélectionnée",
      btnExportPng: "Exporter en PNG",
      exportPngTitle: "Télécharger la planchette en image PNG",
      btnHelp: "Aide",
      helpTitle: "Guide d'utilisation de SimpleKB (F1)",
      themeTitle: "Basculer mode sombre / mode clair",
      langToggleTitle: "Switch to English",
      namePlaceholder: "Nom de la planchette...",
      modeText: "Texte",
      modeImage: "Image",
      viewSplit: "Éditeur + Aperçu",
      viewEdit: "Éditeur seul",
      viewPreview: "Aperçu seul",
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
      kwRedTitle: "Mots-clés automatiquement colorés en rouge",
      labelRed: "Rouge :",
      kwBlueTitle: "Mots-clés automatiquement colorés en bleu",
      labelBlue: "Bleu :",
      kwBluePlaceholder: "ex: TACAN, ILS, TGP",
      kwGreenTitle: "Mots-clés automatiquement colorés en vert",
      labelGreen: "Vert :",
      kwGreenPlaceholder: "ex: ON, READY, SAFE",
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
      splitImgLeftTitle: "Placer l'image à gauche du texte",
      splitImgRightTitle: "Placer l'image à droite du texte",
      labelSymbols: "Symboles :",
      syntaxTagsHtml: "<code># Titre</code><code>**gras**</code><code>[r:rouge]</code><code>[b:bleu]</code><code>[v:vert]</code><code>[c] centré</code><code>[d] droite</code><code>texte | [img:id]</code>",
      colLeft: "Colonne gauche",
      colSingle: "Contenu",
      colRight: "Colonne droite",
      noImageTitle: "Aucune image chargée pour cette planchette",
      noImageHint: "Faites <strong>Ctrl+V</strong> pour coller une capture, glissez-déposez un fichier ici ou cliquez sur <strong>Importer image(s)</strong>.",
      imageBgTitle: "Couleur de fond des marges pour l'export 1024 × 1365",
      labelBg: "Fond :",
      searchPlaceholder: "Filtrer par nom ou dossier...",
      btnSaveJson: "Sauvegarder .json",
      saveJsonTitle: "Télécharger une sauvegarde complète de toutes vos fiches (.json)",
      btnLoadJson: "Charger .json",
      loadJsonTitle: "Restaurer vos fiches depuis un fichier .json",
      btnSamples: "Exemples",
      samplesTitle: "Réinjecter les fiches d'exemple",
      buildTitle: "Version et numéro de build",
      helpModalTitle: "Guide d'utilisation — SimpleKB",
      helpModalSubtitle: "Gestionnaire de Kneeboards pour DCS World (export PNG 1024 × 1365 px)",
      closeHelpTitle: "Fermer (Échap)",
      untitled: "Sans titre",
      noKneeboard: "Aucune planchette",
      kbCounter: "{active}/{total} actives",
      emptyTable: "Aucune planchette trouvée.",
      folderPlaceholder: "Global (vide)",
      folderTitle: "Vide pour global, ou sous-dossier DCS (ex: FA-18C_hornet)",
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
      errLoadJson: "Impossible de charger le fichier JSON : {msg}",
      errNoDirPicker: "Votre navigateur ne supporte pas showDirectoryPicker. Utilisez Chrome ou Edge (HTTPS / localhost).",
      toastDcsLinkedRestored: "Dossier « {label} » lié — sauvegarde restaurée et {count} PNG synchronisé(s).",
      toastDcsLinkedSynced: "Dossier « {label} » lié — {count} planchette(s) active(s) et {file} synchronisés.",
      toastDcsLinkedOnly: "Dossier « {label} » lié ({file} sauvegardé).",
      errOpenDir: "Impossible d'ouvrir le dossier : {msg}",
      toastKbEnabledNoDcs: "« {name} » activée. Liez un dossier DCS pour générer le PNG automatiquement.",
      toastKbCreated: "Nouvelle planchette créée.",
      toastSavedWithDcs: "« {name} » enregistrée (local + {file}).",
      toastSavedLocal: "« {name} » enregistrée en local.",
      confirmDelete: "Supprimer la planchette « {name} » ?",
      toastDeleted: "Planchette « {name} » supprimée.",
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
            <li>Cliquez sur <strong>Dossier DCS</strong> dans la barre du haut et sélectionnez votre dossier local (généralement <code>Saved Games\\DCS</code> ou <code>Saved Games\\DCS.openbeta</code>) — nécessite <strong>Chrome</strong> ou <strong>Edge</strong>. Le sous-dossier <code>Kneeboard</code> est automatiquement utilisé ou créé si besoin.</li>
            <li>Dans le tableau de droite, renseignez <strong>Target Folder</strong> : laissez <em>vide</em> pour une planchette <strong>Global</strong> (tous appareils), ou choisissez/saisissez un sous-dossier appareil (ex. <code>FA-18C_hornet</code>, <code>F-16C_50</code>, <code>A-10C_2</code>).</li>
            <li>Cochez la case <strong>KB</strong> (ou cliquez sur <strong>Enregistrer</strong> / <code>Ctrl+S</code>) : l'image PNG est générée et écrite directement dans le bon sous-dossier de <code>Kneeboard</code>. Décocher <strong>KB</strong> retire le PNG correspondant.</li>
          </ul>
        </section>
        <section class="help-section">
          <h3>2. Éditer une planchette Texte (1 ou 2 colonnes)</h3>
          <ul>
            <li><strong>Colonnes</strong> : choisissez <strong>2 colonnes</strong> (par défaut) ou <strong>1 colonne</strong> pleine largeur pour les fiches plus larges.</li>
            <li><strong>Feuille</strong> : <em>Papier gris</em> (par défaut, doux pour les yeux), <em>Papier clair</em> ou <em>Tactique sombre</em>.</li>
            <li><strong>Mise en forme</strong> :
              <ul>
                <li><code># Titre</code> en début de ligne → titre de section en gras souligné.</li>
                <li><code>**texte**</code> (ou bouton <strong>G</strong>) → texte en gras.</li>
                <li><code>[r:texte]</code>, <code>[b:texte]</code>, <code>[v:texte]</code> (ou boutons <strong>Rouge</strong>, <strong>Bleu</strong>, <strong>Vert</strong> sur votre sélection) → coloration ponctuelle.</li>
                <li><code>[c] </code> / <code>[d] </code> en début de ligne (ou boutons d'alignement gauche / centré / droite) → aligner titres, textes et images.</li>
              </ul>
            </li>
            <li><strong>Mots-clés automatiques</strong> : les champs <strong>Rouge</strong>, <strong>Bleu</strong> et <strong>Vert</strong> de la barre d'édition colorent automatiquement les mots entiers correspondants (séparés par des virgules) sur toutes vos fiches.</li>
            <li><strong>Insérer des images dans une colonne</strong> : cliquez sur <strong>+ Image</strong>, collez avec <code>Ctrl+V</code> quand votre curseur est dans une colonne, ou glissez-déposez un fichier image sur la colonne :
              <ul>
                <li><strong>Sur une ligne vide</strong> : image pleine largeur (<code>[img:img-1]</code>).</li>
                <li><strong>Sur une ligne de texte</strong> : le séparateur <code>|</code> est ajouté automatiquement (<code>Texte | [img:img-1:30%]</code>, ou <code>[img:img-1:30%] | Texte</code> si le curseur est en début de ligne). Toutes les vignettes s'alignent verticalement, et <code>\\</code> permet d'écrire le texte sur plusieurs lignes à côté de la photo.</li>
              </ul>
              Survolez n'importe quelle image dans l'aperçu pour ajuster sa taille, son alignement ou basculer gauche/droite.
            </li>
          </ul>
        </section>
        <section class="help-section">
          <h3>3. Planchettes Image (cartes, briefings, schémas)</h3>
          <ul>
            <li><strong>Coller image (<code>Ctrl+V</code>)</strong> : colle une capture d'écran depuis le presse-papier (en dehors d'une colonne texte).</li>
            <li><strong>Importer image(s)</strong> : sélectionnez une ou plusieurs images (PNG, JPG, WebP…) d'un coup — SimpleKB crée automatiquement une planchette dédiée par image.</li>
            <li><strong>Mise à l'échelle automatique</strong> : l'image est étirée ou réduite proportionnellement à la taille maximale dans le format <code>1024 × 1365</code> px sans aucune déformation, sur le <strong>Fond</strong> choisi (<em>Noir</em> par défaut, <em>Papier gris</em>, <em>Papier clair</em> ou <em>Tactique sombre</em>).</li>
          </ul>
        </section>
        <section class="help-section">
          <h3>4. Sauvegarde, restauration et raccourcis</h3>
          <ul>
            <li><strong>Sauvegarde automatique</strong> : vos fiches, images intégrées et listes de mots-clés couleur sont enregistrées dans le navigateur (<code>localStorage</code>) ainsi que dans <code>simplekb-data.json</code> à l'intérieur du dossier <code>Kneeboard</code>.</li>
            <li><strong>Sauvegarder .json / Charger .json</strong> (en bas à droite) : exportez ou restaurez toutes vos planchettes (textes, images et mots-clés) dans un fichier portable.</li>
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
      noFolderLinked: "No folder linked",
      btnNew: "New",
      newTitle: "Create a new kneeboard",
      btnSave: "Save",
      saveTitle: "Save locally and write PNG to DCS if KB is checked",
      btnDelete: "Delete",
      deleteTitle: "Delete selected kneeboard",
      btnExportPng: "Export PNG",
      exportPngTitle: "Download kneeboard as a PNG image",
      btnHelp: "Help",
      helpTitle: "SimpleKB User Guide (F1)",
      themeTitle: "Toggle dark / light mode",
      langToggleTitle: "Passer en français",
      namePlaceholder: "Kneeboard name...",
      modeText: "Text",
      modeImage: "Image",
      viewSplit: "Editor + Preview",
      viewEdit: "Editor only",
      viewPreview: "Preview only",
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
      kwRedTitle: "Keywords automatically highlighted in red",
      labelRed: "Red:",
      kwBlueTitle: "Keywords automatically highlighted in blue",
      labelBlue: "Blue:",
      kwBluePlaceholder: "e.g., TACAN, ILS, TGP",
      kwGreenTitle: "Keywords automatically highlighted in green",
      labelGreen: "Green:",
      kwGreenPlaceholder: "e.g., ON, READY, SAFE",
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
      splitImgLeftTitle: "Place image on the left of text",
      splitImgRightTitle: "Place image on the right of text",
      labelSymbols: "Symbols:",
      syntaxTagsHtml: "<code># Title</code><code>**bold**</code><code>[r:red]</code><code>[b:blue]</code><code>[v:green]</code><code>[c] center</code><code>[d] right</code><code>text | [img:id]</code>",
      colLeft: "Left column",
      colSingle: "Content",
      colRight: "Right column",
      noImageTitle: "No image loaded for this kneeboard",
      noImageHint: "Press <strong>Ctrl+V</strong> to paste a screenshot, drag & drop a file here, or click <strong>Import image(s)</strong>.",
      imageBgTitle: "Margin background color for 1024 × 1365 export",
      labelBg: "Background:",
      searchPlaceholder: "Filter by name or folder...",
      btnSaveJson: "Save .json",
      saveJsonTitle: "Download a full backup of all your kneeboards (.json)",
      btnLoadJson: "Load .json",
      loadJsonTitle: "Restore your kneeboards from a .json file",
      btnSamples: "Samples",
      samplesTitle: "Re-add sample kneeboards",
      buildTitle: "Version and build number",
      helpModalTitle: "User Guide — SimpleKB",
      helpModalSubtitle: "DCS World Kneeboard Manager (1024 × 1365 px PNG export)",
      closeHelpTitle: "Close (Esc)",
      untitled: "Untitled",
      noKneeboard: "No kneeboard",
      kbCounter: "{active}/{total} active",
      emptyTable: "No kneeboards found.",
      folderPlaceholder: "Global (empty)",
      folderTitle: "Empty for global, or DCS subfolder (e.g., FA-18C_hornet)",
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
      errLoadJson: "Unable to load JSON file: {msg}",
      errNoDirPicker: "Your browser does not support showDirectoryPicker. Use Chrome or Edge (HTTPS / localhost).",
      toastDcsLinkedRestored: "Folder « {label} » linked — backup restored and {count} PNG(s) synced.",
      toastDcsLinkedSynced: "Folder « {label} » linked — {count} active kneeboard(s) and {file} synced.",
      toastDcsLinkedOnly: "Folder « {label} » linked ({file} saved).",
      errOpenDir: "Unable to open folder: {msg}",
      toastKbEnabledNoDcs: "« {name} » enabled. Link a DCS folder to generate the PNG automatically.",
      toastKbCreated: "New kneeboard created.",
      toastSavedWithDcs: "« {name} » saved (local + {file}).",
      toastSavedLocal: "« {name} » saved locally.",
      confirmDelete: "Delete kneeboard « {name} »?",
      toastDeleted: "Kneeboard « {name} » deleted.",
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
            <li>Click <strong>DCS Folder</strong> in the top bar and select your local folder (typically <code>Saved Games\\DCS</code> or <code>Saved Games\\DCS.openbeta</code>) — requires <strong>Chrome</strong> or <strong>Edge</strong>. The <code>Kneeboard</code> subfolder is automatically used or created if needed.</li>
            <li>In the right-hand table, set <strong>Target Folder</strong>: leave <em>empty</em> for a <strong>Global</strong> kneeboard (all aircraft), or pick/type an aircraft subfolder (e.g., <code>FA-18C_hornet</code>, <code>F-16C_50</code>, <code>A-10C_2</code>).</li>
            <li>Check the <strong>KB</strong> box (or click <strong>Save</strong> / <code>Ctrl+S</code>): the PNG is generated and written directly into the matching <code>Kneeboard</code> subfolder. Unchecking <strong>KB</strong> removes that PNG.</li>
          </ul>
        </section>
        <section class="help-section">
          <h3>2. Edit a Text Kneeboard (1 or 2 columns)</h3>
          <ul>
            <li><strong>Columns</strong>: choose <strong>2 columns</strong> (default) or full-width <strong>1 column</strong> for wider sheets.</li>
            <li><strong>Sheet</strong>: <em>Gray paper</em> (default, easy on the eyes), <em>Light paper</em>, or <em>Tactical dark</em>.</li>
            <li><strong>Formatting</strong>:
              <ul>
                <li><code># Title</code> at the start of a line → bold underlined section heading.</li>
                <li><code>**text**</code> (or <strong>B</strong> button) → bold text.</li>
                <li><code>[r:text]</code>, <code>[b:text]</code>, <code>[v:text]</code> (or <strong>Red</strong>, <strong>Blue</strong>, <strong>Green</strong> buttons on your selection) → inline color highlighting.</li>
                <li><code>[c] </code> / <code>[d] </code> at the start of a line (or left / center / right alignment buttons) → align headings, text, and images.</li>
              </ul>
            </li>
            <li><strong>Automatic keywords</strong>: the <strong>Red</strong>, <strong>Blue</strong>, and <strong>Green</strong> inputs in the editor bar automatically highlight matching whole words (comma-separated) across all your kneeboards.</li>
            <li><strong>Insert images into a column</strong>: click <strong>+ Image</strong>, press <code>Ctrl+V</code> while your cursor is inside a column, or drag &amp; drop an image file onto a column:
              <ul>
                <li><strong>On an empty line</strong>: standalone image (<code>[img:img-1]</code>).</li>
                <li><strong>On a text line</strong>: the <code>|</code> separator is added automatically (<code>Text | [img:img-1:30%]</code>, or <code>[img:img-1:30%] | Text</code> if the cursor is at the start of the line). All thumbnails line up cleanly, and <code>\\</code> lets you wrap text onto multiple lines next to the image.</li>
              </ul>
              Hover over any image in the preview to resize it, align it, or flip left/right.
            </li>
          </ul>
        </section>
        <section class="help-section">
          <h3>3. Image Kneeboards (charts, briefings, diagrams)</h3>
          <ul>
            <li><strong>Paste image (<code>Ctrl+V</code>)</strong>: pastes a screenshot from the clipboard (when outside a text column).</li>
            <li><strong>Import image(s)</strong>: select one or more images (PNG, JPG, WebP…) at once — SimpleKB automatically creates one dedicated kneeboard per image.</li>
            <li><strong>Automatic scaling</strong>: the image is scaled up or down proportionally to maximum fit within <code>1024 × 1365</code> px with zero distortion, centered on the chosen <strong>Background</strong> (<em>Black</em> by default, <em>Gray paper</em>, <em>Light paper</em>, or <em>Tactical dark</em>).</li>
          </ul>
        </section>
        <section class="help-section">
          <h3>4. Backup, restore, and shortcuts</h3>
          <ul>
            <li><strong>Auto-save</strong>: your kneeboards, embedded images, and colored keyword lists are saved in browser storage (<code>localStorage</code>) as well as in <code>simplekb-data.json</code> inside your linked <code>Kneeboard</code> folder.</li>
            <li><strong>Save .json / Load .json</strong> (bottom right): export or restore all your kneeboards (text, images, and keywords) in a portable file.</li>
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

  const DEFAULT_KEYWORDS = "REQ, SELECT, GO, ENGAGE, SHOW, ABORT, HOLD, RTB";
  const CANVAS_WIDTH = 1024;
  const CANVAS_HEIGHT = 1365;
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
REQ Takeoff — Demander décollage
REQ Landing — Demander atterrissage
REQ Taxi to Runway — Roulage piste
REQ Startup — Mise en route
SELECT Tune ATC — Régler fréquence ATC
ABORT Takeoff — Annuler décollage

# AWACS / OVERLORD
REQ Bogey Dope — Cap / distance menace
REQ Picture — Situation tactique globale
REQ Declare — Identifier contact verrouillé
REQ Vector to Homeplate — Cap retour base
REQ Vector to Tanker — Cap ravitailleur

# TANKER (TEXACO / SHELL / ARCO)
REQ Rejoin — Annoncer approche ravitailleur
REQ Refuel — Prêt à ravitailler (Precontact)
GO — Autorisation / Prêt (Clear)
ABORT — Interrompre ravitaillement`,
        colRight: `# FLIGHT / AILIERS
GO Trail / Spread / Echelon — Formation
ENGAGE Bandits — Engager chasseurs
ENGAGE Ground Targets — Attaquer sol
ENGAGE My Target — Engager ma cible
HOLD Position — Maintenir orbite
RTB — Retour base (Rejoin & Land)
GO Weapons Free / Weapons Hold

# JESTER / RIO (F-14)
SELECT Radar Mode TWS / RWS
SELECT Range 50 / 100 / 200
REQ Target — Verrouiller cible
SHOW Map / Marker — Afficher repère

# SUPERCARRIER / MARSHALL
REQ Inbound — Annoncer arrivée (Case I/III)
REQ Ball / Clara — Visuel miroir appontage
SELECT Tower / Marshall — Changer canal
SHOW Kneeboard — Ouvrir/masquer planchette`,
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
SELECT **INS KNOB** → GND (ou CV sur porte-avions)
SELECT **STD HDG** sur AMPCD (alignement rapide ~1m30)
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
REQ Taxi — Demander roulage

# 5. FENCE IN (ENTRÉE ZONE)
**MASTER ARM** → ARM
SELECT **A/A** ou **A/G** Master Mode
SELECT **RWR / DISPENSER** → ON / BYPASS
**EXT LIGHTS** → OFF (ou NVG)
**TGP / FLIR** → ON / STBY → A/G
SHOW **SA PAGE** sur AMPCD
SHOW **EW PAGE** ou **STORES** sur DDI G

# 6. URGENCES / RAPPEL
GO **HOOK** → DN (Case I/III uniquement)
HOLD **BINGO** → Régler carburant mini
ABORT **Jettison** → SELECT Stores + PUSH`,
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
SELECT **DOGFIGHT / MRM** (HOTAS)
**FCR** → RWS / TWS (TMS Right court = bascule)
**TMS Up** → Verrouiller cible (STT / BUG)
**TMS Down** → Déverrouiller / Reset
REQ **IFF Scan** → TMS Left (Interrogateur)
ENGAGE **AIM-120C** → Maintenir Pitbull (T-timer)

# DATALINK / HSD
**MIDS LVT** → ON (console droite)
SHOW **HSD** sur MFD Droit
SELECT **FCR** sur MFD Gauche`,
        colRight: `# A-G / TGP LITENING
SELECT **A-G** Master Mode
**TGP** → A-G / **LASER ARM** → ARM
**TMS Up** → Point Track / Area Track
**TMS Right** → Area Track
**DMS Down** → SOI vers MFD actif
ENGAGE **GBU-12** → Maintenir Pickle jusqu'au largage

# CONTRE-MESURES & RWR
**RWR POWER** → ON / **CMDS** → SEMI ou AUTO
**CMS Up** → Lancer programme chaff/flare
**CMS Down** → Consentement AUTO
RTB **TACAN / ILS** → DED T-ILS (1)`,
        imageDataUrl: null,
        writtenLocation: null,
        updatedAt: now - 1000
      }
    ];
  }

  // ==========================================
  // État applicatif
  // ==========================================
  const state = {
    kneeboards: [],
    selectedId: null,
    searchQuery: "",
    textViewMode: "split",
    keywordsRaw: DEFAULT_KEYWORDS,
    keywordsBlueRaw: "",
    keywordsGreenRaw: "",
    activeColInput: null,
    historyByKb: new Map(),
    dcsDirHandle: null,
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
    btnNew: document.getElementById("btnNew"),
    btnSave: document.getElementById("btnSave"),
    btnDelete: document.getElementById("btnDelete"),
    btnExportPng: document.getElementById("btnExportPng"),
    btnHelp: document.getElementById("btnHelp"),
    helpModal: document.getElementById("helpModal"),
    helpModalBody: document.getElementById("helpModalBody"),
    btnCloseHelp: document.getElementById("btnCloseHelp"),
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
    keywordsInput: document.getElementById("keywordsInput"),
    keywordsBlueInput: document.getElementById("keywordsBlueInput"),
    keywordsGreenInput: document.getElementById("keywordsGreenInput"),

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
    imagePreviewWrap: document.getElementById("imagePreviewWrap"),
    imageBgSelect: document.getElementById("imageBgSelect"),
    imageSheetFrame: document.getElementById("imageSheetFrame"),
    imagePreview: document.getElementById("imagePreview"),
    imageMeta: document.getElementById("imageMeta"),

    kbCounter: document.getElementById("kbCounter"),
    searchInput: document.getElementById("searchInput"),
    kbTableBody: document.getElementById("kbTableBody"),
    btnExportJson: document.getElementById("btnExportJson"),
    btnImportJson: document.getElementById("btnImportJson"),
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
    renderSymbolButtons();

    if (rerender) {
      updateDcsStatusUi();
      renderTable();
      renderEditor();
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

  function showToast(message, type = "info") {
    const toast = document.createElement("div");
    toast.className = `toast ${type}`;
    toast.textContent = message;
    el.toastContainer.appendChild(toast);
    setTimeout(() => {
      toast.style.opacity = "0";
      toast.style.transform = "translateY(6px)";
      toast.style.transition = "opacity 0.2s ease, transform 0.2s ease";
      setTimeout(() => toast.remove(), 220);
    }, 3200);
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

  function escapeRegExp(str) {
    return str.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  }

  function buildKeywordMatcher() {
    const colorMap = new Map();
    const sources = [
      { raw: state.keywordsRaw, color: "red" },
      { raw: state.keywordsBlueRaw, color: "blue" },
      { raw: state.keywordsGreenRaw, color: "green" }
    ];

    for (const src of sources) {
      const words = (src.raw || "").split(",").map((w) => w.trim()).filter(Boolean);
      for (const word of words) {
        if (!colorMap.has(word)) {
          colorMap.set(word, src.color);
        }
      }
    }

    if (colorMap.size === 0) return null;
    const sorted = Array.from(colorMap.keys()).sort((a, b) => b.length - a.length);
    const pattern = sorted.map(escapeRegExp).join("|");
    return {
      regex: new RegExp(`\\b(${pattern})\\b`, "g"),
      colorMap
    };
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
    if (snap.activeField === "colLeft" && kb.mode === "text") targetInput = el.colLeftInput;
    else if (snap.activeField === "colRight" && kb.mode === "text" && kb.columns !== 1) targetInput = el.colRightInput;
    else if (snap.activeField === "name") targetInput = el.editorNameInput;

    if (targetInput) {
      targetInput.focus();
      const maxLen = targetInput.value.length;
      const start = Math.min(snap.selStart ?? maxLen, maxLen);
      const end = Math.min(snap.selEnd ?? start, maxLen);
      targetInput.setSelectionRange(start, end);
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
      const savedSelected = localStorage.getItem(STORAGE_KEYS.SELECTED_ID);
      const savedKeywords = localStorage.getItem(STORAGE_KEYS.KEYWORDS);
      const savedKeywordsBlue = localStorage.getItem(STORAGE_KEYS.KEYWORDS_BLUE);
      const savedKeywordsGreen = localStorage.getItem(STORAGE_KEYS.KEYWORDS_GREEN);

      if (savedKeywords !== null) state.keywordsRaw = savedKeywords;
      if (savedKeywordsBlue !== null) state.keywordsBlueRaw = savedKeywordsBlue;
      if (savedKeywordsGreen !== null) state.keywordsGreenRaw = savedKeywordsGreen;

      el.keywordsInput.value = state.keywordsRaw;
      el.keywordsBlueInput.value = state.keywordsBlueRaw;
      el.keywordsGreenInput.value = state.keywordsGreenRaw;

      if (!initialized) {
        state.kneeboards = [];
        state.selectedId = null;
        localStorage.setItem(STORAGE_KEYS.INITIALIZED, "1");
        saveState();
      } else {
        state.kneeboards = savedKbs ? JSON.parse(savedKbs) : [];
        if (savedSelected && state.kneeboards.some((k) => k.id === savedSelected)) {
          state.selectedId = savedSelected;
        } else {
          state.selectedId = state.kneeboards[0]?.id || null;
        }
      }
    } catch {
      state.kneeboards = [];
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
      localStorage.setItem(STORAGE_KEYS.KEYWORDS, state.keywordsRaw);
      localStorage.setItem(STORAGE_KEYS.KEYWORDS_BLUE, state.keywordsBlueRaw);
      localStorage.setItem(STORAGE_KEYS.KEYWORDS_GREEN, state.keywordsGreenRaw);
    } catch {
      showToast(t("errStorageQuota"), "warning");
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

  function tokenizeInline(text, kwMatcher) {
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
        pushKeywordSegments(part.slice(2, -2), true, null, kwMatcher, segments);
        continue;
      }

      const tagMatch = part.match(/^\[(r|rouge|red|b|bleu|blue|v|vert|g|green):([^\]]+)\]$/i);
      if (tagMatch) {
        const tagColor = INLINE_COLOR_MAP[tagMatch[1].toLowerCase()] || null;
        segments.push({ text: tagMatch[2], bold: true, color: tagColor });
        continue;
      }

      pushKeywordSegments(part, false, null, kwMatcher, segments);
    }
    return segments;
  }

  function pushKeywordSegments(content, baseBold, baseColor, kwMatcher, out) {
    if (!kwMatcher) {
      out.push({ text: content, bold: baseBold, color: baseColor });
      return;
    }

    kwMatcher.regex.lastIndex = 0;
    let lastIdx = 0;
    let match;
    while ((match = kwMatcher.regex.exec(content)) !== null) {
      if (match.index > lastIdx) {
        out.push({ text: content.slice(lastIdx, match.index), bold: baseBold, color: baseColor });
      }
      const matchedColor = kwMatcher.colorMap.get(match[0]) || "red";
      out.push({ text: match[0], bold: true, color: matchedColor });
      lastIdx = match.index + match[0].length;
    }
    if (lastIdx < content.length) {
      out.push({ text: content.slice(lastIdx), bold: baseBold, color: baseColor });
    }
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
    const kwMatcher = buildKeywordMatcher();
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
          subLines: subLineTexts.map((sub) => tokenizeInline(sub.trim(), kwMatcher))
        };
      }
      return {
        type: "line",
        align,
        segments: tokenizeInline(content, kwMatcher)
      };
    });
  }

  function updateColumnLineAndRender(kb, colName, lines) {
    const nextText = lines.join("\n");
    if (colName === "colRight") {
      kb.colRight = nextText;
      el.colRightInput.value = nextText;
      renderColumnToDom(el.previewColRight, kb.colRight, kb.inlineImages);
    } else {
      kb.colLeft = nextText;
      el.colLeftInput.value = nextText;
      renderColumnToDom(el.previewColLeft, kb.colLeft, kb.inlineImages);
    }
    kb.updatedAt = Date.now();
    saveState();
    syncHistoryHead(kb);
    updateUndoRedoButtons();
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
    for (let idx = 0; idx < parsed.length; idx++) {
      const item = parsed[idx];
      if (item.type === "spacer") {
        const spacer = document.createElement("div");
        spacer.className = "kb-spacer";
        container.appendChild(spacer);
      } else if (item.type === "image") {
        const src = inlineImages && inlineImages[item.id];
        if (src) {
          const wrap = document.createElement("div");
          wrap.className = "kb-inline-img-wrap";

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

        const textCol = document.createElement("div");
        textCol.className = `kb-split-text align-${item.align}`;
        for (const subSegs of item.subLines) {
          const subDiv = document.createElement("div");
          subDiv.className = "kb-split-subline";
          appendSegmentsToElement(subDiv, subSegs, colName, idx, item.align, inlineImages);
          textCol.appendChild(subDiv);
        }

        const imgCol = document.createElement("div");
        imgCol.className = "kb-split-img-wrap";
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
      const badgeLabel = (kb.targetFolder || "GLOBAL").toUpperCase();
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
  // File System Access API (Dossier DCS local)
  // ==========================================
  function updateDcsStatusUi() {
    if (state.dcsDirHandle) {
      el.dcsStatus.classList.add("connected");
      el.dcsFolderName.textContent = state.dcsDisplayLabel || state.dcsDirHandle.name;
    } else {
      el.dcsStatus.classList.remove("connected");
      el.dcsFolderName.textContent = t("noFolderLinked");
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
    if (!state.dcsDirHandle || !location || !location.fileName) return;
    try {
      const dir = await resolveSubDirectory(state.dcsDirHandle, location.folder, false);
      await dir.removeEntry(location.fileName);
    } catch {
      // Le fichier ou sous-dossier n'existe peut-être déjà plus
    }
  }

  async function syncKneeboardToDcs(kb, silent = false) {
    if (!state.dcsDirHandle) return false;

    const granted = await ensureDcsPermission();
    if (!granted) {
      showToast(t("errDcsPerm"), "error");
      return false;
    }

    const targetFolder = sanitizeFolderPath(kb.targetFolder);
    const fileName = sanitizeFileName(kb.name);

    // Nettoie l'ancien fichier si renommé, déplacé ou désactivé
    if (
      kb.writtenLocation &&
      (!kb.enabled ||
        kb.writtenLocation.folder !== targetFolder ||
        kb.writtenLocation.fileName !== fileName)
    ) {
      await removeWrittenFileIfExists(kb.writtenLocation);
      kb.writtenLocation = null;
    }

    if (!kb.enabled) {
      saveState();
      await writeDcsBackupJson();
      if (!silent) {
        const pathLabel = targetFolder ? `${targetFolder}/${fileName}` : fileName;
        showToast(t("toastRemovedFromDcs", { path: pathLabel }), "info");
      }
      return true;
    }

    try {
      const blob = await renderKneeboardToBlob(kb);
      const targetDir = await resolveSubDirectory(state.dcsDirHandle, targetFolder, true);
      const fileHandle = await targetDir.getFileHandle(fileName, { create: true });
      const writable = await fileHandle.createWritable();
      await writable.write(blob);
      await writable.close();

      kb.writtenLocation = { folder: targetFolder, fileName };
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
      keywordsRaw: state.keywordsRaw,
      keywordsBlueRaw: state.keywordsBlueRaw,
      keywordsGreenRaw: state.keywordsGreenRaw,
      kneeboards: state.kneeboards.map((kb) => ({
        ...kb,
        writtenLocation: null
      }))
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
      return {
        id: typeof item.id === "string" && item.id ? item.id : createId(),
        name: typeof item.name === "string" && item.name.trim() ? item.name : t("newKbName", { n: idx + 1 }),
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
    });

    const keywordsRaw =
      !Array.isArray(rawData) && typeof rawData?.keywordsRaw === "string"
        ? rawData.keywordsRaw
        : null;
    const keywordsBlueRaw =
      !Array.isArray(rawData) && typeof rawData?.keywordsBlueRaw === "string"
        ? rawData.keywordsBlueRaw
        : null;
    const keywordsGreenRaw =
      !Array.isArray(rawData) && typeof rawData?.keywordsGreenRaw === "string"
        ? rawData.keywordsGreenRaw
        : null;

    return { kneeboards: normalized, keywordsRaw, keywordsBlueRaw, keywordsGreenRaw };
  }

  function applyBackupPayload(payload) {
    state.kneeboards = payload.kneeboards;
    state.selectedId = payload.kneeboards[0]?.id || null;
    if (payload.keywordsRaw !== null) {
      state.keywordsRaw = payload.keywordsRaw;
      el.keywordsInput.value = state.keywordsRaw;
    }
    if (payload.keywordsBlueRaw !== null) {
      state.keywordsBlueRaw = payload.keywordsBlueRaw;
      el.keywordsBlueInput.value = state.keywordsBlueRaw;
    }
    if (payload.keywordsGreenRaw !== null) {
      state.keywordsGreenRaw = payload.keywordsGreenRaw;
      el.keywordsGreenInput.value = state.keywordsGreenRaw;
    }
    saveState();
    renderTable();
    renderEditor();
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
      }
      showToast(t("toastJsonRestored", { count: parsed.kneeboards.length }), "success");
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
      state.dcsDisplayLabel = isAlreadyKneeboard
        ? kneeboardHandle.name
        : `${selectedHandle.name}/Kneeboard`;
      updateDcsStatusUi();

      const restoredFromDcs = await tryLoadDcsBackupJson(kneeboardHandle);

      const activeKbs = state.kneeboards.filter((k) => k.enabled);
      let syncedCount = 0;
      for (const kb of activeKbs) {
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
      el.sheetPreviewTitle.textContent = t("noKneeboard");
      el.sheetTargetBadge.textContent = "-";
      el.textToolbar.classList.remove("hidden");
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
    el.textToolbar.classList.toggle("hidden", isImageMode);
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

      renderTextPreview(kb);
    } else {
      renderImagePreview(kb);
    }
  }

  function renderTextPreview(kb) {
    el.sheetPreviewTitle.textContent = kb.name || t("untitled");
    el.sheetTargetBadge.textContent = (kb.targetFolder || "GLOBAL").toUpperCase();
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
    state.textViewMode = view;
    el.textWorkspace.classList.remove("view-split", "view-edit", "view-preview");
    el.textWorkspace.classList.add(`view-${view}`);
    el.btnViewSplit.classList.toggle("active", view === "split");
    el.btnViewEdit.classList.toggle("active", view === "edit");
    el.btnViewPreview.classList.toggle("active", view === "preview");
  }

  function renderTable() {
    const query = state.searchQuery.trim().toLowerCase();
    const activeCount = state.kneeboards.filter((k) => k.enabled).length;
    el.kbCounter.textContent = t("kbCounter", { active: activeCount, total: state.kneeboards.length });

    const visible = state.kneeboards.filter((kb) => {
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
      td.textContent = t("emptyTable");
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

      const nameSpan = document.createElement("span");
      nameSpan.className = "kb-name-text";
      nameSpan.textContent = kb.name || t("untitled");
      nameSpan.title = kb.name || t("untitled");

      nameWrap.append(badge, nameSpan);
      tdName.appendChild(nameWrap);

      // Colonne 2 : Target Folder (menu déroulant + texte libre)
      const tdFolder = document.createElement("td");
      const folderInput = document.createElement("input");
      folderInput.type = "text";
      folderInput.className = "target-folder-input";
      folderInput.setAttribute("list", "dcsFoldersList");
      folderInput.value = kb.targetFolder || "";
      folderInput.placeholder = t("folderPlaceholder");
      folderInput.title = t("folderTitle");

      folderInput.addEventListener("focus", () => {
        if (state.selectedId !== kb.id) {
          state.selectedId = kb.id;
          renderTable();
          renderEditor();
        }
      });

      folderInput.addEventListener("input", (e) => {
        kb.targetFolder = e.target.value;
        kb.updatedAt = Date.now();
        saveState();
        if (state.selectedId === kb.id && kb.mode === "text") {
          el.sheetTargetBadge.textContent = (kb.targetFolder || "GLOBAL").toUpperCase();
        }
      });

      folderInput.addEventListener("change", async () => {
        if (kb.enabled && state.dcsDirHandle) {
          await syncKneeboardToDcs(kb);
        }
      });

      tdFolder.appendChild(folderInput);

      // Colonne 3 : KB (case à cocher)
      const tdKb = document.createElement("td");
      tdKb.className = "col-kb";
      const checkbox = document.createElement("input");
      checkbox.type = "checkbox";
      checkbox.className = "kb-checkbox";
      checkbox.checked = Boolean(kb.enabled);
      checkbox.setAttribute("aria-label", t("enableAria", { name: kb.name }));

      checkbox.addEventListener("change", async () => {
        kb.enabled = checkbox.checked;
        kb.updatedAt = Date.now();
        saveState();
        renderTable();

        if (state.dcsDirHandle) {
          await syncKneeboardToDcs(kb);
        } else if (kb.enabled) {
          showToast(t("toastKbEnabledNoDcs", { name: kb.name }), "info");
        }
      });

      tdKb.appendChild(checkbox);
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
      targetFolder: "",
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

    if (state.dcsDirHandle && kb.enabled) {
      await syncKneeboardToDcs(kb);
    } else if (state.dcsDirHandle && !kb.enabled && kb.writtenLocation) {
      await syncKneeboardToDcs(kb);
    } else if (state.dcsDirHandle) {
      await writeDcsBackupJson();
      showToast(t("toastSavedWithDcs", { name: kb.name, file: DCS_BACKUP_FILENAME }), "success");
    } else {
      showToast(t("toastSavedLocal", { name: kb.name }), "success");
    }
  }

  async function deleteCurrentKneeboard() {
    const kb = getSelectedKneeboard();
    if (!kb) return;

    if (!window.confirm(t("confirmDelete", { name: kb.name }))) {
      return;
    }

    if (state.dcsDirHandle && kb.writtenLocation) {
      const granted = await ensureDcsPermission();
      if (granted) {
        await removeWrittenFileIfExists(kb.writtenLocation);
      }
    }

    const idx = state.kneeboards.findIndex((k) => k.id === kb.id);
    state.kneeboards.splice(idx, 1);
    state.selectedId = state.kneeboards[Math.min(idx, state.kneeboards.length - 1)]?.id || null;

    saveState();
    if (state.dcsDirHandle) {
      await writeDcsBackupJson();
    }
    renderTable();
    renderEditor();
    showToast(t("toastDeleted", { name: kb.name }), "info");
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
      kb = {
        id: createId(),
        name: suggestedName || `Image ${state.kneeboards.length + 1}`,
        targetFolder: kb?.targetFolder || "",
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
    for (const file of imageFiles) {
      const baseName = file.name.replace(/\.[^.]+$/, "") || file.name;
      const dataUrl = await readBlobAsDataUrl(file);
      const kb = {
        id: createId(),
        name: baseName,
        targetFolder: "",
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
  el.btnNew.addEventListener("click", createNewKneeboard);
  el.btnSave.addEventListener("click", saveCurrentKneeboard);
  el.btnDelete.addEventListener("click", deleteCurrentKneeboard);
  el.btnExportPng.addEventListener("click", exportCurrentPng);
  el.btnPasteImage.addEventListener("click", pasteImageFromClipboardButton);

  el.btnImport.addEventListener("click", () => {
    el.fileInput.value = "";
    el.fileInput.click();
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
  el.btnViewPreview.addEventListener("click", () => setTextViewMode("preview"));

  el.columnsCountSelect.addEventListener("change", (e) => {
    const kb = getSelectedKneeboard();
    if (!kb) return;
    recordDiscreteChange(kb);
    kb.columns = e.target.value === "1" ? 1 : 2;
    if (kb.columns === 1 && state.activeColInput === el.colRightInput) {
      state.activeColInput = el.colLeftInput;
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

  function bindKeywordInput(inputEl, stateKey) {
    inputEl.addEventListener("input", (e) => {
      state[stateKey] = e.target.value;
      saveState();
      const kb = getSelectedKneeboard();
      if (kb && kb.mode === "text") {
        renderTextPreview(kb);
      }
    });
  }

  bindKeywordInput(el.keywordsInput, "keywordsRaw");
  bindKeywordInput(el.keywordsBlueInput, "keywordsBlueRaw");
  bindKeywordInput(el.keywordsGreenInput, "keywordsGreenRaw");

  function wrapSelectionInEditor(wrapStart, wrapEnd) {
    const kb = getSelectedKneeboard();
    if (!kb || kb.mode !== "text") return;
    recordDiscreteChange(kb);
    const isSingleCol = kb.columns === 1;
    const textarea = !isSingleCol && state.activeColInput === el.colRightInput
      ? el.colRightInput
      : el.colLeftInput;
    const start = textarea.selectionStart ?? 0;
    const end = textarea.selectionEnd ?? 0;
    const selected = textarea.value.slice(start, end) || t("defaultSelectionWord");
    const before = textarea.value.slice(0, start);
    const after = textarea.value.slice(end);
    textarea.value = before + wrapStart + selected + wrapEnd + after;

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
    const selStart = start + wrapStart.length;
    textarea.setSelectionRange(selStart, selStart + selected.length);
    syncHistoryHead(kb);
    updateUndoRedoButtons();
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
    recordDiscreteChange(kb);
    const textarea = getActiveTextTextarea(kb);
    const start = textarea.selectionStart ?? textarea.value.length;
    const end = textarea.selectionEnd ?? textarea.value.length;
    const before = textarea.value.slice(0, start);
    const after = textarea.value.slice(end);
    textarea.value = before + text + after;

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
    const caret = start + text.length;
    textarea.setSelectionRange(caret, caret);
    syncHistoryHead(kb);
    updateUndoRedoButtons();
  }

  function getActiveTextTextarea(kb) {
    const isSingleCol = kb?.columns === 1;
    return !isSingleCol && state.activeColInput === el.colRightInput
      ? el.colRightInput
      : el.colLeftInput;
  }

  async function insertInlineImageIntoColumn(blobOrFile, targetTextarea) {
    const kb = getSelectedKneeboard();
    if (!kb || kb.mode !== "text") return;

    const textarea = targetTextarea || getActiveTextTextarea(kb);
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
    const tag = `[img:${imgId}]`;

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

    textarea.value = nextValue;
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
    textarea.setSelectionRange(caret, caret);
    syncHistoryHead(kb);
    updateUndoRedoButtons();
    showToast(t("pastedInlineImgToast", { tag }), "success");
  }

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
      await insertInlineImageIntoColumn(file, getActiveTextTextarea(getSelectedKneeboard()));
    }
  });

  el.colLeftInput.addEventListener("focus", () => {
    state.activeColInput = el.colLeftInput;
  });

  el.colRightInput.addEventListener("focus", () => {
    state.activeColInput = el.colRightInput;
  });

  el.colLeftInput.addEventListener("input", (e) => {
    const kb = getSelectedKneeboard();
    if (!kb) return;
    kb.colLeft = e.target.value;
    kb.updatedAt = Date.now();
    recordTypingChange(kb, "colLeft");
    saveState();
    renderColumnToDom(el.previewColLeft, kb.colLeft, kb.inlineImages);
  });

  el.colRightInput.addEventListener("input", (e) => {
    const kb = getSelectedKneeboard();
    if (!kb) return;
    kb.colRight = e.target.value;
    kb.updatedAt = Date.now();
    recordTypingChange(kb, "colRight");
    saveState();
    renderColumnToDom(el.previewColRight, kb.colRight, kb.inlineImages);
  });

  [el.colLeftInput, el.colRightInput].forEach((textarea) => {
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
        state.activeColInput = textarea;
        await insertInlineImageIntoColumn(file, textarea);
      }
    });
  });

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
    state.selectedId = samples[0].id;
    saveState();
    renderTable();
    renderEditor();
    showToast(t("toastSamplesAdded"), "success");
  });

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
            (activeEl === el.colLeftInput || activeEl === el.colRightInput);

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

  el.btnHelp.addEventListener("click", openHelpModal);
  el.btnCloseHelp.addEventListener("click", closeHelpModal);
  el.helpModal.addEventListener("click", (e) => {
    if (e.target === el.helpModal) {
      closeHelpModal();
    }
  });

  // Raccourcis clavier (F1 aide, Échap fermer aide, Ctrl+S enregistrer, Ctrl+Z annuler, Ctrl+Y / Ctrl+Maj+Z rétablir)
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

    if (e.key === "Escape" && !el.helpModal.classList.contains("hidden")) {
      e.preventDefault();
      closeHelpModal();
      return;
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
      activeEl === el.keywordsInput ||
      activeEl === el.keywordsBlueInput ||
      activeEl === el.keywordsGreenInput ||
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
  updateDcsStatusUi();
  renderTable();
  renderEditor();
})();
