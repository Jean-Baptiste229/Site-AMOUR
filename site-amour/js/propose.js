/* ================================================================
   🎨 PERSONNALISE ICI SI TU VEUX
   ================================================================ */
const PHRASES_NON = [
  "Non",
  "Tu es sûre ?",
  "Vraiment vraiment sûre ?",
  "Réfléchis encore un peu...",
  "Le bouton Oui devient plus grand, tu as vu ?",
  "Allez, essaie encore",
  "Ça serait dommage de dire non",
  "Je peux attendre toute la journée",
  "Regarde comme le Oui est content de grandir",
  "Dernière chance de changer d'avis",
  "Le Non commence à fatiguer",
  "On sait tous les deux comment ça va finir",
  "Aller juste un petit oui ?",
  "Le Oui a hâte",
  "Bon d'accord, encore un essai",
];

const TITRE_VICTOIRE = "Elle a dit oui !";
const MESSAGE_VICTOIRE = "Merci de faire de chaque jour quelque chose de plus doux. Je t'aime, pour toujours.";

const TAILLE_MAX_OUI = 2.6; // le bouton Oui ne dépassera pas x2.6
const INCREMENT_TAILLE = 0.14;

/* ================================================================
   Logique du jeu — pas besoin d'y toucher
   ================================================================ */
let compteurNon = 0;
let tailleOui = 1;

document.addEventListener("DOMContentLoaded", () => {
  genererPetalesPropose();

  const btnOui = document.getElementById("btn-oui");
  const btnNon = document.getElementById("btn-non");

  btnNon.addEventListener("click", () => {
    compteurNon++;
    const phrase = PHRASES_NON[Math.min(compteurNon, PHRASES_NON.length - 1)];
    btnNon.textContent = phrase;

    tailleOui = Math.min(TAILLE_MAX_OUI, 1 + compteurNon * INCREMENT_TAILLE);
    btnOui.style.setProperty("--taille-oui", tailleOui.toString());
  });

  btnOui.addEventListener("click", direOui);
});

function direOui() {
  document.getElementById("scene-question").classList.add("propose-scene--cachee");
  const sceneOui = document.getElementById("scene-oui");
  sceneOui.classList.remove("propose-scene--cachee");
  document.getElementById("titre-victoire").textContent = TITRE_VICTOIRE;
  document.getElementById("message-victoire").textContent = MESSAGE_VICTOIRE;
  lancerConfettis();
}

function genererPetalesPropose() {
  const conteneur = document.getElementById("petales");
  if (!conteneur) return;
  const symboles = ["♡", "❀", "✿"];
  const total = window.innerWidth < 640 ? 8 : 14;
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

function lancerConfettis() {
  const zone = document.getElementById("confetti-zone");
  if (!zone) return;
  const symboles = ["💖", "💕", "✨", "🌸", "💗"];
  const total = 60;

  for (let i = 0; i < total; i++) {
    setTimeout(() => {
      const c = document.createElement("span");
      c.className = "confetti-coeur";
      c.textContent = symboles[Math.floor(Math.random() * symboles.length)];
      c.style.left = Math.random() * 100 + "vw";
      c.style.animationDuration = 2.5 + Math.random() * 2.5 + "s";
      c.style.fontSize = 1 + Math.random() * 1.2 + "rem";
      zone.appendChild(c);
      setTimeout(() => c.remove(), 5500);
    }, i * 60);
  }
}
