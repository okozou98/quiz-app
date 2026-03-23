# Portfolio Ivan Coulibaly

## 🗂️ Architecture du Projet

```
portfolio-ivan/
├── frontend/                    # Application Vue.js 3
│   ├── public/
│   │   └── index.html
│   ├── src/
│   │   ├── assets/
│   │   │   └── css/
│   │   │       └── global.css   # Variables CSS, reset, animations globales
│   │   ├── components/
│   │   │   ├── NavBar.vue       # Navigation fixe avec scroll spy
│   │   │   ├── HeroSection.vue  # Section d'accueil + effet typing
│   │   │   ├── AboutSection.vue # Présentation + stats
│   │   │   ├── SkillsSection.vue# Compétences avec barres animées
│   │   │   ├── ExperienceSection.vue # Timeline expériences & formation
│   │   │   ├── ProjectsSection.vue   # Cards projets avec hover 3D
│   │   │   ├── ContactSection.vue    # Formulaire + infos contact
│   │   │   └── FooterSection.vue     # Pied de page
│   │   ├── App.vue              # Composant racine
│   │   └── main.js              # Point d'entrée Vue
│   ├── vite.config.js
│   └── package.json
│
├── backend/                     # API Node.js / Express
│   ├── routes/
│   │   └── contact.js           # Route POST /api/contact (envoi email)
│   ├── server.js                # Serveur Express principal
│   └── package.json
│
└── README.md
```

## 🚀 Installation & Lancement

### Frontend
```bash
cd frontend
npm install
npm run dev       # Développement → http://localhost:5173
npm run build     # Production → dist/
```

### Backend
```bash
cd backend
npm install
node server.js    # API → http://localhost:3000
```

## 🌐 Déploiement
- **Frontend** : Vercel / Netlify (dossier `frontend/dist`)
- **Backend** : Railway / Render / Heroku

## 🛠️ Stack Technique
- **Frontend** : Vue.js 3 (Composition API), Vite, CSS3 Animations
- **Backend** : Node.js, Express, Nodemailer (formulaire de contact)
