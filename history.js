
/* =====================================================
   KAMBULA WEBSITE - HISTORY PAGE JAVASCRIPT
   Features:
   1. Scroll Reveal Animation
   2. Timeline Animation
   3. Image Reveal Animation
   4. Smooth Scrolling
   ===================================================== */

document.addEventListener("DOMContentLoaded", () => {

    // Check whether this is the History page
    const historyPage = document.querySelector(".history-hero");

    if (!historyPage) return;


    /* ================= SCROLL REVEAL ================= */

    const revealElements = document.querySelectorAll(
        ".history-content, " +
        ".history-heading, " +
        ".history-text-block, " +
        ".culture-card, " +
        ".timeline-item, " +
        ".history-image"
    );

    revealElements.forEach((element) => {
        element.classList.add("history-reveal");
    });


    /* ================= INTERSECTION OBSERVER ================= */

    const observerOptions = {
        threshold: 0.15,
        rootMargin: "0px 0px -40px 0px"
    };

    const revealObserver = new IntersectionObserver((entries, observer) => {

        entries.forEach((entry) => {

            if (entry.isIntersecting) {

                entry.target.classList.add("history-visible");

                observer.unobserve(entry.target);
            }

        });

    }, observerOptions);


    revealElements.forEach((element) => {
        revealObserver.observe(element);
    });


    /* ================= TIMELINE ANIMATION ================= */

    const timelineItems = document.querySelectorAll(".timeline-item");

    timelineItems.forEach((item, index) => {

        item.style.transitionDelay = `${index * 100}ms`;

    });


    /* ================= IMAGE HOVER EFFECT ================= */

    const historyImages = document.querySelectorAll(".history-image img");

    historyImages.forEach((image) => {

        image.addEventListener("load", () => {
            image.classList.add("image-loaded");
        });

        if (image.complete) {
            image.classList.add("image-loaded");
        }

    });


    /* ================= SMOOTH SCROLLING ================= */

    const internalLinks = document.querySelectorAll('a[href^="#"]');

    internalLinks.forEach((link) => {

        link.addEventListener("click", (event) => {

            const targetId = link.getAttribute("href");

            if (targetId === "#") return;

            const targetElement = document.querySelector(targetId);

            if (targetElement) {

                event.preventDefault();

                targetElement.scrollIntoView({
                    behavior: "smooth",
                    block: "start"
                });

            }

        });

    });


    /* ================= PAGE LOADED ================= */

    document.body.classList.add("history-page-loaded");

});
