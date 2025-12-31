import React from "react";

const ArticleCard = ({ article, showFullContent = false }) => {
  const getReadingTime = (content) => {
    if (!content) return "3 min";
    const words = content.split(/\s+/).length;
    const minutes = Math.ceil(words / 200);
    return `${minutes} min`;
  };

  const formatDate = (dateString) => {
    if (!dateString) return "Recently";
    const date = new Date(dateString);
    const months = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
    return `${months[date.getMonth()]} ${date.getDate()}`;
  };

  return (
    <div className="article-card">
      <div className="article-image">
        <span className="article-category-tag">Technology</span>
        <div className="article-image-placeholder">
          <svg width="60" height="60" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1">
            <rect x="3" y="3" width="18" height="18" rx="2" ry="2"></rect>
            <circle cx="8.5" cy="8.5" r="1.5"></circle>
            <polyline points="21 15 16 10 5 21"></polyline>
          </svg>
        </div>
      </div>
      <div className="article-body">
        <h3 className="article-title">{article.title}</h3>
        <p className="article-description">
          {showFullContent && article.content 
            ? article.content 
            : (article.content ? article.content.substring(0, 120) + "..." : article.excerpt)}
        </p>
        <div className="article-meta">
          <span className="article-author">Sarah Chen</span>
          <span className="article-meta-item">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <rect x="3" y="4" width="18" height="18" rx="2" ry="2"></rect>
              <line x1="16" y1="2" x2="16" y2="6"></line>
              <line x1="8" y1="2" x2="8" y2="6"></line>
              <line x1="3" y1="10" x2="21" y2="10"></line>
            </svg>
            {formatDate(article.createdAt)}
          </span>
          <span className="article-meta-item">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <circle cx="12" cy="12" r="10"></circle>
              <polyline points="12 6 12 12 16 14"></polyline>
            </svg>
            {getReadingTime(article.content || article.excerpt)}
          </span>
        </div>
        {showFullContent && article.referenceLinks && article.referenceLinks.length > 0 && (
          <div className="reference-links">
            <h4>📚 Reference Articles Used:</h4>
            <ul>
              {article.referenceLinks.map((link, i) => (
                <li key={i}>
                  <a href={link} target="_blank" rel="noopener noreferrer">
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>
    </div>
  );
};

export default ArticleCard;
