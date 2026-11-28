const express = require("express");
const User = require("../models/user");
const { userAuth } = require("../middleware/auth");

const profileRouter = express.Router();

profileRouter.get("/profile", userAuth, async (req, res) => {
  try {
    const cookies = req.cookies;
    console.log(cookies); // undefined - to read it we need middleware/npm library

    const user = req.user;

    res.send(user);
  } catch (err) {
    console.log(err);
  }
});

profileRouter.get("/user", async (req, res) => {
  console.log(req.body);

  const userEmail = req.body.emailId;
  try {
    const user = await User.find({ emailId: userEmail });
    if (user.length === 0) {
      res.status(404).send("User Not Found");
    }
    res.send(user);
  } catch (err) {
    res.status(400).send("Something went wrong.." + err.message);
  }
});

module.exports = profileRouter;
