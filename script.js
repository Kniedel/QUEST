
/* ==========================================
   DIE VERLORENE MINE
   PROJECT UNKNOWN
   Spelunky-2-Geschenk-Quest
========================================== */


/* ==========================================
   1. DIE SIEBEN RÄTSEL
========================================== */

const riddles = [

    // STATION 1

    {
        title: "Die letzte Fackel",
        category: "Höhleneingang 01 · Geheimschrift",

        description:
            "Du betrittst einen dunklen Höhlengang. An der Wand findest du eine Nachricht, die offenbar von einem früheren Abenteurer hinterlassen wurde.\n\n" +
            "Jeder Buchstabe wurde um dieselbe Anzahl an Stellen im Alphabet verschoben.\n\n" +
            "Entschlüssele die Nachricht. Vielleicht hilft sie dir dabei, nicht im Dunkeln zu stehen.",

        content:
            "GLH IDFNHO EUHQQW",

        answers: [
            "DIE FACKEL BRENNT"
        ],

        hints: [
            "Die Nachricht wurde mit einer Caesar-Verschlüsselung verändert.",
            "Alle Buchstaben wurden um dieselbe Anzahl an Stellen im Alphabet verschoben.",
            "Schiebe die Buchstaben drei Stellen zurück. G wird zu D."
        ]
    },


    // STATION 2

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


    // STATION 3

    {
        title: "Die Koordinaten des Abenteurers",
        category: "Höhleneingang 03 · Koordinatenrätsel",

        description:
            "Du findest eine alte Steintafel mit einem Buchstabenfeld.\n\n" +
            "Eine Nachricht wurde darin versteckt. Die Buchstaben stehen nicht nebeneinander, sondern sind über die Tafel verteilt.\n\n" +
            "Die erste Zahl bezeichnet die Zeile, die zweite die Spalte.\n\n" +
            "Lies die Buchstaben anhand der Koordinaten der Reihe nach. Sie ergeben den Namen eines Abenteurers.",

        content:
            "A   T   M   R\n" +
            "C   K   P   S\n" +
            "J   A   D   I\n" +
            "H   N   O   L\n\n" +
            "(2,3) → (1,1) → (1,2) → (1,4) → (3,4) → (2,1) → (2,2)",

        answers: [
            "PATRICK"
        ],

        hints: [
            "Die erste Zahl gibt die Zeile an. Die zweite Zahl gibt die Spalte an.",
            "Du musst nicht das ganze Feld lesen. Nur die sieben angegebenen Positionen sind wichtig.",
            "Die Buchstaben lauten P, A, T, R, I, C und K."
        ]
    },


    // STATION 4

    {
        title: "Die vier Abenteurer",
        category: "Höhleneingang 04 · Logikrätsel",

        description:
            "Vier Abenteurer haben die Mine betreten. Jeder besitzt genau einen Gegenstand. Kein Gegenstand kommt doppelt vor.\n\n" +
            "Die Aufzeichnungen sind unvollständig. Du musst alle Hinweise miteinander kombinieren, um herauszufinden, wer den Schlüssel trägt.\n\n" +
            "PERSONEN:\n" +
            "Nora · Emil · Jule · Tarek\n\n" +
            "GEGENSTÄNDE:\n" +
            "Seil · Fackel · Karte · Schlüssel\n\n" +
            "Keiner der Hinweise verrät dir direkt, wer den Schlüssel besitzt.\n\n" +
            "Wer trägt ihn?",

        content:
            "1. Nora hat weder die Karte noch den Schlüssel.\n\n" +
            "2. Emil hat weder das Seil noch die Karte.\n\n" +
            "3. Jule hat weder den Schlüssel noch das Seil.\n\n" +
            "4. Tarek hat weder die Fackel noch die Karte.\n\n" +
            "5. Tarek besitzt auch nicht das Seil.\n\n" +
            "Jeder Gegenstand wird genau einmal vergeben.",

        answers: [
            "TAREK"
        ],

        hints: [
            "Erstelle eine Tabelle mit vier Personen und vier Gegenständen. Streiche bei jedem Hinweis die unmöglichen Zuordnungen.",
            "Nora, Emil und Jule können nach den Hinweisen nicht alle Gegenstände bekommen. Überlege, welche Gegenstände für Tarek überhaupt noch übrig bleiben.",
            "Tarek kann weder Fackel, Karte noch Seil besitzen. Der einzige Gegenstand, der noch übrig bleibt, ist der Schlüssel."
        ]
    },


    // STATION 5

    {
        title: "Das Signal der Tiefe",
        category: "Höhleneingang 05 · Morsecode",

        description:
            "Zwischen den Felsen findest du ein altes Funkgerät. Es hat eine Nachricht empfangen.\n\n" +
            "Die Nachricht wurde im internationalen Morsealphabet übertragen.\n\n" +
            "Entschlüssele die Nachricht. Die Morse-Tafel findest du direkt unter der Aufgabe.",

        content:
            "..-. / --- / .-. / - / -. / .. / - / .",

        answers: [
            "FORTNITE"
        ],

        hints: [
            "Ein Punkt steht für ein kurzes Signal, ein Strich für ein langes Signal.",
            "Jeder Abschnitt zwischen zwei Schrägstrichen steht für einen Buchstaben.",
            "Die Buchstaben ergeben F O R T N I T E."
        ]
    },


    // STATION 6

    {
        title: "Die vergessene Karte",
        category: "Höhleneingang 06 · Spaltentransposition",

        description:
            "Du findest eine alte Karte. Darauf befindet sich eine verschlüsselte Nachricht.\n\n" +
            "Diesmal wurden die Buchstaben nicht verändert. Sie wurden lediglich anders angeordnet.\n\n" +
            "Auf der Karte steht das Schlüsselwort MINE. Die Nachricht wurde ursprünglich zeilenweise in vier Spalten geschrieben. Anschließend wurden die Spalten anhand des Schlüsselworts alphabetisch sortiert und nacheinander ausgelesen.\n\n" +
            "Du musst die ursprüngliche Reihenfolge der Spalten wiederherstellen und die Nachricht erneut zeilenweise lesen.\n\n" +
            "Die Nachricht enthält keine Leerzeichen. Setze sie am Ende sinnvoll zusammen.",

        content:
            "SCHLÜSSELWORT: MINE\n\n" +
            "VERSCHLÜSSELTE NACHRICHT:\n\n" +
            "DNAIDCHFESCNEHT",

        answers: [
            "FINDE DEN SCHACHT"
        ],

        hints: [
            "Sortiere die Buchstaben des Schlüsselworts alphabetisch. Die Reihenfolge lautet E, I, M, N. Die verschlüsselte Nachricht wurde in dieser Reihenfolge ausgelesen.",
            "Die vier Spalten haben unterschiedlich viele Buchstaben: 3, 4, 4 und 4. Teile die Nachricht zuerst in diese vier Spalten auf. Danach ordnest du die Spalten wieder nach M, I, N, E an.",
            "Die vier ursprünglichen Spalten lauten FESC, IDCH, NEHT und DNA. Lies die Buchstaben zeilenweise von links nach rechts. Es entsteht FINDEDENSCHACHT."
        ]
    },


    // STATION 7

    {
        title: "Die große Steintür",
        category: "Station 07 · Das letzte Rätsel",

        description:
            "Du hast sechs Höhleneingänge erkundet. Jetzt stehst du vor der gewaltigen Steintür.\n\n" +
            "Ein letztes Rätsel trennt dich von deinem Ziel.\n\n" +
            "Auf der Tür steht eine Zahlenfolge. Jeder Zahl ist ein Buchstabe des Alphabets zugeordnet.\n\n" +
            "A = 1, B = 2, C = 3 und so weiter bis Z = 26.\n\n" +
            "Die Schrägstriche trennen die einzelnen Wörter.\n\n" +
            "Entschlüssele die letzte Anweisung.",

        content:
            "4 – 18 – 5 – 8 – 5\n\n" +
            "4 – 5 – 14\n\n" +
            "19 – 3 – 8 – 12 – 21 – 5 – 19 – 19 – 5 – 12",

        answers: [
            "DREHE DEN SCHLUESSEL",
            "DREHE DEN SCHLÜSSEL"
        ],

        hints: [
            "Die Zahlen stehen für Buchstabenpositionen im Alphabet.",
            "Die erste Zahl ist 4. Der vierte Buchstabe ist D.",
            "Die drei Wörter lauten DREHE, DEN und SCHLÜSSEL. Die letzte Anweisung lautet: DREHE DEN SCHLÜSSEL."
        ]
    }

];


/* ==========================================
   2. GESCHENK
========================================== */

const giftSettings = {

    message:
        "Du hast die Expedition durch die Mine gemeistert. Doch tief unter der Erde wartet noch ein letzter Schatz auf dich.",

    title:
        "GLÜCKWUNSCH, ABENTEURER!",

    text:
        "Du hast alle sieben Rätsel gelöst und den Schatz der Mine gefunden.\n\n" +
        "Deine Belohnung? Ein Abenteuer, das jetzt dir gehört.\n\n" +
        "SPelunky 2 gehört jetzt dir!\n\n" +
        "Viel Spaß beim Erkunden, Graben, Sterben und nochmal von vorne anfangen."

};


/* ==========================================
   3. MORSEALPHABET
========================================== */

const morseAlphabet = {

    "A": ".-",
    "B": "-...",
    "C": "-.-.",
    "D": "-..",
    "E": ".",
    "F": "..-.",
    "G": "--.",
    "H": "....",
    "I": "..",
    "J": ".---",
    "K": "-.-",
    "L": ".-..",
    "M": "--",
    "N": "-.",
    "O": "---",
    "P": ".--.",
    "Q": "--.-",
    "R": ".-.",
    "S": "...",
    "T": "-",
    "U": "..-",
    "V": "...-",
    "W": ".--",
    "X": "-..-",
    "Y": "-.--",
    "Z": "--..",

    "0": "-----",
    "1": ".----",
    "2": "..---",
    "3": "...--",
    "4": "....-",
    "5": ".....",
    "6": "-....",
    "7": "--...",
    "8": "---..",
    "9": "----."
};


/* ==========================================
   4. HTML-ELEMENTE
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

const morsePanel = document.getElementById("morsePanel");
const morseTable = document.getElementById("morseTable");

const notesInput = document.getElementById("notesInput");
const notesStatus = document.getElementById("notesStatus");
const clearNotesButton =
    document.getElementById("clearNotesButton");

const giftMessage = document.getElementById("giftMessage");
const giftTitle = document.getElementById("giftTitle");
const giftText = document.getElementById("giftText");

const revealButton = document.getElementById("revealButton");
const giftContent = document.getElementById("giftContent");

const resetButton = document.getElementById("resetButton");


/* ==========================================
   5. SPIELSTAND
========================================== */

const SAVE_KEY = "lostMineProgress_v6";
const NOTES_KEY = "lostMineNotes_v6";

let unlockedLevel = 0;
let currentLevel = 0;
let usedHints = 0;
let answerLocked = false;


/* ==========================================
   6. SPIELSTAND LADEN UND SPEICHERN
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
   7. NOTIZEN
========================================== */

function loadNotes() {

    try {

        const saved = localStorage.getItem(NOTES_KEY);

        if (saved === null) {
            return {};
        }

        const notes = JSON.parse(saved);

        if (
            notes &&
            typeof notes === "object" &&
            !Array.isArray(notes)
        ) {

            return notes;

        }

        return {};

    } catch (error) {

        return {};

    }

}


let notesData = loadNotes();


function saveNotes() {

    try {

        localStorage.setItem(
            NOTES_KEY,
            JSON.stringify(notesData)
        );

        notesStatus.textContent = "Notizen gespeichert.";

    } catch (error) {

        notesStatus.textContent =
            "Notizen konnten nicht gespeichert werden.";

    }

}


notesInput.addEventListener("input", () => {

    notesData[currentLevel] = notesInput.value;

    saveNotes();

});


clearNotesButton.addEventListener("click", () => {

    const confirmed = confirm(
        "Möchtest du die Notizen dieser Station löschen?"
    );

    if (!confirmed) {
        return;
    }

    notesData[currentLevel] = "";

    notesInput.value = "";

    saveNotes();

});


/* ==========================================
   8. BILDSCHIRMWECHSEL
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
   9. STARTSEITE
========================================== */

startButton.addEventListener("click", () => {

    showMap();

});


/* ==========================================
   10. HÖHLENEINGÄNGE
========================================== */

function showMap() {

    renderMap();

    showScreen(mapScreen);

}


function renderMap() {

    stationList.replaceChildren();

    mapProgressText.textContent =
        `${unlockedLevel} / ${riddles.length}`;

    progressFill.style.width =
        `${unlockedLevel / riddles.length * 100}%`;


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
   11. MORSETAFEL
========================================== */

function renderMorseTable() {

    morseTable.replaceChildren();

    Object.entries(morseAlphabet).forEach(([letter, code]) => {

        const cell = document.createElement("div");
        cell.className = "morse-cell";

        const letterElement = document.createElement("strong");
        letterElement.textContent = letter;

        const codeElement = document.createElement("span");
        codeElement.textContent = code;

        cell.append(
            letterElement,
            codeElement
        );

        morseTable.appendChild(cell);

    });

}


/* ==========================================
   12. RÄTSEL ÖFFNEN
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


    // Bildschirm wechseln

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


    // Eingabefeld zurücksetzen und freigeben

    answerInput.value = "";
    answerInput.disabled = false;

    feedback.textContent = "";
    feedback.style.color = "";


    // Button bei jeder neuen Station aktivieren.

    checkButton.disabled = false;


    // Hinweise zurücksetzen

    hintList.replaceChildren();

    hintCounter.textContent = "0 / 3";

    hintButton.disabled = false;
    hintButton.textContent = "HINWEIS ANZEIGEN";


    // Morse-Tafel nur bei Station 5 anzeigen

    if (index === 4) {

        morsePanel.classList.remove("hidden");

        renderMorseTable();

    } else {

        morsePanel.classList.add("hidden");

    }


    // Notizen dieser Station laden

    notesInput.value =
        notesData[currentLevel] || "";

    notesStatus.textContent =
        "Notizen werden gespeichert.";


    // Eingabe aktivieren

    answerInput.focus();

}


/* ==========================================
   13. ANTWORTEN NORMALISIEREN
========================================== */

function normalizeAnswer(value) {

    return value
        .toUpperCase()
        .replace(/Ä/g, "AE")
        .replace(/Ö/g, "OE")
        .replace(/Ü/g, "UE")
        .replace(/ß/g, "SS")
        .normalize("NFD")
        .replace(/[\u0300-\u036f]/g, "")
        .replace(/[^A-Z0-9]/g, "");

}


/* ==========================================
   14. ANTWORT ÜBERPRÜFEN
========================================== */

function checkAnswer() {

    if (answerLocked) {
        return;
    }

    if (checkButton.disabled) {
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


        // Fortschritt nur erhöhen, niemals zurücksetzen.

        unlockedLevel = Math.max(
            unlockedLevel,
            currentLevel + 1
        );

        saveProgress();


        // Antwort während des Übergangs sperren.

        answerInput.disabled = true;
        checkButton.disabled = true;


        // Kurzer Übergang, anschließend Karte anzeigen.

        window.setTimeout(() => {

            if (unlockedLevel === riddles.length) {

                showFinal();

            } else {

                showMap();

            }

        }, 900);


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
   15. HINWEISSYSTEM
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
   16. ZURÜCK ZU DEN HÖHLENEINGÄNGEN
========================================== */

mapButton.addEventListener("click", () => {

    showMap();

});


/* ==========================================
   17. FINALE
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
   18. GESCHENK ENTHÜLLEN
========================================== */

revealButton.addEventListener("click", () => {

    giftContent.classList.remove("hidden");

    revealButton.classList.add("hidden");

});


/* ==========================================
   19. EXPEDITION ZURÜCKSETZEN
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

    notesData = {};


    try {

        localStorage.removeItem(SAVE_KEY);
        localStorage.removeItem(NOTES_KEY);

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



 
