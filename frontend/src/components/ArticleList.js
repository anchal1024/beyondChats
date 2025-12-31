import React, { useEffect, useState } from "react";
import { api } from "../api";
import ArticleCard from "./ArticleCard";
import FeaturedArticle from "./FeaturedArticle";

const ArticleList = ({ searchQuery = "", selectedCategory = "All" }) => {
  const [articles, setArticles] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    api.get("/articles")
      .then(res => {
        setArticles(res.data);
        setLoading(false);
        setError(null);
      })
      .catch(err => {
        console.error("Error fetching articles:", err);
        setError(err.response?.data?.message || err.message || "Failed to fetch articles.");
        setLoading(false);
      });
  }, []);

  if (loading) {
    return (
      <div className="loading-container">
        <p className="loading">Loading articles...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="container">
        <div className="error-message">
          <h3>⚠️ Error</h3>
          <p>{error}</p>
        </div>
      </div>
    );
  }

  if (articles.length === 0) {
    return (
      <div className="container">
        <div className="empty-message">
          <h3>No articles found</h3>
          <p>The scraper may not have run yet, or the database is empty.</p>
        </div>
      </div>
    );
  }

  // Filter articles based on search and category
  let filteredArticles = articles;
  
  if (searchQuery) {
    filteredArticles = filteredArticles.filter(article =>
      article.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      article.excerpt?.toLowerCase().includes(searchQuery.toLowerCase()) ||
      article.content?.toLowerCase().includes(searchQuery.toLowerCase())
    );
  }

  const featuredArticle = filteredArticles[0];
  const latestArticles = filteredArticles.slice(1);

  return (
    <div className="main-content">
      {featuredArticle && <FeaturedArticle article={featuredArticle} />}
      
      <div className="articles-section">
        <div className="section-header">
          <h2 className="section-title">Latest Articles</h2>
          <span className="article-count">{latestArticles.length} articles</span>
        </div>
        <div className="articles-grid">
          {latestArticles.map(article => (
            <ArticleCard key={article._id} article={article} />
          ))}
        </div>
      </div>
    </div>
  );
};

export default ArticleList;
