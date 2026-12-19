/* =========================================
   PROJECT: THE LOST EXPEDITION
   ALL RIDDLES, ANSWERS AND HINTS
========================================= */

const riddles = [

    // STATION 01
    {
        title: "Der alte Funkspruch",
        category: "Station 01 · Verschlüsselung",

        description:
            "Eine alte Nachricht wurde auf einer Steintafel gefunden. Die Buchstaben wurden alle um denselben Wert verschoben. Der Schlüssel liegt drei Schritte zurück.",

        content:
            "WKH GRRU LV RSHQ",

        answer: "THE DOOR IS OPEN",

        hints: [
            "Es handelt sich um eine Caesar-Verschlüsselung.",
            "Jeder Buchstabe muss drei Stellen im Alphabet zurückgeschoben werden.",
            "Wird aus W ein T, aus K ein H und aus H ein E."
        ]
    },

    // STATION 02
    {
        title: "Die Zahlen der Mine",
        category: "Station 02 · Mathematik",

        description:
            "Auf einer alten Steintafel wurde eine Zahlenfolge entdeckt. Der nächste Wert öffnet das Tor. Achte nicht nur auf die Zahlen selbst, sondern auch auf die Abstände zwischen ihnen.",

        content:
            "2  –  6  –  15  –  31  –  56  –  ?",

        answer: "92",

        hints: [
            "Berechne zuerst die Abstände zwischen den aufeinanderfolgenden Zahlen.",
            "Die Abstände bilden selbst eine Zahlenfolge.",
            "Die Abstände sind 4, 9, 16, 25 und danach 36."
        ]
    },

    // STATION 03
    {
        title: "Die vergessene Steintafel",
        category: "Station 03 · Beobachtung",

        description:
            "Vier Buchstaben wurden auf einer alten Steintafel versteckt. Die Inschrift verrät: Lies die markierten Positionen der Reihe nach. Die erste Zahl steht für die Zeile, die zweite für die Spalte.",

        content:
            "C  X  X  X\n" +
            "X  X  A  X\n" +
            "X  V  X  X\n" +
            "X  X  X  E\n\n" +
            "Positionen:\n" +
            "(1,1) → (2,3) → (3,2) → (4,4)",

        answer: "CAVE",

        hints: [
            "Die Zahlen geben Koordinaten innerhalb des Buchstabenfeldes an.",
            "Gehe die vier angegebenen Positionen nacheinander durch.",
            "Die Buchstaben lauten C, A, V und E."
        ]
    },

    // STATION 04
    {
        title: "Die vier Abenteurer",
        category: "Station 04 · Logik",

        description:
            "Vier Abenteurer waren in der Mine unterwegs. Drei von ihnen haben jeweils einen anderen Gegenstand: ein Seil, eine Fackel oder einen Schlüssel. Jeder Gegenstand kommt genau einmal vor.\n\nFinde heraus, wer den Schlüssel besitzt.",

        content:
            "Personen: Ada, Ben und Cora\n\n" +
            "Hinweise:\n\n" +
            "1. Cora steht ganz links.\n" +
            "2. Der Schlüssel befindet sich bei der Person in der Mitte.\n" +
            "3. Ada hält das Seil.\n" +
            "4. Ben steht nicht links.\n" +
            "5. Jeder besitzt genau einen Gegenstand.",

        answer: "BEN",

        hints: [
            "Ordne zuerst die Personen ihren Positionen zu.",
            "Cora steht links. Ben kann nicht links stehen. Wer bleibt für die Mitte?",
            "Ben steht in der Mitte und besitzt deshalb den Schlüssel."
        ]
    },

    // STATION 05
    {
        title: "Das Signal der Tiefe",
        category: "Station 05 · Morsecode",

        description:
            "Ein altes Funkgerät hat eine Nachricht empfangen. Die Punkte und Striche entsprechen dem internationalen Morsealphabet. Jeder Schrägstrich trennt zwei Buchstaben.",

        content:
            ".... / --- / .-.. / -..",

        answer: "HOLD",

        hints: [
            "Du brauchst das internationale Morsealphabet.",
            "Lies jedes Zeichenpaket einzeln.",
            ".... = H, --- = O, .-.. = L, -.. = D."
        ]
    },

    // STATION 06
    {
        title: "Die vergessene Karte",
        category: "Station 06 · Entschlüsselung",

        description:
            "Ein alter Kartograph hat drei Wörter verschlüsselt. Jeder Buchstabe wurde um genau eine Stelle im Alphabet nach vorne verschoben. Verschiebe alle Buchstaben zurück und setze die Wörter in ihrer ursprünglichen Reihenfolge zusammen.",

        content:
            "UIF   /   MBTU   /   EPPS",

        answer: "THE LAST DOOR",

        hints: [
            "A wird zu Z zurückgeschoben, B zu A und so weiter.",
            "Jedes Wort muss einzeln entschlüsselt werden.",
            "Die Wörter lauten THE, LAST und DOOR."
        ]
    },

    // STATION 07
    {
        title: "Das letzte Tor",
        category: "Station 07 · Finale",

        description:
            "Du hast die gesamte Mine durchquert. Die letzte Inschrift lautet:\n\n" +
            "Du hast die Tür entschlüsselt, die Zahlen der Mine berechnet, die Steintafel gelesen, den Schlüssel gefunden und das Signal empfangen.\n\n" +
            "Was musst du jetzt tun, um die Expedition abzuschließen?",

        content:
            "THE DOOR IS OPEN\n\n" +
            "HOLD\n\n" +
            "THE LAST DOOR",

        answer: "OPEN THE LAST DOOR",

        hints: [
            "Die vorherigen Nachrichten beschreiben den Zustand der Tür und geben eine Anweisung.",
            "Die Tür ist offen. Das letzte Signal lautet HOLD, und die Karte nennt die letzte Tür.",
            "Die gesuchte Anweisung lautet OPEN THE LAST DOOR."
        ]
    }

];


/* =========================================
   GAME SYSTEM
========================================= */

const startButton = document.getElementById("startButton");
const game = document.getElementById("game");
const hero = document.querySelector(".hero");
const finalScreen = document.getElementById("final");

const title = document.getElementById("riddleTitle");
const category = document.getElementById("category");
const description = document.getElementById("riddleDescription");
const content = document.getElementById("riddleContent");

const answerInput = document.getElementById("answerInput");
const checkButton = document.getElementById("checkButton");
const feedback = document.getElementById("feedback");

const hintButton = document.getElementById("hintButton");
const hintText = document.getElementById("hintText");

const levelLabel = document.getElementById("levelLabel");
const progressLabel = document.getElementById("progressLabel");
const progressFill = document.getElementById("progressFill");

let currentLevel = Number(
    localStorage.getItem("expeditionLevel") || 0
);

let currentHint = 0;


/* =========================================
   START
========================================= */

startButton.addEventListener("click", () => {
    hero.classList.add("hidden");
    game.classList.remove("hidden");

    showRiddle();
});


/* =========================================
   SHOW RIDDLE
========================================= */

function showRiddle() {

    if (currentLevel >= riddles.length) {
        game.classList.add("hidden");
        finalScreen.classList.remove("hidden");
        return;
    }

    const riddle = riddles[currentLevel];

    currentHint = 0;

    levelLabel.textContent =
        `STATION ${String(currentLevel + 1).padStart(2, "0")} / 07`;

    progressLabel.textContent =
        `${Math.round(currentLevel / riddles.length * 100)} % ABGESCHLOSSEN`;

    progressFill.style.width =
        `${currentLevel / riddles.length * 100}%`;

    category.textContent = riddle.category;
    title.textContent = riddle.title;
    description.textContent = riddle.description;
    content.textContent = riddle.content;

    answerInput.value = "";
    feedback.textContent = "";
    hintText.textContent = "";

    hintButton.disabled = false;
    hintButton.textContent = "HINWEIS ANFORDERN";

    answerInput.focus();
}


/* =========================================
   CHECK ANSWER
========================================= */

function normalizeAnswer(value) {
    return value
        .trim()
        .toUpperCase()
        .replace(/[^A-Z0-9]/g, "");
}

function checkAnswer() {

    const userAnswer = normalizeAnswer(answerInput.value);

    const correctAnswer = normalizeAnswer(
        riddles[currentLevel].answer
    );

    if (userAnswer === correctAnswer) {

        feedback.textContent = "Richtig! Die nächste Station wird geöffnet.";
        feedback.style.color = "var(--success)";

        currentLevel++;

        localStorage.setItem(
            "expeditionLevel",
            currentLevel
        );

        setTimeout(() => {
            showRiddle();
        }, 1200);

    } else {

        feedback.textContent =
            "Das stimmt noch nicht. Untersuche die Hinweise erneut.";

        feedback.style.color = "var(--danger)";
    }
}

checkButton.addEventListener("click", checkAnswer);

answerInput.addEventListener("keydown", (event) => {
    if (event.key === "Enter") {
        checkAnswer();
    }
});


/* =========================================
   HINT SYSTEM – 3 LEVELS
========================================= */

hintButton.addEventListener("click", () => {

    const hints = riddles[currentLevel].hints;

    if (currentHint < hints.length) {

        hintText.textContent =
            `Hinweis ${currentHint + 1}/3: ${hints[currentHint]}`;

        currentHint++;

        if (currentHint === 3) {
            hintButton.textContent = "ALLE HINWEISE ANGEZEIGT";
            hintButton.disabled = true;
        }

    }

});
