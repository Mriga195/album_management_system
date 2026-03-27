const userController = require("../controller/userController");
const authController = require("../controller/authController");
const express = require("express");

const router = express.Router();

console.log(typeof userController.getAllUsers);
router
  .route("/")
  .get(
    authController.protect,
    authController.restrictTo("Admin"),
    userController.getAllUsers
  );

router
  .route("/:user_id")
  .put(
    authController.protect,
    authController.restrictTo("Admin"),
    userController.updateUserRole
  );

router
  .route("/:user_id/ban")
  .put(
    authController.protect,
    authController.restrictTo("Admin"),
    userController.banUser
  );

router
  .route("/:user_id/unban")
  .put(
    authController.protect,
    authController.restrictTo("Admin"),
    userController.unbanUser
  );

module.exports = router;
