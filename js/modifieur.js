class Modifier {
  constructor(nom, type, conso, note, description, exemple) {
    this.nom = nom;
    this.type = type;
    this.conso = conso;
    this.note = note;
    this.description = description;
    this.exemple = exemple;
    this.icone = `assets/icones/${nom}.svg`;
  }

  carte() {
    return `
      <li class="carte">
        <img src="${this.icone}" alt="" width="64" height="64">
        <div class="carte-entete">
          <h3>${this.nom}</h3>
          <span class="carte-note">${this.note}/10</span>
        </div>
        <p>${this.description}</p>
        <p class="carte-exemple">Exemple : ${this.exemple}.</p>
        <dl>
          <dt>Type</dt>
          <dd>${this.type}</dd>
          <dt>Conso</dt>
          <dd>${this.conso}</dd>
        </dl>
      </li>`;
  }
}
