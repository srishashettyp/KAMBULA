
/* =====================================================
   KAMBULA WEBSITE - HISTORY PAGE JAVASCRIPT
   Premium Heritage Animations
   ===================================================== */

document.addEventListener("DOMContentLoaded", () => {

    const historyPage = document.querySelector(".history-hero");

    if (!historyPage) return;

    document.body.classList.add("history-page-loaded");

    /* ================= SCROLL REVEAL ================= */

    const revealElements = document.querySelectorAll(
        ".history-content, " +
        ".history-heading, " +
        ".history-text-block, " +
        ".culture-card, " +
        ".timeline-item, " +
        ".history-image, " +
        ".category-card"
    );

    revealElements.forEach((element, index) => {
        element.classList.add("history-reveal");

        if (element.classList.contains("category-card")) {
            element.style.transitionDelay = `${index * 100}ms`;
        }
    });

    if ("IntersectionObserver" in window) {

        const revealObserver = new IntersectionObserver(
            (entries, observer) => {
                entries.forEach(entry => {
                    if (entry.isIntersecting) {
                        entry.target.classList.add("history-visible");
                        entry.target.classList.add("revealed");
                        observer.unobserve(entry.target);
                    }
                });
            },
            {
                threshold: 0.15,
                rootMargin: "0px 0px -40px 0px"
            }
        );

        revealElements.forEach(element => {
            revealObserver.observe(element);
        });

    } else {
        revealElements.forEach(element => {
            element.classList.add("history-visible", "revealed");
        });
    }

    /* ================= TIMELINE ANIMATION ================= */

    const timelineItems = document.querySelectorAll(".timeline-item");

    timelineItems.forEach((item, index) => {
        item.style.transitionDelay = `${index * 120}ms`;
    });

    /* ================= IMAGE REVEAL ================= */

    const historyImages = document.querySelectorAll(".history-image img");

    historyImages.forEach(image => {

        const showImage = () => {
            image.classList.add("image-loaded");
        };

        image.addEventListener("load", showImage, { once: true });

        if (image.complete) {
            showImage();
        }
    });

    /* ================= HEADING UNDERLINE ================= */

    const headings = document.querySelectorAll(
        ".history-heading, .category-heading"
    );

    if ("IntersectionObserver" in window) {

        const headingObserver = new IntersectionObserver(
            (entries, observer) => {
                entries.forEach(entry => {
                    if (entry.isIntersecting) {
                        entry.target.classList.add("heading-animated");
                        observer.unobserve(entry.target);
                    }
                });
            },
            {
                threshold: 0.5
            }
        );

        headings.forEach(heading => {
            headingObserver.observe(heading);
        });

    } else {
        headings.forEach(heading => {
            heading.classList.add("heading-animated");
        });
    }

    /* ================= CARD HOVER EFFECT ================= */

    const categoryCards = document.querySelectorAll(".category-card");

    categoryCards.forEach(card => {

        card.addEventListener("mouseenter", () => {
            card.classList.add("card-hovered");
        });

        card.addEventListener("mouseleave", () => {
            card.classList.remove("card-hovered");
        });

    });

    /* ================= SMOOTH SCROLLING ================= */

    const internalLinks = document.querySelectorAll('a[href^="#"]');

    internalLinks.forEach(link => {

        link.addEventListener("click", event => {

            const targetId = link.getAttribute("href");

            if (!targetId || targetId === "#") return;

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

    /* ================= BACK TO TOP ================= */

    const backToTop = document.querySelector(".back-to-top");

    if (backToTop) {

        backToTop.addEventListener("click", () => {

            window.scrollTo({
                top: 0,
                behavior: "smooth"
            });

        });

    }

});
