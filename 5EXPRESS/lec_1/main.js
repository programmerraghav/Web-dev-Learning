import express from 'express';
const app = express();
const port = 3000;

app.use(express.static('lec_1/public'));

// app.get or app.post or app.put or app.delete(Path2D, handler)
app.get('/', (req, res) => {
  res.send('Hello World!');
});

app.get('/about', (req, res) => {
  res.send('About Us');
});

app.get('/contact', (req, res) => {
  res.send('Contact me');
});

app.get('/blog', (req, res) => {
  res.send('Hello Blog');
});


app.get('/blog/:slug', (req, res) => {
  // logic to fetch {slug} from the database
  // For URL: https://localhost:3000/blog/intro-to-javascript?mode=dark&region=in
  console.log(req.params);
  console.log(req.query);
  res.send(`hello ${req.params.slug}`);
});

// app.get('/blog/intro-to-js', (req, res) => {
//     // logic to fetch intro to js from the db
//     res.send('Hello intro-to-js!')
// })

// app.get('/blog/intro-to-python', (req, res) => {
//     // logic to fetch intro to python from the db
//     res.send('Hello intro-to-python!')
// })

app.listen(port, () => {
  console.log(`Example app listening on port ${port}`);
});