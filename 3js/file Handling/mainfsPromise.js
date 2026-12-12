import fs from "fs/promises"

let a = await fs.readFile("raghav.txt");

let b = await fs.appendFile("raghav.txt", "\n\n\n\n\nthis is amazing");

console.log(a.toString());