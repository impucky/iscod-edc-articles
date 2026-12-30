const mongoose = require("mongoose");
const config = require("../config");
const User = require("../api/users/users.model");
const Article = require("../api/articles/articles.model");

const mockUsers = [
  { name: "Admin", email: "admin@test.com", password: "12345678", role: "admin" },
  { name: "Jane Doe", email: "user@test.com", password: "12345678", role: "member" },
];

const mockArticles = [
  { title: "Article 1", content: "Hello world", status: "draft" },
  { title: "Article 2", content: "Oops", status: "published" },
];

async function seed() {
  await mongoose.connect(config.mongoUri);

  await User.deleteMany({});
  for (const user of mockUsers) {
    await User.create(user);
  }

  const creator = await User.findOne({});
  await Article.deleteMany({});
  for (const article of mockArticles) {
    await Article.create({ ...article, user: creator._id });
  }

  console.log("Database fixtures loaded");
}

seed()
  .catch((err) => {
    console.error(err);
    process.exitCode = 1;
  })
  .finally(() => {
    mongoose.disconnect();
  });
