const fs = require("fs");
if (fs.existsSync(".env")) {
  process.loadEnvFile(".env");
}

const { PORT = 3000, MONGO_URI, JWT_SECRET } = process.env;

if (!MONGO_URI || !JWT_SECRET) {
  throw new Error("MONGO_URI and JWT_SECRET must be set");
}

module.exports = { port: PORT, mongoUri: MONGO_URI, secretJwtToken: JWT_SECRET };
