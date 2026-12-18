
// ================= MOBILE MENU =================

// Get the menu button and navigation links
const menuButton = document.getElementById("menuToggle");
const navigation = document.getElementById("navLinks");

// Open or close the navigation menu
menuButton.addEventListener("click", function () {

    navigation.classList.toggle("show-menu");

    // Update the accessibility state
    const menuIsOpen = navigation.classList.contains("show-menu");

    menuButton.setAttribute("aria-expanded", menuIsOpen);

});


// Close the menu after clicking a navigation link
const navigationLinks = document.querySelectorAll(".nav-links a");

navigationLinks.forEach(function (link) {

    link.addEventListener("click", function () {

        navigation.classList.remove("show-menu");

        menuButton.setAttribute("aria-expanded", "false");

    });

});


// ================= CURRENT YEAR =================

// Get the year element from HTML
const yearElement = document.getElementById("currentYear");

// Automatically display the current year
yearElement.textContent = new Date().getFullYear();


// ================= SCROLL ANIMATION =================

// Select the sections and cards we want to animate
const animatedElements = document.querySelectorAll(
    ".section-heading, .about-text, .info-card, .skill-card, .project-card, .education-card, .contact-box"
);

// Add an animation class to each selected element
animatedElements.forEach(function (element) {

    element.classList.add("reveal");

});


// Check when elements become visible on the screen
const scrollObserver = new IntersectionObserver(function (entries) {

    entries.forEach(function (entry) {

        if (entry.isIntersecting) {

            entry.target.classList.add("show");

            // Stop observing after the animation happens
            scrollObserver.unobserve(entry.target);

        }

    });

}, {
    threshold: 0.15
});


// Start watching all selected elements
animatedElements.forEach(function (element) {

    scrollObserver.observe(element);

});
