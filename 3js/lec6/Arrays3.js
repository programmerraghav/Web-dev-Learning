let a = [1,13,5,6,11]

let newArr = a.map(e => {
    return e ** 2;
})

console.log(newArr);

const greterThanSeven = (e)=>{
    if(e >7){
        return true
    }
    return false
}

console.log(a.filter(greterThanSeven).toString());

let a2 = [1,2,3,4,5,6]

const add = (a, b)=>{
    return a+b
}

console.log(a2.reduce(add));

let a3 = Array.from("Raghav")
console.log(a3);
