const mongoose = require("mongoose");

const connectDB = async () => {
  try {
    console.log("Connecting...");

    const conn = await mongoose.connect(process.env.MONGO_URI);

    console.log("✅ Connected");
    console.log(conn.connection.host);
  } catch (err) {
    console.log("❌ ERROR NAME:", err.name);
    console.log("❌ MESSAGE:", err.message);

    if (err.cause) {
      console.log("CAUSE:", err.cause);
    }

    if (err.reason) {
      console.log("REASON:", err.reason);
    }
  }
};

module.exports = connectDB;