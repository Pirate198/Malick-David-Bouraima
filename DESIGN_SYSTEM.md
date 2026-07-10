# Design System — Malick David Bouraima

> Portfolio d'un journaliste et photojournaliste guinéen.
> Références esthétiques : Linear (précision), Apple (espace), Stripe (couleur), Vercel (typographie).
>
> **Stratégie couleur : Committed** — une couleur saturée porte 30–60 % de la surface.
> **Scène physique :** Un rédacteur en chef consulte le portfolio sur son laptop en fin de soirée,
> lampe de bureau allumée. Il évalue en quelques secondes la qualité du travail pour une mission.
> Ambiance : concentrée, professionnelle, chaude sans être molle.

---

## Principes directeurs

| # | Principe | Ce que ça signifie |
|---|----------|--------------------|
| 1 | **Content first** | Les photos parlent. Le design s'efface. |
| 2 | **Rythme généreux** | L'espace est un matériau, pas un vide. On respire. |
| 3 | **Hiérarchie intransigeante** | On sait IMMÉDIATEMENT ce qui est important. |
| 4 | **Mouvement utile** | Chaque animation a une raison. Pas de fioriture. |
| 5 | **Une seule famille typographique** | Satoshi en tous poids. Pas de mélange serif + sans. |
| 6 | **Thème double natif** | Light ET dark, pas dark par défaut. |
| 7 | **Accessibilité non-négociable** | 4.5:1 partout, focus visible, sémantique HTML. |

---

## Palette de couleurs (OKLCH)

### Primitives

```css
/* ——— NEUTRAL SCALE ——— */
--neutral-50:  oklch(0.985 0.003 85);
--neutral-100: oklch(0.965 0.005 85);
--neutral-200: oklch(0.930 0.008 85);
--neutral-300: oklch(0.870 0.010 85);
--neutral-400: oklch(0.720 0.012 85);
--neutral-500: oklch(0.580 0.014 85);
--neutral-600: oklch(0.440 0.014 85);
--neutral-700: oklch(0.340 0.012 85);
--neutral-800: oklch(0.240 0.010 85);
--neutral-900: oklch(0.160 0.008 85);
--neutral-950: oklch(0.100 0.005 85);

/* ——— BRAND TERRACOTTA ——— */
--brand-50:  oklch(0.950 0.025 30);
--brand-100: oklch(0.900 0.050 30);
--brand-200: oklch(0.800 0.080 30);
--brand-300: oklch(0.700 0.110 30);
--brand-400: oklch(0.620 0.130 30);
--brand-500: oklch(0.550 0.140 30);  /* — anchor */
--brand-600: oklch(0.480 0.130 30);
--brand-700: oklch(0.410 0.115 30);
--brand-800: oklch(0.340 0.090 30);
--brand-900: oklch(0.270 0.065 30);
--brand-950: oklch(0.200 0.035 30);

/* ——— ACCENT OCRE ——— */
--accent-50:  oklch(0.955 0.020 70);
--accent-100: oklch(0.910 0.040 70);
--accent-200: oklch(0.830 0.065 70);
--accent-300: oklch(0.750 0.090 70);
--accent-400: oklch(0.680 0.105 70);
--accent-500: oklch(0.620 0.110 70);  /* — anchor */
--accent-600: oklch(0.560 0.100 70);
--accent-700: oklch(0.490 0.085 70);
--accent-800: oklch(0.420 0.065 70);
--accent-900: oklch(0.350 0.045 70);
--accent-950: oklch(0.270 0.025 70);

/* ——— SEMANTIC ——— */
--success:    oklch(0.620 0.150 145);
--error:      oklch(0.550 0.150 25);
--warning:    oklch(0.680 0.150 75);
--info:       oklch(0.600 0.120 240);
```

### Sémantiques (Light)

```css
--color-bg:           var(--neutral-50);
--color-surface:      var(--neutral-100);
--color-elevated:     var(--neutral-200);
--color-text-primary: var(--neutral-950);
--color-text-secondary: var(--neutral-600);
--color-text-muted:   var(--neutral-400);
--color-border:       var(--neutral-300);
--color-brand:        var(--brand-500);
--color-brand-hover:  var(--brand-600);
--color-accent:       var(--accent-500);
```

### Sémantiques (Dark)

```css
--color-bg:           var(--neutral-950);
--color-surface:      oklch(0.140 0.008 30);
--color-elevated:     oklch(0.180 0.010 30);
--color-text-primary: oklch(0.930 0.005 85);
--color-text-secondary: oklch(0.700 0.010 85);
--color-text-muted:   oklch(0.500 0.010 85);
--color-border:       oklch(0.220 0.010 30);
--color-brand:        oklch(0.580 0.120 30);
--color-brand-hover:  oklch(0.630 0.120 30);
--color-accent:       oklch(0.660 0.095 70);
```

### Règles couleur

| Règle | Application |
|-------|-------------|
| **Pas de gradient text** | `background-clip: text` + gradient = banni. |
| **Pas de glow** | Ombres portées douces seulement. Pas de box-shadow coloré. |
| **Terracotta = actions** | Brand réservé aux CTA, hover states, accents visuels forts. |
| **Ocre = secondaire** | Badges, labels, métadonnées. |
| **Gris jamais pur** | Les neutres sont toujours teintés vers la marque (chroma 0.003–0.015). |
| **Alpha interdit** | Sauf focus rings et états interactifs. Palette complète = pas de rgba. |

---

## Typographie

### Sélection

**Famille unique : Satoshi** (Fontshare, variable, 7 weights).
Remplaçant de Playfair Display + Inter (tous deux sur la reflex-reject list).

```css
--font-sans: 'Satoshi', system-ui, -apple-system, sans-serif;
```

**Fallback metric-matched** (évite layout shift) :

```css
@font-face {
  font-family: 'Satoshi-Fallback';
  src: local('Arial');
  size-adjust: 103%;
  ascent-override: 95%;
  descent-override: 22%;
  line-gap-override: 8%;
}
```

### Échelle (modulaire 1.25)

| Token | Taille (rem) | Taille (px) | Usage |
|-------|--------------|-------------|-------|
| `--text-caption` | 0.75rem | 12px | Légendes, crédits, metadata |
| `--text-small` | 0.875rem | 14px | Labels, infos secondaires |
| `--text-body` | 1rem | 16px | Corps de texte |
| `--text-lead` | 1.25rem | 20px | Sous-titres, chapeau |
| `--text-h5` | 1.5rem | 24px | Titres mineurs |
| `--text-h4` | 1.875rem | 30px | Titres de section |
| `--text-h3` | 2.375rem | 38px | Titres de page |
| `--text-h2` | 3rem | 48px | Grands titres |
| `--text-h1` | 3.75rem | 60px | Titres hero |
| `--text-hero` | `clamp(2.5rem, 5vw + 1rem, 5rem)` | — | Hero display (fluide) |

### Poids

```css
--weight-regular:  400;
--weight-medium:   500;
--weight-semibold: 600;
--weight-bold:     700;
--weight-black:    900;
```

| Rôle | Poids |
|------|-------|
| Body text | Regular (400) |
| Labels, boutons | Medium (500) |
| Sous-titres | Medium (500) |
| Titres h4–h5 | Semibold (600) |
| Titres h1–h3 | Bold (700) |
| Hero / display | Black (900) — occasionnel |

### Interlignage

| Contexte | Line-height |
|----------|-------------|
| Body text | 1.6 |
| Lead | 1.5 |
| Headings h1–h3 | 1.1 |
| Headings h4–h5 | 1.2 |
| Caption | 1.4 |
| Dark mode body | 1.7 (+0.1) |

### Règles typographie

| Règle | Détail |
|-------|--------|
| **Mesure** | `max-width: 70ch` sur les blocs de texte. |
| **Balance** | `text-wrap: balance` sur h1–h3. `text-wrap: pretty` sur la prose. |
| **Tracking** | Jamais de `tracking-[0.2em]`. Uppercase uniquement pour un kicker unique (pas par section). |
| **Dark mode corps** | Poids abaissé à 350 si variable font, sinon garder Regular + +line-height. |
| **Clamp plafond** | `max ≤ 2.5 × min` sur les valeurs fluid. |

---

## Espacement

Base : 4 px. Incréments de 8 px.

```css
--space-0:   0px;
--space-1:   0.25rem;  /* 4px  */
--space-2:   0.5rem;   /* 8px  */
--space-3:   0.75rem;  /* 12px */
--space-4:   1rem;     /* 16px */
--space-5:   1.5rem;   /* 24px */
--space-6:   2rem;     /* 32px */
--space-7:   2.5rem;   /* 40px */
--space-8:   3rem;     /* 48px */
--space-9:   4rem;     /* 64px */
--space-10:  5rem;     /* 80px */
--space-11:  6rem;     /* 96px */
--space-12:  8rem;     /* 128px */
```

### Conventions d'usage

| Contexte | Token recommandé |
|----------|------------------|
| Gap entre éléments groupés | `--space-3` à `--space-5` |
| Padding interne d'une carte | `--space-5` à `--space-7` |
| Marge entre sections | `--space-10` à `--space-12` |
| Padding de page (sides) | `--space-4` (mobile), `--space-6` (desktop) |
| Espacement titre → contenu | `--space-4` à `--space-5` |

---

## Grille

### Conteneurs

```css
--container-sm:    640px;
--container-md:    768px;
--container-lg:    1024px;
--container-xl:    1280px;
--container-wide:  1440px;
--container-content: 720px;  /* lecture */
```

### Grille 12 colonnes

```css
grid-template-columns: repeat(12, 1fr);
gap: var(--space-5);  /* 24px — desktop */
/* mobile : gap var(--space-4)  — 16px */
```

### Breakpoints

| Nom | Largeur min | Comportement |
|-----|-------------|--------------|
| `sm` | 640px | Grids passent de 1 à 2 colonnes |
| `md` | 768px | Navigation desktop, grilles 2–3 colonnes |
| `lg` | 1024px | Layout large, timeline alternée |
| `xl` | 1280px | Conteneur max-width atteint |

### Règles grille

- **Flexbox pour 1D, Grid pour 2D.**
- Pour grilles responsives sans breakpoints : `repeat(auto-fit, minmax(280px, 1fr))`.
- Gutter symétrique : `gap` unique, pas `column-gap` ≠ `row-gap`.
- Padding latéral fluide : `clamp(1rem, 4vw, 2rem)`.

---

## Composants

### Boutons

```
┌──────────────────────────────────────────────────┐
│  Variantes :  Primary | Secondary | Ghost | Outline
│  Tailles :    sm ─ md ─ lg                        │
│  États :      default | hover | active | focus | disabled
└──────────────────────────────────────────────────┘
```

#### Structure

```css
/* Base */
--btn-height-sm:   2.25rem;   /* 36px  */
--btn-height-md:   2.75rem;   /* 44px  */
--btn-height-lg:   3.25rem;   /* 52px  */

--btn-radius:      0.5rem;    /* 8px */
--btn-transition:  150ms cubic-bezier(0.16, 1, 0.3, 1);

/* Padding horizontal */
--btn-px-sm:  0.75rem;
--btn-px-md:  1.25rem;
--btn-px-lg:  2rem;
```

#### Variantes

| Variante | Fond | Texte | Bordure | Hover | Active |
|----------|------|-------|---------|-------|--------|
| **Primary** | `--color-brand` | White (oklch 0.98) | None | `--color-brand-hover` | Scale 0.98 |
| **Secondary** | Transparent | `--color-brand` | 1px `--color-brand` | `--color-brand` 10% tint | Scale 0.98 |
| **Ghost** | Transparent | `--color-text-primary` | None | Surface 10% dark | Surface 15% dark |
| **Outline** | Transparent | `--color-text-primary` | 1px `--color-border` | `--color-border` vers brand | Scale 0.98 |
| **Danger** | `--error` | White | None | Saturated error | Scale 0.98 |

#### Focus ring

```css
--btn-focus: 0 0 0 2px var(--color-bg), 0 0 0 4px var(--color-brand);
/* Appliqué sur :focus-visible uniquement */
```

#### États désactivés

```css
&:disabled {
  opacity: 0.5;
  cursor: not-allowed;
  pointer-events: none;
}
```

#### Avec icône

```html
<button class="btn btn--primary">
  <svg class="btn__icon" width="16" height="16" aria-hidden="true">…</svg>
  <span>Envoyer</span>
</button>
```

```css
.btn__icon {
  margin-right: 0.5rem;
}
```

#### Loading state

```css
.btn--loading .btn__text { visibility: hidden; }
.btn--loading::after {
  content: '';
  position: absolute;
  width: 1rem; height: 1rem;
  border: 2px solid currentColor;
  border-top-color: transparent;
  border-radius: 50%;
  animation: spin 0.6s linear infinite;
}
```

---

### Formulaires

#### Input

```css
--input-height:       2.75rem;          /* 44px — touch target AA */
--input-padding-x:    0.75rem;
--input-radius:       0.5rem;           /* 8px */
--input-border:       1px solid var(--color-border);
--input-bg:           var(--color-surface);
--input-color:        var(--color-text-primary);
--input-placeholder:  var(--color-text-muted);  /* ≥ 4.5:1 vérifié */
--input-transition:   150ms ease-out;

/* Focus */
--input-focus-border: 1px solid var(--color-brand);
--input-focus-ring:   0 0 0 3px color-mix(in oklch, var(--color-brand) 20%, transparent);
```

#### Label

```css
--label-font:    var(--weight-medium) var(--text-small) / 1.4 var(--font-sans);
--label-color:   var(--color-text-secondary);
--label-margin:  0 0 var(--space-2) 0;
```

#### Help text / Error

```css
--help-text:   var(--text-caption) var(--color-text-muted);
--error-text:  var(--text-caption) var(--error);
--error-border: 1px solid var(--error);
```

#### States

```html
<!-- Default -->
<div class="field">
  <label class="field__label" for="name">Nom complet</label>
  <input class="field__input" id="name" type="text" placeholder="Votre nom" />
  <p class="field__help">Tel qu'il apparaît sur votre passeport.</p>
</div>

<!-- Error -->
<div class="field field--error">
  <label class="field__label" for="email">Email</label>
  <input class="field__input" id="email" type="email" aria-invalid="true" aria-describedby="email-error" />
  <p class="field__error" id="email-error">Format d'email invalide.</p>
</div>
```

#### Textarea

Mêmes tokens que input, avec :
```css
--textarea-min-height: 7.5rem;  /* 120px */
--textarea-resize:     vertical;
```

#### Select

```css
/* Native, stylé comme input */
select.field__input {
  appearance: none;
  background-image: url("data:image/svg+xml,…chevron…");
  background-repeat: no-repeat;
  background-position: right 0.75rem center;
  background-size: 1rem;
  padding-right: 2.5rem;
}
```

#### Checkbox / Radio

```css
--check-size:    1.25rem;      /* 20px */
--check-radius:  0.25rem;       /* checkbox */
--check-radius:  50%;           /* radio */
--check-border:  1.5px solid var(--color-border);
--check-bg-checked: var(--color-brand);
--check-mark:    white;
```

---

### Cartes

#### Carte de base

```css
.card {
  background:     var(--color-elevated);
  border:         1px solid var(--color-border);
  border-radius:  0.75rem;               /* 12px */
  padding:        var(--space-5);         /* 24px */
  transition:     border-color 200ms ease-out;
}
```

#### Carte interactive

```css
.card--interactive {
  cursor: pointer;
  transition:
    border-color 200ms ease-out,
    box-shadow 200ms ease-out;
}
.card--interactive:hover {
  border-color: var(--color-brand);
  box-shadow:   0 4px 24px color-mix(in oklch, var(--color-brand) 8%, transparent);
}
```

#### Carte portfolio (photo)

```css
.card-portfolio {
  position:       relative;
  overflow:       hidden;
  border-radius:  0.75rem;
  background:     var(--color-surface);
  aspect-ratio:   4 / 3;
}
.card-portfolio img {
  width:          100%;
  height:         100%;
  object-fit:     cover;
  transition:     transform 400ms cubic-bezier(0.16, 1, 0.3, 1);
}
.card-portfolio:hover img {
  transform:      scale(1.05);
}
.card-portfolio__overlay {
  position:       absolute;
  inset:          0;
  background:     linear-gradient(to top, oklch(0 0 0 / 0.6), transparent 50%);
  opacity:        0;
  transition:     opacity 300ms ease-out;
}
.card-portfolio:hover .card-portfolio__overlay {
  opacity:        1;
}
```

### Navigation

#### Navbar

```css
--navbar-height:       4rem;              /* 64px */
--navbar-bg:           transparent;
--navbar-bg-scrolled:  color-mix(in oklch, var(--color-bg) 85%, transparent);
--navbar-backdrop:     blur(12px);
--navbar-transition:   background 300ms ease-out;

/* Liens */
--nav-link-color:      var(--color-text-secondary);
--nav-link-active:     var(--color-brand);
--nav-link-hover:      var(--color-text-primary);
--nav-link-padding:    var(--space-2) var(--space-3);
--nav-link-radius:     0.375rem;
--nav-link-transition: color 150ms ease-out, background 150ms ease-out;
```

```html
<header role="banner">
  <nav aria-label="Navigation principale">
    <a href="/" aria-label="Accueil">
      <span class="nav__logo">MD</span>
      <span class="nav__logo-text">Bouraima</span>
    </a>
    <button class="nav__toggle" aria-expanded="false" aria-label="Menu">
      <span class="nav__toggle-bar"></span>
      <span class="nav__toggle-bar"></span>
    </button>
    <ul class="nav__links" role="list">
      <li><a href="#accueil" aria-current="page">Accueil</a></li>
      <li><a href="#apropos">À propos</a></li>
      <li><a href="#portfolio">Portfolio</a></li>
      <li><a href="#contact">Contact</a></li>
    </ul>
  </nav>
</header>
```

#### Footer

```css
--footer-padding:  var(--space-8) 0;
--footer-border:  1px solid var(--color-border);
```

Minimal, une ligne :
```
© 2026 Malick David Bouraima · Journaliste & Photojournaliste
```

---

### Timeline (Expériences)

```css
--timeline-line-width:  2px;
--timeline-dot-size:    12px;
--timeline-dot-color:   var(--color-brand);
```

- Ligne verticale à gauche (mobile), centrée alternée (desktop md+).
- Point = cercle rempli brand.
- Contenu : date (muted) + titre (semibold) + description (body).
- Pas de gradient text sur les points (≠ actuel).

### Lightbox

```css
--lightbox-bg:          oklch(0 0 0 / 0.92);
--lightbox-transition:  opacity 300ms ease-out;
--lightbox-btn-size:    3rem;
```

- `role="dialog"`, `aria-modal="true"`
- Focus trap : les tabulations restent dans la lightbox
- Escape → ferme
- Flèches ← → navigation
- Click hors image → ferme
- Touch swipe mobile → navigation

---

## Icônes

**Librairie : Lucide React** (déjà présente). Tokens de taille :

```css
--icon-inline:  1rem;    /* 16px — dans le texte */
--icon-ui:      1.25rem; /* 20px — boutons, labels */
--icon-cta:     1.5rem;  /* 24px — features */
--icon-decor:   2rem;    /* 32px — décoratif */
--icon-large:   3rem;    /* 48px — héro, sections */
```

```html
<svg class="icon icon--ui" aria-hidden="true" focusable="false">…</svg>
```

- Toujours `aria-hidden="true"` + `focusable="false"` sur les icônes décoratives.
- `stroke-width: 1.5` sur Lucide (par défaut), `2` sur les petites tailles.
- Pas d'icônes rondes larges au-dessus des titres (brand ban).

---

## Animations

### Durées et easing

```css
--ease-out-expo:    cubic-bezier(0.16, 1, 0.3, 1);
--ease-out-quint:   cubic-bezier(0.22, 1, 0.36, 1);
--ease-in-expo:     cubic-bezier(0.70, 0, 0.84, 0);

--duration-micro:   150ms;
--duration-fast:    200ms;
--duration-normal:  300ms;
--duration-slow:    500ms;
--duration-entrance: 700ms;
```

### Types d'animations

#### Hover / Active

```css
/* Boutons, cartes interactives, liens */
transition: transform var(--duration-fast) var(--ease-out-expo),
            box-shadow var(--duration-fast) var(--ease-out-expo),
            border-color var(--duration-fast) var(--ease-out-expo);

&:hover {
  transform: translateY(-1px);
}
&:active {
  transform: scale(0.98);
}
```

#### Entrée au scroll

```css
.reveal {
  opacity: 0;
  transform: translateY(1.5rem);
  transition:
    opacity var(--duration-entrance) var(--ease-out-expo),
    transform var(--duration-entrance) var(--ease-out-expo);
}
.reveal--visible {
  opacity: 1;
  transform: translateY(0);
}
```

Stagger : `transition-delay: calc(var(--index) * 100ms)`. Pas plus de 200ms d'écart entre items.

#### Choregraphie hero

```
0ms      → fond / image apparaît (opacity)
200ms    → titre glisse (translateY 0, opacity)
400ms    → sous-titre
600ms    → CTA
```

Pas de parallax, pas de scroll indicator, pas de flèche animée.

#### Loading (page)

```css
.page-enter {
  opacity: 0;
}
.page-enter-active {
  opacity: 1;
  transition: opacity var(--duration-normal) var(--ease-out-expo);
}
```

### Reduced motion

```css
@media (prefers-reduced-motion: reduce) {
  *, *::before, *::after {
    animation-duration: 0.01ms !important;
    animation-iteration-count: 1 !important;
    transition-duration: 0.01ms !important;
  }
  .reveal {
    opacity: 1;
    transform: none;
  }
}
```

### Règles motion

- **Pas de Framer Motion** pour les animations simples. CSS `@keyframes` + `transition`.
- **Pas d'animation CSS sur les propriétés de layout** (width, height, top, margin).
- **Pas de bounce, pas d'elastic.**
- **Pas de révélation uniforme sur chaque section** (AI tell). Chaque section a sa propre mise en scène.

---

## Responsive

### Comportement par section

| Section | Mobile (<640px) | Tablette (640–1024px) | Desktop (>1024px) |
|---------|----------------|----------------------|--------------------|
| **Navbar** | Hamburger + drawer overlay | Hamburger + drawer | Liens horizontaux |
| **Hero** | Pleine largeur, text stack centré | Idem, titre fluid | Idem, plus aéré |
| **About** | 1 colonne | 2 colonnes | 2 colonnes asymétrique (60/40) |
| **Vidéos** | 1 colonne | 2 colonnes | 3 colonnes (1 mise en avant 2-col) |
| **Photos** | 2 colonnes | 3 colonnes | 3 colonnes masonry |
| **Timeline** | 1 colonne, ligne à gauche | 1 colonne, ligne à gauche | Alternée gauche/droite |
| **Contact** | 1 colonne | 2 colonnes | 2 colonnes 50/50 |

### Conteneur responsive

```css
.container {
  width: 100%;
  margin-inline: auto;
  padding-inline: clamp(1rem, 4vw, 2rem);
  max-width: var(--container-xl);
}
```

### Images responsives

```html
<img
  src="photo-800.jpg"
  srcset="photo-400.jpg 400w, photo-800.jpg 800w, photo-1200.jpg 1200w"
  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
  loading="lazy"
  decoding="async"
  alt="Reportage à Conakry — marché de Madina"
/>
```

---

## Accessibilité

### Standards

- **WCAG 2.2 AA** minimum. AAA visé pour le contraste texte.
- Respect de `prefers-reduced-motion` et `prefers-color-scheme`.

### Structure sémantique

```html
<header role="banner">…</header>
<main id="main-content">
  <section aria-labelledby="hero-title">…</section>
  <section aria-labelledby="about-title">…</section>
  <section aria-labelledby="portfolio-title">…</section>
  <section aria-labelledby="contact-title">…</section>
</main>
<footer role="contentinfo">…</footer>
```

### Navigation

- `role="navigation"` + `aria-label="Navigation principale"`
- `aria-current="page"` sur le lien actif
- Skip link : `<a href="#main-content" class="skip-link">Aller au contenu</a>`

### Focus

Tous les éléments interactifs :

```css
:focus-visible {
  outline: none;
  box-shadow: 0 0 0 2px var(--color-bg), 0 0 0 4px var(--color-brand);
  border-radius: 0.25rem;
}
```

Jamais `:focus { outline: none }` sans `:focus-visible` alternatif.

### Lightbox

```html
<div role="dialog" aria-modal="true" aria-label="Photo : {titre}">
```

- Focus trap : les éléments hors lightbox ont `inert` ou `aria-hidden`
- Escape → ferme
- Clic backdrop → ferme
- `aria-label` sur les boutons navigation

### Formulaire

```html
<label for="email">Email</label>
<input id="email" type="email" aria-describedby="email-desc" aria-invalid="false" />
<p id="email-desc">Nous ne partageons jamais votre email.</p>
```

- `aria-invalid="true"` sur les champs en erreur
- Messages d'erreur liés avec `aria-describedby`
- Validation au blur + au submit

### Images

```html
<img
  alt="Scène de rue au marché de Conakry, femmes vendant des fruits sous des parasols colorés"
  …
/>
```

- Alt text descriptif (pas "photo 1", pas vide sauf décoratif)
- Images décoratives : `alt=""` + `role="presentation"`

### Contraste

| Élément | Ratio min | Vérifié sur |
|---------|-----------|-------------|
| Body text | 4.5:1 | `--color-text-primary` sur `--color-bg` |
| Large text (≥18px) | 3:1 | Titres, lead |
| Placeholder | 4.5:1 | `--color-text-muted` sur `--color-surface` |
| UI components | 3:1 | Bordures, icônes |

### Touch targets

Tous les éléments interactifs : **minimum 44×44px** (WCAG 2.5.8).

```css
.nav__link {
  padding: var(--space-2) var(--space-3);  /* 8px 12px */
  min-height: 2.75rem;                      /* 44px */
}
```

### Réduction de mouvement

```css
@media (prefers-reduced-motion: reduce) {
  .reveal {
    opacity: 1;
    transform: none;
  }
  .card-portfolio:hover img {
    transform: none;
  }
}
```

---

## Z-index scale

```css
--z-base:        0;
--z-dropdown:    100;
--z-sticky:      200;
--z-overlay:     300;
--z-modal-bg:    400;
--z-modal:       500;
--z-toast:       600;
--z-tooltip:     700;
```

Pas de `z-index: 999` ou `9999`.

---

## Checklist qualité

Avant de livrer, vérifier :

- [ ] Aucun gradient `background-clip: text`
- [ ] Aucune bordure latérale >1px colorée
- [ ] Aucun `tracking-[0.2em]` en eyebrow par section
- [ ] Aucun `z-index` arbitraire
- [ ] Body text ≥ 4.5:1 partout
- [ ] Tous les `:focus-visible` visibles et contrastés
- [ ] Touch targets ≥ 44px
- [ ] `prefers-reduced-motion` respecté
- [ ] Pas de Framer Motion pour des animations CSS possibles
- [ ] Pas de librairies inutilisées dans le bundle
- [ ] Images : `loading="lazy"`, `srcset`, `alt` descriptif
- [ ] Formulaires : `aria-describedby`, `aria-invalid`
- [ ] Lightbox : focus trap, Escape
- [ ] Dark + Light mode fonctionnels
