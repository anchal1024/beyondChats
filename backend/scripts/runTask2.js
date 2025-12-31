require("dotenv").config();
const axios = require("axios");
const googleSearch = require("./googleSearch");
const scrapeContent = require("./scrapeContent");
const rewriteArticle = require("./rewriteArticle");

const ARTICLES_API = "http://localhost:5000/api/articles";

async function run() {
  const { data: articles } = await axios.get(ARTICLES_API);

  for (const article of articles) {
    console.log("Processing:", article.title);

    const links = await googleSearch(article.title);
    if (links.length < 2) continue;

    const refTexts = [];
    for (const link of links) {
      refTexts.push(await scrapeContent(link));
    }

    const newContent = await rewriteArticle(
      article,
      refTexts,
      links
    );

    await axios.put(`${ARTICLES_API}/${article._id}`, {
      content: newContent,
      referenceLinks: links, // Store reference links
    });

    console.log("Updated:", article.title);
  }
}

run();
