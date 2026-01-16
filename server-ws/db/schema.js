const mongoose = require("mongoose");

const UserSchema = new mongoose.Schema(
 {
  name: { type: String, required: true },
  email: { type: String, required: true },
  password: { type: String, required: true },
  status: { type: String, enum: ["online", "offline"], default: "offline" },
  lastSeen: { type: Date, default: Date.now },
 },
 { timestamps: true },
);

const User = mongoose.model("User", UserSchema);

const ConversationSchema = new mongoose.Schema(
 {
  name: { type: String, default: null },
  isGroup: { type: Boolean, default: false },
  participants: [{ type: mongoose.Types.ObjectId, ref: "User", required: true }],
  lastMessage: { type: mongoose.Types.ObjectId, ref: "Message" },
  lastMessageAt: { type: Date, default: null },
 },
 { timestamps: true },
);

const Conversation = mongoose.model("Conversation", ConversationSchema);

const MessageSchema = new mongoose.Schema(
 {
  conversation: {
   type: mongoose.Types.ObjectId,
   ref: "Conversation",
   required: true,
  },
  sender: { type: mongoose.Types.ObjectId, ref: "User", required: true },
  message: { type: String, required: true },
  seenBy: [{ type: mongoose.Types.ObjectId, ref: "User" }],
 },
 { timestamps: true },
);

const Message = mongoose.model("Message", MessageSchema);

module.exports = { User, Message, Conversation };
