const mongoose = require("mongoose");
const config = require("../config");
const User = require("../api/users/users.model");

const mockUsers = [
  { name: "Admin", email: "admin@test.com", password: "12345678", role: "admin" },
  { name: "Jane Doe", email: "user@test.com", password: "12345678", role: "member" },
];

async function seed() {
  await mongoose.connect(config.mongoUri);

  await User.deleteMany({});
  for (const user of mockUsers) {
    await User.create(user);
  }
}

seed()
  .catch((err) => {
    console.error(err);
    process.exitCode = 1;
  })
  .finally(() => {
    console.log("Database fixtures loaded");
    mongoose.disconnect();
  });
