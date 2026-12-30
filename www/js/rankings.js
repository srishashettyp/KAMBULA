/* =====================================================
   KAMBULA APP — RANKINGS
   Season 2026–2027

   Official rankings will be populated only after
   event results are officially published.

   Development result files are NOT used here.
   ===================================================== */


document.addEventListener("DOMContentLoaded", function () {

    const rankingTableIds = [

        // OWNER RANKINGS
        "owner-kanehalage",
        "owner-addahalage",
        "owner-hagga-hiriyara",
        "owner-negilu-hiriyara",
        "owner-hagga-kiriya",
        "owner-negilu-kiriya",

        // RACER RANKINGS
        "racer-kanehalage",
        "racer-addahalage",
        "racer-hagga-hiriyara",
        "racer-negilu-hiriyara",
        "racer-hagga-kiriya",
        "racer-negilu-kiriya"

    ];

    // Keep all ranking tables in pending state.
    // No development results are displayed as official points.

    rankingTableIds.forEach(function (tableId) {

        const tableBody = document.getElementById(tableId);

        if (!tableBody) {
            console.warn("Ranking table not found:", tableId);
        }

    });

});