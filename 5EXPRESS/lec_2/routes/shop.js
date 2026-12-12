import express from 'express';
const router = express.Router();

// define the home page route
router.get('/', (req, res) => {
  res.send('shop home page');
});

// define the about route
router.get('/about', (req, res) => {
  res.send('About shop');
});

router.get('/shophost/:slug', (req, res) => {
  res.send(`fetch the shophost for ${req.params.slug}`);
});

export default router;
