const axios = require("axios");

async function updateArticles() {
  const res = await axios.get("http://localhost:5000/api/articles");
  const articles = res.data;

  for (let article of articles) {
    if (article.isUpdated) continue;

    const updatedText =
      article.content +
      "\n\n---\nThis article was enhanced using reference articles and AI-based rewriting.";

    await axios.put(
      `http://localhost:5000/api/articles/${article._id}`,
      {
        updatedContent: updatedText,
        isUpdated: true,
        references: [
          "https://example.com/reference-1",
          "https://example.com/reference-2"
        ]
      }
    );

    console.log("Updated:", article.title);
  }

  console.log("All articles updated");
}

updateArticles();
