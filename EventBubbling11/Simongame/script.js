let buttonColors = ["red", "blue", "green", "yellow"];
let gamePattern = [];
let userPattern = [];
let level = 0;
let started = false;

const message = document.getElementById("message");
const buttons = document.querySelectorAll(".btn");

// Start game on keypress
document.addEventListener("keydown", function() {
    if (!started) {
        nextSequence();
        started = true;
    }
});

// Handle user clicks
buttons.forEach(btn => {
    btn.addEventListener("click", function() {
        let userChosenColor = this.dataset.color;
        userPattern.push(userChosenColor);
        playSound(userChosenColor);
        animatePress(userChosenColor);
        checkAnswer(userPattern.length - 1);
    });
});

// Generate next sequence
function nextSequence() {
    userPattern = [];
    level++;
    message.innerHTML = "Level " + level;

    let randomNumber = Math.floor(Math.random() * 4);
    let randomChosenColor = buttonColors[randomNumber];
    gamePattern.push(randomChosenColor);

    flashButton(randomChosenColor);
    playSound(randomChosenColor);
}

// Check user input
function checkAnswer(currentLevel) {
    if (gamePattern[currentLevel] === userPattern[currentLevel]) {
        if (userPattern.length === gamePattern.length) {
            setTimeout(nextSequence, 1000);
        }
    } else {
        playSound("wrong");
        message.innerHTML = "GAME OVER! Your score was " + (level-1) + ". Press any key to restart";
        gameOver();
    }
}

// Flash button
function flashButton(color) {
    const button = document.querySelector(`.btn.${color}`);
    button.classList.add("flash");
    setTimeout(() => button.classList.remove("flash"), 200);
}

// Animate button press
function animatePress(color) {
    const button = document.querySelector(`.btn.${color}`);
    button.classList.add("flash");
    setTimeout(() => button.classList.remove("flash"), 100);
}

// Play sound
function playSound(name) {
    let audio;
    switch(name) {
        case "red": audio = new Audio("sounds/red.mp3"); break;
        case "blue": audio = new Audio("sounds/blue.mp3"); break;
        case "green": audio = new Audio("sounds/green.mp3"); break;
        case "yellow": audio = new Audio("sounds/yellow.mp3"); break;
        case "wrong": audio = new Audio("sounds/wrong.mp3"); break;
    }
    if(audio) audio.play();
}

// Game over
function gameOver() {
    gamePattern = [];
    level = 0;
    started = false;
}
