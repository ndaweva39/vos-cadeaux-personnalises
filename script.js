// Catalogue de vos produits (modifiez les chemins d'images selon votre dossier images/)
const catalogueProduits = {
    'mug-simple': {
        titre: 'Mug Simple Photo',
        prix: 3500,
        description: 'Tasse blanche classique personnalisée avec votre photo et votre message.',
        images: ['images/mug.jpg', 'images/mug.jpg']
    },
    'mug-magique': {
        titre: 'Tasse Magique Révélation',
        prix: 5000,
        description: 'Noire à froid, elle révèle votre photo surprise dès que vous versez une boisson chaude !',
        images: ['images/mug-magique.jpg', 'images/mug.jpg']
    },
    'tshirt': {
        titre: 'T-shirt Personnalisé (100% Coton)',
        prix: 6000,
        description: 'T-shirt confortable avec impression haute tenue pour anniversaire, couple ou événement.',
        images: ['images/tshirt.jpg', 'images/tshirt.jpg'],
        afficherTaille: true
    },
    'portecle-coeur': {
        titre: 'Porte-clé Cœur Personnalisé',
        prix: 2000,
        description: 'Porte-clé en forme de cœur avec impression recto/verso brillante. Cadeau idéal pour couple.',
        images: ['images/portecle-coeur.jpg', 'images/portecle.jpg']
    },
    'portecle-rond': {
        titre: 'Porte-clé Rond Personnalisé',
        prix: 2000,
        description: 'Porte-clé rond élégant et résistant avec votre photo ou prénom.',
        images: ['images/portecle-rond.jpg', 'images/portecle.jpg']
    },
    'portecle-rectangle': {
        titre: 'Porte-clé Rectangle Personnalisé',
        prix: 2000,
        description: 'Format rectangulaire parfait pour les photos portraits, logos ou souvenirs.',
        images: ['images/portecle-rectangle.jpg', 'images/portecle.jpg']
    }
};

let produitActuel = catalogueProduits['mug-simple'];

// Filtrer les cartes dans la galerie du haut
function filtrerModeles(categorie, boutonClique) {
    document.querySelectorAll('.btn-filtre').forEach(btn => btn.classList.remove('actif'));
    if (boutonClique) boutonClique.classList.add('actif');

    document.querySelectorAll('.item-modele').forEach(carte => {
        if (categorie === 'tous' || carte.getAttribute('data-categorie') === categorie) {
            carte.style.display = 'block';
        } else {
            carte.style.display = 'none';
        }
    });
}

// Charger le produit choisi dans la fiche détaillée et scroller dessus
function ouvrirFicheProduit(idProduit) {
    const prod = catalogueProduits[idProduit];
    if (!prod) return;

    produitActuel = prod;

    // Mettre à jour les textes et le prix
    document.getElementById('fiche-titre').textContent = prod.titre;
    document.getElementById('fiche-description').textContent = prod.description;
    document.getElementById('fiche-prix-valeur').textContent = prod.prix.toLocaleString('fr-FR');

    // Afficher ou masquer le choix de taille (uniquement pour T-shirt)
    document.getElementById('bloc-option-taille').style.display = prod.afficherTaille ? 'block' : 'none';

    // Charger la grande image et les miniatures à gauche
    const grandeImg = document.getElementById('fiche-img-grande');
    grandeImg.src = prod.images[0];

    const conteneurMiniatures = document.getElementById('fiche-miniatures');
    conteneurMiniatures.innerHTML = '';

    prod.images.forEach((cheminImg, index) => {
        const mini = document.createElement('img');
        mini.src = cheminImg;
        if (index === 0) mini.classList.add('active');
        mini.onclick = function() {
            grandeImg.src = cheminImg;
            document.querySelectorAll('#fiche-miniatures img').forEach(i => i.classList.remove('active'));
            mini.classList.add('active');
        };
        conteneurMiniatures.appendChild(mini);
    });

    calculerTotal();

    // Descendre doucement vers la fiche produit
    document.getElementById('personnaliser').scrollIntoView({ behavior: 'smooth' });
}

// Mettre à jour le texte en direct sur la photo
function mettreAJourApercuTexte() {
    const texte = document.getElementById('texte-perso').value.trim();
    document.getElementById('apercu-texte-overlay').textContent = texte || 'Votre texte ici';
}

// Calculer le prix du produit + frais de livraison Sénégal
function calculerTotal() {
    const fraisLivraison = parseInt(document.getElementById('zone-livraison').value) || 0;
    const total = produitActuel.prix + fraisLivraison;
    document.getElementById('total-general').textContent = total.toLocaleString('fr-FR');
}

// Envoyer la commande complète sur WhatsApp
function envoyerCommandeWhatsApp(event) {
    event.preventDefault();

    const numeroWhatsApp = "221770759080"; // <-- REMPLACEZ PAR VOTRE NUMÉRO
    const texte = document.getElementById('texte-perso').value.trim() || "Aucun texte";
    const photo = clientAAjoutePhoto 
        ? "Oui (j'envoie la photo sélectionnée juste ci-dessous)" 
        : "Non, uniquement le texte";

    const selectZone = document.getElementById('zone-livraison');
    const zoneTexte = selectZone.options[selectZone.selectedIndex].text;
    const client = document.getElementById('nom-client').value.trim();
    const total = document.getElementById('total-general').textContent;

    let detailsTaille = "";
    if (produitActuel.afficherTaille) {
        detailsTaille = `\n• *Taille :* ${document.getElementById('taille-tshirt').value}`;
    }

    const message = `Bonjour ! Je souhaite commander un cadeau personnalisé :\n\n` +
        `• *Modèle :* ${produitActuel.titre}${detailsTaille}\n` +
        `• *Texte à imprimer :* ${texte}\n` +
        `• *Photo :* ${photo}\n` +
        `• *Livraison :* ${zoneTexte}\n` +
        `• *Client :* ${client}\n` +
        `• *Total estimé :* ${total} FCFA`;

    const url = `https://wa.me{numeroWhatsApp}?text=${encodeURIComponent(message)}`;
    window.open(url, '_blank');
}

// Initialiser la première fiche au chargement de la page
window.addEventListener('DOMContentLoaded', () => {
    ouvrirFicheProduit('mug-simple');
});
let clientAAjoutePhoto = false;

// Afficher la photo importée par le client en direct sur le produit
function previsualiserPhotoClient(event) {
    const fichier = event.target.files[0];
    const imgApercu = document.getElementById('apercu-photo-client');

    if (fichier) {
        const lecteur = new FileReader();
        lecteur.onload = function(e) {
            imgApercu.src = e.target.result;
            imgApercu.style.display = 'block';
            clientAAjoutePhoto = true;
        };
        lecteur.readAsDataURL(fichier);
    } else {
        imgApercu.style.display = 'none';
        clientAAjoutePhoto = false;
    }
}





