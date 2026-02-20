const express = require("express");
const auth = require("../middleware/auth.middleware");
const role = require("../middleware/role.middleware");
const controller = require("../controllers/employee.controller");
const validate = require("../middleware/validate.middleware");
const {
  createEmployeeRules,
  updateEmployeeRules,
} = require("../validators/employee.validator");

const router = express.Router();

/* =========================
   EMPLOYEE SELF ROUTE
   (Always keep specific routes first)
========================= */
router.get(
  "/me/profile",
  auth,
  role("EMPLOYEE", "ADMIN"),
  controller.getMyProfile
);

/* =========================
   ADMIN ROUTES
========================= */

// Create Employee (with validation)
router.post(
  "/",
  auth,
  role("ADMIN"),
  createEmployeeRules,
  validate,
  controller.createEmployee
);

// Get All Employees
router.get(
  "/",
  auth,
  role("ADMIN"),
  controller.getAllEmployees
);

// Get Employee by ID
router.get(
  "/:id",
  auth,
  role("ADMIN"),
  controller.getEmployeeById
);

// Update Employee (with validation)
router.put(
  "/:id",
  auth,
  role("ADMIN"),
  updateEmployeeRules,
  validate,
  controller.updateEmployee
);

// Delete Employee
router.delete(
  "/:id",
  auth,
  role("ADMIN"),
  controller.deleteEmployee
);

module.exports = router;
