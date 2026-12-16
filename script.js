// ===================================
// GAME VARIABLES
// ===================================

let secretNumber;
let attemptsLeft;
let previousGuesses;
let gameOver;


// ===================================
// HTML ELEMENTS
// ===================================

const guessInput = document.getElementById("guessInput");
const guessButton = document.getElementById("guessButton");
const attemptsDisplay = document.getElementById("attempts");
const feedback = document.getElementById("feedback");
const previousGuessesDisplay = document.getElementById("previousGuesses");
const restartButton = document.getElementById("restartButton");


// ===================================
// START / RESTART GAME
// ===================================

function startGame() {

    secretNumber = Math.floor(Math.random() * 100) + 1;

    attemptsLeft = 9;

    previousGuesses = [];

    gameOver = false;

    attemptsDisplay.textContent = attemptsLeft;

    feedback.textContent = "Your first guess starts here.";

    previousGuessesDisplay.textContent = "—";

    guessInput.value = "";

    guessInput.disabled = false;

    guessButton.disabled = false;

    restartButton.style.display = "none";

    guessInput.focus();

}


// ===================================
// CHECK PLAYER'S GUESS
// ===================================

function checkGuess() {

    if (gameOver) return;


    // Get input

    const guess = Number(guessInput.value);


    // Validate input

    if (
        guessInput.value.trim() === "" ||
        !Number.isInteger(guess) ||
        guess < 1 ||
        guess > 100
    ) {

        feedback.textContent = "Enter a whole number between 1 and 100.";

        return;

    }


    // Prevent duplicate guesses

    if (previousGuesses.includes(guess)) {

        feedback.textContent = "You've already guessed that number!";

        guessInput.value = "";

        return;

    }


    // Store guess and update attempts

    previousGuesses.push(guess);

    attemptsLeft--;

    attemptsDisplay.textContent = attemptsLeft;

    previousGuessesDisplay.textContent = previousGuesses.join("  ·  ");


    // ===================================
    // CHECK IF GUESS IS CORRECT
    // ===================================

    if (guess === secretNumber) {

        feedback.textContent = "You got it! That's the number. 🎉";

        endGame();

        return;

    }


    // ===================================
    // GENERATE PROGRESSIVE HINTS
    // ===================================

    const difference = Math.abs(secretNumber - guess);

    let hint = "";

    if (difference <= 5) {

        hint = "🔥 Almost there!";

    }

    else if (difference <= 10) {

        hint = "✨ You're really close!";

    }

    else if (difference <= 20) {

        hint = "👀 Getting warmer!";

    }

    else if (difference <= 35) {

        hint = "🌿 You're getting there!";

    }

    else if (difference <= 50) {

        hint = "A little far off!";

    }

    else {

        hint = "❄️ Way off!";

    }


    // ===================================
    // DISPLAY DIRECTIONAL HINTS
    // ===================================

    if (guess < secretNumber) {

        feedback.textContent = `${hint} Try higher ↑`;

    }

    else {

        feedback.textContent = `${hint} Try lower ↓`;

    }


    // ===================================
    // CHECK REMAINING ATTEMPTS
    // ===================================

    if (attemptsLeft === 0) {

        feedback.textContent = `Game over! The number was ${secretNumber}.`;

        endGame();

        return;

    }


    // Clear input

    guessInput.value = "";

    guessInput.focus();

}


// ===================================
// END GAME
// ===================================

function endGame() {

    gameOver = true;

    guessInput.disabled = true;

    guessButton.disabled = true;

    restartButton.style.display = "inline-block";

}


// ===================================
// EVENT LISTENERS
// ===================================

guessButton.addEventListener("click", checkGuess);

guessInput.addEventListener("keydown", function (event) {

    if (event.key === "Enter") {

        checkGuess();

    }

});

restartButton.addEventListener("click", startGame);


// ===================================
// INITIALIZE GAME
// ===================================

startGame();