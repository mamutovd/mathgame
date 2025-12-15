let difficulty = 'easy';
let ropePosition = 50; // percentage from left
let currentProblem = {};
let team1Score = 0;
let team2Score = 0;
let gameActive = true;

function setDifficulty(level) {
    difficulty = level;
     document.querySelectorAll('.difficulty-btn').forEach(btn => {
        btn.classList.remove('active');
    });
    event.target.classList.add('active');
    restartGame();
}

function generateProblem() {
    if (difficulty === 'easy') {
        return generateEasyProblem();
    } else if (difficulty === 'medium') {
        return generateMediumProblem();
    } else {
        return generateHardProblem();
    }
}

function generateEasyProblem() {
    const operations = ['+', '-'];
    const op = operations[Math.floor(Math.random() * operations.length)];
    let num1 = Math.floor(Math.random() * 50) + 1;
    let num2 = Math.floor(Math.random() * 50) + 1;
            
    if (op === '-' && num2 > num1) {
        [num1, num2] = [num2, num1];
    }
    
const answer = op === '+' ? num1 + num2 : num1 - num2;
    return {
        text: `${num1} ${op} ${num2}`,
        answer: answer
    };
}

function generateMediumProblem() {
    const a = Math.floor(Math.random() * 5) + 1;
    const b = Math.floor(Math.random() * 10) - 5;
    const c = Math.floor(Math.random() * 10) - 5;
            
    const discriminant = b * b - 4 * a * c;
    
    return {
        text: `Find discriminant D for: ${a}x² ${b >= 0 ? '+' : ''}${b}x ${c >= 0 ? '+' : ''}${c} = 0`,
        answer: discriminant
    };
}

function generateHardProblem() {
    const a = Math.floor(Math.random() * 10) - 5;
    const b = Math.floor(Math.random() * 20) - 10;
    const x = Math.floor(Math.random() * 10) - 5;
            
    const answer = a * x + b;
            
    return {
        text: `Find f(${x}) if f(x) = ${a}x ${b >= 0 ? '+' : ''}${b}`,
        answer: answer
        };
    }

function displayProblem() {
    currentProblem = generateProblem();
    document.getElementById('problem').textContent = currentProblem.text;
    document.getElementById('feedback').textContent = '';
    document.getElementById('team1-answer').value = '';
    document.getElementById('team2-answer').value = '';
}

function submitAnswer(team) {
    if (!gameActive) return;

    const inputId = `team${team}-answer`;
    const answer = parseFloat(document.getElementById(inputId).value);
    const feedback = document.getElementById('feedback');

    if (isNaN(answer)) {
        feedback.textContent = `Team ${team}: Please enter a number!`;
        feedback.className = 'feedback incorrect';
        return;
    }

    if (answer === currentProblem.answer) {
        feedback.textContent = `Team ${team} is CORRECT! 🎉`;
        feedback.className = 'feedback correct';
                
    if (team === 1) {
        team1Score++;
        ropePosition -= 4; // Move rope toward team 1
    } else {
        team2Score++;
        ropePosition += 4; // Move rope toward team 2
        }

updateScore();
updateRope();
                
setTimeout(() => {
    if (gameActive) {
        displayProblem();
    }
}, 1500);
} else {
    feedback.textContent = `Team ${team} is incorrect. Try again!`;
    feedback.className = 'feedback incorrect';
}
}

function updateScore() {
    document.getElementById('team1-score').textContent = team1Score;
    document.getElementById('team2-score').textContent = team2Score;
}

function updateRope() {
    const marker = document.getElementById('ropeMarker');
    marker.style.left = ropePosition + '%';

    if (ropePosition <= 20) {
        endGame(1);
    } else if (ropePosition >= 80) {
        endGame(2);
    }
}

function endGame(winner) {
    gameActive = false;
    const overlay = document.getElementById('victoryOverlay');
    const winnerDisplay = document.getElementById('winnerDisplay');
            
    if (winner === 1) {
        winnerDisplay.textContent = '🦸 Team 1 Wins! 🎊';
        winnerDisplay.style.color = '#3182ce';
    } else {
        winnerDisplay.textContent = '🦹 Team 2 Wins! 🎊';
        winnerDisplay.style.color = '#e53e3e';
    }
            
    overlay.classList.add('show');
}

function restartGame() {
    ropePosition = 50;
    gameActive = true;
    team2Score = 0;
    team1Score = 0;
    updateRope();
    updateScore();
    displayProblem();
    document.getElementById('victoryOverlay').classList.remove('show');
}
document.getElementById('team1-answer').addEventListener('keypress', (e) => {
    // Allow Enter key to submit answers
    if (e.key === 'Enter') submitAnswer(1);});
    document.getElementById('team2-answer').addEventListener('keypress', (e) => {
        if (e.key === 'Enter') submitAnswer(2);
    });

// Start the game
 displayProblem();