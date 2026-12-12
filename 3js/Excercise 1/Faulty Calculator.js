let a = Math.random()

let obj = {
    "+": "-",
    "-": "/",
    "*": "+",
    "/": "**"
}

let d = prompt("enter any number")
let c = prompt("enter operator")
let b = prompt("enter any number")

if (a < 0.1) {
    c = obj[c];
}
alert(`The result is ${eval(`${d} ${c} ${b}`)}`);

console.log(c)
console.log(a);