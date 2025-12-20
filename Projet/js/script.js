document.addEventListener('DOMContentLoaded', () => {
    console.log("Script chargé avec succès !");

    /* =========================================
       PARTIE 1 : CARROUSEL (Navigation & Boucle)
       ========================================= */
    const track = document.getElementById('track');
    const nextButton = document.getElementById('nextBtn');
    const prevButton = document.getElementById('prevBtn');
    const cards = document.querySelectorAll('.card');

    if (track && nextButton && prevButton && cards.length > 0) {
        let currentIndex = 0;

        function getCardWidth() {
            const style = window.getComputedStyle(track);
            const gap = parseFloat(style.gap) || 20;
            return cards[0].offsetWidth + gap;
        }

        function getMaxIndex() {
            const containerWidth = document.querySelector('.carousel-container').offsetWidth;
            const cardW = getCardWidth();
            const visibleCards = Math.floor(containerWidth / cardW);
            return Math.max(0, cards.length - visibleCards);
        }

        function updateCarousel() {
            const width = getCardWidth();
            const amountToMove = -(width * currentIndex);
            track.style.transform = `translateX(${amountToMove}px)`;
        }

        nextButton.addEventListener('click', () => {
            const maxIndex = getMaxIndex();
            if (currentIndex < maxIndex) {
                currentIndex++;
            } else {
                currentIndex = 0;
            }
            updateCarousel();
        });

        prevButton.addEventListener('click', () => {
            const maxIndex = getMaxIndex();
            if (currentIndex > 0) {
                currentIndex--;
            } else {
                currentIndex = maxIndex;
            }
            updateCarousel();
        });

        window.addEventListener('resize', () => {
            const maxIndex = getMaxIndex();
            if (currentIndex > maxIndex) {
                currentIndex = maxIndex;
            }
            updateCarousel();
        });
    }

    /* =========================================
       PARTIE 2 : MODALE GLOBALE (Articles & News)
       ========================================= */
    const articleModal = document.getElementById('articleModal');
    const closeArticleBtn = document.getElementById('closeArticleModal');
    const modalTitle = document.getElementById('modalTitle');
    const modalBodyContent = document.getElementById('modalBodyContent');

    const fakeArticles = [
        { title: "Le Campus de Villejuif", content: "<p>Bienvenue sur le campus...</p>" },
        { title: "Étudiants en action", content: "<p>Pédagogie par projet...</p>" },
        { title: "Un diplômé en situation", content: "<p>Rencontre avec Thomas...</p>" },
        { title: "Vie associative", content: "<p>Plus de 60 associations...</p>" },
        { title: "L'International", content: "<p>Partenariats mondiaux...</p>" }
    ];

    const fakeNews = [
        { title: "Victoire Hackathon 🏆", content: "<p>Bravo aux étudiants...</p>" },
        { title: "Partenariat Data 🤝", content: "<p>Accord exclusif...</p>" },
        { title: "Recherche Cloud ☁️", content: "<p>Publication Dr. Martin...</p>" }
    ];

    // Clic sur Carrousel
    cards.forEach(card => {
        card.addEventListener('click', () => {
            const index = card.getAttribute('data-index');
            const data = fakeArticles[index];
            if (data && articleModal) {
                modalTitle.innerText = data.title;
                modalBodyContent.innerHTML = data.content;
                articleModal.style.display = 'flex';
            }
        });
    });

    // Clic sur News
    const newsButtons = document.querySelectorAll('.news-btn');
    newsButtons.forEach(btn => {
        btn.addEventListener('click', (e) => {
            e.preventDefault();
            const index = btn.getAttribute('data-index');
            const data = fakeNews[index];
            if (data && articleModal) {
                modalTitle.innerText = data.title;
                modalBodyContent.innerHTML = data.content;
                articleModal.style.display = 'flex';
            }
        });
    });

    if (closeArticleBtn) {
        closeArticleBtn.addEventListener('click', () => {
            articleModal.style.display = 'none';
        });
    }
    window.addEventListener('click', (e) => {
        if (e.target == articleModal) {
            articleModal.style.display = 'none';
        }
    });


    /* =========================================

       PARTIE 3 : MODALE ASSOS (Page Vie Étudiante)

       ========================================= */

   

    // Données (Liste complète avec Tech et autres)

    const associationsData = [

        { name: "4eSport", category: "Culture & Loisirs", desc: "Jeux vidéo et e-sport." },

        { name: "Aero Efrei", category: "Technologiques", desc: "Aéronautique, simulateur de vol et salon du Bourget." },

        { name: "Art’Efrei", category: "Artistiques", desc: "Arts manuels." },

        { name: "Asian Efrei", category: "Internationales", desc: "Culture asiatique." },

        { name: "BDS", category: "Sportives", desc: "Bureau des Sports." },

        { name: "Club Rézo", category: "Technologiques", desc: "Administration système, réseaux, Linux et LAN party." },

        { name: "CTfrei", category: "Technologiques", desc: "Cybersécurité, Hacking éthique et CTF (Capture The Flag)." },

        { name: "Datamania", category: "Technologiques", desc: "Big Data, Intelligence Artificielle et Data Science." },

        { name: "Efrei 3D", category: "Technologiques", desc: "Impression 3D, modélisation et fablab." },

        { name: "Efrei Falcon", category: "Technologiques", desc: "Conception et pilotage de drones FPV." },

        { name: "Efrei Microsoft", category: "Technologiques", desc: "Technologies Microsoft, Azure et développement .NET." },

        { name: "ICE", category: "Technologiques", desc: "Innovation et objets connectés (IoT)." },

        { name: "One Panthéon", category: "Technologiques", desc: "Développement web et applicatif, gestion de projets IT." },

        { name: "404 Dev", category: "Technologiques", desc: "Programmation compétitive et algorithmique." },

        { name: "Robotique Efrei", category: "Technologiques", desc: "Construction de robots pour la Coupe de France de Robotique." },

        { name: "Live Efrei", category: "Artistiques", desc: "Musique." }

    ];



    const modal = document.getElementById('assoModal');

    const btnOpen = document.getElementById('openModalBtn');

    const btnClose = document.querySelector('.close-modal');

    const listContainer = document.getElementById('assoListContainer');



    // On vérifie si la modale et le bouton existent sur la page

    if (modal && btnOpen && listContainer) {

        console.log("Mode Tech activé");



        function createAssoCard(asso) {

            // On force le tag "TECH" en bleu

            const tagClass = "technologiques";

           

            return `

                <div class="asso-mini-card" data-category="${asso.category}">

                    <span class="asso-tag ${tagClass}">TECH</span>

                    <h4>${asso.name}</h4>

                    <p>${asso.desc}</p>

                </div>

            `;

        }



        function renderAssos() {

            listContainer.innerHTML = '';

           

            // FILTRE STRICT : On ne garde QUE les technologiques

            const techAssos = associationsData.filter(asso => asso.category.includes('Technologiques'));



            if (techAssos.length === 0) {

                listContainer.innerHTML = '<p>Aucune association tech trouvée.</p>';

            }



            techAssos.forEach(asso => {

                listContainer.innerHTML += createAssoCard(asso);

            });

        }



        // --- Event Listeners ---

        btnOpen.addEventListener('click', (e) => {

            e.preventDefault();

            renderAssos();

            modal.style.display = 'flex';

        });



        if (btnClose) {

            btnClose.addEventListener('click', () => {

                modal.style.display = 'none';

            });

        }



        window.addEventListener('click', (e) => {

            if (e.target == modal) {

                modal.style.display = 'none';

            }

        });

    }

    /* =========================================
       PARTIE 4 : AJOUT ET SUPPRESSION DYNAMIQUE (LocalStorage)
       ========================================= */
    const btnAdd = document.getElementById('btnAddPlanning');
    const tableBody = document.querySelector('#planningTable tbody');

    // --- FONCTION 1 : Ajouter une ligne visuellement ---
    function ajouterLigneAuTableau(id, matiere, date, heure, lieu) {
        const newRow = document.createElement('tr');
        newRow.setAttribute('data-id', id);
        newRow.innerHTML = `
            <td><strong>${matiere}</strong></td>
            <td>${date}</td>
            <td>${heure}</td>
            <td>${lieu}</td>
            <td><button class="btn-delete">X</button></td>
        `;

        const btnDelete = newRow.querySelector('.btn-delete');
        btnDelete.addEventListener('click', () => {
            supprimerLigne(id, newRow);
        });

        if (tableBody) {
            tableBody.appendChild(newRow);
        }
    }

    // --- FONCTION 2 : Supprimer une ligne ---
    function supprimerLigne(idToDelete, rowElement) {
        rowElement.remove();
        let planning = JSON.parse(localStorage.getItem('monPlanningEfrei')) || [];
        const nouveauPlanning = planning.filter(item => item.id !== idToDelete);
        localStorage.setItem('monPlanningEfrei', JSON.stringify(nouveauPlanning));
    }

    // --- FONCTION 3 : Sauvegarder ---
    function sauvegarderDonnees(nouvelObjet) {
        let planning = JSON.parse(localStorage.getItem('monPlanningEfrei')) || [];
        planning.push(nouvelObjet);
        localStorage.setItem('monPlanningEfrei', JSON.stringify(planning));
    }

    // --- FONCTION 4 : Charger ---
    function chargerDonnees() {
        let planning = JSON.parse(localStorage.getItem('monPlanningEfrei')) || [];
        planning.forEach(creneau => {
            if (!creneau.id) creneau.id = Date.now();
            ajouterLigneAuTableau(creneau.id, creneau.matiere, creneau.date, creneau.heure, creneau.lieu);
        });
    }

    // EXECUTION PRINCIPALE PLANNING
    if (btnAdd && tableBody) {
        chargerDonnees();

        const inputMatiere = document.getElementById('inputMatiere');
        const inputDate = document.getElementById('inputDate');
        const inputHeure = document.getElementById('inputHeure');
        const inputSalleName = document.getElementById('inputSalleName');
        const radiosLieu = document.querySelectorAll('input[name="lieuType"]');

        radiosLieu.forEach(radio => {
            radio.addEventListener('change', () => {
                if (radio.value === 'salle') {
                    inputSalleName.style.display = 'inline-block';
                    inputSalleName.focus();
                } else {
                    inputSalleName.style.display = 'none';
                    inputSalleName.value = '';
                }
            });
        });

        btnAdd.addEventListener('click', () => {
            const matiere = inputMatiere.value;
            const date = inputDate.value;
            const heure = inputHeure.value;
            let lieuFinal = "";
            const selectedLieuType = document.querySelector('input[name="lieuType"]:checked').value;

            if (selectedLieuType === 'distanciel') {
                lieuFinal = "Distanciel";
            } else {
                if (inputSalleName.value.trim() === "") {
                    alert("Veuillez entrer un numéro de salle.");
                    return;
                }
                lieuFinal = inputSalleName.value;
            }

            if (matiere === "" || date === "" || heure === "") {
                alert("Remplissez tout svp !");
                return;
            }

            const uniqueId = Date.now();
            ajouterLigneAuTableau(uniqueId, matiere, date, heure, lieuFinal);
            sauvegarderDonnees({
                id: uniqueId,
                matiere: matiere,
                date: date,
                heure: heure,
                lieu: lieuFinal
            });

            inputMatiere.value = '';
            inputDate.value = '';
            inputHeure.value = '';
            inputSalleName.value = '';
            inputSalleName.style.display = 'none';
            document.querySelector('input[name="lieuType"][value="distanciel"]').checked = true;
        });
    }

}); // <--- ICI SE FERME LE DOMContentLoaded, TOUT A LA FIN !








let qaData = [];

// Chargement du fichier JSON
fetch('../json/data.json') // <-- Ce chemin est le plus logique
    .then(response => {
        if (!response.ok) {
            throw new Error("HTTP error " + response.status);
        }
        return response.json();
    })
    .then(data => {
        qaData = data;
        console.log("Chatbot chargé avec succès !");
    })
    .catch(error => {
        console.error("Erreur de chargement :", error);
        // On ajoute une fausse donnée pour que le bot ne soit pas muet en cas d'erreur
        qaData = [{
             "keywords": ["bonjour"], 
             "response": "Erreur : Je n'arrive pas à lire mon fichier data.json. Vérifiez la console (F12)."
        }];
    });

// Gestion de l'affichage du chat
function toggleChat() {
    const chatContainer = document.getElementById('chatbot-container');
    chatContainer.classList.toggle('hidden');
}

// Envoi du message
function sendMessage() {
    const inputField = document.getElementById('user-input');
    const message = inputField.value.trim();

    if (message === "") return;

    // 1. Afficher message utilisateur
    appendMessage(message, 'user-message');
    inputField.value = '';

    // 2. Chercher la réponse
    setTimeout(() => {
        const botResponse = findAnswer(message);
        appendMessage(botResponse, 'bot-message');
    }, 500);
}

// Fonction pour ajouter le HTML du message
function appendMessage(text, className) {
    const chatBox = document.getElementById('chat-box');
    const messageDiv = document.createElement('div');
    messageDiv.classList.add(className);
    messageDiv.textContent = text;
    chatBox.appendChild(messageDiv);
    chatBox.scrollTop = chatBox.scrollHeight;
}

// Logique de réponse
function findAnswer(userMessage) {
    const lowerMessage = userMessage.toLowerCase();
    
    // Si le JSON n'est pas encore arrivé
    if (qaData.length === 0) {
        return "Un instant, je charge mes connaissances...";
    }

    for (let item of qaData) {
        for (let keyword of item.keywords) {
            if (lowerMessage.includes(keyword)) {
                return item.response;
            }
        }
    }
    
    return "Je ne suis pas sûr de comprendre. Essayez des mots-clés comme 'admission', 'cours' ou 'adresse'.";
}

// Touche Entrée
function handleKeyPress(event) {
    if (event.key === 'Enter') {
        sendMessage();
    }
}



/* =========================================
   PARTIE FINALE : GESTION DES FORMATIONS (ACCORDÉON)
   ========================================= */
document.addEventListener('DOMContentLoaded', () => {
    
    // On sélectionne toutes les cartes de formation
    const cards = document.querySelectorAll('.formation-card');

    // Sécurité : On ne lance ce script que si des cartes existent (pour ne pas bugger les autres pages)
    if (cards.length > 0) {
        
        cards.forEach(card => {
            card.addEventListener('click', function(e) {
                // Évite de déclencher si on clique sur un lien ou un bouton à l'intérieur
                if(e.target.tagName === 'A' || e.target.tagName === 'BUTTON') return;

                const details = this.querySelector('.card-details');
                const isActive = this.classList.contains('active');

                // 1. FERMER TOUTES LES AUTRES CARTES (Effet Accordéon)
                cards.forEach(otherCard => {
                    if (otherCard !== this) {
                        otherCard.classList.remove('active');
                        const otherDetails = otherCard.querySelector('.card-details');
                        if (otherDetails) {
                            otherDetails.style.maxHeight = null; // Retire la hauteur
                            otherDetails.style.opacity = '0';    // Cache le contenu
                        }
                    }
                });

                // 2. BASCULER LA CARTE ACTUELLE
                if (!isActive) {
                    // OUVERTURE
                    this.classList.add('active');
                    if (details) {
                        // scrollHeight permet de récupérer la hauteur exacte du contenu caché
                        details.style.maxHeight = details.scrollHeight + "px";
                        details.style.opacity = '1';
                    }
                } else {
                    // FERMETURE (si on clique sur une carte déjà ouverte)
                    this.classList.remove('active');
                    if (details) {
                        details.style.maxHeight = null;
                        details.style.opacity = '0';
                    }
                }
            });
        });
    }
});