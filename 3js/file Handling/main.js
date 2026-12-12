const fs = require("fs")

// console.log(fs);

console.log("starting");

fs.writeFile("raghav.txt", "Raghav is own boss", () => {
    console.log("done");
    fs.readFile("raghav.txt", (error,data) => {
        console.log(error, data.toString());
    })
});

fs.appendFile("raghav.txt", "programmerraghav", (e,d)=>{
    console.log(d);
})
console.log("ending");