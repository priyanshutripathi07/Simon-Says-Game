let buttonColors = ["red", "green", "blue", "yellow"];
let gamePattern = [];
let userClickedPattern = [];

let started = false;
let level = 0;
let score = 0;
let highScore = 0;

// DOM
const msgContainer = document.querySelector(".msg-container");
const msg = document.querySelector("#msg");
const newGameBtn = document.querySelector("#new-btn");
const toggleBtn = document.querySelector("#toggle-dark");
const scoreText = document.getElementById("score");
const highScoreText = document.getElementById("highScore");
const para = document.getElementById("para");

// === START GAME ===
function startGame() {
  started = true;
  level = 0;
  gamePattern = [];
  userClickedPattern = [];
  para.textContent = "Level " + level;
  nextSequence();
}

// === NEXT SEQUENCE ===
function nextSequence() {
  userClickedPattern = [];
  const randomColor = buttonColors[Math.floor(Math.random() * 4)];
  gamePattern.push(randomColor);

  const button = document.getElementById(randomColor);
  button.classList.add("blink");

  setTimeout(() => button.classList.remove("blink"), 300);
    let audioo = new Audio("cardFlip.mp3");
    audioo.play();

  level++;
  para.textContent = "Level " + level;
  updateScore();
}

// === CHECK ANSWER ===
function checkAnswer(index) {
  if (gamePattern[index] === userClickedPattern[index]) {
    if (userClickedPattern.length === gamePattern.length) {
      setTimeout(nextSequence, 1000);
    }
  } else {
    gameOver();
  }
}

// === GAME OVER ===
function gameOver() {
  msg.textContent = "Game Over";
  msgContainer.classList.remove("hide");
   let audio = new Audio("wrong.mp3");
   audio.play();

  started = false;
}

// === UPDATE SCORE ===
function updateScore() {
  score = (level - 1) * 10;
  scoreText.textContent = `Score: ${score}`;
  if (score > highScore) {
    highScore = score;
    highScoreText.textContent = `High Score: ${highScore}`;
  }
}

// === BIND EVENTS TO BUTTONS ===
document.querySelectorAll(".btn").forEach(btn => {
  btn.addEventListener("pointerdown", e => {
    e.preventDefault();
    if (!started) return;

    const userChosenColor = btn.id;
    userClickedPattern.push(userChosenColor);
    checkAnswer(userClickedPattern.length - 1);
  });
});

// === START GAME ON KEY OR TAP ===
document.addEventListener("keydown", () => {
  if (!started) startGame();
});
document.addEventListener("touchstart", () => {
  if (!started) startGame();
}, { once: false });

// === NEW GAME BUTTON ===
newGameBtn.addEventListener("pointerdown", e => {
  e.preventDefault();
  msgContainer.classList.add("hide");
  startGame();
});

// === DARK MODE TOGGLE ===
toggleBtn.addEventListener("pointerdown", e => {
  e.preventDefault();
   let audioo = new Audio("toggle.mp3");
    audioo.play();
  document.body.classList.toggle("dark-mode");
  toggleBtn.innerText = document.body.classList.contains("dark-mode")
    ? "🔆 Light Mode"
    : "🌙 Dark Mode";
});