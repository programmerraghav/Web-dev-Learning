import express from "express";
import mongoose from "mongoose";
import Employee from "./models/database.js";

let a = await mongoose.connect("mongodb://localhost:27017/Company")
let app = express();
let port = 3000;


app.set("view engine", "ejs");
app.get("/", (req, res) => {
    res.render('index', { foo: 'FOO' });
});

app.get("/generate", async (req, res) => {
    //Generate random data
    let name = ["Raghav", "Harry", "Shaily", "Himanshu", "Divyansh", "Prazval"];
    let city = ["Delhi", "Mumbai", "Kolkata", "Bangalore", "Chennai", "Hyderabad", "Ahmedabad", "Pune", "Surat", "Jaipur"];
    let language = ["Javascript", "Java", "Python", "C++", "Rust", "Ruby"];
    for (let i = 0; i < 10; i++) {
        let rand = Math.random();
        let dat = new Employee({
            name: name[Math.floor(rand * 6)],
            salary: Math.floor(rand * 400000),
            languange: language[Math.floor(rand * 6)],
            city: city[Math.floor(rand * 10)],
            isManager: (Math.floor(rand * 2) >= 1)
        });
        await dat.save();
    }
    res.render('index', { foo: 'FOO' });
});

app.listen(port, () => {
    console.log(`Example express app is running on ${port}`);
});