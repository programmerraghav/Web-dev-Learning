let arr = [1, 2, 3, 4, 5]

console.log(arr.length);
console.log(arr[0]);
console.log(arr[1]);
console.log(arr[2]);
console.log(arr[3]);
console.log(arr[4]);
console.log(arr[5]);

arr[0] = 10
console.log(arr);
console.log(typeof arr);
console.log(arr.toString());
console.log(arr.join(" and "));
arr.pop()
console.log(arr);
arr.push("Raghav")
console.log(arr);
arr.shift()
console.log(arr);
arr.unshift("Goyal")
console.log(arr);
delete arr[2]
console.log(arr);
arr.sort()
console.log(arr);
arr.splice(2,5,5,6,7)
console.log(arr);