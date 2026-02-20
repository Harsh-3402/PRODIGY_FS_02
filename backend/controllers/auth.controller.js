const User = require("../models/User");
const generateToken = require("../utils/generateToken");
const asyncHandler = require("express-async-handler");
const crypto = require("crypto");

/* ===========================
   ADMIN REGISTER EMPLOYEE
   (legacy / optional)
=========================== */
exports.registerEmployee = asyncHandler(async (req, res) => {
  const { name, email, password, role, department, designation, salary } =
    req.body;

  if (!name || !email || !password) {
    res.status(400);
    throw new Error("Required fields missing");
  }

  const userExists = await User.findOne({ email });
  if (userExists) {
    res.status(400);
    throw new Error("User already exists");
  }

  const user = await User.create({
    name,
    email,
    password,
    role: role || "EMPLOYEE",
    department,
    designation,
    salary,
  });

  res.status(201).json({
    message: "Employee registered successfully",
    user: {
      id: user._id,
      name: user.name,
      role: user.role,
    },
  });
});

/* ===========================
   LOGIN
=========================== */
exports.login = asyncHandler(async (req, res) => {
  const { email, password } = req.body;

  const user = await User.findOne({ email }).select("+password");

  if (!user || !(await user.matchPassword(password))) {
    res.status(401);
    throw new Error("Invalid credentials");
  }

  const token = generateToken(user);

  res.cookie("token", token, {
    httpOnly: true,
    sameSite: "strict",
    secure: false, // true in production
    maxAge: 24 * 60 * 60 * 1000,
  });

  res.json({
    message: "Login successful",
    user: {
      id: user._id,
      name: user.name,
      role: user.role,
    },
  });
});

/* ===========================
   LOGOUT
=========================== */
exports.logout = asyncHandler(async (req, res) => {
  res.clearCookie("token");
  res.json({ message: "Logout successful" });
});

/* ===========================
   SET PASSWORD (PUBLIC)
=========================== */
exports.setPassword = asyncHandler(async (req, res) => {
  const { token, password } = req.body;

  if (!token || !password) {
    res.status(400);
    throw new Error("Token and password are required");
  }

  const hashedToken = crypto
    .createHash("sha256")
    .update(token)
    .digest("hex");

  const user = await User.findOne({
    resetPasswordToken: hashedToken,
    resetPasswordExpire: { $gt: Date.now() },
  });

  if (!user) {
    res.status(400);
    throw new Error("Invalid or expired token");
  }

  user.password = password;
  user.resetPasswordToken = undefined;
  user.resetPasswordExpire = undefined;

  await user.save();

  res.json({ message: "Password set successfully" });
});
