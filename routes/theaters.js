const express = require('express');
const router = express.Router();
const { theaters } = require('../data/mockData');

// GET /theaters — get all theaters
// Optional: filter by city
// Example: /theaters?city=Mumbai
router.get('/', (req, res) => {
  const { city } = req.query;

  if (city) {
    const filtered = theaters.filter(
      t => t.city.toLowerCase() === city.toLowerCase()
    );
    return res.json(filtered);
  }

  res.json(theaters);
});

// GET /theaters/:id — get one theater
router.get('/:id', (req, res) => {
  const id = parseInt(req.params.id);
  const theater = theaters.find(t => t.id === id);

  if (!theater) {
    return res.status(404).json({ error: 'Theater not found' });
  }

  res.json(theater);
});

module.exports = router;