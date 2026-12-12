const fs = require("fs");
console.log(fs);

console.log("starting");
// fs.writeFileSync("raghav.txt", "Raghav is boss");

fs.writeFile("raghav.txt", "Raghav is bosssssssss", () => {
    console.log("done");
    fs.readFile("raghav.txt", (err, data)=>{
        console.log( data.toString());

    })
});

fs.appendFile("raghav1.txt", "Raghav is boss", (e, d) => {
    console.log(d);
})
console.log("file written");