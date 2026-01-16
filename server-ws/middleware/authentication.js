const jwt = require("jsonwebtoken");

function authenticateToken(req, res, next) {
 const token = req?.headers?.authorization?.split("Bearer")?.[1]?.trim();

 if (!token) {
  // If no token is present, authentication is required
  return res.status(401).json({ message: "Authentication required" });
 }

 jwt.verify(token, process.env.JWT_SECRET, (err, decoded) => {
  if (err) {
   // If the token is invalid or expired
   return res.status(403).json({ message: "Invalid or expired token" });
  }

  // If valid, attach the decoded payload to the request object
  req.user = decoded;
  next(); // Pass control to the next handler
 });
}

module.exports = authenticateToken;
