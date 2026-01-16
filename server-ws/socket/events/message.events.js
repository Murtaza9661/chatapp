const { Message, Conversation } = require("../../db/schema");

module.exports = (io, socket) => {
 const userId = socket.user._id;

 socket.on("join-conversation", (conversationId) => {
  socket.join(conversationId);
 });

 socket.on("created-conversation", async ({ participants }) =>
  participants.forEach((id) => io.to(id).emit("fetch-conversations")),
 );

 socket.on("send-message", async ({ conversationId, text }) => {
  const message = await Message.create({
   conversation: conversationId,
   sender: userId,
   message: text,
   seenBy: [userId],
  });

  await Conversation.findByIdAndUpdate(conversationId, {
   lastMessage: message._id,
   lastMessageAt: message.createdAt,
  });

  io.to(conversationId).emit("receive-message", { ...message.toObject(), sender: socket.user });
 });
};
