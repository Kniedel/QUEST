

/* ==========================================
   DIE VERLORENE MINE
   Vollständige Spielsteuerung
========================================== */


/* ==========================================
   1. DIE SIEBEN RÄTSEL
   Hier kannst du Aufgaben bearbeiten.
========================================== */

const riddles = [

    // HÖHLENEINGANG 01

    {
        title: "Der alte Funkspruch",
        category: "Höhleneingang 01 · Geheimschrift",

        description:
            "Du entdeckst eine alte Steintafel. Darauf befindet sich eine Nachricht, deren Buchstaben verändert wurden.\n\n" +
            "Jeder Buchstabe wurde um dieselbe Anzahl an Stellen im Alphabet verschoben.\n\n" +
            "Finde heraus, wie die ursprüngliche Nachricht lautet.",

        content:
            "WKH GRRU LV RSHQ",

        answers: [
            "THE DOOR IS OPEN"
        ],

        hints: [
            "Die Nachricht wurde mit einer Caesar-Verschlüsselung verändert.",
            "Alle Buchstaben wurden um dieselbe Anzahl an Stellen im Alphabet verschoben.",
            "Probiere verschiedene Verschiebungen aus, bis eine sinnvolle Nachricht entsteht."
        ]
    },


    // HÖHLENEINGANG 02

    {
        title: "Die Zahlen der Mine",
        category: "Höhleneingang 02 · Zahlenrätsel",

        description:
            "Vor dir befindet sich ein steinernes Zahlenschloss.\n\n" +
            "Die Zahlenfolge scheint zunächst zufällig zu sein. Doch zwischen den Zahlen verbirgt sich ein Muster.\n\n" +
            "Finde die nächste Zahl.",

        content:
            "2  –  6  –  15  –  31  –  56  –  ?",

        answers: [
            "92"
        ],

        hints: [
            "Betrachte zuerst die Abstände zwischen den einzelnen Zahlen.",
            "Die Abstände haben etwas mit Quadratzahlen zu tun. Denk an 1², 2², 3², 4² und so weiter.",
            "Die Abstände sind 4, 9, 16, 25. Als Nächstes kommt 36. Addiere 36 zur letzten Zahl."
        ]
    },


    // HÖHLENEINGANG 03

    {
        title: "Die vergessene Steintafel",
        category: "Höhleneingang 03 · Koordinaten",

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
            "Die Zahlen geben Koordinaten innerhalb des Buchstabenfeldes an.",
            "Die erste Zahl gibt die Zeile an, die zweite die Spalte.",
            "Die vier Buchstaben sind C, A, V und E."
        ]
    },


    // HÖHLENEINGANG 04

    {
        title: "Die vier Abenteurer",
        category: "Höhleneingang 04 · Logikrätsel",

        description:
            "Vier Abenteurer haben die Mine betreten. Jeder besitzt genau einen Gegenstand. Kein Gegenstand kommt doppelt vor.\n\n" +
            "Finde heraus, wer den Schlüssel trägt.",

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


    // HÖHLENEINGANG 05

    {
        title: "Das Signal der Tiefe",
        category: "Höhleneingang 05 · Morsecode",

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


    // HÖHLENEINGANG 06

    {
        title: "Die vergessene Karte",
        category: "Höhleneingang 06 · Entschlüsselung",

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


    // DIE GROSSE STEINTÜR – STATION 07

    {
        title: "Die große Steintür",
        category: "Station 07 · Das letzte Rätsel",

        description:
            "Du hast sechs Höhleneingänge erkundet und ihre Geheimnisse entschlüsselt.\n\n" +
            "Vor dir steht jetzt eine gewaltige Steintür. Die Inschriften aus den vorherigen Höhlen scheinen zusammen eine letzte Anweisung zu ergeben.\n\n" +
            "Die Tür wartet. Was musst du tun?",

        content:
            "THE DOOR IS OPEN\n\n" +
            "HOLD\n\n" +
            "THE LAST DOOR\n\n" +
            "Die erste Nachricht verrät den Zustand.\n" +
            "Die sechste Nachricht nennt das Ziel.\n" +
            "Was ist die letzte Anweisung?",

        answers: [
            "OPEN THE LAST DOOR"
        ],

        hints: [
            "Die erste Nachricht verrät dir etwas über den Zustand der Tür.",
            "Die sechste Station nennt dir das letzte Tor. Verbinde die Hinweise.",
            "Die gesuchte Anweisung lautet OPEN THE LAST DOOR."
        ]
    }

];


/* ==========================================
   2. GESCHENK
   HIER SPÄTER DEINEN TEXT EINTRAGEN
========================================== */

const giftSettings = {

    message:
        "Du hast den Schatz der Mine gefunden. Aber es wartet noch eine Überraschung auf dich.",

    title:
        "GLÜCKWUNSCH!",

    text:
        "Du hast die Expedition gemeistert! Hier kommt deine Überraschung."

};


/* ==========================================
   3. HTML-ELEMENTE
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
const giftTitle = document.getElementById("giftTitle");
const giftText = document.getElementById("giftText");

const revealButton = document.getElementById("revealButton");
const giftContent = document.getElementById("giftContent");

const resetButton = document.getElementById("resetButton");


/* ==========================================
   4. SPIELSTAND
========================================== */

// Anzahl der bereits gelösten Stationen.
// 0 = noch nichts gelöst.
// 6 = alle Höhleneingänge gelöst.
// 7 = auch die große Steintür gelöst.

const SAVE_KEY = "lostMineProgress_v3";

let unlockedLevel = 0;
let currentLevel = 0;
let usedHints = 0;

let answerLocked = false;


/* ==========================================
   5. SPIELSTAND LADEN UND SPEICHERN
========================================== */

function loadProgress() {

    try {

        const saved = localStorage.getItem(SAVE_KEY);

        if (saved === null) {
            unlockedLevel = 0;
            return;
        }

        const value = Number(saved);

        if (
            Number.isInteger(value) &&
            value >= 0 &&
            value <= riddles.length
        ) {

            unlockedLevel = value;

        } else {

            unlockedLevel = 0;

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

        console.warn("Spielstand konnte nicht gespeichert werden.");

    }

}

loadProgress();


/* ==========================================
   6. BILDSCHIRMWECHSEL
========================================== */

function showScreen(screen) {

    const screens = [
        home,
        mapScreen,
        riddleScreen,
        finalScreen
    ];

    screens.forEach(item => {
        item.classList.add("hidden");
    });

    screen.classList.remove("hidden");

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });

}


/* ==========================================
   7. STARTSEITE
========================================== */

startButton.addEventListener("click", () => {

    showMap();

});


/* ==========================================
   8. HÖHLENEINGÄNGE ANZEIGEN
========================================== */

function showMap() {

    showScreen(mapScreen);

    renderMap();

}


function renderMap() {

    stationList.replaceChildren();

    const completed = unlockedLevel;

    mapProgressText.textContent =
        `${completed} / ${riddles.length}`;

    progressFill.style.width =
        `${completed / riddles.length * 100}%`;


    riddles.forEach((riddle, index) => {

        const button = document.createElement("button");

        button.className = "station-button";

        const unlocked = index <= unlockedLevel;
        const finished = index < unlockedLevel;
        const isFinalDoor = index === 6;

        if (isFinalDoor) {
            button.classList.add("final-door");
        }

        button.disabled = !unlocked;

        let icon;
        let status;

        if (finished) {

            icon = "✓";
            status = "Abgeschlossen";

        } else if (unlocked) {

            icon = isFinalDoor ? "🚪" : "⛏";
            status = isFinalDoor
                ? "Das letzte Tor wartet"
                : "Bereit zum Erkunden";

        } else {

            icon = "🔒";
            status = "Noch verschlossen";

        }


        const iconElement = document.createElement("span");
        iconElement.className = "station-icon";
        iconElement.textContent = icon;

        const infoElement = document.createElement("span");
        infoElement.className = "station-info";

        const titleElement = document.createElement("strong");

        titleElement.textContent = isFinalDoor
            ? "Die große Steintür"
            : `Höhleneingang ${String(index + 1).padStart(2, "0")}`;

        const subtitleElement = document.createElement("small");
        subtitleElement.textContent = riddle.title;

        const statusElement = document.createElement("small");
        statusElement.textContent = status;

        infoElement.append(
            titleElement,
            subtitleElement,
            statusElement
        );

        button.append(
            iconElement,
            infoElement
        );


        if (unlocked) {

            button.addEventListener("click", () => {
                openRiddle(index);
            });

        }

        stationList.appendChild(button);

    });

}


/* ==========================================
   9. RÄTSEL ÖFFNEN
========================================== */

function openRiddle(index) {

    if (
        index < 0 ||
        index >= riddles.length ||
        index > unlockedLevel
    ) {

        return;

    }

    currentLevel = index;
    usedHints = 0;
    answerLocked = false;

    const riddle = riddles[currentLevel];

    showScreen(riddleScreen);


    // Stationsüberschrift

    stationNumber.textContent = index === 6
        ? "DIE GROSSE STEINTÜR · 07 / 07"
        : `HÖHLENEINGANG ${String(index + 1).padStart(2, "0")}`;


    // Rätseltexte

    riddleCategory.textContent = riddle.category;
    riddleTitle.textContent = riddle.title;

    riddleDescription.textContent =
        riddle.description;

    riddleContent.textContent =
        riddle.content;


    // Eingabefeld zurücksetzen

    answerInput.value = "";

    answerInput.disabled = false;

    feedback.textContent = "";
    feedback.style.color = "";


    // WICHTIG:
    // Button bei jeder neuen Station aktivieren.

    checkButton.disabled = false;


    // Hinweise zurücksetzen

    hintList.replaceChildren();

    hintCounter.textContent = "0 / 3";

    hintButton.disabled = false;
    hintButton.textContent = "HINWEIS ANZEIGEN";


    answerInput.focus();

}


/* ==========================================
   10. ANTWORTEN NORMALISIEREN
========================================== */

function normalizeAnswer(value) {

    return value
        .normalize("NFD")
        .replace(/[\u0300-\u036f]/g, "")
        .toUpperCase()
        .replace(/[^A-Z0-9]/g, "");

}


/* ==========================================
   11. ANTWORT ÜBERPRÜFEN
========================================== */

function checkAnswer() {

    // Verhindert mehrfaches Abschicken.

    if (answerLocked) {
        return;
    }


    const entered = normalizeAnswer(answerInput.value);

    if (!entered) {

        feedback.textContent =
            "Gib zuerst eine Antwort ein.";

        feedback.style.color = "var(--danger)";

        answerInput.focus();

        return;

    }


    const riddle = riddles[currentLevel];

    const correct = riddle.answers.some(answer => {

        return normalizeAnswer(answer) === entered;

    });


    if (correct) {

        answerLocked = true;

        feedback.textContent =
            "✓ RICHTIG! Der Weg zur nächsten Station ist frei.";

        feedback.style.color = "var(--success)";


        // Nur den tatsächlich erreichten Fortschritt speichern.

        unlockedLevel = Math.max(
            unlockedLevel,
            currentLevel + 1
        );

        saveProgress();


        // Eingabe und Button während des Wechsels sperren.

        answerInput.disabled = true;
        checkButton.disabled = true;


        setTimeout(() => {

            if (unlockedLevel === riddles.length) {

                showFinal();

            } else {

                showMap();

            }

        }, 1100);


    } else {

        feedback.textContent =
            "Leider falsch. Die Mine gibt ihr Geheimnis nicht so leicht preis.";

        feedback.style.color = "var(--danger)";

        answerInput.focus();

    }

}

checkButton.addEventListener("click", checkAnswer);


answerInput.addEventListener("keydown", event => {

    if (event.key === "Enter") {

        event.preventDefault();

        checkAnswer();

    }

});


/* ==========================================
   12. HINWEISSYSTEM
========================================== */

hintButton.addEventListener("click", () => {

    const hints = riddles[currentLevel].hints;

    if (usedHints >= hints.length) {
        return;
    }


    usedHints++;


    const hint = document.createElement("div");
    hint.className = "hint-item";

    const title = document.createElement("strong");

    title.textContent =
        `Hinweis ${usedHints}: `;

    const text = document.createElement("span");

    text.textContent =
        hints[usedHints - 1];


    hint.append(title, text);

    hintList.appendChild(hint);


    hintCounter.textContent =
        `${usedHints} / 3`;


    if (usedHints === hints.length) {

        hintButton.disabled = true;

        hintButton.textContent =
            "ALLE HINWEISE ANGEZEIGT";

    }

});


/* ==========================================
   13. ZURÜCK ZU DEN HÖHLENEINGÄNGEN
========================================== */

mapButton.addEventListener("click", () => {

    showMap();

});


/* ==========================================
   14. FINALE
========================================== */

function showFinal() {

    if (unlockedLevel < riddles.length) {

        showMap();

        return;

    }

    showScreen(finalScreen);

    giftMessage.textContent =
        giftSettings.message;

    giftTitle.textContent =
        giftSettings.title;

    giftText.textContent =
        giftSettings.text;

}


/* ==========================================
   15. GESCHENK ENTHÜLLEN
========================================== */

revealButton.addEventListener("click", () => {

    giftContent.classList.remove("hidden");

    revealButton.classList.add("hidden");

});


/* ==========================================
   16. EXPEDITION ZURÜCKSETZEN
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
    answerLocked = false;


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
   ENDE DER SPIELSTEUERUNG
========================================== */

