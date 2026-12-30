import { db } from "./firebase.js";

import {
    doc,
    onSnapshot
} from "https://www.gstatic.com/firebasejs/13.5.1/firebase-firestore.js";


document.addEventListener("DOMContentLoaded", function () {

    const eventName = document.getElementById("liveEventName");
    const category = document.getElementById("liveCategory");
    const teamA = document.getElementById("liveTeamA");
    const teamB = document.getElementById("liveTeamB");
    const message = document.getElementById("liveMessage");

    const raceNumber = document.querySelector(
        ".live-race-number"
    );

    const liveDocument = doc(db, "live", "current");


    onSnapshot(liveDocument, function (snapshot) {

        if (!snapshot.exists()) {
            eventName.textContent = "No Active Event";
            category.textContent = "Race details will appear here";
            teamA.textContent = "Waiting...";
            teamB.textContent = "Waiting...";
            message.textContent = "Waiting for the next race update...";
            raceNumber.textContent = "AWAITING UPDATE";
            return;
        }

        const data = snapshot.data();

        eventName.textContent = data.eventName || "Kambala Event";
        category.textContent = data.category || "";
        teamA.textContent = data.teamA || "Waiting...";
        teamB.textContent = data.teamB || "Waiting...";
        message.textContent = data.message || "";

        raceNumber.textContent = data.raceNumber
            ? "RACE " + data.raceNumber
            : "LIVE UPDATE";

    }, function (error) {

        console.error("Kambala Live error:", error);
        message.textContent = "Unable to load live updates.";

    });

});