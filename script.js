let score = 0;
let timeLeft = 30;
let targetNumber = 0;
let timerInterval;

const ballContainer = document.getElementById('ball-container');
const scoreDisplay = document.getElementById('score');
const timerDisplay = document.getElementById('timer');
const targetDisplay = document.getElementById('target-number');

// 1. Just creates the 100 balls without resetting score/timer
function refreshBoard() {
    targetNumber = Math.floor(Math.random() * 10);
    targetDisplay.innerText = targetNumber;

    ballContainer.innerHTML = '';
    for (let i = 0; i < 100; i++) {
        const ball = document.createElement('div');
        ball.classList.add('ball');
        ball.innerText = Math.floor(Math.random() * 10);

        // Random colors
        const hue = Math.floor(Math.random() * 360);
        ball.style.backgroundColor = `hsl(${hue}, 70%, 50%)`;

        ballContainer.appendChild(ball);
    }
}

// 2. Initial Start (Resets everything)
function startGame() {
    score = 0;
    timeLeft = 30;
    scoreDisplay.innerText = score;
    timerDisplay.innerText = timeLeft;
    refreshBoard();
    startTimer();
}

function startTimer() {
    clearInterval(timerInterval);
    timerInterval = setInterval(() => {
        timeLeft--;
        timerDisplay.innerText = timeLeft;
        if (timeLeft <= 0) {
            clearInterval(timerInterval);
            showGameOver();
        }
    }, 1000);
}

// 3. EVENT DELEGATION: The logic for hitting a ball
ballContainer.addEventListener('click', (event) => {
    if (event.target.classList.contains('ball')) {
        const clickedNumber = parseInt(event.target.innerText);

        if (clickedNumber === targetNumber) {
            score += 5; // Increases score
            scoreDisplay.innerText = score; // Updates the UI
            refreshBoard(); // Only refreshes balls, DOES NOT reset score
        } else {
            // Optional: Penalty for wrong click
            score = Math.max(0, score - 2);
            scoreDisplay.innerText = score;
        }
    }
});

function showGameOver() {
    const overlay = document.createElement('div');
    overlay.style = "position:fixed; top:0; left:0; width:100%; height:100%; background:rgba(0,0,0,0.8); display:flex; justify-content:center; align-items:center; z-index:100;";

    const box = document.createElement('div');
    box.style = "background:#FFC0CB; padding:40px; border-radius:20px; text-align:center; border: 5px solid #FF69B4; font-family: sans-serif;";
    box.innerHTML = `<h1 style="color:#D02090; margin-top:0;">GAME OVER</h1>
                     <p style="font-size:24px; color:#333;">Final Score: <b>${score}</b></p>`;

    const restartBtn = document.createElement('button');
    restartBtn.innerText = "RESTART GAME";
    restartBtn.style = "background:#FF1493; color:white; border:none; padding:15px 30px; font-size:18px; border-radius:10px; cursor:pointer; font-weight:bold; margin-top:10px;";

    restartBtn.onclick = () => {
        document.body.removeChild(overlay);
        startGame();
    };

    box.appendChild(restartBtn);
    overlay.appendChild(box);
    document.body.appendChild(overlay);
}

// Start the game for the first time
startGame();