# 💌 Guide rapide

## 1. Ajouter tes photos et vidéos

- Mets tes photos dans le dossier `images/` et tes vidéos dans `videos/`.
- Les noms de fichiers attendus par défaut sont `souvenir1.jpg`, `souvenir2.jpg`, `raison1.jpg`, etc.
  Le plus simple : renomme tes photos avec ces noms exacts, et tout s'affichera automatiquement.
- Si tu préfères garder tes noms de fichiers originaux, ouvre `js/script.js` et modifie
  simplement les chemins `src` dans l'objet `CONFIG` en haut du fichier.
- Tant qu'une image n'existe pas encore, un joli cadre en dégradé s'affiche à sa place — donc
  rien ne casse si tu ajoutes les photos petit à petit.

## 2. Personnaliser les textes

Tout se modifie dans **deux fichiers**, tout en haut, dans une zone bien indiquée :

- `js/script.js` → prénom, message d'accueil, souvenirs, raisons, lettre secrète.
- `js/propose.js` → les phrases quand elle clique sur "Non", et le message final.

Tu n'as jamais besoin de toucher au reste du code.

## 3. Tester le site sur ton ordinateur

Double-clique simplement sur `index.html`, il s'ouvrira dans ton navigateur.
(Si les vidéos ne se lancent pas en local, ce n'est pas grave — ça marchera une fois hébergé.)

## 4. Héberger le site (gratuit, en quelques minutes)

**Option la plus simple : Netlify Drop**
1. Va sur https://app.netlify.com/drop
2. Glisse-dépose le dossier `site-amour` entier dans la page
3. Netlify te donne un lien du type `https://xxxx.netlify.app` → c'est le lien à envoyer !

**Alternative : GitHub Pages**
1. Crée un dépôt GitHub et mets-y tous les fichiers
2. Dans Settings → Pages, active GitHub Pages sur la branche `main`
3. Ton site sera accessible à `https://tonpseudo.github.io/nom-du-depot`

**Alternative : Vercel**
1. Va sur https://vercel.com, crée un compte
2. "Add New Project" → importe le dossier ou le dépôt GitHub
3. Déploie, tu obtiens un lien direct

## 5. Astuce vidéos lourdes

Si une vidéo met du temps à charger une fois en ligne, compresse-la avant (par exemple avec
HandBrake, gratuit) pour qu'elle reste sous les 20-30 Mo.

---

Bonne chance, et félicitations pour ce beau projet. 💛
