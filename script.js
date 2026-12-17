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
const inputPhoto = document.getElementById("photo");
const apercuPhoto = document.getElementById("apercu-photo");

// Afficher la photo choisie par le client en direct
inputPhoto.addEventListener("change", function () {
    const fichier = inputPhoto.files[0];
    if (fichier) {
        apercuPhoto.src = URL.createObjectURL(fichier);
        apercuPhoto.style.display = "block";
    }
});
