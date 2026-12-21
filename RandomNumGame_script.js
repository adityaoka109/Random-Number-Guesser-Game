const minInput = document.getElementById("minNumber");
const maxInput = document.getElementById("maxNumber");

const newTargetBtn = document.getElementById("newTargetBtn");

const guessInput = document.getElementById("guessInput");
const guessBtn = document.getElementById("guessBtn");

const message = document.getElementById("message");
const attemptsElement = document.getElementById("attempts");

let minNumber = 1;
let maxNumber = 100;
let targetNumber = 0;

let attempts = 0;
let gameOver = false;


/* =========================================
   START / RESET GAME
========================================= */

function newGame() {

    const min = Number(minInput.value);
    const max = Number(maxInput.value);

    /* Validate range */

    if (
        !Number.isInteger(min) ||
        !Number.isInteger(max) ||
        min >= max
    ) {
        message.textContent =
            "Please enter a valid range.";

        return;
    }

    minNumber = min;
    maxNumber = max;

    /* Generate random target */

    targetNumber =
        Math.floor(
            Math.random() *
            (maxNumber - minNumber + 1)
        ) + minNumber;

    /* Reset game */

    attempts = 0;
    gameOver = false;

    attemptsElement.textContent = "0";

    guessInput.value = "";

    guessInput.disabled = false;
    guessBtn.disabled = false;

    message.textContent =
        `Guess a number between ${minNumber} and ${maxNumber}.`;

    guessInput.focus();
}


/* =========================================
   CHECK GUESS
========================================= */

function checkGuess() {

    if (gameOver) {
        return;
    }

    const input = guessInput.value.trim();

    /* No input */

    if (input === "") {

        message.textContent =
            "Please guess a number, enter it, and press Guess.";

        return;
    }

    const guess = Number(input);

    /* Not an integer */

    if (!Number.isInteger(guess)) {

        message.textContent =
            "Please enter a whole number.";

        return;
    }

    /* Outside selected range */

    if (
        guess < minNumber ||
        guess > maxNumber
    ) {

        message.textContent =
            `Please enter a number between ${minNumber} and ${maxNumber}.`;

        return;
    }


    /*
        COUNT THE ATTEMPT HERE.

        This means the counter updates immediately
        after every valid guess.
    */

    attempts++;

    attemptsElement.textContent = attempts;


    /* =====================================
       CORRECT
    ===================================== */

    if (guess === targetNumber) {

        gameOver = true;

        message.textContent =
            `Well Done! It took you ${attempts} ${attempts === 1
                ? "attempt"
                : "attempts"
            } to guess this number.`;

        guessInput.disabled = true;
        guessBtn.disabled = true;

        return;
    }


    /* =====================================
       TOO LOW
    ===================================== */

    if (guess < targetNumber) {

        message.textContent =
            "Your guess is too low. Try again.";

    }


    /* =====================================
       TOO HIGH
    ===================================== */

    else {

        message.textContent =
            "Your guess is too high. Try again.";

    }

    /* Select number so it can easily be replaced */

    guessInput.select();
}


/* =========================================
   BUTTON EVENTS
========================================= */

newTargetBtn.addEventListener(
    "click",
    newGame
);

guessBtn.addEventListener(
    "click",
    checkGuess
);


/* =========================================
   ENTER KEY
========================================= */

guessInput.addEventListener(
    "keydown",
    function (event) {

        if (event.key === "Enter") {
            checkGuess();
        }

    }
);

minInput.addEventListener(
    "keydown",
    function (event) {

        if (event.key === "Enter") {
            newGame();
        }

    }
);

maxInput.addEventListener(
    "keydown",
    function (event) {

        if (event.key === "Enter") {
            newGame();
        }

    }
);


/* =========================================
   START GAME WHEN PAGE LOADS
========================================= */

newGame();