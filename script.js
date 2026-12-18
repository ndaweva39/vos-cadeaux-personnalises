const selectProduit = document.getElementById("produit");
const inputTexte = document.getElementById("texte");
const apercuImage = document.getElementById("apercu-image");
const apercuTexte = document.getElementById("apercu-texte");

const apercuBoite = document.querySelector(".apercu-boite");
apercuBoite.classList.add("style-mug"); // Style par défaut au démarrage

// Changer l'image ET le placement selon le produit choisi
selectProduit.addEventListener("change", function () {
    apercuImage.src = selectProduit.value;

    // On retire les anciens styles
    apercuBoite.classList.remove("style-mug", "style-tshirt", "style-portecle");

    // On applique le style adapté au produit choisi
    if (selectProduit.value.includes("mug")) {
        apercuBoite.classList.add("style-mug");
    } else if (selectProduit.value.includes("tshirt")) {
        apercuBoite.classList.add("style-tshirt");
    } else if (selectProduit.value.includes("portecle")) {
        apercuBoite.classList.add("style-portecle");
    }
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
const formulaire = document.querySelector("form");

formulaire.addEventListener("submit", function (event) {
    event.preventDefault();

    const produitChoisi = selectProduit.options[selectProduit.selectedIndex].text;
    const texteClient = inputTexte.value || "Aucun texte";
    const nomClient = document.getElementById("nom").value;
    const adresseClient = document.getElementById("adresse").value;

    const numeroWhatsApp = "221770759080";
    const message = `Bonjour Vos Cadeaux Personnalisés !\n\n*Client :* ${nomClient}\n*Livraison :* ${adresseClient}\n*Produit :* ${produitChoisi}\n*Texte :* ${texteClient}\n\n(Je vous envoie ma photo juste après ce message)`;

    const urlWhatsApp = "https://wa.me/" + numeroWhatsApp + "?text=" + encodeURIComponent(message);
    window.open(urlWhatsApp, "_blank");
});



