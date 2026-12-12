import express from 'express';
const router = express.Router();

// define the home page route
router.get('/', (req, res) => {
  res.send('Blog home page');
});

// define the about route
router.get('/about', (req, res) => {
  res.send('About blog');
});

router.get('/bloghost/:slug', (req, res) => {
  res.send(`fetch the blogpost for ${req.params.slug}`);
});

export default router;
