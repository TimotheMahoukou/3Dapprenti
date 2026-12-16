function afficher(liste) {
  const zone = document.querySelector("#modifieur-container");
  zone.innerHTML = liste.map((m) => m.carte()).join("");
}

function activer(bouton) {
  document.querySelectorAll(".filtres button").forEach((b) => {
    b.classList.remove("actif");
    b.setAttribute("aria-pressed", "false");
  });
  bouton.classList.add("actif");
  bouton.setAttribute("aria-pressed", "true");
}

// ordre de consommation : du plus léger au plus lourd
const ordreConso = ["low", "medium", "high", "depend"];

afficher(programme);

// chaque bouton de tri : son id et sa fonction de comparaison
const tris = {
  "#tri-conso": (a, b) => ordreConso.indexOf(a.conso) - ordreConso.indexOf(b.conso),
  "#tri-note": (a, b) => Number(b.note) - Number(a.note),
  "#tri-nom": (a, b) => a.nom.localeCompare(b.nom),
  "#tri-type": (a, b) => a.type.localeCompare(b.type) || a.nom.localeCompare(b.nom),
};

const tout = document.querySelector("#tout");
tout.addEventListener("click", () => {
  afficher(programme);
  activer(tout);
});

for (const [id, comparer] of Object.entries(tris)) {
  const bouton = document.querySelector(id);
  bouton.addEventListener("click", () => {
    // [...programme] fait une copie : programme reste intact pour "Tout voir"
    afficher([...programme].sort(comparer));
    activer(bouton);
  });
}
