const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const scrapeBlogs = require("./scraper/scrapeBlogs");

require("dotenv").config();

const app = express();

// ---------- MIDDLEWARE ----------
app.use(cors({
  origin: "http://localhost:3000"
}));
app.use(express.json());

// ---------- MONGODB CONNECTION ----------
mongoose.connect(process.env.MONGO_URI)
  .then(() => console.log("✅ MongoDB Connected"))
  .catch(err => console.error("❌ MongoDB Error:", err));

// ---------- ROUTES ----------
app.use("/api/articles", require("./routes/articleRoutes"));

// Manual scrape trigger
app.get("/scrape", async (req, res) => {
  try {
    await scrapeBlogs();
    res.send("✅ Scraping done");
  } catch (error) {
    console.error(error);
    res.status(500).send("❌ Scraping failed");
  }
});

// ---------- SERVER START ----------
const PORT = process.env.PORT || 5000;

app.listen(PORT, async () => {
  console.log(`🚀 Server running on port ${PORT}`);
  // Scrape articles on server start
  try {
    await scrapeBlogs();
  } catch (error) {
    console.error("❌ Initial scrape failed:", error.message);
  }
});
