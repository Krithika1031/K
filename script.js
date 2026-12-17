
// STEP 1: Select the HTML element
const typingText = document.getElementById("typing-text");


// STEP 2: Store the words in an array
const words = [
    "Full Stack Developer",
    "Programmer",
    "Problem Solver",
    "Tech Enthusiast"
];


// STEP 3: Initialize variables
let wordIndex = 0;
let characterIndex = 0;
let isDeleting = false;


// STEP 4: Create the typing function
function typeEffect() {

    // Get the current word
    const currentWord = words[wordIndex];


    // Add or remove characters
    if (isDeleting) {
        characterIndex--;
    } else {
        characterIndex++;
    }


    // Display the text
    typingText.textContent =
        currentWord.substring(0, characterIndex);


    // Control typing speed
    let speed = isDeleting ? 50 : 100;


    // When the word is completely typed
    if (!isDeleting && characterIndex === currentWord.length) {

        speed = 1500;
        isDeleting = true;

    }


    // When the word is completely erased
    else if (isDeleting && characterIndex === 0) {

        isDeleting = false;

        wordIndex++;

        // Return to the first word after the last one
        if (wordIndex === words.length) {
            wordIndex = 0;
        }

        speed = 400;

    }


    // Repeat the function
    setTimeout(typeEffect, speed);

}


// STEP 5: Start the animation
typeEffect();
// SCROLL REVEAL ANIMATION

const revealElements = document.querySelectorAll(
    "#about, #education, #skills, #projects, #contact"
);

const observer = new IntersectionObserver((entries) => {

    entries.forEach((entry) => {

        if (entry.isIntersecting) {

            entry.target.classList.add("active");

            observer.unobserve(entry.target);

        }

    });

}, {
    threshold: 0.15
});

revealElements.forEach((element) => {

    element.classList.add("reveal");

    observer.observe(element);

});
// MOBILE NAVIGATION

const menuIcon = document.getElementById("menu-icon");

const navLinks = document.querySelector(".nav-links");


// Open and close menu

menuIcon.addEventListener("click", function() {

    navLinks.classList.toggle("active");

});


// Close menu after clicking a link

document.querySelectorAll(".nav-links a").forEach(link => {

    link.addEventListener("click", function() {

        navLinks.classList.remove("active");

    });

});
// ACTIVE NAVIGATION HIGHLIGHTING

const sections = document.querySelectorAll("section");

const navItems = document.querySelectorAll(".nav-links a");


window.addEventListener("scroll", function() {

    let currentSection = "";

    sections.forEach(section => {

        const sectionTop = section.offsetTop;

        const sectionHeight = section.offsetHeight;

        if (window.scrollY >= sectionTop - 200) {

            currentSection = section.getAttribute("id");

        }

    });


    navItems.forEach(link => {

        link.classList.remove("active");

        if (link.getAttribute("href") === "#" + currentSection) {

            link.classList.add("active");

        }

    });

});
// BACK TO TOP FUNCTIONALITY

const backToTop = document.getElementById("back-to-top");


// Show button when scrolling

window.addEventListener("scroll", function() {

    if (window.scrollY > 300) {

        backToTop.style.display = "block";

    } else {

        backToTop.style.display = "none";

    }

});


// Scroll to top when clicked

backToTop.addEventListener("click", function() {

    window.scrollTo({

        top: 0,

        behavior: "smooth"

    });

});
// CONTACT FORM VALIDATION

const contactForm = document.getElementById("contact-form");

const formStatus = document.getElementById("form-status");


contactForm.addEventListener("submit", function(event) {

    // Prevent page refresh
    event.preventDefault();


    // Get input values
    const name = document.getElementById("name").value.trim();

    const email = document.getElementById("email").value.trim();

    const subject = document.getElementById("subject").value.trim();

    const message = document.getElementById("message").value.trim();


    // Check empty fields
    if (!name || !email || !subject || !message) {

        formStatus.textContent = "Please fill in all fields.";

        return;

    }


    // Validate email format
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailPattern.test(email)) {

        formStatus.textContent = "Please enter a valid email address.";

        return;

    }


    // Display success message
    formStatus.textContent =
        "Thank you, " + name + "! Your form has been validated successfully.";


    // Clear form
    contactForm.reset();

});