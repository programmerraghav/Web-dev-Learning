let n = 5;
let a = [];
for(let i = 1 ; i<=n ; i++){
    a.push(i);
}
let x = ((a,b)=>{
    return a*b;
})
console.log(a.reduce(x));