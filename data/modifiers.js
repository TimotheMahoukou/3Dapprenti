// nom, type, conso, note, description, exemple
// La description sert aussi d'indice dans le quiz : ne pas y écrire le nom !
const programme = [
  new Modifier("subdivision", "generate", "depend", "10", "Découpe chaque face en plusieurs petites faces pour rendre la forme plus lisse et plus ronde.", "un personnage, un coussin"),
  new Modifier("array", "generate", "low", "8", "Répète l'objet plusieurs fois, avec un décalage régulier entre chaque copie.", "une clôture, un escalier"),
  new Modifier("mirror", "generate", "low", "9", "Recopie l'objet de façon symétrique : tu modélises une moitié, l'autre se fait toute seule.", "un visage, une voiture"),
  new Modifier("bevel", "generate", "medium", "9", "Adoucit les arêtes trop vives en les coupant ou en les arrondissant.", "une table, un téléphone"),
  new Modifier("solidify", "generate", "low", "8", "Donne de l'épaisseur à une surface toute fine.", "une feuille, un vêtement"),
  new Modifier("boolean", "generate", "high", "7", "Combine deux objets : on les unit, on garde leur partie commune ou on creuse l'un avec l'autre.", "une fenêtre dans un mur"),
  new Modifier("displace", "deform", "depend", "7", "Pousse les points de la surface selon une texture, pour créer du relief.", "un terrain, un rocher"),
];
