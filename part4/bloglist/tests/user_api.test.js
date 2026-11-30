const bcrypt = require("bcrypt");
const User = require("../models/user");
const { describe, test, beforeEach, after } = require("node:test");
const mongoose = require("mongoose");
const app = require("../app");
const supertest = require("supertest");
const api = supertest(app);
const assert = require("node:assert");
const helper = require("./test_helper");

describe("when there initially one user in db", () => {
  beforeEach(async () => {
    await User.deleteMany({});
    const passwordHash = await bcrypt.hash("sekret", 10);
    const user = new User({
      username: "root",
      passwordHash,
    });
    await user.save();
  });

  test("creation fails with invalid password", async () => {
    const usersAtStart = await helper.usersInDb();
    const newUser = {
      username: "test",
      name: "Mayar",
      password: "1",
    };

    const result = await api
      .post("/api/users")
      .send(newUser)
      .expect(400)
      .expect("Content-Type", /application\/json/);

    const usersAtEnd = await helper.usersInDb();
    assert(result.body.error.includes("password must be at least 3 chars"));
    assert.strictEqual(usersAtStart.length, usersAtEnd.length);
  });

  test("creation fails with invalid username", async () => {
    const usersAtStart = await helper.usersInDb();
    const newUser = {
      username: "te",
      name: "Mayar",
      password: "validpass",
    };

    const result = await api
      .post("/api/users")
      .send(newUser)
      .expect(400)
      .expect("Content-Type", /application\/json/);

    const usersAtEnd = await helper.usersInDb();
    assert(
      result.body.error.includes("shorter than the minimum allowed length")
    );
    assert.strictEqual(usersAtStart.length, usersAtEnd.length);
  });
});

after(async () => {
  await mongoose.connection.close();
});
