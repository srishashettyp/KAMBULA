
/* =====================================================
   KAMBULA - SANOOR KAMBALA 2026 RESULTS
   ===================================================== */

const sanoorResults = [

    {
        category: "ಅಡ್ಡ ಹಲಗೆ",
        englishCategory: "Cross Plank",
        pairs: 10,
        winners: [
            {
                position: 1,
                team: "ನಾರಾವಿ ಯುವರಾಜ್ ಜೈನ್",
                rider: "ಭಟ್ಕಳ ಪಾಂಡು",
                performance: "12:06"
            },
            {
                position: 2,
                team: "ಇರುವೈಲ್ ದೊಡ್ಡ ಗುತ್ತು ಜಗದೀಶ್ ಎಂ ಶೆಟ್ಟಿA",
                rider: "ತೆಕ್ಕಟ್ಟೆ ಸುಧೀರ್ ದೇವಾಡಿಗ",
                performance: "12:55"
            }
        ]
    },

    {
        category: "ಹಗ್ಗ ಹಿರಿಯ",
        englishCategory: "Rope Senior",
        pairs: 12,
        winners: [
            {
                position: 1,
                team: "ಕೊಳಕೆ ಇರ್ವತ್ತೂರು ಭಾಸ್ಕರ್ ಸುಬ್ಬಯ್ಯ ಕೋಟ್ಯಾನ್",
                rider: "ಕಕ್ಕೆಪದವು ಪೆಂರ್ಗಾಲು ಕೃತಿಕ್ ಗೌಡ",
                performance: "11:62"
            },
            {
                position: 2,
                team: "ಕೊಳಚೂರು ಕೊಂಡ್ಯೊಟ್ಟು ಸುಕುಮಾರ್ ಶೆಟ್ಟಿA",
                rider: "ಮಂಗಲ್ಪಾಡಿ ರಕ್ಷಿತ್ ಶೆಟ್ಟಿ",
                performance: "11:94"
            }
        ]
    },

    {
        category: "ನೇಗಿಲು ಹಿರಿಯ",
        englishCategory: "Plough Senior",
        pairs: 29,
        winners: [
            {
                position: 1,
                team: "ಬೋಳದ ಗುತ್ತು ಸತೀಶ್ ಶೆಟ್ಟಿA",
                rider: "ಮಂಗಲ್ಪಾಡಿ ರಕ್ಷಿತ್ ಶೆಟ್ಟಿ",
                performance: "11:89"
            },
            {
                position: 2,
                team: "ಮಿಯಾರ್ ಬೋರ್ಕಟ್ಟೆ ಅನುಗ್ರಹ ಪ್ರಥಮ ಪ್ರಭಾಕರ ಶೆಟ್ಟಿ",
                rider: "ಪಡು ಸಾಂತೂರು ಪೃಥ್ವಿರಾಜ್ ಪೂಜಾರಿ",
                performance: "12:01"
            }
        ]
    },

    {
        category: "ಹಗ್ಗ ಕಿರಿಯ",
        englishCategory: "Rope Junior",
        pairs: 40,
        winners: [
            {
                position: 1,
                team: "ಪೆರಾಡಿ ಪಂಬದೊಟ್ಟು ದಯಾನಂದ ಪೂಜಾರಿB",
                rider: "ಮಂಗಲ್ಪಾಡಿ ರಕ್ಷಿತ್ ಶೆಟ್ಟಿ",
                performance: "11:72"
            },
            {
                position: 2,
                team: "ಪದವು ಕಾನಡ್ಕ ಫ್ಲೇವಿ ಡಿಸೋಜ",
                rider: "ಕಾವೂರುದೋಟ ಸುದರ್ಶನ್",
                performance: "11:99"
            }
        ]
    },

    {
        category: "ನೇಗಿಲು ಕಿರಿಯ",
        englishCategory: "Plough Junior",
        pairs: 87,
        winners: [
            {
                position: 1,
                team: "ಉಳೆಪಾಡಿ ಪುಲ್ಲೋಡಿ ಬೀಡು ಉದಯ ಶೆಟ್ಟಿB",
                rider: "ಬಾರಾಡಿ ನತೇಶ್ ಸಫಲಿಗ",
                performance: "11:59"
            },
            {
                position: 2,
                team: "ಉಳೆಪಾಡಿ ಪುಲ್ಲೋಡಿ ಬೀಡು ಉದಯ ಶೆಟ್ಟಿA",
                rider: "ಸೂರಾಲ್ ಗುಂಡಿಬೈಲ್ ಪ್ರದೀಪ್ ನಾಯಕ್",
                performance: "11:73"
            }
        ]
    }

];


/* HTML SAFETY */

function sanoorEscapeHTML(value) {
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

function sanoorGetMedal(position) {
    return position === 1 ? "🥇" : "🥈";
}


/* RENDER WINNER TABLE */

function renderSanoorResults() {

    const tableBody = document.getElementById("winnerTableBody");

    if (!tableBody) return;

    let tableHTML = "";

    sanoorResults.forEach(category => {

        category.winners.forEach((winner, index) => {

            const rowClass = winner.position === 1
                ? "first-place-row"
                : "second-place-row";

            const categoryCell = index === 0
                ? `
                    <td class="category-cell" rowspan="${category.winners.length}">
                        <span data-en="${sanoorEscapeHTML(category.englishCategory)}"
                              data-kn="${sanoorEscapeHTML(category.category)}">
                            ${sanoorEscapeHTML(category.category)}
                        </span>

                        <span class="category-pairs">
                            <span data-en="${category.pairs} ${category.pairs === 1 ? "PAIR" : "PAIRS"}"
                                  data-kn="${category.pairs} ಜೋಡಿ">
                                ${category.pairs} ಜೋಡಿ
                            </span>
                        </span>
                    </td>
                `
                : "";

            const performance = `
                ${sanoorEscapeHTML(winner.performance)}
                <span data-en=" sec" data-kn=" ಸೆಕೆಂಡ್"> ಸೆಕೆಂಡ್</span>
            `;

            tableHTML += `
                <tr class="${rowClass} ${index === 0 ? "category-start" : ""}">

                    <td class="place-cell">
                        <span class="medal">
                            ${sanoorGetMedal(winner.position)}
                        </span>
                    </td>

                    ${categoryCell}

                    <td>
                        <span class="team-name">
                            ${sanoorEscapeHTML(winner.team)}
                        </span>

                        <span class="rider-name">
                            <span data-en="Rider: " data-kn="ಓಡಿಸುವವರು: ">
                                ಓಡಿಸುವವರು:
                            </span>
                            ${sanoorEscapeHTML(winner.rider)}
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
    renderSanoorResults();
});
