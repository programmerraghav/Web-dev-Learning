import express from 'express';
import path from "path";
const __dirname = path.dirname('main.js');
const app = express();
const port = 3000;

app.set("view engine", "ejs");

app.get('/', (req, res) => {
    let siteName = "Addidas";
    let searchText = "Search Now";
    res.render('index', {searchText, siteName});
});

app.get('/blog/:slug', (req, res) => {
    let blogTitle = "Addidas why and when?";
    let blogContent = "Its a good brand";
    res.render('blogpost', {blogContent, blogTitle});
});

app.listen(port, () => {
    console.log(`Example app listening on port ${port}`);
});