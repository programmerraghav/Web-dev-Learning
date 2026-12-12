//Excercise 1: Guess the number
let a = Math.ceil(1 + 99*Math.random());
let chances = 0 , number;

do{
    let number = prompt("Enter your guess");
    if(number<a){
        console.log("Number is smaller than the guess");
        chances++;
    } else if(number>a){
        console.log("Number is greater than the guess");
        chances++;
    } else {
        console.log("Your Guess is Correct!");
        break;
    }
    
} while(number!=a);

console.log("Number:", a);
console.log("Score:", 100-chances);