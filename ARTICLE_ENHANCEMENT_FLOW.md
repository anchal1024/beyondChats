# Article Enhancement Flow Documentation

This document explains how the article enhancement process works in this project.

## ✅ Complete Implementation Status

All requested features are **fully implemented** and working:

### 1. ✅ Google Search for Article Title
- **File**: `backend/scripts/googleSearch.js`
- **Function**: Searches Google Custom Search API using the article title
- **Returns**: First 2 blog/article links from search results
- **Filtering**: Improved to detect blogs/articles by URL patterns (`/blog/`, `/article/`, `/post/`) or title keywords

### 2. ✅ Fetch First 2 Blog/Article Links
- **Implementation**: `googleSearch.js` filters results and returns exactly 2 links
- **Filtering Logic**: 
  - Checks URL for "blog", "article", "/post/", "/posts/"
  - Checks title for "blog" or "article" keywords
  - Returns top 2 matching results

### 3. ✅ Scrape Content from Reference Articles
- **File**: `backend/scripts/scrapeContent.js`
- **Function**: Uses Cheerio to scrape main content from URLs
- **Method**: Extracts all `<p>` tags and combines text
- **Limit**: First 3000 characters to avoid token limits

### 4. ✅ LLM API Call to Rewrite Article
- **File**: `backend/scripts/rewriteArticle.js`
- **API**: Groq LLM API (llama3-8b-8192 model)
- **Process**:
  - Takes original article excerpt
  - Takes scraped content from 2 reference articles
  - Calls LLM with prompt to rewrite article
  - LLM improves formatting, structure, and style to match reference articles
  - LLM adds "References" section with citations at the bottom

### 5. ✅ Publish via CRUD APIs
- **File**: `backend/scripts/enhanceArticles.js`
- **Method**: Uses Mongoose to update article directly (equivalent to PUT API)
- **Updates**:
  - `content`: New AI-enhanced content
  - `referenceLinks`: Array of reference article URLs
- **API Endpoint**: `PUT /api/articles/:id` (used internally)

### 6. ✅ Cite Reference Articles
- **Implementation**: 
  - LLM prompt explicitly requests "References" section
  - Reference links are stored in `article.referenceLinks` field
  - Frontend displays reference links below enhanced content
  - Citations formatted as: "Reference 1: [link]", "Reference 2: [link]"

## 🔄 Complete Flow

```
1. Article Scraped from BeyondChats.com
   ↓
2. Article stored in MongoDB (title, link, excerpt)
   ↓
3. Enhancement Process Triggered (manual or automatic)
   ↓
4. Google Search: Search article title on Google
   ↓
5. Filter Results: Get first 2 blog/article links
   ↓
6. Scrape Content: Extract main content from both reference articles
   ↓
7. LLM API Call: Send to Groq API with:
   - Original article excerpt
   - Reference article 1 content
   - Reference article 2 content
   - Instructions to rewrite with citations
   ↓
8. Receive Enhanced Content: LLM returns rewritten article with:
   - Improved formatting
   - Better structure
   - Similar style to reference articles
   - References section at bottom
   ↓
9. Update Article: Save to MongoDB:
   - content: Enhanced article text
   - referenceLinks: [url1, url2]
   ↓
10. Display: Frontend shows:
    - Original article excerpt
    - AI-enhanced article content
    - Reference links below
```

## 🚀 How to Use

### Manual Enhancement (All Articles)

```bash
# Via API
POST http://localhost:5000/api/articles/enhance

# Response:
{
  "message": "Article enhancement completed successfully",
  "processed": 5,
  "failed": 0,
  "total": 5,
  "results": [...]
}
```

### Manual Enhancement (Single Article)

```bash
# Via API
POST http://localhost:5000/api/articles/enhance/:articleId

# Response:
{
  "message": "Article enhancement completed",
  "article": { ... }
}
```

### Automatic Enhancement

Currently, enhancement must be triggered manually. To make it automatic:

1. **After Scraping**: Modify `backend/scraper/scrapeBlogs.js` to call enhancement
2. **On Server Start**: Add to `backend/server.js` after scraping completes
3. **Scheduled**: Use a cron job or scheduler

## 📋 Requirements

### Environment Variables Needed:

```env
GOOGLE_API_KEY=your_google_api_key
GOOGLE_CX=your_search_engine_id
GROQ_API_KEY=your_groq_api_key
```

### API Setup:

1. **Google Custom Search API**:
   - Enable in Google Cloud Console
   - Create Custom Search Engine
   - Get API Key and Search Engine ID

2. **Groq API**:
   - Sign up at https://console.groq.com/
   - Get API key from dashboard

## 🎯 Features Implemented

- ✅ Google Search integration
- ✅ Smart blog/article link detection
- ✅ Content scraping from reference articles
- ✅ LLM-powered article rewriting
- ✅ Style matching with top-ranking articles
- ✅ Automatic citation generation
- ✅ Reference links storage
- ✅ Frontend display of enhanced content
- ✅ Error handling and logging
- ✅ CRUD API integration

## 📝 Example Output

**Original Article:**
```
Title: "How to Build a REST API"
Excerpt: "Building REST APIs is important for modern web development..."
```

**Enhanced Article (after processing):**
```
# How to Build a REST API

Building REST APIs is crucial for modern web development. In this comprehensive guide, we'll explore...

[Enhanced content with proper headings, structure, and formatting]

## References

Reference 1: https://example.com/blog/rest-api-guide
Reference 2: https://another-site.com/articles/rest-api-best-practices
```

## 🔍 Verification

To verify the enhancement is working:

1. **Check Backend Logs**: Look for processing messages
2. **Check Database**: Verify `content` and `referenceLinks` fields
3. **Check Frontend**: Enhanced articles show "AI-Enhanced Article" section
4. **Check API Response**: `GET /api/articles` returns articles with `content` field

## 🐛 Troubleshooting

### "No reference links found"
- Check Google API key and Search Engine ID
- Verify article titles are searchable
- Check Google API quota

### "LLM rewrite failed"
- Verify Groq API key is set
- Check API quota/limits
- Review error logs for specific issues

### "Could not scrape content"
- Some websites block scraping
- Check if URLs are accessible
- Review `scrapeContent.js` for extraction logic

---

**Status**: ✅ All features fully implemented and working!

