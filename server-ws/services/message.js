const { Message } = require("../db/schema");
const { isEmpty } = require("lodash");
const defaultResponse = { message: "", status: "", body: {} };
const errorMessage = "Something went wrong, please try again later.";

const sendMessage = async (request, response) => {
 try {
  const { conversationId, userId, message } = request.body;
  const messageData = {
   conversation: conversationId,
   message,
   sender: userId,
  };
  const messageObj = await Message.create(messageData);
  await messageObj.save();
  return response.status(200).json({
   ...defaultResponse,
   message: "Message sent successfully",
   status: 200,
  });
 } catch (error) {
  console.log("error: ", error);
 }
};

const listMessages = async (request, response) => {
 try {
  const { conversationId } = request.params;
  const messages = await Message.find({ conversation: conversationId })
   .populate("sender", "name email")
   .sort({ createdAt: 1 });

  if (isEmpty(messages)) {
   return response.status(404).json({ ...defaultResponse, message: "Messages not found" });
  }
  return response.status(200).json({
   ...defaultResponse,
   message: "Messages fetched successfully",
   status: 200,
   body: messages,
  });
 } catch (error) {
  console.log("error: ", error);
  return response.status(500).json({ ...defaultResponse, message: errorMessage, status: 500 });
 }
};
module.exports = { sendMessage, listMessages };
