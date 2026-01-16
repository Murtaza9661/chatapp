const jwt = require("jsonwebtoken");
const { User, Conversation } = require("../db/schema");
const { isEmpty } = require("lodash");
const defaultResponse = require("../defaultResponse");
const errorMessage = "Something went wrong, please try again later.";

const login = async (request, response) => {
 try {
  const { email, password } = request.body;
  if (!email || !password) {
   return response.status(400).json({ ...defaultResponse, message: `Invalid request data` });
  }
  const user = await User.findOne({ email, password });
  if (isEmpty(user)) {
   return response.status(400).json({ ...defaultResponse, message: "Invalid email or password" });
  }
  const obj = JSON.parse(JSON.stringify(user));
  const payload = { ...obj };

  const secret = process.env.JWT_SECRET || "secretKey";
  const token = jwt.sign(payload, secret, { expiresIn: "1d" });
  return response.status(200).json({
   ...defaultResponse,
   message: `login successfully`,
   body: { ...obj, token },
  });
 } catch (error) {
  console.log("error: ", error);
  return response.status(500).json({ ...defaultResponse, message: errorMessage, status: 500 });
 }
};

const signUp = async (request, response) => {
 try {
  const { name, email, password } = request.body;
  if (!name || !email || !password) {
   return response.status(400).json(`Invalid request data`);
  }
  const userExists = await User.findOne({ email });
  if (!isEmpty(userExists)) {
   return response.status(409).json({ ...defaultResponse, message: "User already exists" });
  }
  const user = await User.create({
   name,
   email,
   password,
   status: "offline",
  });
  if (isEmpty(user)) {
   return response.status(500).json({ ...defaultResponse, message: errorMessage });
  }
  await user.save();
  return response.status(201).json(`User created successfully`);
 } catch (error) {
  console.log("error: ", error);
  return response.status(500).json({ ...defaultResponse, message: errorMessage, status: 500 });
 }
};

const listUsers = async (request, response) => {
 try {
  const userId = request.params.userId;

  const conversations = await Conversation.find({ participants: userId, isGroup: false }).select("participants");

  const excludedUserIds = new Set([userId]);

  conversations.forEach((conversation) => {
   conversation.participants.forEach((pid) => {
    excludedUserIds.add(pid.toString());
   });
  });

  const users = await User.find({ _id: { $nin: Array.from(excludedUserIds) } });

  if (isEmpty(users)) {
   return response.status(404).json({ ...defaultResponse, message: "Users not found" });
  }
  return response
   .status(200)
   .json({ ...defaultResponse, message: "Users fetched successfully", status: 200, body: users });
 } catch (error) {
  return response.status(500).json({ ...defaultResponse, message: errorMessage, status: 500 });
 }
};

const listUsersGroup = async (request, response) => {
 try {
  const userId = request.params.userId;

  const users = await User.find({ _id: { $nin: [userId] } });

  if (isEmpty(users)) {
   return response.status(404).json({ ...defaultResponse, message: "Users not found" });
  }
  return response
   .status(200)
   .json({ ...defaultResponse, message: "Users fetched successfully", status: 200, body: users });
 } catch (error) {
  console.log("error: ", error);
  return response.status(500).json({ ...defaultResponse, message: errorMessage, status: 500 });
 }
};

module.exports = { login, signUp, listUsers, listUsersGroup };
