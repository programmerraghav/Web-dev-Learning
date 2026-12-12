
console.log("Welcome Back Raghav");
function nice(name) {   
    console.log("Welcome Back " + name);
    console.log("Welcome Back " + name);
    console.log("Welcome Back " + name);
    console.log("Welcome Back " + name);
}

let n = "Raghav Goyal!"
nice(n)

function sum(a, b, c=3){
    return a+b+c
}

result1 = sum(3,5)
result2 = sum(3,5,11)
console.log("The sum of 3, 5 & default value is: " + result1)
console.log("The sum of 3, 5 & 11 is: " + result2)

// arrow function
const func1 = (x)=>{
    console.log("I am an arrow function " + x )
}

func1(66)
func1(6)
func1(656)
func1(6644)

