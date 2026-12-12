import express from 'express';
import routers from './routes/blog.js';
import fs from 'fs/promises'
const app = express();
const port = 3000;

app.use(express.static("lec_3/public"));
app.use('/blog',routers);

// Middleware 1 - Logger for our application
app.use((req, res, next) => {
    console.log("m1");
    req.harry = "I am harry bhai";
    fs.appendFile("lec_3/logs.txt", `${Date.now().toString()} is a ${req.method}\n`);
    console.log(`${Date.now()} is a ${req.method}`);
    next();
});

// Middleware 2
app.use((req,res,next) => {
    console.log('m2');
    req.raghav = "I am Raghav Bhai";
    next();
})

app.get('/', (req, res) => {
    res.send('Hello World');
});

app.get('/contact', (req, res) => {
    res.send('Hello contact');
});

app.get('/about', (req, res) => {
    res.send('Hello about', req.harry);
});

app.listen(port, () => {
    console.log(`Example app listening on port ${port}`);
});
