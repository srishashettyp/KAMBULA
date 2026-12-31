/* =====================================================
   KAMBALA - EVENTS PAGE
   Display All Events and Update Event Counts
   ===================================================== */

document.addEventListener("DOMContentLoaded", function () {

    const eventCards = document.querySelectorAll(".event-card");

    const completedSection = document.getElementById("completedEvents");
    const upcomingSection = document.getElementById("upcomingEvents");

    const completedCount = document.getElementById("completedCount");
    const upcomingCount = document.getElementById("upcomingCount");

    // Display all event cards. Do not hide events based on dates.
    eventCards.forEach(function (card) {
        card.classList.remove("event-expired", "hidden");
    });

    // Update counts.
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

    // Show sections containing events.
    if (completedSection) {
        completedSection.style.display =
            completedEvents > 0 ? "" : "none";
    }

    if (upcomingSection) {
        upcomingSection.style.display =
            upcomingEvents > 0 ? "" : "none";
    }

});