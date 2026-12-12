import fs from "fs/promises";

let a = await fs.readFile("raghav.txt");

let b = await fs.appendFile("raghav1.txt", "\nRaghav is bossss");

console.log(a.toString(), b);
