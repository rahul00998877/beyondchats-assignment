const axios = require("axios");
const cheerio = require("cheerio");
const mongoose = require("mongoose");
const Article = require("../models/Article");

mongoose.connect("mongodb://127.0.0.1:27017/beyondchats");

async function scrape() {
  const url = "https://beyondchats.com/blogs/";
  const { data } = await axios.get(url);
  const $ = cheerio.load(data);

  const articles = [];

  $("article").slice(-5).each((i, el) => {
    const title = $(el).find("h2, h3").first().text().trim();
    const content = $(el).find("p").first().text().trim();

    if (title && content) {
      articles.push({
        title,
        content,
        source: "BeyondChats"
      });
    }
  });

  await Article.insertMany(articles);
  console.log("5 articles saved to database");
  process.exit();
}

scrape();
