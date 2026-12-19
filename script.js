
/* ==========================================
   DIE VERLORENE MINE
   Rätsel, Lösungen und Spielsteuerung
========================================== */


/* ==========================================
   1. HIER KANNST DU DIE RÄTSEL BEARBEITEN
========================================== */

const riddles = [

    {
        title: "Der alte Funkspruch",
        category: "Station 01 · Geheimschrift",

        description:
            "Du findest eine alte Steintafel. Darauf steht eine Nachricht, deren Buchstaben alle um denselben Wert verschoben wurden.\n\n" +
            "Eine kleine Notiz daneben verrät: Jeder Buchstabe muss drei Stellen im Alphabet zurückgeschoben werden.\n\n" +
            "Was steht auf der Tafel?",

        content:
            "WKH GRRU LV RSHQ",

        answers: [
            "THE DOOR IS OPEN"
        ],

        hints: [
            "Die Nachricht wurde mit einer Caesar-Verschlüsselung verändert.",
            "Du musst jeden Buchstaben drei Stellen im Alphabet zurücksetzen.",
            "W wird zu T, K wird zu H und H wird zu E. Die Nachricht beginnt mit THE."
        ]
    },


    {
        title: "Die Zahlen der Mine",
        category: "Station 02 · Zahlenrätsel",

        description:
            "Vor dir befindet sich ein steinernes Zahlenschloss.\n\n" +
            "Die Zahlenfolge scheint zunächst zufällig zu sein. Doch die Abstände zwischen den Zahlen folgen einer eigenen Regel.\n\n" +
            "Finde die nächste Zahl.",

        content:
            "2  –  6  –  15  –  31  –  56  –  ?",

        answers: [
            "92"
        ],

        hints: [
            "Betrachte nicht nur die Zahlen selbst, sondern berechne die Abstände zwischen ihnen.",
            "Die Abstände bilden eine Folge aus Quadratzahlen.",
            "Die Abstände sind 4, 9, 16, 25. Als Nächstes kommt 36. Addiere 36 zur letzten Zahl."
        ]
    },


    {
        title: "Die vergessene Steintafel",
        category: "Station 03 · Koordinaten",

        description:
            "Eine alte Steintafel enthält vier versteckte Buchstaben.\n\n" +
            "Die Zahlen darunter sind Koordinaten. Die erste Zahl bezeichnet die Zeile, die zweite die Spalte.\n\n" +
            "Lies die vier markierten Positionen der Reihe nach.",

        content:
            "C   X   X   X\n" +
            "X   X   A   X\n" +
            "X   V   X   X\n" +
            "X   X   X   E\n\n" +
            "(1,1) → (2,3) → (3,2) → (4,4)",

        answers: [
            "CAVE"
        ],

        hints: [
            "Du musst die Koordinaten auf das Buchstabenfeld übertragen.",
            "Die erste Zahl gibt die Zeile an, die zweite die Spalte.",
            "Die vier Buchstaben sind C, A, V und E."
        ]
    },


    {
        title: "Die vier Abenteurer",
        category: "Station 04 · Logikrätsel",

        description:
            "Vier Abenteurer haben die Mine betreten. Jeder besitzt genau einen Gegenstand. Kein Gegenstand kommt doppelt vor.\n\n" +
            "Du musst herausfinden, wer den Schlüssel trägt.",

        content:
            "ABENTEURER:\n" +
            "Ada · Ben · Cora · Dax\n\n" +
            "GEGENSTÄNDE:\n" +
            "Seil · Fackel · Schlüssel · Karte\n\n" +
            "HINWEISE:\n\n" +
            "1. Cora steht ganz links.\n" +
            "2. Ben steht ganz rechts.\n" +
            "3. Ada steht direkt rechts neben Cora.\n" +
            "4. Der Besitzer des Schlüssels steht direkt links neben Ben.\n\n" +
            "Wer besitzt den Schlüssel?",

        answers: [
            "DAX"
        ],

        hints: [
            "Ordne zunächst die vier Personen von links nach rechts.",
            "Cora steht auf Position 1, Ben auf Position 4 und Ada direkt neben Cora.",
            "Dax steht auf Position 3. Genau dort steht laut Hinweis auch der Besitzer des Schlüssels."
        ]
    },


    {
        title: "Das Signal der Tiefe",
        category: "Station 05 · Morsecode",

        description:
            "Ein altes Funkgerät wurde zwischen den Felsen gefunden. Es hat eine Nachricht empfangen.\n\n" +
            "Die Nachricht wurde im internationalen Morsealphabet übertragen. Jeder Schrägstrich trennt einen Buchstaben.\n\n" +
            "Entschlüssele die Nachricht.",

        content:
            ".... / --- / .-.. / -..",

        answers: [
            "HOLD"
        ],

        hints: [
            "Du benötigst das internationale Morsealphabet.",
            "Übersetze jeden Abschnitt zwischen zwei Schrägstrichen einzeln.",
            ".... = H, --- = O, .-.. = L und -.. = D."
        ]
    },


    {
        title: "Die vergessene Karte",
        category: "Station 06 · Entschlüsselung",

        description:
            "Du findest drei verschlüsselte Wörter auf einer alten Karte.\n\n" +
            "Jeder Buchstabe wurde im Alphabet um genau eine Stelle nach vorne verschoben.\n\n" +
            "Schiebe jeden Buchstaben eine Stelle zurück und setze die drei Wörter zusammen.",

        content:
            "UIF   /   MBTU   /   EPPS",

        answers: [
            "THE LAST DOOR"
        ],

        hints: [
            "Bei einer Verschiebung um eine Stelle wird aus B ein A und aus C ein B.",
            "Entschlüssele jedes Wort einzeln.",
            "Die Wörter lauten THE, LAST und DOOR."
        ]
    },


    {
        title: "Das letzte Tor",
        category: "Station 07 · Finale",

        description:
            "Du stehst vor dem letzten Tor der Mine.\n\n" +
            "Alle bisherigen Hinweise waren notwendig, um hierher zu gelangen.\n\n" +
            "Die Inschriften aus der Mine ergeben zusammen eine letzte Anweisung.\n\n" +
            "Was musst du tun?",

        content:
            "THE DOOR IS OPEN\n\n" +
            "HOLD\n\n" +
            "THE LAST DOOR\n\n" +
            "Die Tür ist offen.\n" +
            "Das letzte Tor wartet.\n" +
            "Was ist die gesuchte Anweisung?",

        answers: [
            "OPEN THE LAST DOOR"
        ],

        hints: [
            "Die erste Nachricht verrät dir den Zustand der Tür.",
            "Die sechste Station nennt dir das letzte Tor. Verbinde die Hinweise.",
            "Die Anweisung lautet: OPEN THE LAST DOOR."
        ]
    }

];


/* ==========================================
   2. GESCHENK – HIER SPÄTER ÄNDERN
========================================== */

const giftSettings = {

    message:
        "Du hast den Schatz der Mine gefunden. Aber es wartet noch eine Überraschung auf dich.",

    revealTitle:
        "GLÜCKWUNSCH!",

    revealText:
        "Du hast es geschafft! Hier kannst du später den Namen deines Spiels und deine persönliche Geschenk-Nachricht eintragen."

};


/* ==========================================
   3. ELEMENTE DER WEBSITE
========================================== */

const home = document.getElementById("home");
const mapScreen = document.getElementById("mapScreen");
const riddleScreen = document.getElementById("riddleScreen");
const finalScreen = document.getElementById("finalScreen");

const startButton = document.getElementById("startButton");
const mapButton = document.getElementById("mapButton");

const stationList = document.getElementById("stationList");

const stationNumber = document.getElementById("stationNumber");
const riddleTitle = document.getElementById("riddleTitle");
const riddleCategory = document.getElementById("riddleCategory");

const riddleDescription =
    document.getElementById("riddleDescription");

const riddleContent =
    document.getElementById("riddleContent");

const answerInput = document.getElementById("answerInput");
const checkButton = document.getElementById("checkButton");
const feedback = document.getElementById("feedback");

const hintButton = document.getElementById("hintButton");
const hintCounter = document.getElementById("hintCounter");
const hintList = document.getElementById("hintList");

const progressFill = document.getElementById("progressFill");
const mapProgressText =
    document.getElementById("mapProgressText");

const giftMessage = document.getElementById("giftMessage");
const revealButton = document.getElementById("revealButton");
const giftContent = document.getElementById("giftContent");
const resetButton = document.getElementById("resetButton");


/* ==========================================
   4. SPIELSTAND
========================================== */

const SAVE_KEY = "lostMineProgress_v2";

let unlockedLevel = 0;
let currentLevel = 0;
let usedHints = 0;

function loadProgress() {

    try {

        const saved = Number(
            localStorage.getItem(SAVE_KEY)
        );

        if (Number.isInteger(saved) &&
            saved >= 0 &&
            saved <= riddles.length) {

            unlockedLevel = saved;

        }

    } catch (error) {

        unlockedLevel = 0;

    }

}

function saveProgress() {

    try {

        localStorage.setItem(
            SAVE_KEY,
            String(unlockedLevel)
        );

    } catch (error) {

        console.warn("Fortschritt konnte nicht gespeichert werden.");

    }

}

loadProgress();


/* ==========================================
   5. BILDSCHIRMWECHSEL
========================================== */

function showScreen(screen) {

    home.classList.add("hidden");
    mapScreen.classList.add("hidden");
    riddleScreen.classList.add("hidden");
    finalScreen.classList.add("hidden");

    screen.classList.remove("hidden");

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });

}


/* ==========================================
   6. START
========================================== */

startButton.addEventListener("click", () => {

    showMap();

});


/* ==========================================
   7. EXPEDITIONSKARTE
========================================== */

function showMap() {

    showScreen(mapScreen);

    renderMap();

}

function renderMap() {

    stationList.innerHTML = "";

    const completed = unlockedLevel;

    mapProgressText.textContent =
        `${completed} / ${riddles.length}`;

    progressFill.style.width =
        `${completed / riddles.length * 100}%`;


    riddles.forEach((riddle, index) => {

        const button = document.createElement("button");

        button.className = "station-button";

        const unlocked = index <= unlockedLevel;

        button.disabled = !unlocked;

        let icon = "🔒";
        let status = "Noch verschlossen";

        if (index < unlockedLevel) {

            icon = "✓";
            status = "Abgeschlossen";

        } else if (index === unlockedLevel) {

            icon = "⛏";
            status = "Bereit zum Erkunden";

        }

        button.innerHTML = `
            <span class="station-icon">${icon}</span>

            <span class="station-info">
                <strong>Station ${String(index + 1).padStart(2, "0")}</strong>
                <small>${riddle.title}</small>
                <small>${status}</small>
            </span>
        `;

        if (unlocked) {

            button.addEventListener("click", () => {

                openRiddle(index);

            });

        }

        stationList.appendChild(button);

    });

}


/* ==========================================
   8. RÄTSEL ÖFFNEN
========================================== */

function openRiddle(index) {

    if (index > unlockedLevel ||
        index < 0 ||
        index >= riddles.length) {

        return;

    }

    if (unlockedLevel >= riddles.length) {

        showFinal();
        return;

    }

    currentLevel = index;
    usedHints = 0;

    const riddle = riddles[currentLevel];

    showScreen(riddleScreen);

    stationNumber.textContent =
        `STATION ${String(index + 1).padStart(2, "0")} / 07`;

    riddleCategory.textContent = riddle.category;
    riddleTitle.textContent = riddle.title;

    riddleDescription.textContent =
        riddle.description;

    riddleContent.textContent =
        riddle.content;

    answerInput.value = "";

    feedback.textContent = "";
    hintList.innerHTML = "";

    hintCounter.textContent = "0 / 3";

    hintButton.disabled = false;
    hintButton.textContent = "HINWEIS ANZEIGEN";

    answerInput.focus();

}


/* ==========================================
   9. ANTWORTEN ÜBERPRÜFEN
========================================== */

function normalizeAnswer(value) {

    return value
        .normalize("NFD")
        .replace(/[\u0300-\u036f]/g, "")
        .toUpperCase()
        .replace(/[^A-Z0-9]/g, "");

}

function checkAnswer() {

    const entered = normalizeAnswer(answerInput.value);

    if (!entered) {

        feedback.textContent =
            "Du musst zuerst eine Antwort eingeben.";

        feedback.style.color = "var(--red)";

        return;

    }

    const riddle = riddles[currentLevel];

    const correct = riddle.answers.some(answer => {

        return normalizeAnswer(answer) === entered;

    });

    if (correct) {

        feedback.textContent =
            "✓ RICHTIG! Die nächste Station wurde freigeschaltet.";

        feedback.style.color = "var(--green)";

        checkButton.disabled = true;

        unlockedLevel = Math.max(
            unlockedLevel,
            currentLevel + 1
        );

        saveProgress();

        setTimeout(() => {

            if (unlockedLevel >= riddles.length) {

                showFinal();

            } else {

                showMap();

            }

        }, 1200);

    } else {

        feedback.textContent =
            "Leider falsch. Die Mine gibt dieses Geheimnis nicht so leicht preis.";

        feedback.style.color = "var(--red)";

        answerInput.focus();

    }

}

checkButton.addEventListener("click", checkAnswer);

answerInput.addEventListener("keydown", event => {

    if (event.key === "Enter") {

        checkAnswer();

    }

});


/* ==========================================
   10. HINWEISSYSTEM
========================================== */

hintButton.addEventListener("click", () => {

    const hints = riddles[currentLevel].hints;

    if (usedHints >= hints.length) {

        return;

    }

    usedHints++;

    const hint = document.createElement("div");

    hint.className = "hint-item";

    const hintTitle = document.createElement("strong");

    hintTitle.textContent =
        `Hinweis ${usedHints}: `;

    const hintText = document.createElement("span");

    hintText.textContent = hints[usedHints - 1];

    hint.appendChild(hintTitle);
    hint.appendChild(hintText);

    hintList.appendChild(hint);

    hintCounter.textContent =
        `${usedHints} / 3`;

    if (usedHints === 3) {

        hintButton.disabled = true;

        hintButton.textContent =
            "ALLE HINWEISE ANGEZEIGT";

    }

});


/* ==========================================
   11. ZURÜCK ZUR KARTE
========================================== */

mapButton.addEventListener("click", () => {

    showMap();

});


/* ==========================================
   12. FINALE
========================================== */

function showFinal() {

    showScreen(finalScreen);

    giftMessage.textContent =
        giftSettings.message;

    giftContent.querySelector("h3").textContent =
        giftSettings.revealTitle;

    giftContent.querySelector("p").textContent =
        giftSettings.revealText;

}


/* ==========================================
   13. GESCHENK ENTHÜLLEN
========================================== */

revealButton.addEventListener("click", () => {

    giftContent.classList.remove("hidden");

    revealButton.classList.add("hidden");

});


/* ==========================================
   14. EXPEDITION ZURÜCKSETZEN
========================================== */

resetButton.addEventListener("click", () => {

    const confirmed = confirm(
        "Möchtest du wirklich die gesamte Expedition zurücksetzen?"
    );

    if (!confirmed) {

        return;

    }

    unlockedLevel = 0;
    currentLevel = 0;
    usedHints = 0;

    try {

        localStorage.removeItem(SAVE_KEY);

    } catch (error) {

        console.warn("Spielstand konnte nicht gelöscht werden.");

    }

    giftContent.classList.add("hidden");
    revealButton.classList.remove("hidden");

    showScreen(home);

});


/* ==========================================
   15. ENDE
========================================== */

