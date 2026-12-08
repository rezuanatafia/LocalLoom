const express = require("express");
const cors = require("cors");
const path = require("path");
const bookingsRoutes = require('./routes/booking');

const app = express();
const hostname = "127.0.0.1";
const PORT = 5500;


// Middleware
app.use(cors());
app.use(express.json());

// Serve frontend
app.use(express.static(path.join(__dirname, "../frontend")));

// Static images
app.use("/images", express.static(path.join(__dirname, "../frontend/images")));

// Routes
app.use("/auth", require("./routes/auth"));
app.use('/api/booking', bookingsRoutes);
app.use("/api/restaurants", require("./routes/restaurants"));

// Default route (optional but nice)
app.get("/", (req, res) => {
  res.sendFile(path.join(__dirname, "../frontend/index/index.html"));
});

app.listen(PORT, hostname, () => {
  console.log(`Server running at http://${hostname}:${PORT}`);
});
