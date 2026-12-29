
/* =====================================================
   KAMBULA - HOKKADIGOLI 2026 RESULTS
   ===================================================== */

const hokkadigoliResults = [

    {
        category: "ಅಡ್ಡ ಹಲಗೆ",
        englishCategory: "Cross Plank",
        pairs: 9,
        winners: [
            {
                position: 1,
                team: "ನಕ್ರೆ ಕೊರ್ಪಳಕಟ್ಟೆ ವೈಲೆಟ್ ಅಲ್ಮೇಡಾ A",
                rider: "ಬೈಂದೂರು ರಾಂಪಹಿತ್ಲು ರಾಘವೇಂದ್ರ ಪೂಜಾರಿ",
                performance: "11:81"
            },
            {
                position: 2,
                team: "ನಾರಾವಿ ಯುವರಾಜ್ ಜೈನ್",
                rider: "ಭಟ್ಕಳ ಪಾಂಡು",
                performance: "11:95"
            }
        ]
    },

    {
        category: "ಹಗ್ಗ ಹಿರಿಯ",
        englishCategory: "Rope Senior",
        pairs: 11,
        winners: [
            {
                position: 1,
                team: "ನಂದಳಿಕೆ ಶ್ರೀಕಾಂತ್ ಭಟ್ B",
                rider: "ಬಂಬ್ರಾಣ ಬೈಲು ವಂದಿತ್ ಶೆಟ್ಟಿ",
                performance: "11:62"
            },
            {
                position: 2,
                team: "ನಂದಳಿಕೆ ಶ್ರೀಕಾಂತ್ ಭಟ್ A",
                rider: "ಬಂಬ್ರಾಣ ಬೈಲು ವಂದಿತ್ ಶೆಟ್ಟಿ",
                performance: "11:33"
            }
        ]
    },

    {
        category: "ನೇಗಿಲು ಹಿರಿಯ",
        englishCategory: "Plough Senior",
        pairs: 31,
        winners: [
            {
                position: 1,
                team: "ಮರೋಡಿ ಕೆಳಗಿನ ಮನೆ ಕೃತೇಶ್ ಅಣ್ಣಿ ಪೂಜಾರಿ B",
                rider: "ಮಂದಾರ್ತಿ ಶೇರೂರು ಭರತ್ ನಾಯ್ಕ್",
                performance: "11:18"
            },
            {
                position: 2,
                team: "ಬೋಳದ ಗುತ್ತು ಸತೀಶ್ ಶೆಟ್ಟಿ B",
                rider: "ಮಂಗಲ್ಪಾಡಿ ರಕ್ಷಿತ್ ಶೆಟ್ಟಿ",
                performance: "11:24"
            }
        ]
    },

    {
        category: "ಹಗ್ಗ ಕಿರಿಯ",
        englishCategory: "Rope Junior",
        pairs: 32,
        winners: [
            {
                position: 1,
                team: "ಮೂಡುಬಿದಿರೆ ಕಾರಿಂಜೆ ವಿನು ವಿಶ್ವನಾಥ್ ಶೆಟ್ಟಿ A",
                rider: "ನಕ್ರೆ ಪವನ್ ಮಡಿವಾಳ",
                performance: "11:55"
            },
            {
                position: 2,
                team: "ಮೂಡುಬಿದಿರೆ ಕಾರಿಂಜೆ ವಿನು ವಿಶ್ವನಾಥ್ ಶೆಟ್ಟಿ B",
                rider: "ಕಾವೂರುದೋಟ ಸುದರ್ಶನ್",
                performance: ""
            }
        ]
    },

    {
        category: "ನೇಗಿಲು ಕಿರಿಯ",
        englishCategory: "Plough Junior",
        pairs: 63,
        winners: [
            {
                position: 1,
                team: "ಯೆಂಬತ್ತು ಬಡಗಬೆಟ್ಟು ಕಬ್ಯಾಡಿ ಹಿರಿಯಣ್ಣ ಶುಭಾಕರ್ ಶೆಟ್ಟಿ A",
                rider: "ಮಂದಾರ್ತಿ ಶೇರೂರು ಭರತ್ ನಾಯ್ಕ್",
                performance: "11:19"
            },
            {
                position: 2,
                team: "ಉಳೆಪಾಡಿ ಪುಲ್ಲೋಡಿ ಬೀಡು ಉದಯ ಶೆಟ್ಟಿ B",
                rider: "ಸೂರಾಲ್ ಗುಂಡಿಬೈಲ್ ಪ್ರದೀಪ್ ನಾಯಕ್",
                performance: "11:38"
            }
        ]
    }

];


/* HTML SAFETY */

function hokkadigoliEscapeHTML(value) {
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


/* MEDAL */

function hokkadigoliGetMedal(position) {
    return position === 1 ? "🥇" : "🥈";
}


/* RENDER WINNER TABLE */

function renderHokkadigoliResults() {

    const tableBody = document.getElementById("winnerTableBody");

    if (!tableBody) return;

    let tableHTML = "";

    hokkadigoliResults.forEach(category => {

        category.winners.forEach((winner, index) => {

            const rowClass = winner.position === 1
                ? "first-place-row"
                : "second-place-row";

            const categoryCell = index === 0
                ? `
                    <td class="category-cell" rowspan="${category.winners.length}">
                        <span data-en="${hokkadigoliEscapeHTML(category.englishCategory)}"
                              data-kn="${hokkadigoliEscapeHTML(category.category)}">
                            ${hokkadigoliEscapeHTML(category.category)}
                        </span>

                        <span class="category-pairs">
                            <span data-en="${category.pairs} PAIRS"
                                  data-kn="${category.pairs} ಜೊತೆ">
                                ${category.pairs} ಜೊತೆ
                            </span>
                        </span>
                    </td>
                `
                : "";

            const performance = winner.performance
                ? `
                    ${hokkadigoliEscapeHTML(winner.performance)}
                    <span data-en=" sec" data-kn=" ಸೆಕೆಂಡ್"> ಸೆಕೆಂಡ್</span>
                `
                : "";

            tableHTML += `
                <tr class="${rowClass} ${index === 0 ? "category-start" : ""}">

                    <td class="place-cell">
                        <span class="medal">
                            ${hokkadigoliGetMedal(winner.position)}
                        </span>
                    </td>

                    ${categoryCell}

                    <td>
                        <span class="team-name">
                            ${hokkadigoliEscapeHTML(winner.team)}
                        </span>

                        <span class="rider-name">
                            <span data-en="Rider: " data-kn="ಓಡಿಸುವವರು: ">
                                ಓಡಿಸುವವರು:
                            </span>
                            ${hokkadigoliEscapeHTML(winner.rider)}
                        </span>
                    </td>

                    <td class="performance-value">
                        ${performance}
                    </td>

                </tr>
            `;

        });

    });

    tableBody.innerHTML = tableHTML;

    if (typeof applyLanguage === "function") {
        applyLanguage();
    }
}


/* INITIALIZE */

document.addEventListener("DOMContentLoaded", () => {
    renderHokkadigoliResults();
});
