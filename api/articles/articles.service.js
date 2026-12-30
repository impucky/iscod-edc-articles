const Article = require("./articles.model");

class ArticleService {
  getAll() {
    return Article.find({});
  }

  async get(id) {
    return Article.findById(id);
  }

  create(data) {
    const article = new Article(data);

    return article.save();
  }

  async update(id, data) {
    const article = await this.get(id);

    if (!article) {
      return null;
    }

    article.set(data);

    return article.save();
  }

  delete(id) {
    return Article.deleteOne({ _id: id });
  }

  getByUser(userId) {
    return Article.find({ user: userId }).populate("user", "-password");
  }
}

module.exports = new ArticleService();
