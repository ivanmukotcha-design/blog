// Script pour afficher la date actuelle et gérer les likes
document.addEventListener('DOMContentLoaded', function() {
    // Afficher la date actuelle dans le premier post
    const currentDateElement = document.getElementById('current-date');
    const today = new Date();
    currentDateElement.textContent = today.toLocaleDateString('fr-FR');

    // Fonction pour gérer les likes
    const likeButtons = document.querySelectorAll('.like-btn, #like-btn');
    likeButtons.forEach(button => {
        button.addEventListener('click', function() {
            let currentLikes = parseInt(this.textContent.match(/\d+/)[0]);
            currentLikes++;
            this.textContent = `Like (${currentLikes})`;
        });
    });
});