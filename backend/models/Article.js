const mongoose = require("mongoose");

const ArticleSchema = new mongoose.Schema({
  title: String,
  content: String,
  source: String,

  updatedContent: String,
  references: [String],
  isUpdated: {
    type: Boolean,
    default: false
  }
}, { timestamps: true });

module.exports = mongoose.model("Article", ArticleSchema);
