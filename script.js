// =============================
// MAPPING DES LIENS ET BOUTONS
// =============================
const navigationMap = {
    // Menu navigation
    "link-accueil": "index.html",
    "link-apropos": "apropos.html",
    "link-projets": "projets.html",
    "link-competences": "competences.html",
    "link-contact": "contact.html",

    // Boutons de page
    "btn-projets": "projets.html",
};

// =============================
// AJOUT DES ÉCOUTEURS
// =============================
Object.keys(navigationMap).forEach(id => {
    const element = document.getElementById(id);
    if(element) {
        element.addEventListener("click", (e) => {
            e.preventDefault(); // empêche le comportement par défaut si c'est un <a>
            const targetPage = navigationMap[id];

            // Ouvrir les PDFs dans un nouvel onglet
            if(targetPage.endsWith(".pdf")) {
                window.open(targetPage, "_blank");
            } else {
                // Redirection vers la page correspondante
                window.location.href = targetPage;
            }
        });
    }
});
