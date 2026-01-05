# Brainstorming Design - Calendrier de Garde Alternée

<response>
<text>
**Design Movement**: Brutalisme numérique minimaliste

**Core Principles**:
- Clarté absolue et lisibilité maximale pour éviter toute confusion sur les dates
- Typographie forte et contrastée avec hiérarchie visuelle marquée
- Structure en grille rigide reflétant l'organisation du temps
- Palette monochrome avec accents de couleur pour différencier père/mère

**Color Philosophy**: 
Fond crème doux (warmth familiale) avec texte noir profond. Deux couleurs d'accent distinctes et apaisantes : bleu océan pour le père, rose corail pour la mère. Ces couleurs évoquent la complémentarité sans tomber dans les stéréotypes, tout en étant facilement distinguables.

**Layout Paradigm**: 
Grille calendrier dominante en pleine largeur, avec sidebar latérale fixe contenant les règles et légende. Navigation verticale fluide mois par mois. Chaque mois occupe une section pleine hauteur.

**Signature Elements**:
- Badges de couleur père/mère avec initiales
- Lignes de séparation épaisses entre les mois
- Typographie monospace pour les dates et heures précises

**Interaction Philosophy**: 
Clic sur une période affiche les détails dans un modal. Hover révèle l'heure exacte de changement. Scroll smooth entre les mois. Possibilité d'exporter/imprimer.

**Animation**: 
Transitions douces au scroll. Fade-in progressif des éléments au chargement. Pulse subtil sur les changements de garde à venir.

**Typography System**: 
IBM Plex Mono (dates/heures) + Inter (texte explicatif). Poids 700 pour les titres de mois, 400 pour le corps, 600 pour les labels.
</text>
<probability>0.08</probability>
</response>

<response>
<text>
**Design Movement**: Néo-modernisme organique

**Core Principles**:
- Formes fluides et courbes douces évoquant la fluidité de la vie familiale
- Asymétrie intentionnelle créant du dynamisme visuel
- Superposition de couches avec transparence et blur
- Espace respirable entre les éléments

**Color Philosophy**: 
Palette inspirée du ciel et de la terre : bleu lavande profond pour le père (stabilité, ciel nocturne), terracotta chaleureux pour la mère (chaleur, terre). Fond blanc cassé avec texture grain subtile. Les couleurs se fondent en dégradés doux aux points de transition.

**Layout Paradigm**: 
Timeline verticale sinueuse au centre, avec les périodes du père à gauche et de la mère à droite. Chaque période est une carte flottante avec ombre portée douce. Navigation par scroll infini avec sticky header.

**Signature Elements**:
- Cartes avec coins arrondis variables (8px à 24px)
- Icônes personnalisées père/mère (silhouettes abstraites)
- Lignes de connexion ondulées entre les périodes
- Badges de durée en jours avec micro-animations

**Interaction Philosophy**: 
Les cartes s'agrandissent légèrement au hover. Clic ouvre un drawer latéral avec détails complets. Possibilité de filtrer par parent. Indicateur "aujourd'hui" animé.

**Animation**: 
Entrée en cascade des cartes (stagger). Morphing fluide des formes au hover. Parallax léger sur le scroll. Transitions élastiques (spring physics).

**Typography System**: 
Outfit (display, 600-700 pour titres) + DM Sans (corps, 400-500). Hiérarchie claire avec échelle modulaire (1.25). Letterspacing généreux sur les labels.
</text>
<probability>0.07</probability>
</response>

<response>
<text>
**Design Movement**: Swiss Design réinterprété avec touches ludiques

**Core Principles**:
- Grille mathématique stricte comme fondation
- Couleurs vives et saturées pour différenciation immédiate
- Typographie sans-serif géométrique
- Équilibre entre rigueur et accessibilité émotionnelle

**Color Philosophy**: 
Fond blanc pur. Violet électrique (#6366F1) pour le père, orange mandarine (#FB923C) pour la mère. Ces couleurs énergiques rendent le calendrier engageant tout en restant professionnelles. Gris neutres pour le texte secondaire.

**Layout Paradigm**: 
Vue calendrier mensuelle en grille 7 colonnes (lun-dim), avec barre latérale droite escamotable contenant les règles détaillées. Navigation par tabs horizontaux pour chaque mois. Vue liste alternative accessible via toggle.

**Signature Elements**:
- Cellules de jour avec remplissage de couleur plein pour les périodes de garde
- Icônes géométriques simples (carré père, cercle mère)
- Dividers diagonaux pour marquer les changements à 19h
- Tooltip avec flèche directionnelle au hover

**Interaction Philosophy**: 
Toggle vue calendrier/liste. Clic sur jour ouvre popover avec détails. Bouton "Aujourd'hui" pour navigation rapide. Export iCal/PDF. Mode impression optimisé.

**Animation**: 
Slide horizontal entre les mois. Fade rapide des tooltips. Scale subtle des cellules au hover. Aucune animation superflue - efficacité avant tout.

**Typography System**: 
Space Grotesk (titres, 700) + Inter (corps, 400-600). Tailles précises : 48px titres mois, 14px labels jours, 16px corps de texte. Line-height serré (1.2) pour compacité.
</text>
<probability>0.09</probability>
</response>

---

## Choix final : Swiss Design réinterprété avec touches ludiques

Ce style offre le meilleur équilibre pour un calendrier de garde alternée :
- **Clarté maximale** : la grille stricte et les couleurs vives permettent de distinguer immédiatement qui garde les enfants
- **Professionnalisme** : adapté à un contexte juridique tout en restant accessible
- **Praticité** : vue calendrier traditionnelle familière + vue liste alternative
- **Différenciation visuelle forte** : violet/orange créent un contraste fort sans tomber dans les clichés bleu/rose
- **Fonctionnalités essentielles** : export, impression, navigation intuitive
