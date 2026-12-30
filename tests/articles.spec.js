const request = require("supertest");
const { app } = require("../server");
const jwt = require("jsonwebtoken");
const config = require("../config");
const { mockingoose } = require("mockingoose");
const User = require("../api/users/users.model");
const Article = require("../api/articles/articles.model");

describe("API articles", () => {
  const USER_ID = "qwertyuiop";
  const ARTICLE_ID = "asdfghjkl";
  const token = jwt.sign({ userId: USER_ID }, config.secretJwtToken);
  const mockArticle = {
    _id: ARTICLE_ID,
    title: "Article test",
    content: "Woooooo",
    status: "draft",
  };

  const login = (role = "admin") => {
    mockingoose(User).toReturn({ _id: USER_ID, role }, "findOne");
  };

  beforeEach(() => {
    mockingoose.resetAll();
    mockingoose(Article).toReturn(mockArticle, "findOne");
    mockingoose(Article).toReturn(mockArticle, "save");
    login();
  });

  test("POST /articles", async () => {
    const res = await request(app).post("/api/articles").send(mockArticle).set("x-access-token", token);

    expect(res.status).toBe(201);
    expect(res.body.title).toBe(mockArticle.title);
  });

  test("PUT /articles/:id", async () => {
    const title = "cool new title";
    mockingoose(Article).toReturn({ ...mockArticle, title }, "save");

    const res = await request(app).put(`/api/articles/${ARTICLE_ID}`).send({ title }).set("x-access-token", token);

    expect(res.status).toBe(200);
    expect(res.body.title).toBe(title);
  });

  test("DELETE /articles/:id", async () => {
    const res = await request(app).delete(`/api/articles/${ARTICLE_ID}`).set("x-access-token", token);

    expect(res.status).toBe(204);
  });

  test("PUT /articles/:id forbidden for members", async () => {
    login("member");

    const res = await request(app).put(`/api/articles/${ARTICLE_ID}`).send({}).set("x-access-token", token);

    expect(res.status).toBe(403);
  });

  test("DELETE /articles/:id forbidden for members", async () => {
    login("member");

    const res = await request(app).delete(`/api/articles/${ARTICLE_ID}`).set("x-access-token", token);

    expect(res.status).toBe(403);
  });

  test("GET /users/:userId/articles is public", async () => {
    mockingoose(Article).toReturn([mockArticle], "find");

    const res = await request(app).get(`/api/users/${USER_ID}/articles`);

    expect(res.status).toBe(200);
    expect(res.body).toHaveLength(1);
  });
});
