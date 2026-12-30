/* =====================================================
   KAMBULA - EVENTS PAGE
   Event Filters and Event Counts
   ===================================================== */

document.addEventListener("DOMContentLoaded", function () {

    const filterButtons = document.querySelectorAll(".filter-btn");

    const completedSection = document.getElementById("completedEvents");
    const upcomingSection = document.getElementById("upcomingEvents");

    const completedCount = document.getElementById("completedCount");
    const upcomingCount = document.getElementById("upcomingCount");


    /* UPDATE EVENT COUNTS */

    function updateEventCounts() {

        const eventCards = document.querySelectorAll(".event-card");

        const completedEvents = document.querySelectorAll(
            '.event-card[data-status="completed"]'
        ).length;

        const upcomingEvents = document.querySelectorAll(
            '.event-card[data-status="upcoming"]'
        ).length;

        if (completedCount) {
            completedCount.textContent = completedEvents + " Events";
        }

        if (upcomingCount) {
            upcomingCount.textContent = upcomingEvents + " Events";
        }
    }


    /* FILTER EVENTS */

    function filterEvents(filter) {

        const eventCards = document.querySelectorAll(".event-card");

        eventCards.forEach(function (card) {

            const status = card.getAttribute("data-status");

            if (filter === "all" || status === filter) {
                card.classList.remove("hidden");
            } else {
                card.classList.add("hidden");
            }

        });


        /* COUNT VISIBLE EVENTS */

        const visibleCompleted = document.querySelectorAll(
            '.event-card[data-status="completed"]:not(.hidden)'
        ).length;

        const visibleUpcoming = document.querySelectorAll(
            '.event-card[data-status="upcoming"]:not(.hidden)'
        ).length;


        /* SHOW OR HIDE SECTIONS */

        if (completedSection) {
            completedSection.style.display =
                visibleCompleted > 0 ? "" : "none";
        }

        if (upcomingSection) {
            upcomingSection.style.display =
                visibleUpcoming > 0 ? "" : "none";
        }

    }


    /* FILTER BUTTON CLICK */

    filterButtons.forEach(function (button) {

        button.addEventListener("click", function () {

            const filter = button.getAttribute("data-filter");

            filterButtons.forEach(function (btn) {
                btn.classList.remove("active");
            });

            button.classList.add("active");

            filterEvents(filter);

        });

    });


    /* INITIAL PAGE LOAD */

    updateEventCounts();

    filterEvents("all");

});