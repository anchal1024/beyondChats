const puppeteer = require("puppeteer");
const Article = require("../models/Article");

const scrapeBlogs = async () => {
  let browser;

  try {
    browser = await puppeteer.launch({
      headless: "new",
      args: ['--no-sandbox', '--disable-setuid-sandbox']
    });

    const page = await browser.newPage();

    await page.goto("https://beyondchats.com/blogs/", {
      waitUntil: "networkidle2",
      timeout: 0
    });

    // Wait for links to load
    await page.waitForSelector("a", { timeout: 10000 });

    const articles = await page.evaluate(() => {
      const links = Array.from(document.querySelectorAll("a"));

      const blogLinks = links
        .map(a => ({
          title: a.innerText.trim(),
          link: a.href
        }))
        .filter(
          a =>
            a.title.length > 20 &&
            a.link.includes("/blogs/")
        );

      // remove duplicates
      const unique = [];
      const seen = new Set();

      for (const a of blogLinks) {
        if (!seen.has(a.link)) {
          seen.add(a.link);
          unique.push(a);
        }
      }

      // return all articles, not just the last 5
      return unique;
    });

    if (articles.length === 0) {
      console.log("❌ No articles found");
      return;
    }

    // Upsert articles instead of deleting all - preserve old articles
    let newCount = 0;
    let updatedCount = 0;

    for (const article of articles) {
      const existing = await Article.findOne({ link: article.link });
      
      if (existing) {
        await Article.findOneAndUpdate(
          { link: article.link },
          {
            title: article.title,
            link: article.link,
            excerpt: article.title
          }
        );
        updatedCount++;
      } else {
        await Article.create({
          title: article.title,
          link: article.link,
          excerpt: article.title
        });
        newCount++;
      }
    }

    console.log(`✅ Scraped articles: ${articles.length} total (${newCount} new, ${updatedCount} updated)`);

  } catch (err) {
    console.error("❌ Puppeteer scrape error:", err.message);
  } finally {
    if (browser) await browser.close();
  }
};

module.exports = scrapeBlogs;
