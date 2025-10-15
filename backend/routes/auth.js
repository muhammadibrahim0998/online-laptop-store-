const express = require("express");
const router = express.Router();
const { body } = require("express-validator");
const {
  register,
  login,
  logout,
  me,
  authMiddleware,
} = require("../controllers/ControllerAuth");

router.post(
  "/signup",
  [
    body("name", "Name is required").notEmpty(),
    body("email", "Valid email required").isEmail(),
    body("password", "Password must be 6+ characters").isLength({ min: 6 }),
  ],
  register
);

router.post(
  "/login",
  [
    body("email", "Valid email required").isEmail(),
    body("password", "Password required").notEmpty(),
  ],
  login
);

router.post("/logout", logout);

router.get("/me", authMiddleware, me);

module.exports = router;
