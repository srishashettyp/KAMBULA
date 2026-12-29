
/* =====================================================
   KAMBULA WEBSITE - EVENTS PAGE
   Event Filters and Event Counts
   ===================================================== */

document.addEventListener("DOMContentLoaded", function () {

    /* =====================================================
       ELEMENTS
       ===================================================== */

    const filterButtons = document.querySelectorAll(".filter-btn");

    const eventCards = document.querySelectorAll(".event-card");

    const completedSection = document.getElementById("completedEvents");

    const upcomingSection = document.getElementById("upcomingEvents");

    const completedCount = document.getElementById("completedCount");

    const upcomingCount = document.getElementById("upcomingCount");


    /* =====================================================
       UPDATE EVENT COUNTS
       ===================================================== */

    function updateEventCounts() {

        const completedEvents = document.querySelectorAll(
            '.event-card[data-status="completed"]'
        ).length;

        const upcomingEvents = document.querySelectorAll(
            '.event-card[data-status="upcoming"]'
        ).length;

        if (completedCount) {

            completedCount.textContent =
                completedEvents + " Events";

        }

        if (upcomingCount) {

            upcomingCount.textContent =
                upcomingEvents + " Events";

        }

    }


    /* =====================================================
       EVENT FILTER FUNCTION
       ===================================================== */

    function filterEvents(filter) {

        eventCards.forEach(function (card) {

            const status = card.getAttribute("data-status");

            if (filter === "all" || status === filter) {

                card.classList.remove("hidden");

            } else {

                card.classList.add("hidden");

            }

        });


        /* Show or hide event sections */

        const visibleCompleted = document.querySelectorAll(
            '.event-card[data-status="completed"]:not(.hidden)'
        ).length;

        const visibleUpcoming = document.querySelectorAll(
            '.event-card[data-status="upcoming"]:not(.hidden)'
        ).length;


        if (completedSection) {

            completedSection.style.display =
                visibleCompleted > 0 ? "" : "none";

        }

        if (upcomingSection) {

            upcomingSection.style.display =
                visibleUpcoming > 0 ? "" : "none";

        }

    }


    /* =====================================================
       FILTER BUTTON CLICK
       ===================================================== */

    filterButtons.forEach(function (button) {

        button.addEventListener("click", function () {

            const filter = button.getAttribute("data-filter");

            /* Remove active class */

            filterButtons.forEach(function (btn) {

                btn.classList.remove("active");

            });

            /* Add active class */

            button.classList.add("active");

            /* Apply selected filter */

            filterEvents(filter);

        });

    });


    /* =====================================================
       INITIAL PAGE LOAD
       ===================================================== */

    updateEventCounts();

    filterEvents("all");


    /* =====================================================
       EVENTS SCRIPT COMPLETE
       ===================================================== */

});
