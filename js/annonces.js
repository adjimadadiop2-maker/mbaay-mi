alert("annonces.js chargé");

let annonces = [
    "Vente de semences de riz",
    "Engrais disponibles",
    "Tracteur à louer"
];

let container = document.getElementById("annonces-container");

if (!container) {
    alert("ERREUR : container non trouvé");
}

let abonnements = localStorage.getItem("abonnements");
abonnements = abonnements ? parseInt(abonnements) : 0;

annonces.forEach(function(a) {
    let div = document.createElement("div");
    div.className = "annonce";

    let p = document.createElement("p");
    p.textContent = a;

    let btn = document.createElement("button");
    btn.textContent = "S'abonner";

    btn.onclick = function() {
        abonnements++;
        localStorage.setItem("abonnements", abonnements);
        alert("Abonnement réussi !");
    };

    div.appendChild(p);
    div.appendChild(btn);
    container.appendChild(div);
});
