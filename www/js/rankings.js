
/* =====================================================
   KAMBULA - RANKINGS
   Event Results: Kambala 2026
   First Place = 5 Points
   Second Place = 3 Points
   Water Splash First Place = 10 Points
   ===================================================== */


/* POINTS SYSTEM */

function getPoints(category, position) {

    if (category.englishCategory === "Water Splash") {
        return position === 1 ? 10 : 0;
    }

    return position === 1 ? 5 : position === 2 ? 3 : 0;
}


/* CATEGORY TABLE CONNECTIONS */

const rankingCategories = [
    {
        key: "Water Splash",
        ownerId: "owner-kanehalage",
        racerId: "racer-kanehalage"
    },
    {
        key: "Cross Plank",
        ownerId: "owner-addahalage",
        racerId: "racer-addahalage"
    },
    {
        key: "Rope Senior",
        ownerId: "owner-hagga-hiriyara",
        racerId: "racer-hagga-hiriyara"
    },
    {
        key: "Plough Senior",
        ownerId: "owner-negilu-hiriyara",
        racerId: "racer-negilu-hiriyara"
    },
    {
        key: "Rope Junior",
        ownerId: "owner-hagga-kiriya",
        racerId: "racer-hagga-kiriya"
    },
    {
        key: "Plough Junior",
        ownerId: "owner-negilu-kiriya",
        racerId: "racer-negilu-kiriya"
    }
];


/* HTML SAFETY */

function escapeRankingHTML(value) {

    return String(value).replace(/[&<>"']/g, character => {

        const entities = {
            "&": "&amp;",
            "<": "&lt;",
            ">": "&gt;",
            '"': "&quot;",
            "'": "&#039;"
        };

        return entities[character];
    });
}


/* CALCULATE POINTS */

function calculateRankings(results) {

    const ownerRankings = {};
    const racerRankings = {};

    results.forEach(category => {

        if (!category.winners) return;

        category.winners.forEach(winner => {

            const points = getPoints(category, winner.position);

            if (!points) return;


            /* OWNER POINTS */

            const ownerName =
                typeof getCanonicalOwnerName === "function"
                    ? getCanonicalOwnerName(winner.team)
                    : winner.team.trim();

            if (!ownerRankings[category.englishCategory]) {
                ownerRankings[category.englishCategory] = {};
            }

            if (!ownerRankings[category.englishCategory][ownerName]) {

                ownerRankings[category.englishCategory][ownerName] = {
                    name: ownerName,
                    first: 0,
                    second: 0,
                    points: 0
                };
            }

            const owner =
                ownerRankings[category.englishCategory][ownerName];

            owner.points += points;

            if (winner.position === 1) {
                owner.first++;
            } else if (winner.position === 2) {
                owner.second++;
            }


            /* RACER POINTS */

            const racerName = getCanonicalRunnerName(winner.rider);

            if (!racerRankings[category.englishCategory]) {
                racerRankings[category.englishCategory] = {};
            }

            if (!racerRankings[category.englishCategory][racerName]) {

                racerRankings[category.englishCategory][racerName] = {
                    name: racerName,
                    first: 0,
                    second: 0,
                    points: 0
                };
            }

            const racer =
                racerRankings[category.englishCategory][racerName];

            racer.points += points;

            if (winner.position === 1) {
                racer.first++;
            } else if (winner.position === 2) {
                racer.second++;
            }

        });

    });

    return {
        owners: ownerRankings,
        racers: racerRankings
    };
}


/* SORT RANKINGS */

function sortRankings(data) {

    return Object.values(data || {}).sort((a, b) => {

        if (b.points !== a.points) {
            return b.points - a.points;
        }

        if (b.first !== a.first) {
            return b.first - a.first;
        }

        return b.second - a.second;
    });
}


/* DISPLAY RANKING TABLE */

function renderRankingTable(tableId, rankingData) {

    const tableBody = document.getElementById(tableId);

    if (!tableBody) return;

    const sortedData = sortRankings(rankingData);

    if (sortedData.length === 0) {

        tableBody.innerHTML = `
            <tr>
                <td colspan="5">No results available</td>
            </tr>
        `;

        return;
    }


    /* TIED RANKING POSITIONS */

    let previousRank = 0;

    tableBody.innerHTML = sortedData.map((person, index) => {

        const previousPerson = sortedData[index - 1];

        let position = index + 1;

        if (
            previousPerson &&
            previousPerson.points === person.points &&
            previousPerson.first === person.first &&
            previousPerson.second === person.second
        ) {
            position = previousRank;
        } else {
            previousRank = position;
        }


        let medal = position;

        if (position === 1) medal = "🥇";
        if (position === 2) medal = "🥈";
        if (position === 3) medal = "🥉";


        return `
            <tr>
                <td class="ranking-position">${medal}</td>

                <td class="ranking-name">
                    ${escapeRankingHTML(person.name)}
                </td>

                <td class="ranking-count">
                    ${person.first}
                </td>

                <td class="ranking-count">
                    ${person.second}
                </td>

                <td class="ranking-points">
                    ${person.points}
                </td>
            </tr>
        `;

    }).join("");

}


/* DISPLAY ALL RANKINGS */

function renderAllRankings() {

    if (
        typeof panapilaResults === "undefined" ||
        typeof sanoorResults === "undefined" ||
        typeof kodangeResults === "undefined" ||
        typeof kakkepadavuResults === "undefined" ||
        typeof hokkadigoliResults === "undefined" ||
        typeof baradiResults === "undefined" ||
        typeof venoorResults === "undefined"
    ) {

        console.error("Event results data was not loaded.");
        return;
    }


    const rankingData = calculateRankings([

        ...panapilaResults,
        ...sanoorResults,
        ...kodangeResults,
        ...kakkepadavuResults,
        ...hokkadigoliResults,
        ...baradiResults,
        ...venoorResults

    ]);


    rankingCategories.forEach(category => {

        renderRankingTable(
            category.ownerId,
            rankingData.owners[category.key]
        );

        renderRankingTable(
            category.racerId,
            rankingData.racers[category.key]
        );

    });


    if (typeof applyLanguage === "function") {
        applyLanguage();
    }

}


/* INITIALIZE */

document.addEventListener("DOMContentLoaded", () => {
    renderAllRankings();
});
