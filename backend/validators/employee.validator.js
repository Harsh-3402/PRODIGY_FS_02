const { body } = require("express-validator");

exports.createEmployeeRules = [
  body("name").notEmpty().withMessage("Name is required"),
  body("email").isEmail().withMessage("Valid email required"),
  
];

exports.updateEmployeeRules = [
  body("email").optional().isEmail(),
  body("salary").optional().isNumeric(),
];
