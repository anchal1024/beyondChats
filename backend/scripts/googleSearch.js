const axios = require("axios");

module.exports = async (title) => {
  const { data } = await axios.get(
    "https://www.googleapis.com/customsearch/v1",
    {
      params: {
        key: process.env.GOOGLE_API_KEY,
        cx: process.env.GOOGLE_CX,
        q: title,
        num: 5,
      },
    }
  );

  // Filter for blog/article links - check URL or title
  const blogArticles = data.items.filter(i => {
    const url = i.link.toLowerCase();
    const title = (i.title || "").toLowerCase();
    return url.includes("blog") || 
           url.includes("article") || 
           url.includes("/post/") ||
           url.includes("/posts/") ||
           title.includes("blog") ||
           title.includes("article");
  });

  return blogArticles
    .slice(0, 2)
    .map(i => i.link);
};
