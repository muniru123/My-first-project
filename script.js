/* =====================================
   1. WELCOME MESSAGE
===================================== */

window.addEventListener("load", function () {
    console.log("Welcome to Muniru Anes' Student Profile!");

    alert("Welcome to my Personal Student Profile! 🚀");
});


/* =====================================
   2. TYPING EFFECT
===================================== */

const typingText = "Computer Science Student | Future Software Developer";

let index = 0;

function typeEffect() {
    const typingElement = document.getElementById("typing");

    if (typingElement && index < typingText.length) {
        typingElement.textContent += typingText.charAt(index);
        index++;

        setTimeout(typeEffect, 70);
    }
}

window.addEventListener("load", typeEffect);


/* =====================================
   3. DIGITAL CLOCK
===================================== */

function updateClock() {
    const clock = document.getElementById("clock");

    if (clock) {
        const now = new Date();

        clock.textContent = now.toLocaleTimeString();
    }
}

setInterval(updateClock, 1000);
updateClock();


/* =====================================
   4. SCROLL REVEAL ANIMATION
===================================== */

const sections = document.querySelectorAll("main section");

const observer = new IntersectionObserver(function (entries) {

    entries.forEach(function (entry) {

        if (entry.isIntersecting) {
            entry.target.classList.add("show");
        }

    });

}, {
    threshold: 0.15
});

sections.forEach(function (section) {
    section.classList.add("hidden");
    observer.observe(section);
});


/* =====================================
   5. DARK MODE TOGGLE
===================================== */

const darkModeButton = document.getElementById("darkMode");

if (darkModeButton) {

    darkModeButton.addEventListener("click", function () {

        document.body.classList.toggle("dark-mode");

        if (document.body.classList.contains("dark-mode")) {
            darkModeButton.textContent = "☀️ Light Mode";
        } else {
            darkModeButton.textContent = "🌙 Dark Mode";
        }

    });

}


/* =====================================
   6. BACK TO TOP BUTTON
===================================== */

const topButton = document.getElementById("backToTop");

if (topButton) {

    window.addEventListener("scroll", function () {

        if (window.scrollY > 300) {
            topButton.style.display = "block";
        } else {
            topButton.style.display = "none";
        }

    });

    topButton.addEventListener("click", function () {

        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });

    });

}


/* =====================================
   7. CURRENT YEAR
===================================== */

const yearElement = document.getElementById("year");

if (yearElement) {
    yearElement.textContent = new Date().getFullYear();
}