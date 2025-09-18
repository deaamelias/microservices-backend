const jwt = require("jsonwebtoken");
const bcrypt = require("bcrypt");
const User = require("../models/user");

const secret = "jwt_secret";

async function register(req, res) {
  const { username, password, name, phone } = req.body;
  const hashed = await bcrypt.hash(password, 10);
  await User.createUser(username, hashed, name, phone);
  res.json({ message: "User registered" });
}

async function login(req, res) {
  const { username, password } = req.body;
  const user = await User.getUserByUsername(username);
  if (!user) return res.status(404).json({ message: "User not found" });

  const valid = await bcrypt.compare(password, user.password);
  if (!valid) return res.status(401).json({ message: "Invalid password" });

  const token = jwt.sign(
    {
      id: user.id,
      username: user.username,
      name: user.name,
      phone: user.phone,
    },
    secret,
    { expiresIn: "1h" }
  );
  res.json({ token });
}

module.exports = { register, login };
