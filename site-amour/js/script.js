/* ================================================================
   🎨 PERSONNALISE TOUT ICI — c'est le seul endroit à modifier !
   ================================================================ */
const CONFIG = {
  // Le prénom qui s'affiche en haut de la page d'accueil
  prenomElle: "mon amour",

  // Le message de bienvenue sous le titre
  messageAccueil: "Bienvenue dans un endroit que j'ai construit juste pour toi, avec tout ce que je n'arrive jamais assez bien à dire à voix haute.",

  // --- SOUVENIRS ---
  // type: "image" ou "video". Mets tes fichiers dans le dossier images/ ou videos/
  // et écris juste leur nom ici. Ajoute ou enlève des lignes comme tu veux.
  souvenirs: [
    { type: "image", src: "images/souvenir1.jpeg", legende: "SEXY" },
    { type: "image", src: "images/souvenir2.jpeg", legende: "BELLE" },
    { type: "video", src: "videos/souvenir1.mp4", legende: "MAGNIFIQUE" },
    { type: "image", src: "images/souvenir3.jpeg", legende: "BLANC ET NOIR" },
    { type: "image", src: "images/souvenir4.jpeg", legende: "MIGNONNE" },
    { type: "image", src: "images/souvenir11.jpeg", legende: "Toi, tout simplement" },
    { type: "image", src: "images/souvenir5.jpeg", legende: "UNIQUE" },
    { type: "image", src: "images/souvenir7.jpeg", legende: "UNE PROMESSE" },
  ],

  // --- POURQUOI JE T'AIME ---
  // image est optionnelle : laisse "" si tu n'as pas de photo pour cette carte
  raisons: [
    { image: "images/raison4.jpeg", texte: "Parce que ton rire est la première chose qui me met de bonne humeur, peu importe la journée que j'ai eue." },
    { image: "images/raison1.jpeg", texte: "Parce que tu écoutes vraiment, pas juste pour répondre, mais pour comprendre." },
    { image: "images/raison2.jpeg", texte: "Parce qu'avec toi, même les moments les plus banals deviennent mes préférés." },
    { image: "images/raison3.jpeg", texte: "Parce que tu crois en moi, même dans les moments où j'ai du mal à y croire moi-même." },
    { image: "images/souvenir6.jpeg", texte: "Parce que tu prends soin des gens que tu aimes sans jamais rien attendre en retour." },
    { image: "images/souvenir8.jpeg", texte: "Parce qu'être à tes côtés, c'est le sentiment le plus proche de 'chez moi' que je connaisse." },
  ],

  // --- LA LETTRE SECRÈTE ---
  // Utilise \n pour aller à la ligne, et \n\n pour sauter une ligne.
  lettre: "Ma chérie,\n\n J'ai réécrit cette lettre plusieurs fois dans ma tête avant de la mettre ici, parce que j'avais peur j'avais peur de ce que t'allais dire, de pas bien choisir mes mots. Puis je me suis dit que ça n'avait pas besoin d'être parfait. Juste vrai comme ce que nous avions vécu.\n\nIl y a des choses que je ne te dis pas assez ou tout simplement des choses que je te dis pas sur moi, pas parce que je ne les pense pas, mais parce qu'au quotidien on oublie de s'arrêter et de les dire et que parfois ça remonte des blessures. Alors je m'arrête, là, maintenant.\n\nMerci d'être là, tout simplement. Merci pour ta patience dans mes mauvais jours, pour ton rire qui me désarme à chaque fois, pour la manière dont tu t'inquiètes pour moi sans jamais me faire sentir petit. Tu as une façon d'écouter qui me donne l'impression que ce que je dis compte vraiment, et ça, ce n'est pas rien.\n\nJe ne suis pas toujours facile. Je sais que j'ai mes silences, mes doutes, mes journées où je ne suis pas au mieux de moi-même. Et pourtant tu restes, tu choisis de rester, encore et encore. J'espère te le rendre au centuple, même si je ne le dis pas toujours bien.\n\nCe site, ces photos, ce petit jeu à la fin, ce n'est qu'une façon maladroite de te montrer ce que je porte pour toi depuis un moment déjà. Tu es devenue une évidence dans ma vie, quelqu'un que je ne veux plus imaginer absent.\n\nAlors merci d'exister comme tu existes, avec tes défauts que j'aime aussi, avec ta douceur, ta force, et cette manière bien à toi de rendre les choses plus légères.\n\nJe sais qu'on a eu nos moments de peine et oui j'ai pas été le petit ami parfait, mais je veux vraiment que tout redevienne comme avant, notre amour, notre relation, notre complémentarité, et oui je veux te regarder baiser avec d'autres ce n'ets pas un problème dans notre couple et on peut bien surmonter tout ça ensemble.\n\nJe veux juste que tout redevienne comme avant, plus de mensonges, plus de cachotteries, plus de coups bas juste de l'amour, de l aconfiance et du sexe.\n\n.Je t'aime. Vraiment, sincèrement, sans masque ni grands discours. Juste ça : je t'aime, et je suis reconnaissant chaque jour que ce soit toi.",

  // Signature en bas de la lettre
  signatureLettre: "— avec tout mon cœur, JB ",
};

/* ================================================================
   Le reste du fichier gère l'affichage — pas besoin d'y toucher
   ================================================================ */

document.addEventListener("DOMContentLoaded", () => {
  appliquerTextesPersonnalises();
  genererPetales();
  genererGalerie();
  genererRaisons();
  initEnveloppe();
});

function appliquerTextesPersonnalises() {
  const prenomEl = document.getElementById("prenom-hero");
  if (prenomEl) prenomEl.textContent = CONFIG.prenomElle;

  const msgEl = document.getElementById("message-accueil");
  if (msgEl) msgEl.textContent = CONFIG.messageAccueil;

  const lettreTexteEl = document.getElementById("lettre-texte");
  if (lettreTexteEl) lettreTexteEl.textContent = CONFIG.lettre;

  const signatureEl = document.getElementById("lettre-signature");
  if (signatureEl) signatureEl.textContent = CONFIG.signatureLettre;
}

function genererPetales() {
  const conteneur = document.getElementById("petales");
  if (!conteneur) return;
  const symboles = ["♡", "❀", "✿"];
  const total = window.innerWidth < 640 ? 10 : 18;

  for (let i = 0; i < total; i++) {
    const p = document.createElement("span");
    p.className = "petale";
    p.textContent = symboles[Math.floor(Math.random() * symboles.length)];
    p.style.left = Math.random() * 100 + "vw";
    p.style.setProperty("--derive", (Math.random() * 80 - 40) + "px");
    p.style.animationDuration = 8 + Math.random() * 10 + "s";
    p.style.animationDelay = Math.random() * 10 + "s";
    p.style.fontSize = 0.8 + Math.random() * 1 + "rem";
    conteneur.appendChild(p);
  }
}

function genererGalerie() {
  const conteneur = document.getElementById("galerie-souvenirs");
  if (!conteneur) return;

  CONFIG.souvenirs.forEach((item) => {
    const carte = document.createElement("div");
    carte.className = "souvenir-carte";

    const media = document.createElement(item.type === "video" ? "video" : "img");
    if (item.type === "video") {
      media.src = item.src;
      media.muted = true;
      media.loop = true;
      media.playsInline = true;
    } else {
      media.src = item.src;
      media.alt = item.legende || "";
    }

    // Si le fichier n'existe pas encore, on affiche un joli placeholder
    media.addEventListener("error", () => {
      carte.classList.add("placeholder");
      carte.innerHTML = "🖼";
      const legende = document.createElement("div");
      legende.className = "legende";
      legende.textContent = item.legende || "";
      carte.appendChild(legende);
    });

    const legende = document.createElement("div");
    legende.className = "legende";
    legende.textContent = item.legende || "";

    carte.appendChild(media);
    carte.appendChild(legende);
    carte.addEventListener("click", () => ouvrirLightbox(item));
    conteneur.appendChild(carte);
  });

  // Lightbox (créée une seule fois)
  const lightbox = document.createElement("div");
  lightbox.className = "lightbox";
  lightbox.id = "lightbox";
  lightbox.innerHTML = `<button class="lightbox-fermer" aria-label="Fermer">✕</button><div class="lightbox-contenu"></div>`;
  document.body.appendChild(lightbox);
  lightbox.querySelector(".lightbox-fermer").addEventListener("click", () => lightbox.classList.remove("ouvert"));
  lightbox.addEventListener("click", (e) => { if (e.target === lightbox) lightbox.classList.remove("ouvert"); });
}

function ouvrirLightbox(item) {
  const lightbox = document.getElementById("lightbox");
  if (!lightbox) return;
  const contenu = lightbox.querySelector(".lightbox-contenu");
  contenu.innerHTML = "";
  const media = document.createElement(item.type === "video" ? "video" : "img");
  media.src = item.src;
  if (item.type === "video") { media.controls = true; media.autoplay = true; }
  else media.alt = item.legende || "";
  contenu.appendChild(media);
  lightbox.classList.add("ouvert");
}

function genererRaisons() {
  const conteneur = document.getElementById("cartes-raisons");
  if (!conteneur) return;

  CONFIG.raisons.forEach((raison) => {
    const carte = document.createElement("div");
    carte.className = "raison-carte";

    const imageZone = document.createElement("div");
    imageZone.className = "raison-image";
    if (raison.image) {
      const img = document.createElement("img");
      img.src = raison.image;
      img.alt = "";
      img.addEventListener("error", () => { imageZone.innerHTML = "♡"; });
      imageZone.appendChild(img);
    } else {
      imageZone.textContent = "♡";
    }

    const texte = document.createElement("p");
    texte.className = "raison-texte";
    texte.textContent = raison.texte;

    carte.appendChild(imageZone);
    carte.appendChild(texte);
    conteneur.appendChild(carte);
  });
}

function initEnveloppe() {
  const enveloppe = document.getElementById("enveloppe");
  const overlay = document.getElementById("lettre-overlay");
  const fermer = document.getElementById("lettre-fermer");
  if (!enveloppe || !overlay) return;

  const ouvrirLettre = () => {
    enveloppe.classList.add("ouverte");
    setTimeout(() => overlay.classList.add("visible"), 550);
  };
  const fermerLettre = () => overlay.classList.remove("visible");

  enveloppe.addEventListener("click", ouvrirLettre);
  enveloppe.addEventListener("keydown", (e) => {
    if (e.key === "Enter" || e.key === " ") { e.preventDefault(); ouvrirLettre(); }
  });
  fermer.addEventListener("click", fermerLettre);
  overlay.addEventListener("click", (e) => { if (e.target === overlay) fermerLettre(); });
}
