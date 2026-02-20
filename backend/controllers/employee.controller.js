const User = require("../models/User");
const asyncHandler = require("express-async-handler");
const crypto = require("crypto");
const sendEmail = require("../utils/sendEmail");


const forbiddenFields = ["password", "role"];

/* =========================
   CREATE EMPLOYEE (ADMIN)
========================= */
exports.createEmployee = asyncHandler(async (req, res) => {
  const { name, email, department, designation, salary } = req.body;

  // ✅ 1. Prevent duplicate emails
  const existingUser = await User.findOne({ email });
  if (existingUser) {
    res.status(400);
    throw new Error("Employee with this email already exists");
  }

  // ✅ 2. Create employee with random temp password
  const user = await User.create({
    name,
    email,
    department,
    designation,
    salary,
    role: "EMPLOYEE",
    password: crypto.randomBytes(16).toString("hex"),
  });

  // ✅ 3. Generate password setup token
  const token = crypto.randomBytes(32).toString("hex");

  user.resetPasswordToken = crypto
    .createHash("sha256")
    .update(token)
    .digest("hex");

  user.resetPasswordExpire = Date.now() + 15 * 60 * 1000; // 15 minutes

  await user.save();

  // ✅ 4. Send password setup email
  const setupLink = `http://localhost:5173/set-password?token=${token}`;

  await sendEmail({
    to: user.email,
    subject: "Set up your account password",
    text: `Click the link to set your password:\n\n${setupLink}\n\nThis link expires in 15 minutes.`,
  });

  res.status(201).json({
    message: "Employee created and password setup email sent",
  });
});



/* =========================
   GET ALL EMPLOYEES (ADMIN)
========================= */
exports.getAllEmployees = asyncHandler(async (req, res) => {
  const {
    search,
    department,
    designation,
    minSalary,
    maxSalary,
    sort,
    page = 1,
    limit = 10,
  } = req.query;

  /* =========================
     BASE QUERY (SAFE)
  ========================= */
  const query = { role: "EMPLOYEE" };

  /* =========================
     SEARCH (Name / Email)
  ========================= */
  if (search) {
    query.$or = [
      { name: { $regex: search, $options: "i" } },
      { email: { $regex: search, $options: "i" } },
    ];
  }

  /* =========================
     FILTERS
  ========================= */
  if (department) query.department = department;
  if (designation) query.designation = designation;

  if (minSalary || maxSalary) {
    query.salary = {};
    if (minSalary) query.salary.$gte = Number(minSalary);
    if (maxSalary) query.salary.$lte = Number(maxSalary);
  }

  /* =========================
     SORTING
  ========================= */
  let sortBy = { createdAt: -1 }; // default: newest

  if (sort === "name") sortBy = { name: 1 };
  if (sort === "salary_asc") sortBy = { salary: 1 };
  if (sort === "salary_desc") sortBy = { salary: -1 };

  /* =========================
     PAGINATION
  ========================= */
  const skip = (page - 1) * limit;

  const [employees, total] = await Promise.all([
    User.find(query)
      .select("-password")
      .sort(sortBy)
      .skip(skip)
      .limit(Number(limit)),

    User.countDocuments(query),
  ]);

  res.json({
    total,
    page: Number(page),
    pages: Math.ceil(total / limit),
    count: employees.length,
    employees,
  });
});


/* =========================
   GET EMPLOYEE BY ID (ADMIN)
========================= */
exports.getEmployeeById = asyncHandler(async (req, res) => {
  const user = await User.findById(req.params.id).select("-password");

  if (!user) {
    res.status(404);
    throw new Error("User not found");
  }

  res.json(user);
});

/* =========================
   UPDATE EMPLOYEE (ADMIN)
========================= */
exports.updateEmployee = asyncHandler(async (req, res) => {
  // prevent sensitive updates
  forbiddenFields.forEach((field) => delete req.body[field]);

  const user = await User.findByIdAndUpdate(
    req.params.id,
    req.body,
    { new: true }
  ).select("-password");

  if (!user) {
    res.status(404);
    throw new Error("User not found");
  }

  res.json(user);
});

/* =========================
   DELETE EMPLOYEE (ADMIN)
========================= */
exports.deleteEmployee = asyncHandler(async (req, res) => {
  const user = await User.findByIdAndDelete(req.params.id);

  if (!user) {
    res.status(404);
    throw new Error("User not found");
  }

  res.json({ message: "Employee deleted successfully" });
});

/* =========================
   EMPLOYEE SELF PROFILE
========================= */
exports.getMyProfile = asyncHandler(async (req, res) => {
  const user = await User.findById(req.user.id).select("-password");

  if (!user) {
    res.status(404);
    throw new Error("User not found");
  }

  res.json(user);
});


exports.setPassword = asyncHandler(async (req, res) => {
  const hashedToken = crypto
    .createHash("sha256")
    .update(req.body.token)
    .digest("hex");

  const user = await User.findOne({
    resetPasswordToken: hashedToken,
    resetPasswordExpire: { $gt: Date.now() },
  });

  if (!user) {
    res.status(400);
    throw new Error("Invalid or expired token");
  }

  user.password = req.body.password;
  user.resetPasswordToken = undefined;
  user.resetPasswordExpire = undefined;

  await user.save();

  res.json({ message: "Password set successfully" });
});
