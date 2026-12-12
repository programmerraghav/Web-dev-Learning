console.log("Welcome Back Raghav");

// let boxes = document.getElementsByClassName("box")
// console.log(boxes);
// boxes[1].style.backgroundColor = "red";

// let target = document.getElementById("red")
// console.log(target);
// target.style.backgroundColor = "brown";

// document.getElementById("red").style.backgroundColor = "red"

// document.querySelector(".box").style.backgroundColor = "red"

document.querySelectorAll(".box").forEach(element => {
    element.style.backgroundColor = "green"
});

let e = document.getElementsByTagName("div")
console.log(e[3].matches("#red"));
console.log(e[2].matches("#red"));
console.log(e[0].closest(".container"));
console.log(document.querySelector(".container").contains(e[3]));
