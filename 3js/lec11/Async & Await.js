
// async function getdata() {
//     return new Promise((resolve, reject) => {
//         setTimeout(() => {
//             resolve(455);
//         }, 3500);
//     });
// }

// settle means resolve or reject
// resolve means promise has settled successfully
// reject means promise has not settled successfully

async function getdata() {
    let a = await fetch('https://jsonplaceholder.typicode.com/todos/1')
    let data = await a.json();
    console.log(data);
    return data;
}

async function main() {
    console.log('Loading modules');
    console.log('Do something new');
    console.log('Load Data');
    let data = await getdata();
    console.log(data);
    console.log('process data');
    console.log('task 1');
}

main();
let data = getdata();
data.then((v) => {
    console.log(v);
    console.log('process data');
    console.log('task 2');
});

