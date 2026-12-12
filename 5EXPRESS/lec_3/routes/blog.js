import express from 'express';
const routers = express.Router();

routers.use((req, res, next) => {
    console.log('Time:', Date.now());
    next();
})

routers.get('/', (req, res) => {
    res.send('Blog Home page');
})

routers.get('/blogpost/:slug', (req,res) => {
    res.send(`Hey its ${req.params.slug}`);
});

export default routers;