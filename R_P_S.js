const choices = ["rock", "paper", "scissors"]
const PlayerDisplay = document.getElementById("Player_Display");
const ComputerDisplay = document.getElementById("Computer_Display");
const resultsDisplay = document.getElementById("ResultDisplay");
const ScoreDisplay_player =document.getElementById("PlayerScore");
const ScoreDisplay_computer =document.getElementById("ComputerScore");
let Player_score = 0;
let Computer_score = 0;
let Count = 0;

function Playgame(PlayerChoice){

    {
    //Genearate a random choice between index 0 to 2
    const ComputerChoice = choices[Math.floor(Math.random() * 3)]; //floor == rounding the numbers

    let results ="";
   
    //Results of the Choices
    if(ComputerChoice === PlayerChoice){
        results = "It's a TIE!!"
    }else{
        //Different scenario(s)
        switch(PlayerChoice){
            case "rock":
                results = (ComputerChoice === "scissors") ? "You Win"  : "You Lose"
                break
            case "paper":
                results = (ComputerChoice === "rock") ? "You Win" : "You Lose"
                break
            case "scissors":
                results = (ComputerChoice === "paper") ? "You Win" : "You Lose"
                break
        }

    }
    Count++;


    switch(results){
        case "You Win":
            Player_score ++
            Count +=1;
            break
        case "You Lose":
            Computer_score ++
            Count +=1;
            break
    }


    PlayerDisplay.textContent = `Player: ${PlayerChoice}`;
    ComputerDisplay.textContent = `Computer: ${ComputerChoice}`;
    resultsDisplay.textContent = `Results: ${results}`;
    ScoreDisplay_player.textContent = Player_score;
    ScoreDisplay_computer.textContent = Computer_score;
}

if(Count >= 5){
    if(Player_score> Computer_score){resultsDisplay.textContent = "You Win!";}
    else{resultsDisplay.textContent = "Computer Win!";}
}

}