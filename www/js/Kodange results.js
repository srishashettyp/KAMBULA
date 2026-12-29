
/* =====================================================
   KAMBULA - kodange KODANGE 2026 RESULTS
   ===================================================== */

const kodangeResults = [

    {
        category: "ಕನೆ ಹಲಗೆ",
        englishCategory: "Water Splash",
        pairs: 5,
        winners: [
            {
                position: 1,
                team: "ವಾಮಂಜೂರು ತಿರುವೈಲುಗುತ್ತು ಅಭಿಷೇಕ್ ನವೀನ್ಚಂದ್ರ ಆಳ್ವ",
                rider: "ಬೈಂದೂರು ಭಾಸ್ಕರ ದೇವಾಡಿಗ",
                performance: "6.5 ಕೋಲು"
            }
        ]
    },

    {
        category: "ಅಡ್ಡ ಹಲಗೆ",
        englishCategory: "Cross Plank",
        pairs: 10,
        winners: [
            {
                position: 1,
                team: "ಇರುವೈಲ್ ದೊಡ್ಡಗುತ್ತು ಜಗದೀಶ್ ಎಮ್ ಶೆಟ್ಟಿ",
                rider: "ತೆಕ್ಕಟ್ಟೆ ಸುಧೀರ್ ದೇವಾಡಿಗ",
                performance: "12.10"
            },
            {
                position: 2,
                team: "ನಾರಾವಿ ಯುವರಾಜ್ ಜೈನ್",
                rider: "ಭಟ್ಕಳ ಪಾಂಡು",
                performance: "12.50"
            }
        ]
    },

    {
        category: "ಹಗ್ಗ ಹಿರಿಯ",
        englishCategory: "Rope Senior",
        pairs: 13,
        winners: [
            {
                position: 1,
                team: "ನಂದಳಿಕೆ ಶ್ರೀಕಾಂತ್ ಭಟ್ ಬಿ",
                rider: "ಬಂಬ್ರಾಣಬೈಲು ವಂದಿತ್ ಶೆಟ್ಟಿ",
                performance: "11.59"
            },
            {
                position: 2,
                team: "ಕೊಳಕೆ ಇರ್ವತ್ತೂರು ಭಾಸ್ಕರ ಎಸ್ ಕೋಟ್ಯಾನ್",
                rider: "ಕಕ್ಕಪದವು ಪೆಂರ್ಗಾಲು ಕೃತಿಕ್ ಗೌಡ",
                performance: "12.05"
            }
        ]
    },

    {
        category: "ಹಗ್ಗ ಕಿರಿಯ",
        englishCategory: "Rope Junior",
        pairs: 22,
        winners: [
            {
                position: 1,
                team: "80 ಬಡಗಬೆಟ್ಟು ಕಲ್ಲಪಾಪು ಶೀಕ ಸಂದೀಪ್ ಶೆಟ್ಟಿ ಬಿ",
                rider: "ಪಡು ಸಾಂತೂರು ಪೃಥ್ವಿರಾಜ್ ಪೂಜಾರಿ",
                performance: "12.13"
            },
            {
                position: 2,
                team: "ಎರ್ಮಾಳ್ ರೋಹಿತ್ ಹೆಗ್ಡೆ",
                rider: "ಮಿಜಾರು ಅಶ್ವಥಪುರ ಶೀನಿವಾಸ ಗೌಡ",
                performance: "12.25"
            }
        ]
    },

    {
        category: "ನೇಗಿಲು ಹಿರಿಯ",
        englishCategory: "Plough Senior",
        pairs: 28,
        winners: [
            {
                position: 1,
                team: "ಬೋಳದಗುತ್ತು ಸತೀಶ್ ಶೆಟ್ಟಿ ಎ",
                rider: "ಮಂಗಲ್ಪಾಡಿ ರಕ್ಷಿತ್ ಶೆಟ್ಟಿ",
                performance: "11.63"
            },
            {
                position: 2,
                team: "ಮಾಣಿ ನಾಗರಾಜ್ ಶೆಟ್ಟಿ ಎ",
                rider: "ಬಜಗೋಳಿ ಜೋಗಿಬೆಟ್ಟು ನಿಶಾಂತ್ ಶೆಟ್ಟಿ",
                performance: "11.76"
            }
        ]
    },

    {
        category: "ನೇಗಿಲು ಕಿರಿಯ",
        englishCategory: "Plough Junior",
        pairs: 50,
        winners: [
            {
                position: 1,
                team: "ಮುನಿಯಾಲು ಉದಯ್ ಕುಮಾರ್ ಶೆಟ್ಟಿ ಎ",
                rider: "ಮಂದಾರ್ತಿ ಭರತ್ ನಾಯ್ಕ್",
                performance: "11.47"
            },
            {
                position: 2,
                team: "ಉಳೆಪಾಡಿ ಪುಲ್ಲೋಡಿಬೀಡು ಉದಯ ಶೆಟ್ಟಿ ಬಿ",
                rider: "ಸೂರಾಲ್ ಪ್ರದೀಪ್ ನಾಯ್ಕ್",
                performance: "11.56"
            }
        ]
    }

];


/* HTML SAFETY */

function kodangeEscapeHTML(value) {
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

function kodangeGetMedal(position) {
    return position === 1 ? "🥇" : "🥈";
}


/* RENDER WINNER TABLE */

function renderkodangeResults() {

    const tableBody = document.getElementById("winnerTableBody");

    if (!tableBody) return;

    let tableHTML = "";

    kodangeResults.forEach(category => {

        category.winners.forEach((winner, index) => {

            const rowClass = winner.position === 1
                ? "first-place-row"
                : "second-place-row";

            const categoryCell = index === 0
                ? `
                    <td class="category-cell" rowspan="${category.winners.length}">
                        <span data-en="${kodangeEscapeHTML(category.englishCategory)}"
                              data-kn="${kodangeEscapeHTML(category.category)}">
                            ${kodangeEscapeHTML(category.category)}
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

            const performance = `
                ${kodangeEscapeHTML(winner.performance)}
                ${winner.performance.includes("ಕೋಲು") ? "" : '<span data-en=" sec" data-kn=" ಸೆಕೆಂಡ್"> ಸೆಕೆಂಡ್</span>'}
            `;

            tableHTML += `
                <tr class="${rowClass} ${index === 0 ? "category-start" : ""}">

                    <td class="place-cell">
                        <span class="medal">
                            ${kodangeGetMedal(winner.position)}
                        </span>
                    </td>

                    ${categoryCell}

                    <td>
                        <span class="team-name">
                            ${kodangeEscapeHTML(winner.team)}
                        </span>

                        <span class="rider-name">
                            <span data-en="Rider: " data-kn="ಹಲಗೆ ಮುಟ್ಟಿದವರು: ">
                                ಹಲಗೆ ಮುಟ್ಟಿದವರು:
                            </span>
                            ${kodangeEscapeHTML(winner.rider)}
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
    renderkodangeResults();
});
