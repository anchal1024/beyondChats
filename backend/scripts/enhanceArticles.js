const Article = require("../models/Article");
const googleSearch = require("./googleSearch");
const scrapeContent = require("./scrapeContent");
const rewriteArticle = require("./rewriteArticle");

/**
 * Enhances articles by:
 * 1. Searching Google for the article title
 * 2. Fetching first 2 blog/article links
 * 3. Scraping content from those links
 * 4. Calling LLM API to rewrite article
 * 5. Updating article with new content and references
 */
module.exports = async (articleId = null) => {
  try {
    // Get articles to process
    let articles;
    if (articleId) {
      const article = await Article.findById(articleId);
      if (!article) {
        throw new Error("Article not found");
      }
      articles = [article];
    } else {
      // Get articles that don't have enhanced content yet
      articles = await Article.find({ 
        $or: [
          { content: { $exists: false } },
          { content: "" }
        ]
      });
    }

    if (articles.length === 0) {
      return { processed: 0, failed: 0, message: "No articles to enhance" };
    }

    let processed = 0;
    let failed = 0;
    const results = [];

    for (const article of articles) {
      try {
        console.log(`\n🔍 Processing: ${article.title}`);

        // Step 1: Search Google for article title
        console.log("  → Searching Google...");
        const links = await googleSearch(article.title);
        
        if (links.length < 2) {
          console.log(`  ⚠️  Found only ${links.length} reference links (need 2), skipping...`);
          failed++;
          continue;
        }

        console.log(`  ✅ Found ${links.length} reference links:`);
        links.forEach((link, i) => console.log(`     ${i + 1}. ${link}`));

        // Step 2: Scrape content from reference articles
        console.log("  → Scraping reference articles...");
        const refTexts = [];
        for (const link of links) {
          const content = await scrapeContent(link);
          if (content && content.trim().length > 0) {
            refTexts.push(content);
            console.log(`  ✅ Scraped ${content.length} characters from ${link}`);
          } else {
            console.log(`  ⚠️  Could not scrape content from ${link}`);
          }
        }

        if (refTexts.length < 2) {
          console.log(`  ⚠️  Could not scrape enough content (got ${refTexts.length} articles), skipping...`);
          failed++;
          continue;
        }

        // Step 3: Call LLM API to rewrite article
        console.log("  → Calling LLM API to rewrite article...");
        const newContent = await rewriteArticle(article, refTexts, links);

        if (!newContent || newContent === article.excerpt) {
          console.log("  ⚠️  LLM rewrite failed or returned unchanged content, skipping...");
          failed++;
          continue;
        }

        console.log(`  ✅ Generated ${newContent.length} characters of enhanced content`);

        // Step 4: Update article with new content and reference links via CRUD API
        console.log("  → Updating article in database...");
        article.content = newContent;
        article.referenceLinks = links;
        await article.save();
        
        console.log(`  ✅ Article updated with enhanced content and ${links.length} reference links`);
        console.log(`  ✅ Successfully enhanced: ${article.title}`);
        processed++;
        results.push({ article: article._id, title: article.title });

      } catch (error) {
        console.error(`  ❌ Error processing "${article.title}":`, error.message);
        failed++;
      }
    }

    return {
      processed,
      failed,
      total: articles.length,
      results
    };

  } catch (error) {
    console.error("❌ Enhancement process error:", error);
    throw error;
  }
};

