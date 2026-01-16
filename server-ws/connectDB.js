const mongoose = require("mongoose");

mongoose
 .connect(process.env.MONGO_URI, {
  serverSelectionTimeoutMS: 5000,
  //   ssl: false,
  tls: process.env.TLS || true,
 })
 .then(() => console.log("MongoDB connected"))
 .catch((err) => {
  console.error(err);
  process.exit(1);
 });
