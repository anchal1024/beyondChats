const express = require("express");
const router = express.Router();
const controller = require("../controllers/articleController");
const scrapeBlogs = require("../scraper/scrapeBlogs");
const enhanceArticles = require("../scripts/enhanceArticles");

router.post("/", controller.createArticle);
router.get("/", controller.getArticles);
router.get("/:id", controller.getArticleById);
router.put("/:id", controller.updateArticle);
router.delete("/:id", controller.deleteArticle);

// Manual trigger for scraping
router.post("/scrape", async (req, res) => {
  try {
    await scrapeBlogs();
    res.json({ message: "Scraping completed successfully" });
  } catch (error) {
    res.status(500).json({ message: "Scraping failed", error: error.message });
  }
});

// Manual trigger for article enhancement (Google Search + LLM rewrite)
router.post("/enhance", async (req, res) => {
  try {
    const result = await enhanceArticles();
    res.json({ 
      message: "Article enhancement completed successfully",
      processed: result.processed,
      failed: result.failed
    });
  } catch (error) {
    res.status(500).json({ message: "Enhancement failed", error: error.message });
  }
});

// Enhance a specific article by ID
router.post("/enhance/:id", async (req, res) => {
  try {
    const result = await enhanceArticles(req.params.id);
    res.json({ 
      message: "Article enhancement completed",
      article: result.article
    });
  } catch (error) {
    res.status(500).json({ message: "Enhancement failed", error: error.message });
  }
});

module.exports = router;
