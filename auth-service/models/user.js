const db = require("../config/db");

async function createUser(username, password, name, phone) {
  const [result] = await db.query(
    "INSERT INTO users (username, password, name, phone) VALUES (?, ?, ?, ?)",
    [username, password, name, phone]
  );
  return result;
}

async function getUserByUsername(username) {
  const [rows] = await db.query("SELECT * FROM users WHERE username = ?", [
    username,
  ]);
  return rows[0];
}

module.exports = { createUser, getUserByUsername };
