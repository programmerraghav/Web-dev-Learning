let a = prompt("Enter 1st number");
let b = prompt("Enter 2nd number");
if(isNaN(a) || isNaN(b)){
    throw SyntaxError("Sorry this is not allowed");
}

let sum = parseInt(a) + parseInt(b);
try {
    console.log("The sum is " + sum);
} catch (error) {
    console.log("Error aa gya bhai");
} finally { // used in function because if we aply a return statement then nothing will run but finally will run
    console.log("files are closed");
}

function main(){
    let sum = parseInt(a) + parseInt(b);
    try {
        console.log("The sum is " + sum);
        return true;
    } catch (error) {
        console.log("Error aa gya bhai");
        return false;
    } finally { // used in function because if we aply a return statement then nothing will run but finally will run
        console.log("files are closed");
       
    }   
    console.log("It is out of finally");
}

let v = main();
console.log(v);