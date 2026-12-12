"use server"
import fs from "fs/promises"

export const submitAction = async (e) => {
    console.log(e.get("name"), e.get("add"))
    await fs.appendFile("harry.txt", `\nName id ${e.get("name")}\nAddress is ${e.get("add")}`)
}