const socketIo = require("socket.io");
const socketAuth = require("./auth.middleware");
const handleConnection = require("./events/connection");

const initSocket = (server) => {
 const io = socketIo(server, {
  cors: { origin: process.env.CLIENT_URL, methods: ["GET", "POST"] },
 });

 io.use(socketAuth);

 io.on("connection", (socket) => handleConnection(io, socket));
};

module.exports = { initSocket };
