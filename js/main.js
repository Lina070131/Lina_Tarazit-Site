/*On transforme chaque donnée du tableau en objet créé avec la classe Evenement*/
const programme = evenements.map((d) => new Evenement(d));
/*On récupère dans le HTML la liste qui possède l'id "programme"*/
const liste = document.querySelector("#programme");
/* On récupère le bouton "Tous les bonbons"*/
const btnTous = document.querySelector("#btnTous");
/*On crée les cartes HTML de chaque bonbon puis on les affiche dans la liste*/
liste.innerHTML = programme.map((e) => e.carte()).join("");