const express = require("express");
const { sendMessage, listMessages } = require("../services/message");

const authenticateToken = require("../middleware/authentication");
const router = express.Router();

router.post("/message", authenticateToken, sendMessage);

router.get("/messages/:conversationId", authenticateToken, listMessages);

module.exports = router;
