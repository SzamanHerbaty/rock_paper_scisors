
let comupterScore = 0;
let humanScore = 0;


function getComputerChoice() {
    let comupterChoice = Math.floor(Math.random() * 3) + 1;

    return comupterChoice;
}


function getHumanChoice() {

    let humanChoice = prompt("Enter your choice").toLocaleLowerCase().trim();


    while (humanChoice != "rock" && humanChoice != "paper" && humanChoice != "scissors"){
        alert("You enter a wrong value");
        humanChoice = prompt("Enter your choice").toLocaleLowerCase();
    }

    return humanChoice;

}

function playRound(humanChoice, comupterChoice) {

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
    
    if (humanChoice === comupterChoice) {
        comupterScore++;
        humanScore++;
        return "DRAW | Player Score: " + humanScore + " | Computer Score: " + comupterScore;
    }
    else if ((humanChoice === 1 && comupterChoice === 3) || (humanChoice === 2 && comupterChoice === 1) || (humanChoice === 3 && comupterChoice === 2)) {
        humanScore++;
        return "PLAYER WINS | Player Score: " + humanScore + " | Computer Score: " + comupterScore;
    }
    else{
        comupterScore++;
        return "COMPUTER WINS | Player Score: " + humanScore + " | Computer Score: " + comupterScore;
    }
}   

function playGame(){
    
    for (let i = 0; i < 5; i++){
        const computer_choice = getComputerChoice();
        const human_choice = getHumanChoice();
        
        console.log(human_choice);
        console.log(computer_choice);


        alert(playRound(human_choice, computer_choice))
    }

    if (humanScore > comupterScore){
        alert("Player wins | Player Score: " + humanScore + " | Computer Score: " + comupterScore);
    }
    else if (humanScore === comupterScore){
        alert("DRAW | Player Score: " + humanScore + " | Computer Score: " + comupterScore);
    }
    else{
        alert("Computer wins | Player Score: " + humanScore + " | Computer Score: " + comupterScore);
    }

    console.log(comupterScore, humanScore);
}

playGame();