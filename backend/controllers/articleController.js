const Article = require("../models/Article");

// CREATE (manual)
exports.createArticle = async (req, res) => {
  const article = await Article.create(req.body);
  res.json(article);
};

// READ all
exports.getArticles = async (req, res) => {
  try {
    const articles = await Article.find().sort({ createdAt: 1 });
    // Ensure referenceLinks is always an array (even if empty) for frontend
    const articlesWithRefs = articles.map(article => {
      const articleObj = article.toObject();
      // Ensure referenceLinks exists and is an array
      if (!articleObj.referenceLinks || !Array.isArray(articleObj.referenceLinks)) {
        articleObj.referenceLinks = [];
      }
      return articleObj;
    });
    res.json(articlesWithRefs);
  } catch (error) {
    res.status(500).json({ message: "Error fetching articles", error: error.message });
  }
};

// READ one
exports.getArticleById = async (req, res) => {
  const article = await Article.findById(req.params.id);
  res.json(article);
};

// UPDATE
exports.updateArticle = async (req, res) => {
  const article = await Article.findByIdAndUpdate(
    req.params.id,
    req.body,
    { new: true }
  );
  res.json(article);
};

// DELETE
exports.deleteArticle = async (req, res) => {
  await Article.findByIdAndDelete(req.params.id);
  res.json({ message: "Article deleted" });
};
