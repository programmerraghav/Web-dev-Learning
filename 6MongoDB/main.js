import mongoose from "mongoose";
import express from "express";
import { Todo } from "./models/Todo.js"
const app = express();
const port = 3000;

let a = await mongoose.connect("mongodb://localhost:27017/todo")

app.get('/', (req, res) => {
    const todo = new Todo({title: "hey its a todo", desc: "its a demo", isDone: false});
    todo.save();
    res.send(`Hello World`);
})

app.listen(port, () => {
    console.log(`Example app listening on port ${port}`);
});
