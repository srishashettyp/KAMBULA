/* =====================================================
   KAMBULA WEBSITE
   Mobile Menu • Language • Dark/Light Theme
   ===================================================== */


/* =====================================================
   ELEMENTS
   ===================================================== */

const menuBtn = document.getElementById("menuBtn");
const navbar = document.getElementById("navbar");

const themeBtn = document.getElementById("themeBtn");
const langBtn = document.getElementById("langBtn");


/* =====================================================
   MOBILE MENU
   ===================================================== */

if (menuBtn && navbar) {

    menuBtn.addEventListener("click", function () {

        navbar.classList.toggle("show");

        const isOpen = navbar.classList.contains("show");

        menuBtn.textContent = isOpen ? "✕" : "☰";

        menuBtn.setAttribute("aria-expanded", isOpen);

        menuBtn.setAttribute(
            "aria-label",
            isOpen ? "Close menu" : "Open menu"
        );

    });


    // Close menu after selecting a page

    document.querySelectorAll(".navbar a").forEach(function (link) {

        link.addEventListener("click", function () {

            navbar.classList.remove("show");

            menuBtn.textContent = "☰";

            menuBtn.setAttribute("aria-expanded", "false");

            menuBtn.setAttribute("aria-label", "Open menu");

        });

    });

}


/* =====================================================
   LANGUAGE SWITCH
   English ↔ Kannada
   ===================================================== */

function setLanguage(language) {

    // Allow only supported languages

    if (language !== "en" && language !== "kn") {
        language = "en";
    }

    // Update page language

    document.documentElement.lang = language;

    // Change all bilingual text

    document.querySelectorAll("[data-en][data-kn]").forEach(function (element) {

        element.textContent = element.getAttribute("data-" + language);

    });

    // Update language button

    if (langBtn) {

        langBtn.textContent = language === "en" ? "ಕನ್ನಡ" : "English";

    }

    // Save selected language

    try {
        localStorage.setItem("kambula-language", language);
    } catch (error) {
        console.warn("Language preference could not be saved.");
    }

}


// Language button click

if (langBtn) {

    langBtn.addEventListener("click", function () {

        const currentLanguage = document.documentElement.lang;

        setLanguage(currentLanguage === "en" ? "kn" : "en");

    });

}


/* =====================================================
   DARK AND LIGHT MODE
   ===================================================== */

function setTheme(theme) {

    // Allow only supported themes

    if (theme !== "light" && theme !== "dark") {
        theme = "dark";
    }

    // Apply selected theme

    document.body.classList.toggle("light", theme === "light");

    // Update theme button

    if (themeBtn) {

        themeBtn.textContent = theme === "light" ? "☾" : "☀";

        themeBtn.setAttribute(
            "aria-label",
            theme === "light"
                ? "Switch to dark mode"
                : "Switch to light mode"
        );

        themeBtn.setAttribute(
            "title",
            theme === "light"
                ? "Switch to dark mode"
                : "Switch to light mode"
        );

    }

    // Save selected theme

    try {
        localStorage.setItem("kambula-theme", theme);
    } catch (error) {
        console.warn("Theme preference could not be saved.");
    }

}


// Theme button click

if (themeBtn) {

    themeBtn.addEventListener("click", function () {

        const isLight = document.body.classList.contains("light");

        setTheme(isLight ? "dark" : "light");

    });

}


/* =====================================================
   LOAD SAVED SETTINGS
   ===================================================== */

let savedLanguage = "en";
let savedTheme = "dark";

try {

    savedLanguage =
        localStorage.getItem("kambula-language") || "en";

    savedTheme =
        localStorage.getItem("kambula-theme") || "dark";

} catch (error) {

    console.warn("Saved preferences could not be loaded.");

}


// Apply saved preferences

setLanguage(savedLanguage);

setTheme(savedTheme);


/* =====================================================
   KAMBULA SCRIPT COMPLETE
   ===================================================== */