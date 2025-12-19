//generate a random number between 1 and 100

//global variable
let randomNumber = Math.floor(Math.random() * 100) + 1;
let attempts = 0;
let feedbackTextHigher = ["Oooo try a bit lower", "Nah go lower", "Nope, you went too high", "yea go lower"]
let feedbackTextLower = ["No... you went too low", "You have to go higher", "Higher you must go", "try a little higher"]

//function to check users guess
function checkGuess(){
    const guessInput = document.getElementById('guess');
    const feedback = document.getElementById('feedback');
    const userGuess = parseInt(guessInput.value);
    document.getElementById('guess').value = " ";


    attempts++
    if(userGuess > 100 || userGuess < 1){
        feedback.textContent = "Please Enter a Valid Number Between 1 And 100"
        feedback.style.color = 'red';
        return;
    } else if(userGuess > randomNumber){
        // arrayName[index]
        feedback.textContent = feedbackTextHigher[ Math.floor(Math.random() * 3) + 0]
        return;
    } else if(userGuess < randomNumber){
        feedback.textContent = feedbackTextLower[Math.floor(Math.random() * 3) + 0]
    }else if(userGuess === randomNumber){
        feedback.textContent = "Woo Hoo! You did it in " + attempts + " tries"
        feedback.style.color = "green"
    } else{
        feedback.textContent = "Invalid"
        feedback.style.color = "red"
    }
}

function resetGame(){
    attempts = 0;
    document.getElementById('feedback').textContent = ' ';
    document.getElementById('guess').value = ' ';
    randomNumber = Math.floor(Math.random() * 100) + 1;
}