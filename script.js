let form=document.getElementById("rpsForm");
form.addEventListener("submit", function(event) {
	event.preventDefault();
	
	//User's choise
	let userChoice=document.querySelector('input[name="choice"]:checked').value;
	
	//computer's random choice
	let choices = ["rock", "paper", "scissors"];
	let randomNumber = Math.floor(Math.random()*3);
	let computeChoice = choices[randomNumber];
	
	//show players' choices
	let resultMessage="You chose " +userChoice+ ". Computer chose "+computeChoice +".<br>";
	
	//calculations
	
	if (userChoice === computeChoice) {
		resultMessage += "It's a tie, play again!"
	}
	else if (userChoice ==="rock") {
		if (computeChoice === "scissors") {
			resultMessage += "Rock beats Scissors. You won!";
		}
		else {
			resultMessage += "Paper beats Rock. You lost!";
		}
	}
	else if (userChoice ==="paper") {
		if (computeChoice === "rock") {
			resultMessage += "Paper beats Rock. You won!";
		}
		else {
			resultMessage += "Scissors beat Paper. You lost!";
		}
	}
	else if (userChoice ==="scissors") {
		if (computeChoice === "paper") {
			resultMessage += "Scissors beat Paper. You won!";
		}
		else {
			resultMessage += "Rock beats Scissors. You lost!";
		}
	}
	//show result
	let resultElement=document.getElementById("result");
	resultElement.innerHTML=resultMessage;
});
	