const express = require('express');
const router = express.Router();
const { shows, movies, theaters } = require('../data/mockData');

// GET /shows — get all shows
// Optional filters: movieId, theaterId, date
// Example: /shows?movieId=1
// Example: /shows?movieId=1&theaterId=1
router.get('/', (req, res) => {
  const { movieId, theaterId, date } = req.query;

  // Start with all shows, then narrow down
  let results = shows;

  if (movieId) {
    results = results.filter(s => s.movieId === parseInt(movieId));
  }

  if (theaterId) {
    results = results.filter(s => s.theaterId === parseInt(theaterId));
  }

  if (date) {
    results = results.filter(s => s.date === date);
  }

  res.json(results);
});

// GET /shows/:id — get one show with full movie and theater details
// This is called a "populated" or "joined" response
router.get('/:id', (req, res) => {
  const id = parseInt(req.params.id);
  const show = shows.find(s => s.id === id);

  if (!show) {
    return res.status(404).json({ error: 'Show not found' });
  }

  // Enrich the show with movie and theater details
  // Instead of just returning IDs, we return full objects
  const movie = movies.find(m => m.id === show.movieId);
  const theater = theaters.find(t => t.id === show.theaterId);

  const enrichedShow = {
    ...show,         // spread all show fields
    movie: movie,    // attach full movie object
    theater: theater // attach full theater object
  };

  res.json(enrichedShow);
});

// POST /shows/:id/select-seats
// Simulates selecting seats for a show
// The user sends: { "seats": 2 }
// We check if enough seats are available
router.post('/:id/select-seats', (req, res) => {
  const id = parseInt(req.params.id);
  const show = shows.find(s => s.id === id);

  if (!show) {
    return res.status(404).json({ error: 'Show not found' });
  }

  // Get how many seats the user wants to book
  // req.body contains the data they sent
  const { seats } = req.body;

  // Validate: did they send the seats field?
  if (!seats) {
    return res.status(400).json({ error: 'Please provide number of seats' });
  }

  // Validate: is it a valid number?
  if (seats < 1 || seats > 10) {
    return res.status(400).json({ error: 'You can book between 1 and 10 seats' });
  }

  // Check if enough seats are available
  if (seats > show.availableSeats) {
    return res.status(400).json({
      error: 'Not enough seats available',
      availableSeats: show.availableSeats
    });
  }

  // All good — respond with booking summary
  // Note: we're not saving anything to a database yet
  // That comes on Day 3 onwards
  res.status(200).json({
    message: 'Seats selected successfully',
    show: {
      id: show.id,
      date: show.date,
      time: show.time
    },
    seatsRequested: seats,
    pricePerSeat: show.price,
    totalPrice: seats * show.price
  });
});

module.exports = router;