const randomDelay = () => {
    
    return new Promise((resolve, reject) => {

        timeout = 1 + 6 * Math.random();
        setTimeout(() => {
            resolve();
        }, timeout * 1000);
    })
}

let t = setInterval(() => {

    let last = document.body.lastElementChild;

    if (last.innerHTML.endsWith("...")) {
        last.innerHTML = last.innerHTML.slice(0, last.innerHTML.length - 3);
    } else {
        last.innerHTML += ".";
    }
}, 200);

async function additem(item) {

    let div = document.createElement("div");
    div.innerHTML = item;
    document.body.append(div);
}

async function main() {

    let messages = [
        "Initializing system",
        "Reading your Files",
        "Password Files detected",
        "Sending all passwords and personal files to server",
        "Cleaning up"
    ];

    for (let message of messages) {
        await additem(message);
        await randomDelay();
    }

    clearInterval(t);
}

main();