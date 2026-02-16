                    // Guessing game
// user enter a max no. & then tries to guess a random generated no. b/w 1 to max.
const maxNum = prompt("enter the max number");
const randomNum = Math.floor(Math.random() * maxNum) + 1;
let guess = prompt("guess the number");
while(true){
    if(guess == "quit"){
        console.log("user quit");
        break;
    }else if(guess == randomNum){
        console.log("you are right! congrats!! random number was", randomNum);
        break;
    }else if(guess < randomNum){
        guess = prompt("Hint: your guess was too small. Please try again");
    }else if(guess > randomNum){
        guess = prompt("Hint: your guess was too large. Please try again");
    }else{
        guess = prompt("please enter valid number");
    }
}