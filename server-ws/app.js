const express = require("express");
const cors = require("cors");

const userRoutes = require("./routes/user.routes");
const conversationRoutes = require("./routes/conversation.routes");
const messageRoutes = require("./routes/messages.routes");

require("./connectDB");

const app = express();

app.use(cors());
app.use(express.json());

app.use(userRoutes);
app.use(conversationRoutes);
app.use(messageRoutes);

app.get("/", (request, response) => response.send("Welcome to my chat-app"));

module.exports = app;
