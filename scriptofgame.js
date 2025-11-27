// --- Game Variables ---
let randomNumber;
let guesses = 0;
let maxGuesses = 10;
let previousGuesses = [];
let gameRunning = true;

// --- DOM Element References ---
const messageElement = document.getElementById('message');
const guessInput = document.getElementById('userGuess');
const checkButton = document.getElementById('checkButton');
const newGameButton = document.getElementById('newGameButton');
const guessesLeftSpan = document.getElementById('guessesLeft');
const previousGuessesSpan = document.getElementById('previousGuesses');

// --- Functions ---

/**
 * Initializes a new game.
 */
function startNewGame() {
    // 1. Reset variables
    randomNumber = Math.floor(Math.random() * 100) + 1; // Number between 1 and 100
    guesses = 0;
    previousGuesses = [];
    gameRunning = true;
    
    // 2. Reset DOM elements
    guessInput.value = '';
    guessInput.disabled = false;
    checkButton.disabled = false;
    newGameButton.classList.add('hidden');
    
    // 3. Update status messages
    updateMessage("Start guessing...", "");
    updateStatusDisplay();
    console.log(`New Game Started. The number is: ${randomNumber}`); // For testing
}

/**
 * Updates the main message element with text and an optional CSS class.
 * @param {string} text - The message to display.
 * @param {string} className - The CSS class to apply (e.g., 'high', 'low', 'correct').
 */
function updateMessage(text, className = '') {
    messageElement.textContent = text;
    messageElement.className = 'message'; // Reset class
    if (className) {
        messageElement.classList.add(className);
    }
}

/**
 * Updates the 'Guesses remaining' and 'Previous guesses' display.
 */
function updateStatusDisplay() {
    guessesLeftSpan.textContent = maxGuesses - guesses;
    previousGuessesSpan.textContent = previousGuesses.length > 0 ? previousGuesses.join(', ') : 'None';
}

/**
 * Ends the current game (win or lose).
 * @param {boolean} won - True if the user won, false otherwise.
 */
function endGame(won) {
    gameRunning = false;
    guessInput.disabled = true;
    checkButton.disabled = true;
    newGameButton.classList.remove('hidden');

    if (won) {
        updateMessage(`🎉 Congratulations! You guessed the number ${randomNumber} in ${guesses} attempts!`, 'correct');
    } else {
        updateMessage(`💔 Game Over! You ran out of guesses. The number was ${randomNumber}.`, 'high');
    }
}

/**
 * Handles the user's guess when the 'Guess' button is clicked.
 */
function checkGuess() {
    if (!gameRunning) return;

    const userGuess = Number(guessInput.value);

    // Input validation
    if (isNaN(userGuess) || userGuess < 1 || userGuess > 100) {
        updateMessage("🚨 Please enter a valid number between 1 and 100.", 'low');
        guessInput.value = ''; // Clear input on error
        return;
    }
    
    // Prevent duplicate guesses (optional, but good for UX)
    if (previousGuesses.includes(userGuess)) {
        updateMessage(`Already guessed ${userGuess}. Try a new number!`, 'low');
        return;
    }
    
    // Increment guess count and add to history
    guesses++;
    previousGuesses.push(userGuess);
    updateStatusDisplay();
    
    // Check the guess
    if (userGuess === randomNumber) {
        // Correct Guess - WIN
        endGame(true);
    } else if (guesses >= maxGuesses) {
        // Out of Guesses - LOSE
        endGame(false);
    } else {
        // Incorrect Guess - Continue
        if (userGuess < randomNumber) {
            updateMessage('Too LOW! Try a higher number.', 'low');
        } else {
            updateMessage('Too HIGH! Try a lower number.', 'high');
        }
    }
    
    // Clear the input field for the next guess
    guessInput.value = '';
    guessInput.focus();
}

// --- Event Listeners ---
checkButton.addEventListener('click', checkGuess);
newGameButton.addEventListener('click', startNewGame);

// Allow guessing by pressing Enter key in the input field
guessInput.addEventListener('keydown', (event) => {
    if (event.key === 'Enter') {
        checkGuess();
    }
});

// --- Initial Setup ---
startNewGame();