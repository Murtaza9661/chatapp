const express = require("express");
const {
  createConversation,
  listConversations,
} = require("../services/conversation");
const authenticateToken = require("../middleware/authentication");
const router = express.Router();

router.post("/conversation/:userId", authenticateToken, createConversation);

router.get("/conversations/:userId", authenticateToken, listConversations);

module.exports = router;
