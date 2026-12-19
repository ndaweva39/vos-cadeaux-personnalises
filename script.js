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

    // Afficher le choix de taille uniquement si c'est un T-shirt
    if (selectProduit.value.includes("tshirt")) {
        blocTaille.style.display = "block";
    } else {
        blocTaille.style.display = "none";
    }

    // Afficher le choix de tasse uniquement si c'est un Mug
    if (selectProduit.value.includes("mug")) {
        blocTasse.style.display = "block";
    } else {
        blocTasse.style.display = "none";
    }
     // Afficher le choix de forme uniquement si c'est un Porte-clé
    if (selectProduit.value.includes("portecle")) {
        blocPortecle.style.display = "block";
    } else {
        blocPortecle.style.display = "none";
        apercuBoite.classList.remove("forme-rectangle", "forme-coeur");
    }



});
// Afficher le texte en direct quand le client écrit
inputTexte.addEventListener("input", function () {
    apercuTexte.textContent = inputTexte.value || "Votre texte ici";
});
const selectCouleur = document.getElementById("couleur-texte");
const blocTaille = document.getElementById("bloc-taille");
const blocTasse = document.getElementById("bloc-tasse");
const selectTasse = document.getElementById("type-tasse");
const blocPortecle = document.getElementById("bloc-portecle");
const selectFormePortecle = document.getElementById("forme-portecle");



// 3. Changer la couleur du texte en direct
selectCouleur.addEventListener("change", function () {
    
    apercuTexte.style.color = selectCouleur.value;
});

// Changer la forme de la photo sur le porte-clé en direct
selectFormePortecle.addEventListener("change", function () {
    apercuBoite.classList.remove("forme-rectangle", "forme-coeur");
    if (selectFormePortecle.value === "Rectangle") {
        apercuBoite.classList.add("forme-rectangle");
    } else if (selectFormePortecle.value === "Cœur") {
        apercuBoite.classList.add("forme-coeur");
    }
});


// Afficher la photo choisie par le client en direct
const inputPhoto = document.getElementById("photo");
const apercuPhoto = document.getElementById("apercu-photo");

inputPhoto.addEventListener("change", function () {
    const fichier = inputPhoto.files[0];
    if (fichier) {
        apercuPhoto.src = URL.createObjectURL(fichier);
        apercuPhoto.style.display = "block";
    }
});
const formulaire = document.querySelector("form");
const listePanier = document.getElementById("liste-panier");
const compteurPanier = document.getElementById("compteur-panier");
const totalPrixEl = document.getElementById("total-prix");
const btnWhatsApp = document.getElementById("btn-commander-whatsapp");

let panier = [];

// 1. Ajouter un cadeau au panier
formulaire.addEventListener("submit", function (event) {
    event.preventDefault();

    const optionChoisie = selectProduit.options[selectProduit.selectedIndex];
    const nomProduit = optionChoisie.text.split(" - ")[0];
    const prix = parseInt(optionChoisie.text.split(" - ")[1].replace(/\D/g, ""));
    const texteClient = inputTexte.value || "Sans texte";
    const nomCouleur = selectCouleur.options[selectCouleur.selectedIndex].text;
    let prixFinal = prix;
    let detailsOption = `Couleur: ${nomCouleur}`;

    if (selectProduit.value.includes("tshirt")) {
        const tailleChoisie = document.getElementById("taille").value;
        detailsOption += `, Taille: ${tailleChoisie}`;
    }
    

    if (selectProduit.value.includes("mug")) {
        const supplement = parseInt(selectTasse.value);
        prixFinal += supplement;
        const nomTasse = supplement > 0 ? "Mug Magique" : "Mug Simple";
        detailsOption += `, ${nomTasse}`;
    }


    if (selectProduit.value.includes("portecle")) {
        detailsOption += `, Forme: ${selectFormePortecle.value}`;
    }


    panier.push({ nom: nomProduit, prix: prixFinal, texte: `${texteClient} (${detailsOption})` });


    // Réinitialise uniquement le texte pour le prochain cadeau
    inputTexte.value = "";
    apercuTexte.textContent = "Votre texte ici";
});

// 2. Afficher le contenu du panier et calculer le total
function afficherPanier() {
    listePanier.innerHTML = "";
    let total = 0;

    panier.forEach((article, index) => {
        total += article.prix;
        const li = document.createElement("li");
        li.innerHTML = `
            <span><strong>${article.nom}</strong><br><small>"${article.texte}" - ${article.prix} FCFA</small></span>
            <button type="button" class="btn-supprimer" onclick="supprimerArticle(${index})">X</button>
        `;
        listePanier.appendChild(li);
    });

    if (panier.length === 0) {
        listePanier.innerHTML = "<li>Votre panier est vide.</li>";
        btnWhatsApp.style.display = "none";
    } else {
        btnWhatsApp.style.display = "block";
    }

    compteurPanier.textContent = panier.length;
    totalPrixEl.textContent = total.toLocaleString("fr-FR");
}

// 3. Supprimer un article du panier
function supprimerArticle(index) {
    panier.splice(index, 1);
    afficherPanier();
}

// 4. Envoyer tout le panier sur WhatsApp
btnWhatsApp.addEventListener("click", function () {
    const nomClient = document.getElementById("nom").value || "Non précisé";
    const adresseClient = document.getElementById("adresse").value || "Non précisée";
    const modePaiement = document.getElementById("paiement").value;

    let detailsCommande = "";
    let total = 0;

    panier.forEach((art, i) => {
        total += art.prix;
        detailsCommande += `${i + 1}. ${art.nom} ("${art.texte}") : ${art.prix} FCFA\n`;
    });

    const numeroWhatsApp = "221770759080";
    const message = `Bonjour Vos Cadeaux Personnalisés !\n\n*Client :* ${nomClient}\n*Livraison :* ${adresseClient}\n*Paiement choisi :* ${modePaiement}\n\n*Ma commande :*\n${detailsCommande}\n*TOTAL : ${total.toLocaleString("fr-FR")} FCFA*\n\n(J'effectue le dépôt Wave/OM au 77 075 90 80 et je vous envoie mes photos ici)`;

    const urlWhatsApp = "https://wa.me/" + numeroWhatsApp + "?text=" + encodeURIComponent(message);
    window.open(urlWhatsApp, "_blank");
});




