const rockBtn = document.querySelector("#rock");
const paperBtn = document.querySelector("#paper");
const scissorsBtn = document.querySelector("#scissors");
const result = document.querySelector("#result");


let comupterScore = 0;
let humanScore = 0;


function getComputerChoice() {
    let comupterChoice = Math.floor(Math.random() * 3) + 1;

    return comupterChoice;
}

function playRound(humanChoice) {

    const comupterChoice = getComputerChoice();

    switch (humanChoice) {
        case "rock":
            humanChoice = 1;
            break
        case "paper":
            humanChoice = 2;
            break;
        case "scissors":
            humanChoice = 3;
            break;
        default:
            alert(humanChoice);
            break;
    }
    let text = "";
    if (humanChoice === comupterChoice) {
        comupterScore++;
        humanScore++;
        text = "DRAW | Player Score: " + humanScore + " | Computer Score: " + comupterScore;

    }
    else if ((humanChoice === 1 && comupterChoice === 3) || (humanChoice === 2 && comupterChoice === 1) || (humanChoice === 3 && comupterChoice === 2)) {
        humanScore++;
        text = "PLAYER WINS | Player Score: " + humanScore + " | Computer Score: " + comupterScore;
        
    }
    else{
        comupterScore++;
        text = "COMPUTER WINS | Player Score: " + humanScore + " | Computer Score: " + comupterScore;
        
    }
    result.textContent = "Result: " + text;
}   

rockBtn.addEventListener("click", () => playRound("rock"));
paperBtn.addEventListener("click", () => playRound("paper"));
scissorsBtn.addEventListener("click", () => playRound("scissors"));