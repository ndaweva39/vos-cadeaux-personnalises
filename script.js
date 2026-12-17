const selectProduit = document.getElementById("produit");
const inputTexte = document.getElementById("texte");
const apercuImage = document.getElementById("apercu-image");
const apercuTexte = document.getElementById("apercu-texte");

// Changer l'image quand on change de produit
selectProduit.addEventListener("change", function () {
    apercuImage.src = selectProduit.value;
});

// Afficher le texte en direct quand le client écrit
inputTexte.addEventListener("input", function () {
    apercuTexte.textContent = inputTexte.value || "Votre texte ici";
});
