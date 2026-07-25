const jwt = require("jsonwebtoken");

const authMiddleware = (req, res, next) => {
  try {
    // Header se token lena
    const token = req.header("Authorization");

    // Agar token nahi hai
    if (!token) {
      return res.status(401).json({
        message: "Access Denied! No Token Provided",
      });
    }

    // Token verify karna
    const verified = jwt.verify(token, process.env.JWT_SECRET);

    // User ki info request me save karna
    req.user = verified;

    // Next route par jana
    next();
  } catch (error) {
    return res.status(401).json({
      message: "Invalid Token",
    });
  }
};

module.exports = authMiddleware;