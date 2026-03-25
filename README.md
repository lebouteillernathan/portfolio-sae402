# Portfolio - Nathan Lebouteiller

Bienvenue sur mon portfolio interactif ! Ce projet a été développé dans le cadre de la **SAÉ402** du BUT Métiers du Multimédia et de l'Internet.

## 🎯 À propos

Je suis un développeur web passionné par la création d'interfaces modernes et ergonomiques. Ce portfolio met en avant mes compétences en **développement web**, **design graphique** et **création audiovisuelle**.

**Étudiant MMI** | Normandie | 2ème année

## 🛠️ Technologies utilisées

### Frontend
- **React 19** - Framework JavaScript
- **React Router** - Navigation SPA
- **Vite** - Build tool rapide
- **CSS moderne** - Variables CSS, Flexbox, Grid, `clamp()`

### Outils & Environnement
- **VS Code** - Éditeur de code
- **Git/GitHub** - Versioning
- **Node.js & npm** - Gestion des dépendances
- **ESLint** - Qualité du code

## 📁 Structure du projet

```
mon-dispositif-interactif/
├── src/
│   ├── components/          # Composants React réutilisables
│   │   ├── Home.jsx         # Page d'accueil
│   │   ├── About.jsx        # À propos
│   │   ├── Skills.jsx       # Compétences
│   │   ├── Projects.jsx     # Projets
│   │   ├── Contact.jsx      # Formulaire de contact
│   │   ├── Navbar.jsx       # Barre de navigation
│   │   ├── SkillCard.jsx    # Composant réutilisable (compétences)
│   │   └── ProjectCard.jsx  # Composant réutilisable (projets)
│   ├── data/                # Données organisées
│   │   ├── skillsData.js    # Compétences & outils
│   │   ├── projectsData.js  # Portfolio de projets
│   │   └── aboutData.js     # Informations personnelles
│   ├── images/              # Images et assets
│   ├── App.jsx              # Composant racine
│   ├── index.css            # Styles globaux
│   └── main.jsx             # Point d'entrée
├── public/                  # Fichiers statiques
├── package.json             # Dépendances du projet
└── vite.config.js          # Configuration Vite
```

## 🚀 Installation

### Prérequis
- Node.js (v18+)
- npm ou yarn

### Étapes

```bash
# 1. Cloner le repository
git clone https://github.com/lebouteillernathan/mon-dispositif-interactif.git
cd mon-dispositif-interactif

# 2. Installer les dépendances
npm install

# 3. Démarrer le serveur de développement
npm run dev

# 4. Ouvrir dans le navigateur
# http://localhost:5174
```

## 📚 Pages disponibles

| Page | URL | Description |
|------|-----|-------------|
| **Accueil** | `/` | Présentation avec photo et CTA |
| **À propos** | `/about` | Parcours académique et introduction |
| **Compétences** | `/skills` | +10 technologies avec filtrage |
| **Projets** | `/projects` | Portfolio de 6 réalisations |
| **Contact** | `/contact` | Formulaire + réseaux sociaux |

## ✨ Fonctionnalités

✅ **Composants réutilisables** - SkillCard, ProjectCard  
✅ **Gestion d'état** - Hooks React (useState, useRef)  
✅ **Navigation fluide** - React Router avec active state  
✅ **Design responsive** - Mobile-first avec `clamp()`  
✅ **Formulaire de contact** - Validation et feedback utilisateur  
✅ **Animations** - Hover effects et transitions fluides  
✅ **Variables CSS** - Thème cohérent et maintenable  
✅ **Accessibilité** - Support `prefers-reduced-motion`  

## 🎨 Thème

- **Couleur primaire** : `#007bff` (bleu)
- **Police** : Inter, système defaults
- **Responsive** : Tous les éléments adaptés mobile/desktop
- **Contraste** : WCAG AA compliant

## 💻 Scripts disponibles

```bash
npm run dev       # Démarrer le serveur dev
npm run build     # Créer la build de production
npm run preview   # Prévisualiser la build
npm run lint      # Vérifier le code avec ESLint
```

## 📞 Contact

- **Email** : contact@example.com
- **GitHub** : https://github.com/lebouteillernathan
- **LinkedIn** : https://www.linkedin.com/in/nathan-lebouteiller-b428bb294

## 📄 Licence

Ce projet est réalisé dans le cadre d'un cursus académique (BUT MMI).

---

**Développé par Nathan Lebouteiller**  
*SAÉ402 - BUT MMI - IUT Grand Ouest Normandie*
