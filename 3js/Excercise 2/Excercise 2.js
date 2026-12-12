let Adjectives ={
    1: "Crazy",
    2: "Amazing",
    3: "Fire"
}

let Shop_Name ={
    1: "Engine",
    2: "Foods",
    3: "Garments"
}

let Anothor_name ={ 
    1: "Bros",
    2: "Limited",
    3: "Hub"
}

function getRandomInt(min, max) {
    return Math.floor(Math.random() * (max - min + 1)) + min;
}

let a = getRandomInt(1, 3)
let b = getRandomInt(1, 3)
let c = getRandomInt(1, 3)

let adj = Adjectives[a]
let shop = Shop_Name[b]
let ano = Anothor_name[c]
console.log(adj.concat(" ", shop, " ", ano));