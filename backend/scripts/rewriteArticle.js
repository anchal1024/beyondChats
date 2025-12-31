const axios = require("axios");

/**
 * Rewrites an article using reference articles via Groq LLM
 * @param {Object} original - Original article from DB
 * @param {Array} refTexts - Scraped content from reference articles
 * @param {Array} refLinks - URLs of reference articles
 * @returns {String} - Rewritten article content
 */
module.exports = async (original, refTexts, refLinks) => {
  try {
    const prompt = `
You are a professional content writer.

Task:
Rewrite the original article by improving:
- formatting
- clarity
- structure
- readability

Use the reference articles only for inspiration.
DO NOT copy content word by word.

Original Article:
${original.excerpt}

Reference Article 1:
${refTexts[0]}

Reference Article 2:
${refTexts[1]}

Important:
- Write in clean blog format with headings and proper structure
- Make the content similar in formatting and style to the reference articles
- At the end, add a "References" section with proper citations
- Format references as:
  - Reference 1: [link]
  - Reference 2: [link]

Reference Links to cite:
${refLinks.map((link, i) => `Reference ${i + 1}: ${link}`).join("\n")}
`;

    const response = await axios.post(
      "https://api.groq.com/openai/v1/chat/completions",
      {
        model: "llama3-8b-8192",
        messages: [
          { role: "user", content: prompt }
        ],
        temperature: 0.7
      },
      {
        headers: {
          Authorization: `Bearer ${process.env.GROQ_API_KEY}`,
          "Content-Type": "application/json"
        }
      }
    );

    return response.data.choices[0].message.content;
  } catch (error) {
    console.error("❌ LLM Rewrite Error:", error.message);
    return original.excerpt; // fallback
  }
};
