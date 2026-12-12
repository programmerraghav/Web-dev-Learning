import express from 'express';
import path from 'path';
import blog from './routes/blog.js';
import shop from './routes/shop.js';
const __dirname = path.dirname('main.js');
const app = express();
const port = 3000;

app.use(express.static('lec_2/public'));
app.use('/blog',blog);
app.use('/shop',shop);

app.get('/', (req, res) => {
    console.log("Hey its a get request");
    res.send('Hello World');
}).post('/', (req, res) => {
    console.log("Hey its a post request");
    res.send('Hello World post');
});

app.put('/', (req, res) => {
    console.log("Hey its a put request");
    res.send('Hello World put');
});

app.get('/index', (req, res) => {
    console.log("Hey its a index");
    res.sendFile('lec_2/templates/index.html', { root: __dirname });
});

app.get('/api', (req, res) => {
    console.log("Hey its a json");
    res.json({ a: 1, b: 2, c: 3, d: 4, name: ["Raghav" , "Goyal"] });
});

app.listen(port, () => {
    console.log(`Example app listening on port: ${port}`);
});