const { Schema, model } = require("mongoose");

const articleSchema = Schema({
  title: String,
  content: String,
  user: {
    type: Schema.Types.ObjectId,
    ref: "User",
    required: true,
  },
  status: {
    type: String,
    enum: {
      values: ["draft", "published"],
      message: "{VALUE} is not a valid status",
    },
  },
});

module.exports = model("Article", articleSchema);
