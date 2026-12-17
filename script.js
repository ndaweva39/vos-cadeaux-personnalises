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
const formulaire = document.querySelector("form");

formulaire.addEventListener("submit", function (event) {
    // 1. Empêche la page de se recharger et de remonter en haut
    event.preventDefault();

    // 2. Récupère le nom du produit choisi et le texte
    const produitChoisi = selectProduit.options[selectProduit.selectedIndex].text;
    const texteClient = inputTexte.value || "Aucun texte";

    // 3. Prépare le message WhatsApp
    const numeroWhatsApp = "221770759080"; // <-- Mettez votre numéro ici
    const message = `Bonjour Vos Cadeaux Personnalisés ! Je souhaite commander :\n- Produit : ${produitChoisi}\n- Texte : ${texteClient}\n(Je vous envoie ma photo juste après ce message)`;

    // 4. Ouvre WhatsApp avec le message prêt à envoyer
   const urlWhatsApp = "https://wa.me/" + numeroWhatsApp + "?text=" + encodeURIComponent(message);
    window.open(urlWhatsApp, "_blank");
});
