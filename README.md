# 🏠 ImmoPrestige — Mise à jour Responsive + Nouveaux Fichiers

## Fichiers livrés

### CSS à remplacer
| Fichier | Action |
|---------|--------|
| `assets/css/main.css`        | ✅ Remplacer l'existant |
| `assets/css/home.css`        | ✅ Remplacer l'existant |
| `assets/css/auth.css`        | ✅ Remplacer l'existant |
| `assets/css/properties.css`  | ✅ Remplacer l'existant |

### JS à ajouter
| Fichier | Action |
|---------|--------|
| `assets/js/loader.js` | ✅ **Nouveau fichier** — Loader, hamburger, animations |

### Pages HTML à remplacer / ajouter
| Fichier | Action |
|---------|--------|
| `index.html`           | ✅ Remplacer — Nouveau design, hamburger, logo SVG |
| `pages/login.html`     | ✅ Remplacer — Mobile corrigé |
| `pages/register.html`  | ✅ Remplacer — Mobile corrigé |
| `pages/biens.html`     | ✅ **Nouveau** — 75 biens avec photos |
| `pages/location.html`  | ✅ **Nouveau** — Page locations |
| `pages/vente.html`     | ✅ **Nouveau** — Page ventes |
| `pages/contact.html`   | ✅ **Nouveau** — Page contact complète |
| `pages/a-propos.html`  | ✅ **Nouveau** — Page à propos |

---

## Étapes d'intégration

### 1. Ajouter loader.js dans chaque page existante
Avant la balise `</body>` de chaque page, ajouter :
```html
<script src="../assets/js/loader.js"></script>
```
Pour `index.html` (à la racine) :
```html
<script src="assets/js/loader.js"></script>
```

### 2. Ajouter le loader HTML dans chaque page
Au tout début du `<body>` :
```html
<div id="page-loader">
  <div class="loader-logo">ImmoPrestige</div>
  <div class="loader-ring"></div>
</div>
```

### 3. Ajouter le menu mobile dans chaque page
Après le loader, avant le header :
```html
<nav class="mobile-nav" id="mobileNav">
  <a href="index.html"    class="mobile-nav-link">Accueil</a>
  <a href="pages/biens.html"    class="mobile-nav-link">Biens</a>
  <a href="pages/location.html" class="mobile-nav-link">Locations</a>
  <a href="pages/vente.html"    class="mobile-nav-link">Ventes</a>
  <a href="pages/a-propos.html" class="mobile-nav-link">À propos</a>
  <a href="pages/contact.html"  class="mobile-nav-link">Contact</a>
  <div class="mobile-nav-divider"></div>
  <div class="mobile-nav-actions">
    <a href="pages/login.html"    class="btn-secondary">Connexion</a>
    <a href="pages/register.html" class="btn-primary">S'inscrire</a>
  </div>
</nav>
```

### 4. Ajouter le hamburger dans le header
À la fin du `.header-inner`, après les boutons :
```html
<button class="hamburger" id="hamburger" aria-label="Menu">
  <span class="ham-line"></span>
  <span class="ham-line"></span>
  <span class="ham-line"></span>
</button>
```

### 5. Ajouter id="siteHeader" au header
```html
<header class="site-header" id="siteHeader">
```

---

## Ce qui a été corrigé / ajouté

### ✅ Design
- **Police** : Cormorant Garamond (titres élégants) + DM Sans (corps) + Space Grotesk (UI)
- **Couleurs** : Fond noir `#07070f`, or `#c9a96e`, texte blanc chaud
- **Logo SVG** : Intégré directement dans le HTML, maison stylisée dorée

### ✅ Responsive
- Breakpoints : 320px, 375px, 480px, 768px, 1024px, 1280px
- Typographie fluide `clamp()` partout
- Espacements fluides `clamp()` partout
- Grilles `auto-fill` / `minmax()` responsives

### ✅ Hamburger menu
- Apparaît sur mobile < 768px
- Animation → Croix **rouge** au clic
- Menu plein écran avec tous les liens

### ✅ Loader
- Tourne en rond à chaque changement de page
- Se masque dès que la page est chargée
- N'empêche pas la navigation

### ✅ Nouvelles pages
- `biens.html` : 75 biens (15 par catégorie) avec filtres
- `location.html` : Page dédiée locations avec filtres
- `vente.html` : Page dédiée ventes avec filtres
- `contact.html` : Formulaire + carte + horaires
- `a-propos.html` : Histoire, équipe, timeline, valeurs

### ✅ Navigation corrigée
- Lien **Accueil** ajouté
- **Biens** → dropdown (Tous / À louer / À vendre / Colocation)
- Pages distinctes pour chaque catégorie
- Liens actifs marqués correctement
