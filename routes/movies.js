// express.Router() creates a mini-application that handles
// routes for a specific feature. Think of it as a sub-menu.
const express = require('express');
const router = express.Router();

// Import our mock data
// The '..' means "go up one folder level" (from routes/ to moviebooking/)
// Then go into data/ and get mockData.js
const { movies } = require('../data/mockData');

// GET /movies — return all movies
// Optional: filter by genre using query parameter
// Example: /movies?genre=Action
router.get('/', (req, res) => {
  const { genre } = req.query;

  if (genre) {
    // Filter movies where genre matches (case-insensitive)
    const filtered = movies.filter(
      m => m.genre.toLowerCase() === genre.toLowerCase()
    );
    return res.json(filtered);
  }

  // No filter? Return everything
  res.json(movies);
});

// GET /movies/:id — return a single movie
router.get('/:id', (req, res) => {
  const id = parseInt(req.params.id);
  const movie = movies.find(m => m.id === id);

  if (!movie) {
    return res.status(404).json({ error: 'Movie not found' });
  }

  res.json(movie);
});

module.exports = router;