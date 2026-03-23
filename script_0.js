// exercice de calcul de moyenne

var eleve1 = {
  nom: "Alice",
  notes: [15, 18, 12, 20],
};

var eleve2 = {
  nom: "Bob",
  notes: [5, 14, 8, 16],
};

var moyenne = function (notes) {
  var somme = 0;
  for (var i = 0; i < notes.length; i++) {
    somme += notes[i];
  }
  return somme / notes.length;
};

var meilleureleve = function (eleve1, eleve2) {
  if (moyenne(eleve1.notes) > moyenne(eleve2.notes)) {
    return (
      " le meilleur élève est " +
      eleve1.nom +
      " avec une moyenne de " +
      moyenne(eleve1.notes)
    );
  } else {
    return (
      " le meilleur élève est " +
      eleve2.nom +
      " avec une moyenne de " +
      moyenne(eleve2.notes)
    );
  }
};
