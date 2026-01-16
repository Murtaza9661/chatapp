const { isEmpty } = require("lodash");
const { User } = require("../../db/schema");
const notifyContacts = require("../helpers/notifyContacts");

const registerMessageEvents = require("./message.events");
const registerTypingEvents = require("./typing.events");

module.exports = async (io, socket) => {
 const userId = socket.user._id;

 socket.join(userId);
 await User.findByIdAndUpdate(userId, { status: "online" });

 notifyContacts(io, userId, "online");

 registerMessageEvents(io, socket);
 registerTypingEvents(io, socket);

 socket.on("get-user-status", async ({ userId }) => {
  const user = await User.findById(userId).select("status lastSeen");
  if (!isEmpty(user)) {
   socket.emit("status-update", {
    userId,
    status: user.status,
    lastSeen: user.lastSeen,
   });
  }
 });

 socket.on("disconnect", async () => {
  await User.findByIdAndUpdate(userId, { status: "offline", lastSeen: new Date() });

  notifyContacts(io, userId, "offline");
 });
};
