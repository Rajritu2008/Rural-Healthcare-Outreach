const jwt = require("jsonwebtoken");

const authMiddleware = (req, res, next) => {
  try {
    // Authorization header lena
    const authHeader = req.header("Authorization");

    // Agar header nahi hai
    if (!authHeader) {
      return res.status(401).json({
        message: "Access Denied! No Token Provided",
      });
    }

    // Bearer token alag karna
    const token = authHeader.split(" ")[1];

    if (!token) {
      return res.status(401).json({
        message: "Invalid Token Format",
      });
    }

    // Verify token
    const verified = jwt.verify(token, process.env.JWT_SECRET);

    req.user = verified;

    next();
  } catch (error) {
    console.log(error);

    return res.status(401).json({
      message: "Invalid Token",
    });
  }
};

module.exports = authMiddleware;