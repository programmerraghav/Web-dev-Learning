async function sleep(){
    return new Promise((resolve , reject) => {
        setTimeout(()=>{
            resolve(45);
        } , 1000);
    })
}

function sum (a,b,c){
    return a+b+c;
}

(async function main(){
    // let a = await sleep();
    // console.log(a);
    // let b = await sleep();
    // console.log(b);
    // let [x,y, ...rest] = [1,5,7,8,9,10];
    // console.log(x,y , rest);
    // let obj = {
    //     a:1,
    //     b:2,
    //     c:3
    // };
    // let {a, b} = obj;
    // console.log(a, b);
    // let arr = [1,2,3,4,5];
    // console.log(sum(arr[0], arr[1], arr[2]));
    // console.log(sum(...arr)); (Spread Operator --> (...) or Destructuring)
    console.log(num); //Hosting
    var num = 6; //Hosting can be done only with var and not with const, let because var creates a global variable / function
})() //This function is a IIFE(Imidiately invoked Function Expression)