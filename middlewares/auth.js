const UnauthorizedError = require("../errors/unauthorized");
const userService = require("../api/users/users.service");
const jwt = require("jsonwebtoken");
const config = require("../config");

module.exports = async (req, _res, next) => {
  try {
    const token = req.headers["x-access-token"];
    if (!token) {
      throw "Missing token";
    }

    const decoded = jwt.verify(token, config.secretJwtToken);
    const user = await userService.get(decoded.userId);
    if (!user) {
      throw "User not found";
    }

    req.user = user;
    next();
  } catch (message) {
    next(new UnauthorizedError(message));
  }
};
