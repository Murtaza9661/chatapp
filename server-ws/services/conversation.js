const { Conversation } = require("../db/schema");
const { isEmpty } = require("lodash");
const defaultResponse = { message: "", status: "", body: {} };
const errorMessage = "Something went wrong, please try again later.";

const createConversation = async (request, response) => {
 try {
  const { participants, name, isGroup } = request.body;

  let alreadyExists = false;
  if (name && isGroup) {
   alreadyExists = await Conversation.findOne({ name });
  } else {
   alreadyExists = await Conversation.findOne({
    isGroup: false,
    participants,
   });
  }
  if (!isEmpty(alreadyExists)) {
   return response.status(409).json(`Already exists`);
  }
  const conversation = await Conversation.create({
   ...(name && isGroup && { name, isGroup: true }),
   participants,
  });
  if (isEmpty(conversation)) {
   return response.status(500).json({ ...defaultResponse, message: errorMessage });
  }
  await conversation.save();
  return response.status(201).json(`User created successfully`);
 } catch (error) {
  return response.status(500).json({ ...defaultResponse, message: errorMessage, status: 500 });
 }
};

const listConversations = async (request, response) => {
 try {
  const userId = request.params.userId;

  const conversations = await Conversation.find({ participants: userId })
   .populate("participants")
   .populate("lastMessage")
   .sort({ lastMessageAt: -1, updatedAt: -1 });

  const formatted = conversations.map((conv) => {
   if (conv.isGroup) {
    return {
     _id: conv._id,
     name: conv.name,
     isGroup: true,
     participants: conv.participants,
     lastMessage: conv.lastMessage,
     updatedAt: conv.updatedAt,
    };
   }

   const otherUser = conv.participants.find((p) => p._id.toString() !== userId);

   return {
    _id: conv._id,
    name: otherUser?.name,
    isGroup: false,
    user: otherUser,
    status: otherUser.status,
    lastSeen: otherUser.lastSeen,
    lastMessage: conv.lastMessage,
    updatedAt: conv.updatedAt,
   };
  });

  if (isEmpty(conversations)) {
   return response.status(404).json({ ...defaultResponse, message: "conversations not found" });
  }
  return response
   .status(200)
   .json({ ...defaultResponse, message: "conversations fetched successfully", status: 200, body: formatted });
 } catch (error) {
  console.log("error: ", error);
  return response.status(500).json({ ...defaultResponse, message: errorMessage, status: 500 });
 }
};

module.exports = { createConversation, listConversations };
