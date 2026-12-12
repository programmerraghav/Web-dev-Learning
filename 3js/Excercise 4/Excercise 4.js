console.log("Script loaded");
// let boxes = document.getElementsByClassName("box"); Select all elements with the class "box"
// let boxes = document.querySelectorAll(".box"); Select all elements with the class "box"
let boxes = document.querySelector(".container").children; // Select all children of the element with the class "container"
console.log(boxes);
function getRandomNumber() {
    let val1 = Math.ceil(0 + Math.random() * 255);
    let val2 = Math.ceil(0 + Math.random() * 255);
    let val3 = Math.ceil(0 + Math.random() * 255);
    console.log(val1, val2, val3);
    return `rgb(${val1} , ${val2}, ${val3})`;
}
Array.from(boxes).forEach(e => {
    let x = getRandomNumber()
    e.style.backgroundColor = x; // Set the background color of each box to a random color
    e.innerHTML = x; // Set the background color of each box to a random color
});