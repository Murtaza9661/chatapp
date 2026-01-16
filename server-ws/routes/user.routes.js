const express = require("express");
const { login, signUp, listUsers, listUsersGroup } = require("../services/user");
const authenticateToken = require("../middleware/authentication");
const router = express.Router();

router.post("/login", login);

router.post("/signup", signUp);

router.get("/users/:userId", authenticateToken, listUsers);

router.get("/users/group/:userId", authenticateToken, listUsersGroup);

module.exports = router;
