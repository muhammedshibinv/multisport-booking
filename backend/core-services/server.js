require("dotenv").config();
const express = require("express");
const cors = require("cors");
const bodyParser = require("body-parser");
const path = require("path");

// Import Routes
const userRoutes = require("./src/routes/userRoutes");
const bookingRoutes = require('./src/routes/bookingRoutes');
const venueRoutes = require("./src/routes/venueRoutes");
const { seedIfEmpty } = require("./src/utils/seedData");

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(cors());
app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));

// Static venue images (uploaded + bundled default images)
app.use("/uploads", express.static("uploads"));
app.use("/images", express.static(path.join(__dirname, "public/images")));

// Routes
app.use("/user", userRoutes);
app.use('/booking', bookingRoutes);
app.use("/venue", venueRoutes);

// Base Route
app.get("/", (req, res) => {
  res.send("API is running...");
});

// Start Server
app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
  seedIfEmpty();
});
