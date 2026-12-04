
let maxNumber = 100;

let randomNumber = generateNumber();

let attempts = 0;
let score = 0;
let gameOver = false;

let highScore = Number(localStorage.getItem("highScore")) || 0;

const input = document.getElementById("guessInput");
const message = document.getElementById("message");
const hint = document.getElementById("hint");
const attemptsDisplay = document.getElementById("attempts");
const scoreDisplay = document.getElementById("score");
const highScoreDisplay = document.getElementById("highScore");
const guessBtn = document.getElementById("guessBtn");

highScoreDisplay.innerText = highScore;

function generateNumber() {
    return Math.floor(Math.random() * maxNumber) + 1;
}

function checkGuess() {

    if (gameOver) return;

    let guess = Number(input.value);

    if (input.value.trim() === "" ||
        !Number.isInteger(guess) ||
        guess < 1 ||
        guess > maxNumber) {

        message.innerText = "⚠️ Invalid Guess!";
        hint.innerText = `Enter a whole number from 1 to ${maxNumber}.`;
        return;
    }

    attempts++;

    attemptsDisplay.innerText = attempts;

    if (guess === randomNumber) {

        gameOver = true;
        createConfetti();

message.classList.add("winner");

        score = Math.max(10, 100 - (attempts - 1) * 10);

        scoreDisplay.innerText = score;

        message.innerText = "🎉 Amazing! You Won!";
        hint.innerText = `You found ${randomNumber} in ${attempts} attempts!`;

        if (score > highScore) {
            highScore = score;
            localStorage.setItem("highScore", highScore);
            highScoreDisplay.innerText = highScore;
            hint.innerText += " New High Score! 🏆";
        }

        guessBtn.disabled = true;
    }

    else if (guess > randomNumber) {

        message.innerText = "📈 Too High!";
        hint.innerText = "Try a smaller number.";

    }

    else {

        message.innerText = "📉 Too Low!";
        hint.innerText = "Try a bigger number.";

    }

    input.value = "";
    input.focus();
}

function restartGame() {

    randomNumber = generateNumber();

    attempts = 0;
    score = 0;
    gameOver = false;

    attemptsDisplay.innerText = 0;
    scoreDisplay.innerText = 0;

    message.innerText = "Let's start guessing!";
    hint.innerText = "Make a guess and find the number.";

    input.value = "";

    guessBtn.disabled = false;
message.classList.remove("winner");

document.getElementById("confetti-container").innerHTML = "";
    input.focus();
}

document.querySelectorAll(".level").forEach(button => {

    button.addEventListener("click", function() {

        maxNumber = Number(this.dataset.max);

        document.querySelectorAll(".level").forEach(level => {
            level.classList.remove("active");
        });

        this.classList.add("active");

        document.getElementById("range").innerText =
            `1 and ${maxNumber}`;

        restartGame();

    });

});

guessBtn.addEventListener("click", checkGuess);

input.addEventListener("keydown", function(event) {

    if (event.key === "Enter") {
        checkGuess();
    }

});

document.getElementById("restartBtn")
    .addEventListener("click", restartGame);
    function createConfetti() {

    const container = document.getElementById("confetti-container");

    const colors = [
        "#ff00ff",
        "#00eaff",
        "#ffff00",
        "#00ff88",
        "#ff6600"
    ];

    for (let i = 0; i < 100; i++) {

        const piece = document.createElement("div");

        piece.classList.add("confetti");

        piece.style.left = Math.random() * 100 + "vw";

        piece.style.backgroundColor =
            colors[Math.floor(Math.random() * colors.length)];

        piece.style.animationDelay = Math.random() * 1.5 + "s";

        container.appendChild(piece);

        setTimeout(() => {
            piece.remove();
        }, 4500);
    }
}
