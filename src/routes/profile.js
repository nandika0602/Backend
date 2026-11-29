const express = require("express");
const User = require("../models/user");
const { userAuth } = require("../middleware/auth");
const { validateProfileEditData } = require("../utils/validation");

const profileRouter = express.Router();

profileRouter.get("/profile/view", userAuth, async (req, res) => {
  try {
    const cookies = req.cookies;
    console.log(cookies); // undefined - to read it we need middleware/npm library
    if (!cookies) {
      throw new Error("Token is not valid");
    }
    const user = req.user;

    res.send(user);
  } catch (err) {
    console.log(err.message);
  }
});

// profileRouter.get("/user", async (req, res) => {
//   console.log(req.body);

//   const userEmail = req.body.emailId;
//   try {
//     const user = await User.find({ emailId: userEmail });
//     if (user.length === 0) {
//       res.status(404).send("User Not Found");
//     }
//     res.send(user);
//   } catch (err) {
//     res.status(400).send("Something went wrong.." + err.message);
//   }
// });

profileRouter.patch("/profile/edit", userAuth, async (req, res) => {
  try {
    if (!validateProfileEditData(req)) {
      throw new Error("Invalid Edit Request");
    }

    const loggedInUser = req.user;
    Object.keys(req.body).forEach((key) => (loggedInUser[key] = req.body[key]));
    await loggedInUser.save();
    // req.send("Profile Updated");
    res.json({ message: "Updated Successfully", data: loggedInUser });
  } catch (err) {
    res.status(400).send(err.message);
  }
});

module.exports = profileRouter;
