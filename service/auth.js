const jwt = require("jsonwebtoken");
const secret = "Parth$123@$";

function setUser(user) {
  return jwt.sign(
    {
      _id: user._id,
      email: user.email,
      role: user.role,
    },
    secret,
  );
}

function getUser(token) {
  if (!token) return null;
  try {
    return jwt.verify(token, secret);
  } catch (err) {
    return null; // Invalid/malformed token → treat as unauthenticated
  }
}

module.exports = {
  setUser,
  getUser,
};
