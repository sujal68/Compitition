// Emoji pairs
var cards = [
    "🍎", "🍎", "🚀", "🚀", "🐶", "🐶", "🌟", "🌟",
    "🎵", "🎵", "🔥", "🔥", "🎁", "🎁", "⚽", "⚽"
];

// STEP 1: Select elements
const gameBoard = document.getElementById("game-board");
const movesDisplay = document.getElementById("moves");
const timeDisplay = document.getElementById("time");
const restartBtn = document.getElementById("restart-btn");

// STEP 2: Game state
let firstCard = null;
let secondCard = null;
let moves = 0;
let time = 0;
let matched = 0;
let timerStarted = false;
let interval = null;


// STEP 3: Shuffle
function shuffle() {
    for (let i = cards.length - 1; i > 0; i--) {
        let j = Math.floor(Math.random() * (i + 1));
        [cards[i], cards[j]] = [cards[j], cards[i]];
    }
}


// STEP 4: Timer
function startTimer() {
    timerStarted = true;

    interval = setInterval(() => {
        time++;
        timeDisplay.textContent = time + "s";
    }, 1000);
}


// STEP 5: Setup Game
function setupGame() {
    // Reset values
    firstCard = null;
    secondCard = null;
    moves = 0;
    time = 0;
    matched = 0;
    timerStarted = false;

    clearInterval(interval);
    movesDisplay.textContent = "0";
    timeDisplay.textContent = "0s";

    gameBoard.innerHTML = "";

    shuffle();

    cards.forEach((emoji) => {
        const card = document.createElement("div");
        card.className = "card";
        card.dataset.emoji = emoji;

        card.addEventListener("click", () => flipCard(card));

        gameBoard.appendChild(card);
    });
}


// STEP 6: Flip card
function flipCard(card) {
    if (!timerStarted) startTimer();

    if (card === firstCard || card.classList.contains("matched")) return;
    if (firstCard && secondCard) return;

    card.textContent = card.dataset.emoji;
    card.classList.add("flipped");

    if (!firstCard) {
        firstCard = card;
    } else {
        secondCard = card;
        moves++;
        movesDisplay.textContent = moves;
        checkMatch();
    }
}


// STEP 7: Check match
function checkMatch() {
    if (firstCard.dataset.emoji === secondCard.dataset.emoji) {
        firstCard.classList.add("matched");
        secondCard.classList.add("matched");

        matched += 2;
        resetSelected();

        if (matched === cards.length) {
            clearInterval(interval);
            setTimeout(() => {
                alert(`🎉 You won in ${moves} moves and ${time}s!`);
            }, 300);
        }

    } else {
        setTimeout(() => {
            firstCard.textContent = "";
            secondCard.textContent = "";
            firstCard.classList.remove("flipped");
            secondCard.classList.remove("flipped");
            resetSelected();
        }, 700);
    }
}


// STEP 8: Reset selection
function resetSelected() {
    firstCard = null;
    secondCard = null;
}


// STEP 9: Restart
restartBtn.addEventListener("click", setupGame);


// STEP 10: Page load
setupGame();
