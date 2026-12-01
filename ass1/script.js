// Mobile menu

const menuBtn = document.getElementById("menuBtn");
const navMenu = document.getElementById("navMenu");

menuBtn.addEventListener("click", function () {

    navMenu.classList.toggle("active");

    if (navMenu.classList.contains("active")) {
        menuBtn.innerHTML = "✕";
    } else {
        menuBtn.innerHTML = "☰";
    }

});


// Close mobile menu after clicking a link

const navLinks = document.querySelectorAll("#navMenu a");

navLinks.forEach(function (link) {

    link.addEventListener("click", function () {

        navMenu.classList.remove("active");

        menuBtn.innerHTML = "☰";

    });

});


// Contact popup

const contactBtn = document.getElementById("contactBtn");
const contactModal = document.getElementById("contactModal");
const closeBtn = document.getElementById("closeBtn");
const okBtn = document.getElementById("okBtn");


contactBtn.addEventListener("click", function () {

    contactModal.classList.add("show");

});


closeBtn.addEventListener("click", function () {

    contactModal.classList.remove("show");

});


okBtn.addEventListener("click", function () {

    contactModal.classList.remove("show");

});


// Close popup when clicking outside the box

contactModal.addEventListener("click", function (event) {

    if (event.target === contactModal) {

        contactModal.classList.remove("show");

    }

});
