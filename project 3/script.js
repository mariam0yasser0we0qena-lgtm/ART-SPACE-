// Gallery Slider

let gallery = document.getElementById("galleryContainer");

let next = document.getElementById("next");
let prev = document.getElementById("prev");

next.addEventListener("click", function() {
    gallery.scrollLeft += 280;
});

prev.addEventListener("click", function() {
    gallery.scrollLeft -= 280;
});


// Image Shake

let images = document.querySelectorAll(".art-card img");

images.forEach(function(image) {

    image.addEventListener("click", function() {

        image.classList.add("shake");

        setTimeout(function() {
            image.classList.remove("shake");
        }, 400);

    });

});


// Image Popup

let popup = document.getElementById("imagePopup");
let popupImage = document.getElementById("popupImage");
let close = document.getElementById("closePopup");

images.forEach(function(image) {

    image.addEventListener("click", function() {

        popupImage.src = image.src;
        popup.style.display = "flex";

    });

});

close.addEventListener("click", function() {
    popup.style.display = "none";
});


// Discover Button

let discover = document.getElementById("discoverBtn");
let message = document.getElementById("artMessage");

discover.addEventListener("click", function() {

    message.innerHTML = "Welcome to Art Space! Discover the beauty of art.";

});


// Contact Form

let form = document.getElementById("contactForm");
let formMessage = document.getElementById("formMessage");

form.addEventListener("submit", function(event) {

    event.preventDefault();

    formMessage.innerHTML = "Your message has been received.";

    form.reset();

});


// Favorite Buttons

let favorites = document.querySelectorAll(".favorite-btn");

favorites.forEach(function(button) {

    button.addEventListener("click", function() {

        if (button.innerHTML == "♡") {
            button.innerHTML = "♥";
        } else {
            button.innerHTML = "♡";
        }

    });

});


// FAQ

let questions = document.querySelectorAll(".faq-question");

questions.forEach(function(question) {

    question.addEventListener("click", function() {

        let answer = question.nextElementSibling;

        if (answer.style.display == "block") {
            answer.style.display = "none";
        } else {
            answer.style.display = "block";
        }

    });

});