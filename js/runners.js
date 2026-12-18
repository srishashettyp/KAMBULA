
/* =====================================================
   KAMBULA - RUNNER NAME DIRECTORY
   Purpose: Combine spelling variations of runner names
   ===================================================== */

const runnerDirectory = [

    /* BAMBRAANABAILU VANDITH SHETTY */

    {
        name: "ಬಂಬ್ರಾಣಬೈಲು ವಂದಿತ್ ಶೆಟ್ಟಿ",
        aliases: [
            "ಬಂಬ್ರಾಣ ಬೈಲು ವಂದಿತ್ ಶೆಟ್ಟಿ",
            "ಬಂಬ್ರಾಣಬೈಲು ವಂದಿತ್ ಶೆಟ್ಟಿ"
        ]
    },


    /* KAKKAPADAVU PERNGALU KRITHIK GOWDA */

    {
        name: "ಕಕ್ಕೆಪದವು ಪೆಂರ್ಗಾಲು ಕೃತಿಕ್ ಗೌಡ",
        aliases: [
            "ಕಕ್ಕೆಪದವು ಪೆಂರ್ಗಾಲು ಕೃತಿಕ್ ಗೌಡ",
            "ಕಕ್ಕಪದವು ಪೆಂರ್ಗಾಲು ಕೃತಿಕ್ ಗೌಡ"
        ]
    },


    /* MIJAR ASHWATHAPURA SRINIVASA GOWDA */

    {
        name: "ಮಿಜಾರು ಅಶ್ವಥಪುರ ಶ್ರೀನಿವಾಸ ಗೌಡ",
        aliases: [
            "ಮಿಜಾರ್ ಅಶ್ವಥಪುರ ಶ್ರೀನಿವಾಸ ಗೌಡ",
            "ಮಿಜಾರು ಅಶ್ವಥಪುರ ಶೀನಿವಾಸ ಗೌಡ"
        ]
    },
    {
        name: "ಸೂರಾಲ್ ಗುಂಡಿಬೈಲ್ ಪ್ರದೀಪ್ ನಾಯಕ್",
        aliases: [
            "ಸೂರಾಲ್ ಗುಂಡಿಬೈಲ್ ಪ್ರದೀಪ್ ನಾಯಕ್",
            "ಸೂರಾಲ್ ಪ್ರದೀಪ್ ನಾಯ್ಕ್"
        ]
    },
     {
        name: "ಮಂದಾರ್ತಿ ಶೇರೂರು ಭರತ್ ನಾಯ್ಕ್",
        aliases: [
            "ಮಂದಾರ್ತಿ ಶೇರೂರು ಭರತ್ ನಾಯ್ಕ್",
            "ಮಂದಾರ್ತಿ ಭರತ್ ನಾಯ್ಕ್"
        ]
    }

];


/* NORMALIZE RUNNER NAME */

function normalizeRunnerName(name) {

    return String(name || "")
        .trim()
        .replace(/\s+/g, " ");
}


/* GET CANONICAL RUNNER NAME */

function getCanonicalRunnerName(runnerName) {

    const originalName = normalizeRunnerName(runnerName);

    const runner = runnerDirectory.find(person =>

        person.aliases.some(alias =>

            normalizeRunnerName(alias) === originalName

        )

    );

    return runner ? runner.name : originalName;
}
