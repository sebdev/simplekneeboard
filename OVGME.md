# Tutoriel OvGME — Installer et mettre à jour vos kneeboards Maps

Dans DCS World, les kneeboards spécifiques à une map (`Mods\terrains\<Map>\Kneeboard\`) doivent être placés dans le dossier d'installation du jeu (`C:\Program Files\...`), protégé par Windows.  
**SimpleKB** génère pour vous un pack **`SimpleKB-Maps.zip`** prêt à l'emploi pour **OvGME**.

---

## Liens utiles

- **Télécharger OvGME v1.7.4** : https://github.com/Have-Purple/ovgme/releases/tag/1.7.4
- **Miroir sources / binaires** : https://github.com/jweisner/ovgme/releases/tag/v1.7.4
- **Documentation Hoggit Wiki** : https://wiki.hoggitworld.com/view/OVGME

---

## 1. Configurer OvGME (une seule fois)

1. Lancez **OvGME en tant qu'Administrateur** *(indispensable si DCS est dans `C:\Program Files`)*.
2. Créez une nouvelle configuration (*Config → New*) dédiée aux Maps :
   - **Configuration title** : par exemple `DCS Install (Maps)` *(séparée de votre éventuelle config `Saved Games`)*.
   - **Root folder** : votre dossier d'installation DCS *(ex. `C:\Program Files\Eagle Dynamics\DCS World`)*.
   - **Mods folder** : un dossier vide dédié à vos archives mods *(ex. `C:\DCS-Mods\MainFolder`)*.

---

## 2. Installer vos kneeboards Maps

1. Dans **SimpleKB**, choisissez votre map dans **Target Folder** (`map:Syria`, `map:Caucasus`…) et cochez sa case **ZIP**.
2. Cliquez sur **`Maps .zip`** pour télécharger **`SimpleKB-Maps.zip`**.  
   *(Important : gardez exactement ce nom de fichier ; si votre navigateur ajoute `(1)`, renommez-le en `SimpleKB-Maps.zip`.)*
3. Copiez **`SimpleKB-Maps.zip`** dans votre **Mods folder** OvGME.
4. Dans **OvGME**, cliquez sur **Refresh** puis sur **Enable**.

---

## 3. Mettre à jour, modifier ou retirer des kneeboards

1. Dans **OvGME**, sélectionnez `SimpleKB-Maps` et cliquez d'abord sur **Disable** *(retire proprement les anciens fichiers PNG du dossier DCS)*.
2. Dans **SimpleKB**, modifiez vos planchettes, cochez les nouvelles ou décochez celles à retirer, puis recliquez sur **`Maps .zip`**.
3. Remplacez l'ancien **`SimpleKB-Maps.zip`** dans votre **Mods folder** OvGME par le nouveau.
4. Dans **OvGME**, cliquez sur **Refresh** puis sur **Enable**.

> **Rappel :** cliquez toujours sur **Disable** dans OvGME avant une mise à jour ou une réparation de DCS World, puis réactivez ensuite.
