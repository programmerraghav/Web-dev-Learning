function createCard(Title, cname, views, months, duration, thumbnail) {
    let views2;
    if (views < 1000) {
        views2 = views;
    } else if (views >= 1000 && views < 1000000) {
        views2 = views / 1000 + "K";
    } else if (views >= 1000000 && views < 1000000000) {
        views2 = views / 1000000 + "M";
    } else {
        views2 = views / 1000000 + "B";
    }
    let html = `<div class="card">
            <div class="image">
                <img src="${thumbnail}" alt="">
                <div class="capsule">${duration}</div>
            </div>
            <div class="text">
                <h1>${Title}</h1>
                <p>${cname} . ${views2} views . ${months} months ago</p>
            </div>
        </div>`;
    document.querySelector(".container").innerHTML = document.querySelector(".container").innerHTML + html;
}
document.querySelector("button").addEventListener("click", function () {
    createCard("Introduction", "Code With Harry", 750000, 2, "31:22", "https://i.ytimg.com/vi/tVzUXW6siu0/hqdefault.jpg?sqp=-oaymwEnCPYBEIoBSFryq4qpAxkIARUAAIhCGAHYAQHiAQoIGBACGAY4AUAB&rs=AOn4CLCKktmHuXV_macV6MoUwhKxwzXJ7w")
})