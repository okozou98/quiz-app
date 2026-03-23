var Adeviner = Math.round(Math.random() * 10);
var essais = 3;
var essai = window.prompt("Devinez le nombre entre 0 et 10");
essai = parseInt(essai);
while (essai !== Adeviner && essais > 0) {
  essais--;
  if (essai > Adeviner) {
    alert("Au dessus");
  } else {
    alert("Au dessous");
  }
  if (essais > 0) essai = window.prompt("retentez votre chance");
}
if (essai == Adeviner) {
  alert("Bravo, vous avez trouvé le nombre");
} else {
  alert("Désolé, vous avez perdu. Le nombre était " + Adeviner);
}
