const question = document.querySelector("#quiz-question");
const indice = document.querySelector("#quiz-indice");
const reponses = document.querySelector("#quiz-reponses");
const message = document.querySelector("#quiz-message");
const texteScore = document.querySelector("#quiz-score");
const suivante = document.querySelector("#quiz-suivante");

const nbReponses = 4;
let mystere = null; // le modifier à deviner
let score = 0;
let total = 0;

// Un élément au hasard dans une liste
function tirer(liste) {
  const i = Math.floor(Math.random() * liste.length);
  return liste[i];
}

// La bonne réponse + des mauvaises, dans le désordre
function preparerChoix() {
  const choix = [];
  while (choix.length < nbReponses - 1) {
    const m = tirer(programme);
    // Je refuse la bonne réponse et les doublons
    if (m !== mystere && !choix.includes(m)) {
      choix.push(m);
    }
  }
  // Je glisse la bonne réponse à une place au hasard (de 0 à 3)
  const place = Math.floor(Math.random() * nbReponses);
  choix.splice(place, 0, mystere);
  return choix;
}

function nouvelleQuestion() {
  // Tant que c'est le même que la dernière fois, je retire
  const dernier = mystere;
  while (mystere === dernier) {
    mystere = tirer(programme);
  }

  // Une chance sur deux : icône ou description
  if (Math.random() < 0.5) {
    question.textContent = "Quel modifier se cache derrière cette icône ?";
    indice.innerHTML = `<img src="${mystere.icone}" alt="Icône à deviner" width="120" height="120">`;
  } else {
    question.textContent = "Quel modifier correspond à cette description ?";
    indice.innerHTML = `<p>${mystere.description}</p>`;
  }

  reponses.innerHTML = "";
  preparerChoix().forEach((m) => {
    const bouton = document.createElement("button");
    bouton.type = "button";
    bouton.textContent = m.nom;
    bouton.addEventListener("click", () => repondre(m, bouton));
    reponses.append(bouton);
  });

  message.textContent = "";
  suivante.hidden = true;
}

function repondre(choisi, boutonChoisi) {
  total = total + 1;

  if (choisi === mystere) {
    score = score + 1;
    message.textContent = "Bonne réponse !";
  } else {
    message.textContent = `Raté ! C'était « ${mystere.nom} ».`;
    boutonChoisi.classList.add("faux");
  }

  // Une seule réponse par question : je bloque les boutons et je montre la bonne
  reponses.querySelectorAll("button").forEach((b) => {
    b.disabled = true;
    if (b.textContent === mystere.nom) {
      b.classList.add("juste");
    }
  });

  texteScore.textContent = `Score : ${score} / ${total}`;
  suivante.hidden = false;
  suivante.focus();
}

suivante.addEventListener("click", nouvelleQuestion);
nouvelleQuestion();
