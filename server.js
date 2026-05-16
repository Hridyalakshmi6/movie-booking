const express = require('express');
const app = express();

// Middleware
app.use(express.json());

// Import route files
const movieRoutes = require('./routes/movies');
const theaterRoutes = require('./routes/theaters');
const showRoutes = require('./routes/shows');

// Mount routes
// This means: "any request starting with /movies → handle in movies.js"
app.use('/movies', movieRoutes);
app.use('/theaters', theaterRoutes);
app.use('/shows', showRoutes);

// Home route
app.get('/', (req, res) => {
  res.json({
    message: 'MovieBooking API is running!',
    version: '1.0.0',
    endpoints: {
      movies: '/movies',
      theaters: '/theaters',
      shows: '/shows'
    }
  });
});

// 404 handler — catches any route that doesn't exist
// This must be LAST — Express tries routes in order
app.use((req, res) => {
  res.status(404).json({ error: 'Route not found' });
});

const PORT = 3000;
app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});