console.log(document.querySelector(".container").innerHTML);

console.log(document.querySelector(".container").outerHTML);

console.log(document.querySelector(".container").innerText);

console.log(document.querySelector(".container").tagName);

console.log(document.querySelector(".container").nodeName);

console.log(document.querySelector(".container").textContent);

console.log(document.querySelector(".container").hidden)

document.querySelector(".box").innerHTML = "Hey I am Raghav "

console.log(document.querySelector(".box").hasAttribute("style"))

console.log(document.querySelector(".box").getAttribute("style"))

document.querySelector(".box").setAttribute("style" , "display: inline;")

console.log(document.querySelector(".box").attributes);

document.querySelector(".box").removeAttribute("style")

let div = document.createElement("div")
div.innerHTML = "Hey I am an inserted element"
div.setAttribute("class" , "InsertedElement")
// document.querySelector(".container").append(div)
// document.querySelector(".container").prepend(div)
// document.querySelector(".container").before(div)
// document.querySelector(".container").after(div)
// document.querySelector(".container").replaceWith(div)
document.querySelector(".container").insertAdjacentHTML("beforebegin", "<b>Hey I am an inserted element</b>")