# REFERENCE-ANALYSIS — Analyse du site de référence veiled.com

> Phase 1 — Analyse réalisée le 20/12/2026 sur https://veiled.com/ (desktop 1440px, mobile 390px, inspection DOM/CSS/JS).
> Objectif : servir de cahier de référence pour reproduire fidèlement templates, composants, interactions et animations dans un frontend Astro autonome.
> Les contenus, images et logos de Veiled ne doivent **pas** être réutilisés : seuls la structure, les comportements et le niveau de finition sont reproduits.

---

## 0. Synthèse

| Élément | Constat |
|---|---|
| Plateforme | Shopify, thème **« Stretch » v1.4.1 (Maestrooo)**, nombreuses personnalisations (`vh-deals`, `vh-help`, `vcs`, wishlist, events) |
| Architecture front | Web Components (custom elements) + Shadow DOM pour drawers/modales, bibliothèque d'animation **Motion** (WAAPI) |
| Apps tierces | Okendo (avis, UGC « As seen on you », Q&A), Consentmo (cookies + accessibilité), PhotoSwipe (zoom) |
| Devise affichée | Géolocalisée : **DZD** (`DA 13,300.00 DZD`) car visite depuis l'Algérie |
| Langue | Anglais uniquement |
| Breakpoints | `700px` (sm), `1000px` (md), `1150px` (lg), `1400px` (xl), `1600px` |
| Pointeur | Beaucoup d'effets limités à `(pointer: fine)` / `(hover: hover)` ; variantes tactiles dédiées |
| Mouvement réduit | Respecté (`prefers-reduced-motion`) : reveal désactivé, transitions coupées |

---

## 1. Design system observé

### 1.1 Couleurs (color schemes du thème)

| Token | Valeur | Usage |
|---|---|---|
| `scheme-1` background | `#F7F6F0` (rgb 247 246 240) | Fond global, header solide, drawers, cartes |
| `scheme-1` text | `#000000` | Texte principal |
| Border | `#DEDDD8` | Séparateurs, contours dropdown, bordures cartes |
| `scheme-4` background | `#321E1E` (brun très foncé) | Tuiles « Shop the deals », badge « Sold out » |
| `scheme-4` text | `#FAF4F0` | Texte sur fond brun |
| `scheme-3` | transparent / texte blanc | Overlays texte sur image (Flagship store) |
| Sale / accent | `#6A121E` (bordeaux) | Prix soldé, badge « Save xx% », eyebrow « Shop the deals », item menu « The Winter Sale », hover tuiles |
| Badge texte sur carte | `#EDE6D9` | Texte des badges verticaux |
| Bloc quiz | `#EFEBE3` | Section « Not sure where to begin? » |
| Size guide (contenu) | cream `#FBF8F3`, sand `#EDE6D9`, brown `#46260A`, berry `#74374A` | Pages guide des tailles |
| Success | text `#168342` / bg `#E3F0E8` | « In stock » (pastille verte) |
| Warning | `#ED8A00` | « Only 1 unit left » (pastille orange) |
| Error | text `#E00000` / bg `#FBE0E0` | Erreurs formulaires |
| Texte atténué | `rgba(0,0,0,.6)` / `.5` | Prix barré, onglets inactifs, options indisponibles |
| Overlay page | `rgba(0,0,0,.4)` + `backdrop-filter: blur(12px)` | Fond derrière drawers/modales |
| Overlay hero | `rgba(0,0,0,.35)` | Sur l'image du slideshow |

### 1.2 Typographies

| Rôle | Police | Détails |
|---|---|---|
| Titres (h1→h7) | **Instrument Serif** 400 | `letter-spacing: -0.01em`, `line-height: 1.1`, pas de majuscules |
| Texte courant | **Instrument Sans** 400 (500/600 pour medium/bold) | base `0.75rem` (12px), lg `0.9375rem`, `line-height: 1.5` |
| Hero | **Playfair Display** 400 | 72px desktop / 40px mobile, `letter-spacing: -0.045em`, `line-height: 1` |
| Sous-titres / labels (`.subheading`) | Instrument Sans | `0.6875rem` (11px), uppercase, `letter-spacing: .01em` |
| Cartes produit (titre/prix) | Helvetica Neue | Titre 11px bold uppercase `ls .33px` ; prix 12px uppercase ; prix barré 10px 60% |
| Boutons | Instrument Sans | 11px uppercase, `ls .01em` |

Échelle des titres (fluides) :

```
h1  clamp(3rem,    2.3325rem + 2.8479vw, 5.75rem)
h2  clamp(2.5rem,  1.9539rem + 2.3301vw, 4.75rem)
h3  clamp(2rem,    1.6359rem + 1.5534vw, 3.5rem)
h4  clamp(1.75rem, 1.4466rem + 1.2945vw, 3rem)
h5  clamp(1.375rem,1.2233rem + 0.6472vw, 2rem)
h6  clamp(1.1875rem,1.1117rem + 0.3236vw,1.5rem)
h7  clamp(1rem,    0.9545rem + 0.1942vw, 1.1875rem)
display-xl clamp(3.5rem, 1.9223rem + 6.7314vw, 10rem)
```

Licences : Instrument Serif/Sans, Playfair Display et Cormorant sont sous licence OFL (Google Fonts) → réutilisables. Helvetica Neue est une police système : prévoir un fallback (Instrument Sans ou Arial/Helvetica).

### 1.3 Espacements, formes, icônes

- Gouttière conteneur : `1.25rem` (mobile) ; padding header `1.4rem` vertical / `1.75rem` horizontal (≥1000px).
- Conteneur : pleine largeur (`--container-max-width: 100%`), sections souvent bord à bord.
- Grilles produits **sans gouttière** (gap 0/1px) avec bordures fines (`product-card--bordered`).
- Rayons : **0** pour boutons/inputs globaux, mais **pilules 30px** dans le contexte produit (Add to bag, Buy now, sélecteurs de variantes, quick buy, « Read all reviews »).
- Boutons : padding `.875rem 2.5rem` (≥700px), hauteur ~44–48px.
- Icônes : traits fins **1px** (`--icon-stroke-width: 1px`) → Lucide avec `stroke-width={1}` ou `1.25`.
- Cases à cocher 14px, gap formulaire `1rem`.

---

## 2. Pages identifiées (sitemap + navigation)

Volume réel : ~38 pages CMS, ~222 collections, 2 blogs, plusieurs milliers de produits.

### 2.1 Templates principaux

| Template | URL de référence | Notes |
|---|---|---|
| Accueil | `/` | 10 sections (détail §4) |
| Collection | `/collections/{handle}` | Bannière + grille + drawer filtres + pagination |
| Toutes les collections | `/collections/all` | Même template |
| Produit | `/products/{handle}` | Variantes robe (Size × Length) ou hijab (Size longueur) |
| Panier | `/cart` | Page complète + drawer |
| Recherche | `/search?q=` | Même grille/filtres que collection (« Search: 387 results found for "dress" ») |
| Blog (liste) | `/blogs/veiled-blog` | + `/blogs/veiled-blog/tagged/{tag}` |
| Article | `/blogs/veiled-blog/{handle}` | Bannière, contenu, partage, commentaires, précédent/suivant |
| 404 | toute URL inconnue | « Page not found » |
| Compte | `account.veiled.com` | Comptes clients Shopify externes (à simuler) |

### 2.2 Pages secondaires (structure relevée)

| Page | URL | Sections / contenu |
|---|---|---|
| About us | `/pages/about-us` | H1 + grande image + manifeste centré + signature fondatrice ; « Our mission » (4 cartes numérotées 01–04 image + texte) ; « What we stand for » (Made to last / Beyond trends / Our community) ; « A decade of VEILED » (frise 2016→2025) ; « Fashion with a purpose » |
| Contact us | `/pages/contact-us` | Formulaire de contact ; « Help us design what's next » ; « Quick help » (liens rapides) |
| Help Center | `/pages/help-center` | Cartes : Track my order / Start a return / Shipping & delivery / Size guides |
| FAQ | `/pages/frequently-asked-questions` | Accordéons Q/R + bloc « Any question? » |
| Shipping & Delivery | `/pages/shipping-delivery` | Points clés (Free shipping, Ships in 1 day, Next day express, Free store pickup) + tableaux de tarifs |
| Returns & Exchanges | `/pages/returns-exchanges` | Points clés (90 days, Free exchanges, Free store credit, Worldwide returns) + « Start a return » + politique + « How it works » |
| Size Guide | `/pages/size-chart` | Tableaux Women / Length guide / Men / Girls, bascule pouces ↔ centimètres, « How to measure » |
| Hijab Size Guide | `/pages/hijab-size-guide` | Choix de longueur, carré, mesures par hijab, méthode |
| Hijab Quiz | `/pages/hijab-quiz` | Quiz 11 questions (détail §8) |
| Fabric Care Guide | `/pages/fabric-care-guide` | 3 habitudes clés + soin par matière |
| Hijab Tutorials | `/pages/hijab-tutorials` | Vidéos tutoriels |
| Retail store | `/pages/retail-store` | Slideshow + texte + media blocks |
| Giving Back | `/pages/giving-back` | Page éditoriale engagement |
| Events | `/pages/events` | Liste d'événements à venir |
| Rewards | `/pages/loyalty` | Programme fidélité (app) |
| Wishlist | `/pages/wishlist` | Liste de favoris (custom) |
| Légal | `/pages/terms-of-service`, `/pages/cookie-policy`, `/pages/accessibility-statement`, `/pages/your-privacy-choices`, `/pages/withdraw-contract`, `/policies/privacy-policy` | Pages de texte long |

---

## 3. Composants communs (layout)

### 3.1 Announcement bar

- Hauteur 45px, fond `#F7F6F0`, texte 13px (11px uppercase visuellement), centré.
- 4 messages : promo + lien souligné « Shop now », engagement solidaire, livraison gratuite pays, retours 90 jours.
- Flèches ← → aux extrémités, **autoplay 5s**, swipe tactile, focusable.
- **Sticky** en permanence (au-dessus du header).
- Transition : sortie `opacity 1→0, translateY(0→-10px)` 0.25s `cubic-bezier(.55,.055,.675,.19)` ; entrée `opacity 0→1, translateY(10px→0)` 0.4s `cubic-bezier(.215,.61,.355,1)`.

### 3.2 Header

- Desktop (≥1000px), grille 3 zones, hauteur ~93px :
  - Gauche : navigation principale (7 entrées, uppercase 12–13px, wrap sur 2 lignes si nécessaire). « The Winter Sale » en bordeaux.
  - Centre : logo image 130×37 (2 versions : sombre et blanche pour le mode transparent).
  - Droite : sélecteur pays/devise (« ALGERIA (DZD د.ج) ˅ »), séparateur, icône compte, icône recherche, icône panier avec pastille de compteur.
- Mobile/tablette (<1000px) : gauche hamburger (2 traits) + recherche, logo centré, panier à droite ; compte et pays déplacés dans le menu.
- **Transparent au-dessus du hero** (texte et logo blancs) → **`is-solid`** (fond crème, texte noir) dès que l'on scrolle, au survol ou quand un menu est ouvert. Transition `background .2s, color .2s`.
- **Sticky permanent** (ne se masque pas au scroll vers le bas ; vérifié de 0 à 2000px).
- Liens : soulignement animé de gauche à droite (`background-size 0 → 100% 1px`, 0.2s) ; lien actif souligné.

### 3.3 Menus déroulants (desktop)

> Important : Veiled n'utilise **pas** de méga-menu à images. Le thème le supporte (`header-mega-menu`), mais la boutique utilise des **dropdowns en cascade**.

- Ouverture **au survol** (`data-open-on-hover`) et au clic/clavier ; `aria-expanded`.
- Niveau 2 : panneau crème `max-width: 15rem`, `padding-block: 1.2rem`, contour 1px `#DEDDD8`, liens uppercase 12px `padding: .4rem 1.75rem` avec chevron → qui glisse de 4px au survol.
- Niveau 3 : panneau latéral collé à droite du niveau 2 (`inset-inline-start: calc(100% - 1px)`).
- Animation : panneau `opacity 0→1` 0.2s + items `opacity 0→1, translateY(.8em→0)` 0.1s, **stagger 0.05s** ; fermeture `opacity 1→0` 0.2s.

Arborescence relevée (à remplacer par celle du client) :

```
The Winter Sale (/collections/sale)
  Shop by Deal: 50% Off · 40% Off · 30% Off · 20% Off · Hijabs from $4.99 · Accessories 20% Off · Best of Sale
  Shop by Style: Shop All Sale · Dresses · Tops · Skirts · Bottoms · Abayas · Outerwear · Hijabs · Undercaps
New & Trending (/collections/new-in)
  The Winter Edit · The Heirloom Edit · Fall Arrivals · New Hijabs · Trending Now · Back in Stock · Best Sellers
Hijabs (/collections/all-hijabs)
  Shop by Fabric: Modal · Printed Modals · Ombre Modals · Modal Crinkle · Jersey · Chiffon
  Featured: New Hijabs · Fall Hijab Edit · Instant Hijabs · Swim Hijabs · Prayer Sets · Hijab Tutorials · All Hijabs
Apparel (/collections/all-clothing)
  All Apparel: Best Sellers · Abayas · Dresses · Tops · Skirts · Pants · Co-Ords & Matching Sets · Swimwear · Knits · Loungewear · Outerwear · Prayer Sets
  Edits: Best Sellers · The Winter Edit · The Natural Fiber Edit · Workwear · Hajj & Umrah · Gifts Under $50
  Girls: Shop All Girls
Dresses (/collections/dresses)
  Collections: All Dresses · Best Sellers · Abaya & Dress Sets · Inner & Slip Dresses
  Shop by Occasion: Everyday · Eid & Occasion · Prayer
  Shop by Color: White & Ivory · Black · Neutrals & Browns · Pinks & Berries · Blues · Greens · Prints & Florals
  Shop by Fabric: Cotton & Linen · Lyocell & Tencel · Knits
Accessories (/collections/accessories)
  Undercaps: Tie Back · Full Coverage · All Undercaps
  Accessories: Hijab Pins · Balaclavas & Scarves · All Accessories
Gifts & Sets (/collections/gift-boxes)
  Gifts Under $25 · Gifts Under $50 · e-Gift Card · Gift Box
```

### 3.4 Menu mobile (drawer)

- S'ouvre **sous le header** (le header reste visible, le hamburger se transforme en ✕), plein écran, fond crème.
- Panneau principal : 7 entrées en **Instrument Serif ~h4** avec flèche → à droite, séparateurs fins ; « The Winter Sale » en bordeaux.
- Liens utilitaires en 2 colonnes uppercase 11px : Hijab Quiz, Size Guide, Hijab Size Guide, Shipping & Returns, Track my order, Contact us.
- Carte « Visit our flagship » (bordure arrondie) : nom, adresse, info retrait en magasin, liens « Get directions · Store info ».
- Ligne d'icônes sociales, puis pied : sélecteur pays + « Account ».
- Sous-panneau (glisse horizontalement) : bouton pilule « ← Back », groupes avec titre uppercase gris (Shop by Fabric, Featured…), liens 15px, carte d'aide contextuelle (ex. « Find your hijab » + liens Quiz · Size guide · Tutorials).

### 3.5 Search drawer

- Drawer **à droite**, 600px desktop / plein écran mobile, overlay flouté 12px.
- En-tête : icône loupe + input « Search for… » (serif h7) + bouton rond ✕.
- État initial : « Popular searches » (uppercase gris) + liste de liens serif (My Account, Help & FAQ Center, Return Policy, Shop Now).
- Recherche instantanée (debounce) :
  1. Suggestions de requêtes en **ligne défilante horizontale**, terme saisi en gras (`<mark>`).
  2. Onglets **Products / Collections** (soulignement animé).
  3. Grille produits **2 colonnes** (10 résultats) avec cartes standard.
  4. Onglet Collections : liste de collections correspondantes.
- Soumission → `/search?q=…` (page de résultats avec filtres/tri identiques aux collections).

### 3.6 Cart drawer

- Drawer à droite, 600px, overlay flouté.
- En-tête : ✕ rond à gauche, icône sac + « Cart (n) » centré.
- Message livraison : « Free shipping to {pays} on orders over **$170 USD**. Duties and taxes included. » (texte seul, pas de barre de progression sur la référence).
- Ligne produit : image 96px (80px mobile) ; titre uppercase ; variante « Size: M/56" » ; sélecteur quantité `− 1 +` (bouton + désactivé au stock max, tooltip « You cannot add more ») ; lien « Remove » avec icône ; prix soldé + « Was » prix barré.
- « Complete your look » : carrousel horizontal avec flèches rondes (cartes : image, titre, prix, lien « ADD TO BAG »).
- Options : case « Add a signature gift box (+prix) », case « Add a handwritten gift note » (révèle un textarea « Your gift message »).
- Pied fixe : TOTAL (prix barré + total), « You're saving DA 7,000.00 », boutons **View cart** (contour) et **Checkout** (noir) côte à côte, mention « Taxes and shipping calculated at checkout ».
- État vide : « Your cart is empty » (serif h5) + bouton « Continue shopping ».
- Ouverture automatique après « Add to bag ».

### 3.7 Footer

- Bandeau réassurance (section `trust-icons`) au-dessus : 4 colonnes séparées par des bordures verticales — icône trait fin, titre serif, texte gris 12px :
  - Free Shipping — « Fast & free delivery on U.S. orders over $99 »
  - 90 Day Returns — « Easy returns & exchanges »
  - 5-Star Care — « We're here for you anytime, contact@… » (lien)
  - Fabric first — « We've moved most of our collection away from polyester… »
  - Mobile : carrousel avec points de navigation.
- Footer, 4 colonnes desktop :
  1. **Customer Care** : Account, Help & FAQs, Contact Us, Shipping & Delivery, Returns & Exchanges, Size Guide, Hijab Quiz
  2. **Brand** : About Us, Rewards, Affiliate Program, Giving Back, Events, Blog, Accessibility Statement, Cookie Policy, Your Privacy Choices, Withdraw contract
  3. **Visit Us** : nom du magasin en gras + adresse soulignée (lien Maps)
  4. **Newsletter** : texte « Join the VIP crew… », input E-MAIL + bouton noir SUBSCRIBE accolés, mention politique de confidentialité
- Bloc **About** : paragraphe de présentation de la marque.
- Barre inférieure : sélecteur pays/devise avec drapeau (gauche), « © 2026 - Veiled » (centre), icônes sociales Facebook, Instagram, Pinterest, YouTube, TikTok (droite).
- Mobile : Customer Care et Brand en **accordéons**.
- Pas de logos de paiement dans le footer (ils sont sur la page panier).

### 3.8 Éléments transverses

- Lien d'évitement « Skip to content ».
- Bannière cookies (bas gauche) + widget accessibilité (tiers — non reproduit).
- Barre de chargement en haut de page (`loading-bar`) lors des navigations/fetch.
- Toast (`x-toast`) pour notifications.

---

## 4. Page d'accueil — sections dans l'ordre

| # | Section | Détails |
|---|---|---|
| 1 | **Announcement bar** | §3.1 |
| 2 | **Header transparent** | §3.2 |
| 3 | **Hero slideshow** | Image plein écran (~713px de haut à 1440px), art direction distincte mobile (3:4) / desktop, overlay 35 %. Contenu centré : H1 Playfair 72px « The Winter Sale », sous-titre 16px, CTA texte souligné uppercase 14px semi-bold « SHOP THE SALE ». **Toute la slide est un lien**. Multi-slides supporté : autoplay 6s, transition **« curtain »** (slide sortante `translateX(0→-100%)` avec image interne en contre-parallaxe `translateX(30%)`, entrante `translateX(100%→0)`, easing `cubic-bezier(.77,0,.175,1)`), swipe. |
| 4 | **Shop the deals** | Eyebrow bordeaux 11px bold `ls .12em` centré. 6 tuiles carrées brun `#321E1E` en grille égale (max 1480px) : label 10px uppercase (« Styles at »), valeur serif `clamp(30px,3.4vw,54px)` (« 50% » + suffixe « OFF » en exposant), CTA « Shop → » souligné. Hover : fond bordeaux + `translateY(-3px)` + flèche `translateX(4px)` (0.25s). Entrée : animation décalée `60ms × index`. Mobile : défilement horizontal scroll-snap, colonnes `42vw`, gap 6px. |
| 5 | **Featured collections (onglets + carrousel)** | 4 onglets centrés uppercase 12px bold (actif noir, inactifs 50 %) : Best of sale / New in / New hijabs / Best sellers. Carrousel de 12 cartes par onglet, **4 visibles** desktop (~356px), 2 mobile. Flèches prev/next + barre de progression. Sous le carrousel : phrase descriptive + lien « VIEW ALL ». Changement d'onglet animé. |
| 6 | **Image with text overlay — « Best of sale »** | Bande 400px, photo texture, titre serif 40px (30px mobile) + lien « SHOP NOW ». |
| 7 | **Media blocks (3)** | 3 colonnes bord à bord (≥1000px) : image portrait, sous l'image titre serif (New In / Hijabs / Co-ords), texte court, lien souligné (« SHOP NEW IN »…). Tablette : défilement horizontal `45vw` ; mobile `78vw`. |
| 8 | **Image with text overlay — « The Flagship Store »** | Bande pleine largeur 720px, texte blanc en bas à gauche : titre serif, paragraphe (adresse + retrait gratuit 24h), lien « PLAN YOUR VISIT ». |
| 9 | **UGC « As seen on you »** | Titre H2 centré ; carrousel horizontal de cartes portrait (~240×355) : compteur ♥ en haut à gauche, prénom + extrait d'avis en bas sur dégradé, « more » ouvre une modale (photo + avis + produit lié). |
| 10 | **Quiz CTA « Not sure where to begin? »** | Fond `#EFEBE3`, max 560px centré : eyebrow 10px `ls .18em` 65 %, titre serif `clamp(30px,4.2vw,44px)`, texte 13px, bouton noir carré 48px « TAKE THE HIJAB QUIZ » (hover : fond transparent / texte noir), lien souligné « VIEW THE SIZE GUIDE ». |
| 11 | **Trust icons** | §3.7 |
| 12 | **Footer** | §3.7 |

Remarques :
- Pas de section « Best sellers » séparée : elle est intégrée en onglet de la section 5.
- Pas de section blog/articles sur l'accueil.
- Les sections 6 et 8 utilisent le même composant (image + texte superposé) avec des réglages différents.

---

## 5. Collection / catégorie

### 5.1 Structure

1. **Bannière** (section `banner`, ~126px) : titre serif centré (h3), description 13px, rangée de **pilules de sous-collections** défilante (active : fond noir texte blanc ; autres : fond gris clair, uppercase 10px).
2. **Barre d'outils** : « 212 PRODUCTS » (gauche) ; à droite bascule d'affichage (icônes « Show cards bigger » = grille 4 col / « Show cards smaller » = vignettes sans infos, plus de colonnes) + bouton « ⚟ FILTER & SORT ».
3. **Filtres actifs** : pastilles centrées « XS × » (suppression individuelle, chaque pastille est un lien).
4. **Grille produits** : 4 colonnes ≥1000px, 3 colonnes 700–999px, 2 colonnes mobile ; sans espacement, bordures fines.
5. **Pagination numérotée** : `1 2 3 … 5` + bouton rond « suivant » ; **48 produits par page** ; URL `?page=n`.

### 5.2 Drawer « Filters » (desktop **et** mobile sur la référence)

- Drawer à droite (~510px desktop), titre serif « Filters ».
- Accordéons (fermés par défaut) :
  - **Sort by** (radios) : Featured · Most relevant · Best selling · Alphabetically, A-Z · Alphabetically, Z-A · Price, low to high · Price, high to low · Date, old to new · Date, new to old (`manual`, `most-relevant`, `best-selling`, `title-ascending`, `title-descending`, `price-ascending`, `price-descending`, `created-ascending`, `created-descending`).
  - **In stock only** : interrupteur (toggle).
  - **Size** : cases à cocher avec compteurs (`XS (199)`).
  - **Length** : cases à cocher avec compteurs (`54" (205)`).
  - **Color** : pastilles rondes 16px avec info-bulle du nom (couleurs unies ou motifs).
- Pied fixe : **CLEAR ALL** (contour) / **APPLY** (noir). Application au clic sur Apply → URL `?sort_by=…&filter.v.option.size=XS`, rechargement de la grille, compteur mis à jour.

### 5.3 Carte produit (collection)

- Image **2:3** (`aspect-tall`) avec **mini-carrousel interne** (`vcs`) : défilement horizontal scroll-snap, **points** blancs 5px en bas, flèches rondes 28px blanches au survol (desktop), swipe (mobile).
- Badges **verticaux** en haut à gauche (texte pivoté) : « Save 20% » (bordeaux), « Low stock » (bordeaux), « Sold out » (brun).
- Bouton **« Choose options »** en bas de l'image, apparaît au survol (`opacity 0→1, translateY(6px→0)` 0.15s) → ouvre une **modale Quick Buy** (mini-fiche produit). Sur tactile : petite icône à la place.
- Sous l'image, centré : titre uppercase bold 11px, prix soldé bordeaux 12px + prix barré 10px 60 %.
- Sur les carrousels de l'accueil : image secondaire au survol (fondu + `scale(1.05→1)` 0.2s).

---

## 6. Fiche produit

### 6.1 Desktop (2 colonnes)

- **Galerie** (~53 %, gauche) : grille **2 colonnes** de toutes les images (2:3), bouton « + » (Zoom) en bas à droite de chaque image ; la galerie est sticky.
- **Bloc infos** (~512px, droite, **sticky** `top: 157px`) :
  1. Titre Instrument Serif 26px (`Lana Cape Maxi Dress - Pink`).
  2. Prix soldé bordeaux 14px + prix barré ; ligne 12px gris « Duties & taxes included · Free shipping to … over $170 USD ».
  3. Badge « SAVE 40% » (bordeaux, 9px uppercase).
  4. **Color:** nom + pastilles rondes (unies ou motifs) — **chaque couleur est un produit distinct** (lien vers `/products/…-sangria`). Jusqu'à 48 couleurs sur un hijab.
  5. Lien « FIND MY SUGGESTED SIZE » (conseiller de taille).
  6. **Size:** valeur + lien « Size chart » (ouvre un **drawer** guide des tailles) ; pilules 64×35px, radius 30px, texte 10px ; sélection = fond noir ; indisponible = estompé/barré.
  7. **Length:** mêmes pilules (52"→62").
  8. **ADD TO BAG** : pilule noire 44px pleine largeur ; état chargement `aria-busy` (~0.75s) puis ouverture du cart drawer.
  9. **BUY NOW** : pilule contour (paiement express).
  10. Disponibilité : pastille orange « Only 1 unit left » ou verte « In stock ».
  11. **Accordéons** : Description (ouvert par défaut) · The details · Fit & Model · Fabric & Care · Size Guide · Shipping & Returns.
  12. **Complete the look** : cartes sur fond gris clair — image, eyebrow (« Style with », « Pairs well with », « Wear it with »), titre serif, prix, pilules de variantes, bouton « Add to Bag ».
- Pas de sélecteur de quantité sur la fiche (uniquement dans le panier).

### 6.2 Sous la fiche

1. **As seen on you** (UGC Okendo) — carrousel.
2. **Reviews** : note moyenne (étoiles noires) + nombre d'avis, vignettes photos/vidéos, barres d'attributs (Quality, Design : Poor→Excellent ; Sizing : Runs small → Just right → Runs large), « Customers talked about » (chips : Fit, Appearance, Color, Material, Versatility), onglets **Reviews (n) / Questions**, bouton « Filters », tri (Featured, Most recent, Photos & Videos, Most helpful, Highest rating, Oldest, Lowest rating, Least helpful). Avis : nom, « Verified buyer », produit évalué, attributs (âge, coupe, taille habituelle, morphologie), étoiles, date relative, titre, texte. Bouton pilule « READ ALL REVIEWS ». (Hijab : « Reviews summary » généré.)
3. **More like this** : carrousel de produits liés.
4. **Recently viewed** : carrousel des produits consultés.

### 6.3 Comportements

- **Barre d'ajout collante** quand le bouton principal sort de l'écran : desktop = carte flottante en bas à droite (miniature, titre, variante, prix, « ADD TO BAG ») ; mobile = barre pleine largeur 72px en bas.
- **Zoom** : visionneuse plein écran (PhotoSwipe) fond crème, flèches rondes, ✕, zoom au clic jusqu'à 3×, navigation entre images.
- Changement de variante : mise à jour du prix, de la disponibilité, de l'URL `?variant=` et des options indisponibles.
- Drawer « Size Guide » : tableaux Bust/Waist/Hip par taille, tableau longueur selon la taille de la personne, bascule centimètres.

### 6.4 Mobile

- Galerie en **carrousel horizontal** (swipe) avec aperçu de l'image suivante, **points carrés** en bas, bouton « + » de zoom.
- Infos empilées sous la galerie ; barre d'ajout collante en bas.

### 6.5 Variantes observées

| Type | Options |
|---|---|
| Robe / abaya | Size (XS, S, M, L, XL, XXL ; parfois XS/S, M/L, XL/XXL, One size, tailles enfant) × Length (52", 54", 56", 58", 60", 62") |
| Hijab | Size = longueur : Regular (180×70 cm), Short (165×70 cm), Long (195×70 cm) |
| Couleur | Produits frères liés par pastilles |

---

## 7. Panier (page `/cart`)

- H1 serif « Cart » centré + message livraison gratuite.
- Colonne gauche : tableau **PRODUCT / QUANTITY / TOTAL** ; ligne : image, titre uppercase + prix barré, variante, quantité `− n +`, icône poubelle, total de ligne.
- « Complete your look » (carrousel), options cadeau (boîte, mot manuscrit), accordéon **Estimate shipping** (Country, Province, Zip code, bouton Estimate).
- Colonne droite (carte bordée, sticky) : Subtotal, Total (barré + net), « You're saving … », mention taxes, bouton noir **CHECKOUT**, « WE ACCEPT » + logos de paiement.
- Puis trust icons + footer.

---

## 8. Hijab Quiz (`/pages/hijab-quiz`)

- Écran d'accueil : « Find Your Hijab Style » + texte + bouton pilule noir « Next ».
- **11 questions**, une par écran, choix unique (passage automatique) ou multiple (« Choose as many as apply » + Next, validation « Please select at least 1 option ») :
  1. How do you like to wear your hijab? — Full Coverage / Loose-Pinless / Turban-Wrap / Instant-Pull On
  2. What hijab material do you usually wear? — Jerseys / Modals-Wovens / Chiffon-Georgette / Something else (multi)
  3. How opaque do you like your hijabs? — Sheer / Slightly Sheer / Opaque When Folded / Full Coverage (multi)
  4. Do you mind ironing or steaming? — Yes / No
  5. Do you prefer to wear an undercap? — Yes / No
  6. Do you use pins or magnets? — Pins / Magnets / Both / None
  7. What hijab length do you prefer? — Short / Regular / Long (multi)
  8. What hijab colors do you like? — Classic Neutrals / Vibrant Bolds / Delicate Pastels / Deep Hues (multi, cartes image)
  9–11. (questions complémentaires) puis écran de résultats (recommandations produits).
- Cartes d'options blanches (avec image éventuelle), barre de progression + « Question X of 11 », boutons Back (contour) / Next (noir).

---

## 9. Blog

- **Liste** : H1 serif centré « Veiled Blog », barre de **tags défilante** (All posts, Abaya, Eid, Hijab, Style guides…), grille 4 colonnes de cartes (image 2:3 avec zoom au survol, méta « ● CATÉGORIE | DATE », titre serif, extrait), puis article mis en avant **pleine largeur** (image + titre en surimpression).
- **Article** : bannière (titre, catégorie, date, « 2 min read »), contenu avec H2, boutons de partage (Facebook, X, Pinterest, e-mail), commentaires (formulaire), navigation article précédent/suivant (carrousel).

---

## 10. Animations et interactions (paramètres relevés)

| Élément | Animation |
|---|---|
| Reveal au scroll (cartes produits, blog) | `opacity 0→1`, `translateY(20px→0)`, stagger 0.05s (startDelay 0.1s), déclenché à l'entrée dans le viewport ; désactivé si `prefers-reduced-motion` |
| Tuiles deals | Entrée `vhd-in` 0.5s, décalage 60ms × index ; hover fond + `translateY(-3px)` |
| Hero | Transition « curtain » (cf. §4) ; autoplay 6s |
| Announcement bar | Glissement vertical 10px + fondu (cf. §3.1) ; autoplay 5s |
| Header | Transparent ↔ solide `background/color .2s ease-in-out` |
| Liens | Soulignement qui s'étend de gauche à droite 0.2s ; `link-faded` (opacité 60 % → 100 %) |
| Dropdown | Fondu 0.2s + items `translateY(.8em)` stagger 0.05s |
| Drawers (cart, search, filtres, menu) | Overlay `opacity 0→1` 0.25s ; contenu `opacity 0→1` + `translateX(100%→0)` 0.45s `cubic-bezier(.86,0,.07,1)`, départ −0.15s ; inverse à la fermeture ; scroll du body verrouillé |
| Drawer popover (mobile) | Contenu `translateY(100%→0)` 0.45s |
| Boutons (hover, pointeur fin) | **Texte défilant** : le libellé glisse horizontalement en boucle (marquee) avec une copie (`rotated-text`), retour `translateX(0)` 0.2s `cubic-bezier(.33,1,.68,1)` à la sortie |
| Boutons (chargement) | `aria-busy="true"` → spinner, libellé masqué |
| Carte produit | Image secondaire : fondu + `scale(1.05→1)` 0.2s `cubic-bezier(.4,0,.2,1)` ; quick buy `translateY(6px→0)` 0.15s |
| Chevrons de menu | `translateX(4px)` 0.2s au survol |
| Onglets | Soulignement animé sur l'onglet actif |
| Zoom image | PhotoSwipe, transition 333ms |
| Trust icons | `textWithIconsItemsScale` : `opacity 0→1`, `scale .8→1` |

---

## 11. Responsive

| Zone | Mobile (<700) | Tablette (700–999) | Desktop (≥1000) |
|---|---|---|---|
| Header | Hamburger + recherche / logo / panier | Idem mobile | Nav complète + pays + compte + recherche + panier |
| Navigation | Drawer plein écran à panneaux | Idem | Dropdowns au survol |
| Hero | Image 3:4 dédiée, H1 40px | Image desktop, H1 72px | Idem |
| Deals | Défilement horizontal 42vw | Grille 6 col | Grille 6 col (max 1480px) |
| Carrousels produits | 2 visibles, swipe | 3 visibles | 4 visibles + flèches |
| Media blocks | Défilement 78vw | Défilement 45vw | Grille 3 col |
| Grille collection | 2 col | 3 col | 4 col (ou vignettes) |
| Filtres | Drawer | Drawer | Drawer (référence) |
| Fiche produit | Carrousel swipe + points, infos empilées, barre sticky bas | — | Grille 2 col + infos sticky |
| Drawers | Pleine largeur | 600px | 600px |
| Footer | Accordéons Customer Care / Brand | 2 col | 4 col |
| Trust icons | Carrousel + points | 4 col | 4 col |

---

## 12. Écarts entre la référence et le cahier des charges (décisions à valider)

| # | Sujet | Référence | Cahier des charges | Proposition |
|---|---|---|---|---|
| 1 | Navigation desktop | Dropdowns en cascade, sans images | « Mega menus… sous-catégories en colonnes » | Navigation pilotée par config supportant `dropdown` (fidèle) **et** `mega` (colonnes + image), choix par entrée |
| 2 | Filtres desktop | Drawer sur tous les écrans | Sidebar desktop + drawer mobile | Sidebar desktop au style de la référence (accordéons) + drawer mobile identique à la référence |
| 3 | Filtres disponibles | Sort, In stock, Size, Length, Color | + Prix, Type de produit, Matière | Ajouter Price (slider + inputs), Product type, Material dans le même style |
| 4 | Couleur | Produits distincts liés par pastilles | Couleur = variante qui change images/prix/stock | Modèle supportant les deux : option `color` avec images par couleur + groupe de produits frères optionnel |
| 5 | Quantité sur fiche | Absente | Requise | Ajouter un sélecteur `− 1 +` discret au style du panier |
| 6 | Barre livraison gratuite | Message texte seulement | Barre de progression | Message + barre fine animée |
| 7 | Pagination | Numérotée (48/page) | Pagination ou chargement progressif | Numérotée par défaut, « Load more » en option |
| 8 | Avis / Q&A | App Okendo | Avis + Q&A | Composant natif reproduisant la mise en page Okendo, données de démo signalées |
| 9 | Compte, wishlist, rewards | Comptes Shopify externes, apps | Simulé | Pages de démonstration (login/register/compte) sans backend |
| 10 | Pays/devise | Sélecteur Shopify Markets | « si applicable » | À confirmer avec le client (DZD seul ou multi-devises) |

### Décisions validées (20/12/2026)

| Sujet | Décision |
|---|---|
| Navigation desktop | **Dropdowns en cascade uniquement**, fidèles à la référence (pas de méga-menu à images) |
| Filtres | **Sidebar sur desktop** (accordéons au style de la référence) + **drawer sur mobile** |
| Langues | **Français + anglais** (i18n Astro, français par défaut) |
| Devise | **Dinar algérien (DA) uniquement**, pas de sélecteur pays/devise |
| Marque | **« CF Boutique »** + logo texte provisoire + images libres de droits (Unsplash/Pexels) téléchargées localement |

Les points 4 à 9 du tableau ci-dessus suivent les propositions indiquées.

---

## 13. Routes à implémenter (Astro)

| Route | Fichier | Rendu |
|---|---|---|
| `/` | `pages/index.astro` | Statique |
| `/collections/[handle]` | `pages/collections/[handle].astro` | Statique (getStaticPaths) + filtrage client via query string |
| `/collections/all` | idem | Statique |
| `/products/[handle]` | `pages/products/[handle].astro` | Statique (getStaticPaths) |
| `/cart` | `pages/cart.astro` | Statique + île client (LocalStorage) |
| `/checkout` | `pages/checkout.astro` | Démo (formulaire, pas de paiement) |
| `/search` | `pages/search.astro` | Statique + recherche client |
| `/blogs/[blog]` | `pages/blogs/[blog]/index.astro` | Statique |
| `/blogs/[blog]/tagged/[tag]` | `pages/blogs/[blog]/tagged/[tag].astro` | Statique |
| `/blogs/[blog]/[article]` | `pages/blogs/[blog]/[article].astro` | Statique |
| `/pages/about-us` | `pages/pages/about-us.astro` | Statique |
| `/pages/contact-us` | `pages/pages/contact-us.astro` | Statique + formulaire démo |
| `/pages/help-center` | `pages/pages/help-center.astro` | Statique |
| `/pages/faq` | `pages/pages/faq.astro` | Statique (accordéons) |
| `/pages/shipping-delivery` | `pages/pages/shipping-delivery.astro` | Statique |
| `/pages/returns-exchanges` | `pages/pages/returns-exchanges.astro` | Statique |
| `/pages/size-guide` | `pages/pages/size-guide.astro` | Statique (bascule cm/pouces) |
| `/pages/hijab-size-guide` | `pages/pages/hijab-size-guide.astro` | Statique |
| `/pages/hijab-quiz` | `pages/pages/hijab-quiz.astro` | Statique + île quiz |
| `/pages/fabric-care-guide` | `pages/pages/fabric-care-guide.astro` | Statique |
| `/pages/store` | `pages/pages/store.astro` | Statique (si magasin physique) |
| `/pages/[slug]` (légal) | `pages/pages/[slug].astro` | Statique : terms, privacy-policy, cookie-policy, accessibility |
| `/account/login`, `/account/register`, `/account` | `pages/account/*.astro` | Démo |
| `/404` | `pages/404.astro` | Statique |
| `/styleguide` | `pages/styleguide.astro` | Recette interne du design system (noindex, hors sitemap) |

Chaque route existe en français (sans préfixe) et en anglais (préfixe `/en`) : les pages sont des fichiers minces qui rendent une vue partagée de `src/views/` avec la prop `locale`. Les URLs n'ont pas de slash final (`/en`, `/collections/hijabs`).

---

## 14. Inventaire des composants à créer

**Layout** : AnnouncementBar, Header, NavDropdown, MegaMenu (optionnel), MobileMenu (+ panels), SearchDrawer, CartDrawer, FacetsDrawer, Footer, TrustIcons, Newsletter, LocalizationSelector, SkipLink, LoadingBar, Toast.

**Home** : HeroSlideshow, DealsGrid, FeaturedCollectionsTabs, ProductCarousel, ImageWithTextOverlay, MediaBlocks, UgcCarousel (+ modal), QuizCta.

**Produit** : ProductCard (+ image slider, badges verticaux, quick buy), QuickBuyModal, ProductGallery (grille desktop / carrousel mobile), Lightbox, ProductInfo, ColorSwatches, VariantPills, SizeGuideDrawer, QuantitySelector, AddToCart / BuyNow, StockIndicator, ProductAccordions, CompleteTheLook, StickyAddToCart, Reviews (summary, attribute bars, list, sort, filters, Q&A), RelatedProducts, RecentlyViewed.

**Collection** : CollectionBanner (+ pilules), CollectionToolbar (compteur, bascule grille, bouton filtres), FacetsSidebar, FacetsDrawer, ActiveFilters, SortSelector, ProductGrid, Pagination.

**Panier** : CartLineItem, CartRecommendations, GiftOptions, FreeShippingBar, CartSummary, ShippingEstimator, PaymentIcons.

**UI** : Button (primaire, secondaire, pilule, lien souligné, texte défilant au survol, état loading), Accordion, Drawer, Modal, Carousel (scroll-snap + flèches + drag + progression), Tabs, Badge, Breadcrumb, Checkbox, Toggle, Swatch, Tooltip, Price.

**Pages** : RichText/Prose, FaqAccordion, InfoCards, SizeTable, Timeline, ContactForm, QuizStepper, BlogCard, ArticleLayout, ShareButtons.

---

## 15. Conséquences pour le modèle de données (à reprendre en phase 11)

- `Product` : id, handle, title, description (HTML), type, vendor, tags, collections, options (`Size`, `Length`, `Color`), variants, images (alt, ratio, couleur/variante associée), badges, swatch (hex ou image motif), groupe de produits frères (siblings), métadonnées (details, fitAndModel, fabricAndCare, shippingAndReturns), completeTheLook (handles + libellé « Style with »), relatedHandles, ratings (moyenne, nombre, attributs), createdAt, bestSellingRank, featuredRank, material, seo.
- `ProductVariant` : id, sku, title, options, price, compareAtPrice, available, inventoryQuantity (pour « Only n left »), imageId.
- `Collection` : handle, title, description, image, sous-collections (pilules), règles d'appartenance, filtres actifs, tri par défaut, seo.
- `Review` : auteur, vérifié, note, titre, texte, date, attributs (âge, coupe, taille habituelle, morphologie), médias, utile ; `Question` / `Answer`.
- `Cart` : lignes, options cadeau (boîte, message), sous-total, économies, seuil livraison gratuite.
- `Filter` : type (list, swatch, price range, boolean), valeurs avec compteurs.
- `Pagination` : page, perPage (48), total.

---

## 16. Ressources et droits

- Ne pas réutiliser : logo, photos, vidéos, textes, avis, nom « VEILED ».
- Polices : Google Fonts (OFL) auto-hébergées.
- Icônes : Lucide (trait 1px). Les icônes de marques (Facebook, Instagram, TikTok, Pinterest, YouTube) ne sont plus fournies par Lucide → SVG dédiés (ex. Simple Icons, CC0).
- Logos de paiement : SVG libres ou adaptés au client (CIB/Edahabia si Algérie).
- Images de démonstration : banques libres de droits (Unsplash/Pexels) **téléchargées localement** et optimisées par Astro, ou photos fournies par le client.

---

## 17. Questions ouvertes pour le client

1. Nom de la marque, logo (versions sombre et claire), coordonnées, réseaux sociaux. *(Provisoire : « CF Boutique » + logo texte.)*
2. ~~Langue(s) du site~~ → français + anglais.
3. ~~Devise(s)~~ → DZD uniquement.
4. Magasin physique à présenter (section « Flagship store », retrait en boutique) ?
5. Catalogue cible : hijabs + robes/abayas + accessoires comme la référence ?
6. Conserver le Hijab Quiz, le blog, la wishlist, le programme de fidélité ?

---

## 18. Checklist de progression

- [x] **Phase 1** — Analyse complète de la référence et création de `REFERENCE-ANALYSIS.md`
- [x] **Phase 2** — Initialisation Astro, dépendances, configuration
  - [x] Astro 7.3.8 (sortie statique), TypeScript 6 strict (+ `noUncheckedIndexedAccess`), alias `@/*`
  - [x] Tailwind CSS v4 (`@tailwindcss/vite`), tokens de base (couleurs, 3 familles de polices) dans `src/styles/global.css`
  - [x] Polices auto-hébergées (Fontsource) : Instrument Serif, Instrument Sans, Playfair Display
  - [x] Lucide (`@lucide/astro`, trait 1px) et GSAP installés
  - [x] Variables d'environnement typées (`astro:env`) : `PUBLIC_SITE_URL`, `PUBLIC_API_BASE_URL`, `PUBLIC_CATALOG_SOURCE` (`mock` | `api`) + `.env.example`
  - [x] i18n FR (défaut, sans préfixe) / EN (`/en`) : config, dictionnaire typé, `t()`, `localizePath()`, `alternatePaths()`
  - [x] URLs sans slash final (`trailingSlash: 'never'`, `build.format: 'file'`), canonical + hreflang + sitemap cohérents
  - [x] SEO de base : `SeoHead` (title, description, canonical, hreflang, Open Graph, Twitter), `robots.txt`, sitemap i18n, favicon
  - [x] `BaseLayout` (lien d'évitement, `<main>` focusable, slots header/footer), page 404 traduite
  - [x] Formatage des prix en DA (`13 300 DA` / `DA 13,300`) dans `src/lib/format.ts`
  - [x] Prettier (+ plugins Astro et Tailwind), scripts `format` / `format:check`
  - [x] Vérifications : `astro check` 0 erreur, build OK, rendu `/`, `/en`, 404 contrôlé dans le navigateur, aucune ressource en échec
  - Notes : Astro 7.5 exige Node ≥ 22.23 (machine en 22.20) → Astro 7.3.8 (corrige les failles critiques de la 6.x). `overrides` npm sur `@emnapi/runtime` pour que `astro check` fonctionne (conflit de versions avec Tailwind). 4 alertes `npm audit` modérées restantes (svgo/css-what, outil de build uniquement).
- [x] **Phase 3** — Design system (tokens, typographies, boutons, UI)
  - [x] Tokens Tailwind (`src/styles/global.css`) : palette complète de la référence, breakpoints 700/1000/1150/1400/1600, échelle de texte 10–20px, courbes `ease-drawer` / `ease-curtain` / `ease-out-cubic`, gouttière responsive (`px-gutter`), largeurs (site 1480px, drawer 600px)
  - [x] Typographie : `heading-1` → `heading-7` et `display-xl` (clamp de la référence), `hero-title` (Playfair 40/72px), `subheading`, `card-title` (Helvetica Neue), contenu éditorial `.prose` ; polices limitées au sous-ensemble latin
  - [x] Boutons (`Button`) : plein, contour, clair, cacao, lien ; carré ou pilule ; petite taille ; pleine largeur ; état chargement (`aria-busy` + spinner) ; texte défilant au survol (souris uniquement) avec retour fluide ; `IconButton`
  - [x] Liens : soulignement animé, souligné, estompé
  - [x] `Price` (prix soldé + barré, « À partir de », libellés lecteurs d'écran), `Badge` (nouveau, promo, épuisé, clair, vertical), `Breadcrumb` (+ données structurées)
  - [x] `Dialog` (drawer droite/gauche/bas, modale, feuille mobile) sur `<dialog>` natif : overlay flouté, animations relevées (0,25 s / 0,45 s), Échap, clic extérieur, piège du focus, retour du focus, verrouillage du défilement, `aria-expanded` des déclencheurs
  - [x] `Accordion` (`<details>` animé, groupes exclusifs, fonctionne sans JS), `Tabs` (ARIA, clavier, soulignement animé), `Carousel` (scroll-snap, flèches, glisser souris, swipe, progression, éléments visibles par breakpoint)
  - [x] Formulaires : `Input`, `Textarea`, `Select` (libellé, aide, erreur reliés par ARIA), `Checkbox` (+ compteur pour filtres), `Switch`, `Swatch` (couleur, indisponible), `OptionPill` (taille, indisponible), `QuantitySelector` (bornes min/max)
  - [x] Notifications : `Toaster` (région `aria-live`) + `showToast()`
  - [x] `prefers-reduced-motion` respecté (CSS + scripts)
  - [x] Page de recette interactive `/styleguide` (non indexée, hors sitemap)
  - [x] Vérifié dans le navigateur : drawers/modale, onglets au clavier, accordéons, quantité, toasts, validation de formulaire, carrousel, texte défilant, mouvement réduit, rendu 1440px et 390px sans débordement horizontal
- [x] **Phase 4** — Header, menus, navigation mobile, recherche, panier (drawers)
  - [x] Catalogue de démonstration (25 produits, 9 collections) derrière `CatalogService` (`Mock` actif, `Api` prêt mais sans requête) ; les composants n'importent pas les données
  - [x] Barre d'annonce : 4 messages, flèches, autoplay 5 s, pause au survol/focus, swipe, animations relevées
  - [x] Header sticky : logo centré, navigation configurée, FR/EN, compte, recherche, panier avec compteur ; transparent sur l'accueil (texte clair) puis solide au scroll, au survol et menu ouvert
  - [x] Menus desktop en cascade (survol, clavier, Échap, 3ᵉ niveau) ; menu mobile sous le header (sous-panneaux, retour, liens utiles, réseaux)
  - [x] Recherche : tiroir avec suggestions instantanées, onglets produits/collections, et page `/search`
  - [x] Panier : tiroir + page, LocalStorage, quantités bornées par le stock, livraison offerte avec barre, boîte cadeau, mot manuscrit, « Compléter le look »
  - [x] Fiches et collections minimales pour que chaque lien du menu aboutisse quelque part (filtre `?tag=` déjà actif ; filtres complets en phase 6, fiche complète en phase 7)
  - [x] Pages de destination du menu : compte démo, contact, FAQ, livraison, guide des tailles, paiement démo
  - [x] Vérifié dans le navigateur (desktop et 390 px) : header, menus, recherche, ajout au panier, stock max, persistance, filtre de collection

- [ ] Phase 5 — Page d'accueil complète
- [ ] Phase 6 — Collections avec filtres et tri fonctionnels
- [ ] Phase 7 — Fiches produits (variantes, galerie, zoom, avis)
- [ ] Phase 8 — Panier complet + persistance LocalStorage + checkout démo
- [ ] Phase 9 — Pages secondaires et footer
- [ ] Phase 10 — Animations et interactions
- [ ] Phase 11 — Couche services / adaptateurs API
- [ ] Phase 12 — Tests, responsive, optimisation
