const mongoose = require("mongoose");
const dotenv = require("dotenv");
const User = require("../models/User");

dotenv.config();

mongoose.connect(process.env.MONGO_URI);

const createAdmin = async () => {
  await User.create({
    name: "Admin",
    email: "admin@ems.com",
    password: "123456", // 🔥 auto-hashed by pre-save hook
    role: "ADMIN",
  });

  console.log("Admin created");
  process.exit();
};

createAdmin();
