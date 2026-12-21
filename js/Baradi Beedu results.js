
// =====================================================
// KAMBULA - BARADI BEEDU KAMBALA 2026
// Event: 40ನೇ ವರ್ಷದ ಬಾರಾಡಿ ಬೀಡು "ಸೂರ್ಯ-ಚಂದ್ರ"
// Date: 12 December 2026
// Total Pairs: 167
// =====================================================

const baradiResults = [

    // ================= CROSS PLANK =================

    {
        category: "ಅಡ್ಡ ಹಲಗೆ",
        englishCategory: "Cross Plank",
        pairs: 8,
        winners: [
            {
                position: 1,
                team: "ಇರುವೈಲ್ ದೊಡ್ಡ ಗುತ್ತು ಜಗದೀಶ್ ಎಂ ಶೆಟ್ಟಿA",
                rider: "ತೆಕ್ಕಟ್ಟೆ ಸುಧೀರ್ ದೇವಾಡಿಗ",
                performance: "11:85"
            },
            {
                position: 2,
                team: "ಬೋಳಾರ ತ್ರಿಶಾಲ್ ಕೆ ಪೂಜಾರಿ",
                rider: "ಭಟ್ಕಳ ಹರೀಶ್ ನಾಯಕ",
                performance: "12:33"
            }
        ]
    },

    // ================= ROPE SENIOR =================

    {
        category: "ಹಗ್ಗ ಹಿರಿಯ",
        englishCategory: "Rope Senior",
        pairs: 13,
        winners: [
            {
                position: 1,
                team: "ಕೊಳಚೂರು ಕೊಂಡ್ಯೊಟ್ಟು ಸುಕುಮಾರ್ ಶೆಟ್ಟಿA",
                rider: "ಮಂಗಲ್ಪಾಡಿ ರಕ್ಷಿತ್ ಶೆಟ್ಟಿ",
                performance: "11:68"
            },
            {
                position: 2,
                team: "ಕೊಳಚೂರು ಕೊಂಡ್ಯೊಟ್ಟು ಸುಕುಮಾರ್ ಶೆಟ್ಟಿB",
                rider: "ಬೈಂದೂರು ವಿವೇಕ್ ಪೂಜಾರಿ",
                performance: "12:18"
            }
        ]
    },

    // ================= PLOUGH SENIOR =================

    {
        category: "ನೇಗಿಲು ಹಿರಿಯ",
        englishCategory: "Plough Senior",
        pairs: 30,
        winners: [
            {
                position: 1,
                team: "ಮಾಳ ಆನಂದ ನಿಲಯ ಸಿದ್ಧಿ ಶೇಖರ್ ಆನಂದ ಶೆಟ್ಟಿA",
                rider: "ಕಕ್ಕೆಪದವು ಪೆಂರ್ಗಾಲು ಕೃತಿಕ್ ಗೌಡ",
                performance: "11:34"
            },
            {
                position: 2,
                team: "ಕಾರ್ಕಳ ಗಾಂಧಿ ಮೈದಾನ ಪ್ರವೀಣ್ ದೇವಾಡಿಗB",
                rider: "ಬೈಂದೂರು ವಿಶ್ವನಾಥ ದೇವಾಡಿಗ",
                performance: "11:55"
            }
        ]
    },

    // ================= ROPE JUNIOR =================

    {
        category: "ಹಗ್ಗ ಕಿರಿಯ",
        englishCategory: "Rope Junior",
        pairs: 25,
        winners: [
            {
                position: 1,
                team: "ಯೆಂಬತ್ತು ಬಡಗಬೆಟ್ಟು ಕಲ್ಲಾಪಾಪು ಶ್ರೀಕಾ ಸಂದೀಪ್ ಶೆಟ್ಟಿB",
                rider: "ಪಡು ಸಾಂತೂರು ಪೃಥ್ವಿರಾಜ್ ಪೂಜಾರಿ",
                performance: "11:71"
            },
            {
                position: 2,
                team: "ಬೆಳುವಾಯಿ ಪೆರೋಡಿ ಪುತ್ತಿಗೆ ಗುತ್ತು ನರಸಿಂಹ ಕೆ ಶೆಟ್ಟಿB",
                rider: "ಮಂಗಲ್ಪಾಡಿ ರಕ್ಷಿತ್ ಶೆಟ್ಟಿ",
                performance: "14:07"
            }
        ]
    },

    // ================= PLOUGH JUNIOR =================

    {
        category: "ನೇಗಿಲು ಕಿರಿಯ",
        englishCategory: "Plough Junior",
        pairs: 85,
        winners: [
            {
                position: 1,
                team: "ಮುನಿಯಾಲು ಉದಯ್ ಕುಮಾರ್ ಶೆಟ್ಟಿB",
                rider: "ಮಂದಾರ್ತಿ ಶೇರೂರು ಭರತ್ ನಾಯ್ಕ್",
                performance: "11:46"
            },
            {
                position: 2,
                team: "ಪಡು ಸಾಂತೂರು ಕಲ್ಯಾಣಿ ನಿವಾಸ ಅಶೋಕ್ ಪೂಜಾರಿ",
                rider: "ಪಡು ಸಾಂತೂರು ಪೃಥ್ವಿರಾಜ್ ಪೂಜಾರಿ",
                performance: "11:76"
            }
        ]
    }

];


// =====================================================
// RENDER BARADI RESULTS
// =====================================================

document.addEventListener("DOMContentLoaded", () => {

    const winnerTableBody = document.getElementById("winnerTableBody");

    if (!winnerTableBody) return;

    function escapeHTML(value) {
        return String(value ?? "").replace(/[&<>"']/g, char => ({
            "&": "&amp;",
            "<": "&lt;",
            ">": "&gt;",
            '"': "&quot;",
            "'": "&#039;"
        })[char]);
    }

    let html = "";

    baradiResults.forEach(category => {

        category.winners.forEach((winner, index) => {

            const medal = winner.position === 1 ? "🥇" : "🥈";

            const rowClass = winner.position === 1
                ? "first-place-row"
                : "second-place-row";

            html += `
                <tr class="${rowClass}">

                    ${index === 0 ? `
                        <td class="category-cell" rowspan="${category.winners.length}">
                            <span data-en="${escapeHTML(category.englishCategory)}"
                                  data-kn="${escapeHTML(category.category)}">
                                ${escapeHTML(category.category)}
                            </span>
                            <small>${category.pairs} ಜೋಡಿ</small>
                        </td>
                    ` : ""}

                    <td class="place-cell">${medal}</td>

                    <td class="team-name">
                        <span>${escapeHTML(winner.team)}</span>
                        <div class="rider-name">
                            ಓಡಿಸುವವರು: ${escapeHTML(winner.rider)}
                        </div>
                    </td>

                    <td class="performance-value">
                        ${escapeHTML(winner.performance)}
                        <small>ಸೆಕೆಂಡ್</small>
                    </td>

                </tr>
            `;

        });

    });

    winnerTableBody.innerHTML = html;

});
