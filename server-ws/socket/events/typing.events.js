module.exports = (io, socket) => {
 socket.on("typing-conversation", ({ participants, ...data }) => {
  participants.forEach((id) => io.to(id).emit("typing", data));
 });

 socket.on("stop-typing-conversation", ({ participants, ...data }) => {
  participants.forEach((id) => io.to(id).emit("stopped-typing", data));
 });
};
