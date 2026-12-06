SkillUp - Projet React.js (3eme Licence GLSI - Frameworks Web)
================================================================

Membres du binome :
  - Ilyes Maalej
  - Yessine Harrouch

Technologies : Vite, React 19, TypeScript, React Router, Tailwind CSS.
APIs : Open Library (catalogue de ressources), Groq Cloud - modele openai/gpt-oss-120b (assistant IA).


1. Installer les dependances
----------------------------
    npm install


2. Configurer la cle de l'assistant IA
---------------------------------------
  a. Creer une cle gratuite sur https://console.groq.com/keys
  b. Copier le fichier .env.example en .env.local (a la racine du projet)
  c. Dans .env.local, ecrire :  VITE_AI_API_KEY=votre_cle
  d. Relancer "npm run dev" apres toute modification de .env.local

  La cle n'est jamais ecrite dans le code : elle est lue avec import.meta.env.VITE_AI_API_KEY.


3. Lancer le projet
-------------------
    npm run dev

  Puis ouvrir l'adresse affichee (par defaut http://localhost:5173).


Routes de l'application
-----------------------
  /                  Accueil + apercu de l'activite
  /ressources        Catalogue (recherche + filtre par discipline)
  /ressources/:id    Detail d'une ressource
  /favoris           Ressources favorites (localStorage)
  /revisions         Taches de revision + progression (localStorage)
  /assistant         Assistant IA (questions / reponses)
  *                  Page 404
