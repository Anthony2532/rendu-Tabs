// bouton Dark Mode
const Toggle = document.getElementById("toggle");

// click
Toggle.addEventListener("click", function() {
    // ajouter/enlever la classe 'dark-mode' sur le body
    document.body.classList.toggle("dark-mode");

    // modifier le texte du bouton
    if(document.body.classList.contains("dark-mode")) {
        Toggle.innerText = "Désactiver le Dark Mode";
    } else {
        Toggle.innerText = "Activer le Dark Mode";
    }
});

const tabs = document.querySelectorAll('.tab');
const contents = document.querySelectorAll('.content');

tabs.forEach(tab => {
  tab.addEventListener('click', () => {
    // Masquer tous les contenus
    contents.forEach(content => content.style.display = 'none');

    // Afficher le contenu correspondant au tab cliqué
    document.getElementById(tab.dataset.target).style.display = 'block';
  });
});
