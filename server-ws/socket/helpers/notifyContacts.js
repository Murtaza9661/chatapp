const { Conversation } = require("../../db/schema");

module.exports = async (io, userId, status) => {
 const conversations = await Conversation.find({ participants: userId }).select("participants");

 const receivers = new Set();
 conversations.forEach((conv) =>
  conv.participants.forEach((p) => p.toString() !== userId && receivers.add(p.toString())),
 );

 receivers.forEach((id) => {
  io.to(id).emit("status-update", {
   userId,
   status,
   ...(status === "offline" && { lastSeen: new Date() }),
  });
 });
};
