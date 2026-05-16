// ============================================================
// MOCK DATA
// This file contains all our fake/static data.
// On Day 3, we'll move this to a real Supabase database.
// Having it in one place makes it easy to replace later.
// ============================================================

const movies = [
  {
    id: 1,
    title: "Interstellar",
    genre: "Sci-Fi",
    rating: 8.6,
    duration: 169,
    language: "English",
    poster: "https://via.placeholder.com/200x300?text=Interstellar",
    description: "A team of explorers travel through a wormhole in space."
  },
  {
    id: 2,
    title: "KGF Chapter 2",
    genre: "Action",
    rating: 8.2,
    duration: 168,
    language: "Kannada",
    poster: "https://via.placeholder.com/200x300?text=KGF2",
    description: "Rocky's bloodthirsty past catches up with him."
  },
  {
    id: 3,
    title: "Pathaan",
    genre: "Action",
    rating: 5.9,
    duration: 146,
    language: "Hindi",
    poster: "https://via.placeholder.com/200x300?text=Pathaan",
    description: "India's most wanted spy comes back to save the nation."
  },
  {
    id: 4,
    title: "RRR",
    genre: "Drama",
    rating: 7.9,
    duration: 182,
    language: "Telugu",
    poster: "https://via.placeholder.com/200x300?text=RRR",
    description: "A fictional story about two legendary revolutionaries."
  }
];

const theaters = [
  {
    id: 1,
    name: "PVR Cinemas",
    city: "Mumbai",
    address: "Juhu, Mumbai - 400049",
    totalScreens: 5
  },
  {
    id: 2,
    name: "INOX Megaplex",
    city: "Bangalore",
    address: "Garuda Mall, Bangalore - 560001",
    totalScreens: 8
  },
  {
    id: 3,
    name: "Cinepolis",
    city: "Delhi",
    address: "DLF Mall of India, Delhi - 110001",
    totalScreens: 6
  }
];

const shows = [
  {
    id: 1,
    movieId: 1,
    theaterId: 1,
    date: "2025-06-01",
    time: "10:00 AM",
    price: 250,
    totalSeats: 60,
    availableSeats: 45
  },
  {
    id: 2,
    movieId: 1,
    theaterId: 1,
    date: "2025-06-01",
    time: "02:00 PM",
    price: 300,
    totalSeats: 60,
    availableSeats: 30
  },
  {
    id: 3,
    movieId: 2,
    theaterId: 2,
    date: "2025-06-01",
    time: "11:00 AM",
    price: 200,
    totalSeats: 80,
    availableSeats: 80
  },
  {
    id: 4,
    movieId: 3,
    theaterId: 3,
    date: "2025-06-01",
    time: "06:00 PM",
    price: 350,
    totalSeats: 60,
    availableSeats: 10
  }
];

// module.exports is how we make these variables available
// to other files. Think of it as: "I'm packaging these up
// so other files can import and use them."
module.exports = { movies, theaters, shows };
