const NotFoundError = require("../../errors/not-found");
const ForbiddenError = require("../../errors/forbidden");
const articlesService = require("./articles.service");

class ArticlesController {
  async getAll(_req, res, next) {
    try {
      const articles = await articlesService.getAll();

      res.json(articles);
    } catch (err) {
      next(err);
    }
  }

  async getById(req, res, next) {
    try {
      const id = req.params.id;
      const article = await articlesService.get(id);

      if (!article) {
        throw new NotFoundError();
      }

      res.json(article);
    } catch (err) {
      next(err);
    }
  }

  async create(req, res, next) {
    try {
      const article = await articlesService.create({
        ...req.body,
        user: req.user._id,
      });

      req.io.emit("article:create", article);
      res.status(201).json(article);
    } catch (err) {
      next(err);
    }
  }

  async update(req, res, next) {
    try {
      if (req.user.role !== "admin") {
        throw new ForbiddenError();
      }

      const id = req.params.id;
      const data = req.body;
      const updatedArticle = await articlesService.update(id, data);

      if (!updatedArticle) {
        throw new NotFoundError();
      }

      req.io.emit("article:update", updatedArticle);
      res.json(updatedArticle);
    } catch (err) {
      next(err);
    }
  }

  async delete(req, res, next) {
    try {
      if (req.user.role !== "admin") {
        throw new ForbiddenError();
      }

      const id = req.params.id;
      await articlesService.delete(id);

      req.io.emit("article:delete", { id });
      res.status(204).send();
    } catch (err) {
      next(err);
    }
  }
}

module.exports = new ArticlesController();
