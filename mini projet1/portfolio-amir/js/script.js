const themeButton = document.getElementById("themeButton");
const contactForm = document.getElementById("contactForm");
const formMessage = document.getElementById("formMessage");

let modeSombre = false;

themeButton.addEventListener("click", function () {
    if (modeSombre === false) {
        document.body.classList.add("dark-mode");
        themeButton.textContent = "Mode clair";
        modeSombre = true;
    } else {
        document.body.classList.remove("dark-mode");
        themeButton.textContent = "Mode sombre";
        modeSombre = false;
    }
});

contactForm.addEventListener("submit", function (event) {
    event.preventDefault();

    const nom = document.getElementById("nom").value.trim();
    const prenom = document.getElementById("prenom").value.trim();
    const email = document.getElementById("email").value.trim();
    const sujet = document.getElementById("sujet").value.trim();
    const message = document.getElementById("message").value.trim();

    formMessage.classList.remove("error");
    formMessage.classList.remove("success");

    if (nom === "" || prenom === "" || email === "" ||
        sujet === "" || message === "") {

        formMessage.textContent = "Veuillez remplir tous les champs.";
        formMessage.classList.add("error");

    } else if (email.indexOf("@") === -1 || email.indexOf(".") === -1) {

        formMessage.textContent = "Veuillez saisir une adresse email valide.";
        formMessage.classList.add("error");

    } else {

        formMessage.textContent = "Merci ! Les informations sont valides. Ce formulaire est une démonstration.";
        formMessage.classList.add("success");

        contactForm.reset();
    }
});