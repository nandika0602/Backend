const express = require("express");
const { userAuth } = require("../middleware/auth");
const ConnectionRequest = require("../models/connectionRequest");
const User = require("../models/user");
const sendEmail = require("../utils/sendEmail")

const requestRouter = express.Router();

requestRouter.post(
  "/request/send/:status/:toUserId",
  // fromUserId - loggedin user id
  userAuth,
  async (req, res) => {
    try {
      const fromUserId = req.user._id;
      const toUserId = req.params.toUserId;
      const status = req.params.status;

      const allowedStatus = ["ignored", "interested"];
      if (!allowedStatus.includes(status)) {
        return res
          .status(400)
          .json({ message: "invalid Status Type" + status });
      }

      const toUser = await User.findById(toUserId);
      if (!toUser) {
        return res.status(404).json({
          message: "User Not FOund",
        });
      }
      // If there is an existing Connection Request
      const existingConnectionRequest = await ConnectionRequest.findOne({
        $or: [
          {
            fromUserId,
            toUserId,
          },
          {
            fromUserId: toUserId,
            toUserId: fromUserId,
          },
        ],
      });

      if (existingConnectionRequest) {
        return res
          .status(400)
          .send({ message: "Connection Request Already Exists" });
      }
      const connectionRequest = new ConnectionRequest({
        fromUserId,
        toUserId,
        status,
      });

      const data = await connectionRequest.save();

      const emailRes = await sendEmail.run();
      console.log(emailRes);
      
      //   res.json({
      //     message: "Connection request Sent Successfully",
      //     data,
      //   });
      const messages = {
        interested: "Connection request sent successfully",
        ignored: "Connection request ignored successfully",
      };

      res.json({
        message: messages[status] || "Connection status updated successfully",
        data,
      });
      console.log("Sending a connection request");
    } catch (err) {
      res.status(400).send(err.message);
    }
  },
);

requestRouter.post(
  "/request/review/:status/:requestId",
  userAuth,
  async (req, res) => {
    try {
      const loggedInUser = req.user;
      const { status, requestId } = req.params;
      // Validate the Status
      const allowedStatus = ["accepted", "rejected"];
      if (!allowedStatus.includes(status)) {
        return res.status(400).json({
          message: "Status not allowed",
        });
      }
      // Akshay => Elon
      // loggedInId === toUserId
      // status === interested
      // requestId should be valid
      const connectionRequest = await ConnectionRequest.findOne({
        _id: requestId,
        toUserId: loggedInUser._id,
        status: "interested",
      });
      if (!connectionRequest) {
        return res
          .status(404)
          .json({ message: "Connection Request not found" });
      }
      connectionRequest.status = status;
      const data = await connectionRequest.save();
      const messages = {
        accepted: "Connection request accepted successfully",
        rejected: "Connection request rejected successfully",
      };

      res.json({
        message: messages[status] || "Connection status updated successfully",
        data,
      });
    } catch (err) {
      res.status(400).send(err.message);
    }
  },
);
module.exports = requestRouter;
