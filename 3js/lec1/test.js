const accountId = 145566
let accountEmail = "raghav@google.com"
let accountPassword = 12345
accountCity = "Jaipur"
let accountState;
// we dont use var to declare variables because of issue in block scope and functional scope

// accountId = 2 // not allowed
console.log(accountId);

{
    let accountPassword = 66666;
    console.log(accountPassword)
}
console.log(accountPassword);

console.log(typeof accountEmail, typeof accountPassword)

accountPassword = "21212"
accountEmail = "account@mfmfm.com"
accountCity = "Bengluru"
console.table([accountId, accountEmail, accountPassword, accountCity, accountState])

let o = {
    "name": "Raghav",
    "job code" : "nnn"
}

console.log(o)
o.salary = "100crores"
console.log(o)
o.salary = "500crores"
console.log(typeof o)
console.log(o)

