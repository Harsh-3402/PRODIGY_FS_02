const express = require("express");
const {
  registerEmployee,
  login,
  logout,
  setPassword,
} = require("../controllers/auth.controller");

const auth = require("../middleware/auth.middleware");
const role = require("../middleware/role.middleware");

const router = express.Router();

/* ADMIN registers employees */
router.post("/register", auth, role("ADMIN"), registerEmployee);

/* Login & Logout */
router.post("/login", login);
router.post("/logout", auth, logout);
/* =====================
   PASSWORD SETUP ROUTE
   (PUBLIC)
===================== */
router.post("/set-password", setPassword);

module.exports = router;
