const express = require("express");
const router = express.Router();
const userModel = require("../models/user.model");

router.post("/", async (req, res) => {
  try {
    const user = await userModel.createUser(
      req.body.name,
      req.body.email
    );
    res.json(user);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

router.get("/", async (req, res) => {
  try {
    const users = await userModel.getUsers();
    res.json(users);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;
